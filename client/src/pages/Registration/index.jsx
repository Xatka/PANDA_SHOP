import React from 'react';
import './registration.css'; // Подключение стилей для страницы регистрации
import { useForm } from 'react-hook-form'; // Импорт хука useForm из библиотеки react-hook-form для управления формами
import { fetchRegister, selectIsAuth } from "../../redux/slices/auth"; // Импорт асинхронного действия fetchRegister и селектора selectIsAuth для работы с состоянием авторизации
import { Navigate } from "react-router-dom"; // Импорт компонента Navigate для перенаправления
import { useDispatch, useSelector } from "react-redux"; // Импорт хука useDispatch для отправки экшенов и useSelector для получения состояния из Redux

export const Registration = () => {
  const isAuth = useSelector(selectIsAuth); // Получение состояния авторизации из Redux

  const dispatch = useDispatch(); // Получение функции dispatch для отправки экшенов в Redux

  // Инициализация useForm, с дефолтными значениями полей и режимом валидации 'onChange'
  const {
    register, // Функция для регистрации полей формы
    handleSubmit,  // Функция для обработки отправки формы
    formState: { errors, isValid } // Состояние формы: ошибки валидации и статус валидности формы
  } = useForm({
    defaultValues: {
      fullName: '',
      email: '',
      password: '',
    },
    mode: 'onChange' // Валидация происходит при каждом изменении в поле
  });

  // Функция для обработки отправки формы
  const onSubmit = async (values) => {
    const data = await dispatch(fetchRegister(values)); // Отправка данных на сервер через Redux-экшен fetchRegister

    // Проверка на успешную регистрацию
    if (!data.payload) {
      return alert('Не удалось зарегистрироваться!'); // Если данные не получены, показываем ошибку
    }

    // Если в данных есть токен, сохраняем его в localStorage
    if ('token' in data.payload) {
      window.localStorage.setItem('token', data.payload.token);
    }
  };

  // Если пользователь уже авторизован, перенаправляем на главную страницу
  if (isAuth) {
    return <Navigate to="/" />; // Перенаправление на главную страницу
  };

  return (
    <div className="registration"> {/* Основной контейнер для страницы регистрации */}
      <form onSubmit={handleSubmit(onSubmit)}> {/* Обработчик отправки формы через handleSubmit */}
        <h2 className="title">Создание аккаунта</h2> {/* Заголовок формы */}

        {/* Поле для ввода полного имени */}
        <div className="field">
          <label htmlFor="fullName">Полное имя</label>
          <input
            id="fullName" // Идентификатор поля
            type="text" // Тип поля (текстовое)
            placeholder="Введите ваше полное имя" // Подсказка в поле ввода
            className="input" // Классы для стилей
            {...register('fullName', { required: 'Укажите имя' })} // Регистрируем поле с валидацией
          />
          <span className="errorText">{errors.fullName?.message}</span> {/* Показываем ошибку валидации, если есть */}
        </div>

        {/* Поле для ввода e-mail */}
        <div className="field">
          <label htmlFor="email">E-Mail</label>
          <input
            id="email"
            type="email" // Тип поля (email)
            placeholder="Введите ваш E-Mail"
            className="input"
            {...register('email', { required: 'Укажите почту' })} // Регистрируем поле с валидацией
          />
          <span className="errorText">{errors.email?.message}</span> {/* Показываем ошибку валидации, если есть */}
        </div>

        {/* Поле для ввода пароля */}
        <div className="field">
          <label htmlFor="password">Пароль</label>
          <input
            id="password"
            type="password" // Тип поля (password)
            placeholder="Введите пароль"
            className="input"
            {...register('password', { required: 'Укажите пароль' })} // Регистрируем поле с валидацией
          />
          <span className="errorText">{errors.password?.message}</span> {/* Показываем ошибку валидации, если есть */}
        </div>

        {/* Кнопка отправки формы */}
        <button disabled={!isValid} type="submit">Зарегистрироваться</button> {/* Кнопка отключена, если форма невалидна */}
      </form>
    </div>
  );
};
