// Импортируем функции для создания Redux Slice и асинхронных действий
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
// Импортируем axios для выполнения HTTP-запросов
import axios from '../../axios.js';

// Создаем асинхронное действие для аутентификации пользователя
export const fetchUserData = createAsyncThunk('auth/fetchUserData', async (params) => {
    // Выполняем POST-запрос на сервер с данными пользователя
    const { data } = await axios.post('/auth/login', params);
    // Возвращаем полученные данные
    return data;
});

// Создаем асинхронное действие для проверки авторизации пользователя
export const fetchAuthMe = createAsyncThunk('auth/fetchAuthMe', async () => {
    // Выполняем GET-запрос на сервер для получения текущей сессии пользователя
    const { data } = await axios.get('/auth/me');
    // Возвращаем полученные данные
    return data;
});

// Создаем асинхронное действие для регистрации пользователя
export const fetchRegister = createAsyncThunk('auth/fetchRegister', async (params) => {
    // Выполняем POST-запрос на сервер с данными для регистрации
    const { data } = await axios.post('/auth/login/register', params);
    // Возвращаем полученные данные
    return data;
});

// Определяем начальное состояние auth-слайса
const initialState = {
    data: null, // Данные о пользователе (изначально отсутствуют)
    status: 'loading', // Статус загрузки (по умолчанию "loading")
};

// Создаем auth-слайс для управления состоянием аутентификации
const authSlice = createSlice({
    name: 'auth', // Указываем имя слайса
    initialState, // Передаем начальное состояние
    reducers: {
        // Определяем редьюсер для выхода из аккаунта
        logout: (state) => {
            state.data = null; // Очищаем данные о пользователе
        }
    },
    extraReducers: (builder) => {
        // Обрабатываем различные состояния для fetchUserData
        builder
            .addCase(fetchUserData.pending, (state) => {
                state.data = null; // Очищаем данные о пользователе
                state.status = 'loading'; // Устанавливаем статус "loading"
            })
            .addCase(fetchUserData.fulfilled, (state, action) => {
                state.data = action.payload; // Сохраняем данные о пользователе
                state.status = 'loaded'; // Устанавливаем статус "loaded"
            })
            .addCase(fetchUserData.rejected, (state) => {
                state.data = null; // Очищаем данные о пользователе
                state.status = 'error'; // Устанавливаем статус "error"
            })
            // Обрабатываем различные состояния для fetchAuthMe
            .addCase(fetchAuthMe.pending, (state) => {
                state.data = null; // Очищаем данные о пользователе
                state.status = 'loading'; // Устанавливаем статус "loading"
            })
            .addCase(fetchAuthMe.fulfilled, (state, action) => {
                state.data = action.payload; // Сохраняем данные о пользователе
                state.status = 'loaded'; // Устанавливаем статус "loaded"
            })
            .addCase(fetchAuthMe.rejected, (state) => {
                state.data = null; // Очищаем данные о пользователе
                state.status = 'error'; // Устанавливаем статус "error"
            })
            // Обрабатываем различные состояния для fetchRegister
            .addCase(fetchRegister.pending, (state) => {
                state.data = null; // Очищаем данные о пользователе
                state.status = 'loading'; // Устанавливаем статус "loading"
            })
            .addCase(fetchRegister.fulfilled, (state, action) => {
                state.data = action.payload; // Сохраняем данные о пользователе
                state.status = 'loaded'; // Устанавливаем статус "loaded"
            })
            .addCase(fetchRegister.rejected, (state) => {
                state.data = null; // Очищаем данные о пользователе
                state.status = 'error'; // Устанавливаем статус "error"
            });
    },
});

// Экспортируем селектор для проверки авторизации пользователя
export const selectIsAuth = (state) => Boolean(state.auth.data); // Возвращаем true, если данные о пользователе есть

// Экспортируем редьюсер auth-слайса для добавления в хранилище Redux
export const authReducer = authSlice.reducer;

// Экспортируем действие logout для выхода из аккаунта
export const { logout } = authSlice.actions;
