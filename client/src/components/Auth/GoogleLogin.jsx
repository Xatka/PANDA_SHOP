import React from 'react';
import { GoogleOAuthProvider, GoogleLogin } from '@react-oauth/google';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { fetchUserData } from '../../redux/slices/auth';

const GoogleLoginButton = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSuccess = async (response) => {
    const token = response.credential;

    try {
      const res = await fetch('http://localhost:3000/auth/google', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ token }),
      });

      if (!res.ok) {
        throw new Error('Сервер вернул ошибку');
      }

      const data = await res.json();

      if (data.token) {
        localStorage.setItem('token', data.token);
        dispatch(fetchUserData(data.user));
        navigate('/');
      } else {
        toast.error('Ошибка авторизации через Google');
      }
    } catch (error) {
      toast.error('Ошибка авторизации через Google');
      console.error('Error during Google login:', error);
    }
  };

  const handleError = () => {
    toast.error('Не удалось авторизоваться через Google');
  };

  return (
    <GoogleOAuthProvider clientId="745269938005-pgb5cmmvdpi3803s7fnceh3ut79ghu7f.apps.googleusercontent.com">
      <GoogleLogin
        onSuccess={handleSuccess}
        onError={handleError}
        text="signin"
      />
    </GoogleOAuthProvider>
  );
};

export default GoogleLoginButton;