// Импортируем необходимые функции и библиотеки для работы с Redux и асинхронными запросами
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from '../../axios.js';

// Создаём асинхронное действие для получения данных деталей
export const fetchDetails = createAsyncThunk('details/fetchDetails', async () => {
    // Отправляем GET-запрос для получения списка деталей
    const { data } = await axios.get('/details');
    return data; // Возвращаем данные, полученные от сервера
});

// Создаём асинхронное действие для удаления детали по id
export const fetchRemoveDetail = createAsyncThunk('details/fetchRemoveDetail', async (id) => 
    // Отправляем DELETE-запрос на сервер для удаления детали
    axios.delete(`/details/${id}`),
);

// Начальное состояние для деталей
const initialState = {
    details: {
        items: [], // Массив для хранения всех деталей
        status: 'loading', // Статус загрузки (по умолчанию - "loading")
    },
};

// Создаём слайс (редьюсер) для работы с деталями
const detailsSlice = createSlice({
    name: 'details', // Имя слайса
    initialState, // Начальное состояние
    reducers: {}, // В данном случае редьюсеры не определены
    extraReducers: (builder) => { // Дополнительные обработчики для асинхронных действий
        builder
            // Обрабатываем состояние "pending" для асинхронного действия fetchDetails
            .addCase(fetchDetails.pending, (state) => {
                state.details.items = []; // Очищаем список деталей
                state.details.status = 'loading'; // Устанавливаем статус "loading"
            })
            // Обрабатываем состояние "fulfilled" для асинхронного действия fetchDetails
            .addCase(fetchDetails.fulfilled, (state, action) => {
                state.details.items = action.payload; // Заполняем список деталей данными из ответа
                state.details.status = 'loaded'; // Устанавливаем статус "loaded"
            })
            // Обрабатываем состояние "rejected" для асинхронного действия fetchDetails
            .addCase(fetchDetails.rejected, (state) => {
                state.details.items = []; // Очищаем список деталей
                state.details.status = 'error'; // Устанавливаем статус "error"
            })
            // Обрабатываем действие fetchRemoveDetail (когда удаляется деталь)
            .addCase(fetchRemoveDetail.pending, (state, action) => {
                // Удаляем деталь из списка на основе её id
                state.details.items = state.details.items.filter(obj => obj._id !== action.meta.arg);
            });
    },
});

// Экспортируем редьюсер для использования в store
export const detailsReducer = detailsSlice.reducer;
