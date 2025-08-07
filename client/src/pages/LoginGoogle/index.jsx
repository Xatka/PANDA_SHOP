import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { selectIsAuth } from "../../redux/slices/auth";
import { Navigate } from "react-router-dom";
import jwt_decode from "jwt-decode";

export const GoogleLogin = () => {
  const dispatch = useDispatch();
  const isAuth = useSelector(selectIsAuth);

  const handleGoogleLogin = async () => {
    try {
      // Получение токена от Google
      const { google } = window;
      const auth = google.accounts.id;
      auth.initialize({
        client_id: "745269938005-pgb5cmmvdpi3803s7fnceh3ut79ghu7f.apps.googleusercontent.com", // Укажите ваш Google Client ID
        callback: async (response) => {
          try {
            const token = response.credential;
            const res = await fetch("http://localhost:3000/auth/google", {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
              },
              body: JSON.stringify({ token }),
            });

            const data = await res.json();

            if (res.ok) {
              // Сохраняем токен
              window.localStorage.setItem("token", data.token);
              // Декодируем JWT и логируем
              const decodedToken = jwt_decode(data.token);
              console.log("User Data:", decodedToken);

              // Загрузка данных пользователя через Redux
              dispatch({ type: "auth/login", payload: data });
            } else {
              alert(data.error || "Ошибка входа через Google");
            }
          } catch (err) {
            console.error("Ошибка авторизации через Google:", err);
          }
        },
      });

      // Показать кнопку Google
      auth.renderButton(document.getElementById("googleLoginBtn"), {
        theme: "outline",
        size: "large",
      });

      auth.prompt();
    } catch (err) {
      console.error("Google Auth API не загружена:", err);
    }
  };

  if (isAuth) {
    return <Navigate to="/" />;
  }

  return (
    <div className="google-login">
      <h2>Вход через Google</h2>
      <div id="googleLoginBtn"></div>
      <button onClick={handleGoogleLogin} style={{ display: "none" }}>
        Войти через Google
      </button>
    </div>
  );
};
