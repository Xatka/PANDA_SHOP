import {createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from '../../axios.js';


export const fetchReviews = createAsyncThunk('reviews/fetchReviews', async () => {
    const { data } = await axios.get('/reviews');
    return data;
});

export const fetchPostReviews = createAsyncThunk('reviews/fetchPostReviews', async (params) => {
    const { data } = await axios.post('/reviews', params);
    return data;
});

const initialState = {
    reviews: {
        items: [],
        status: 'loading',
    },
};

const reviewsSlice = createSlice({
    name: 'reviews',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchReviews.pending, (state) => {
                state.reviews.items = [];
                state.reviews.status = 'loading';
            })
            .addCase(fetchReviews.fulfilled, (state, action) => {
                state.reviews.items = action.payload;
                state.reviews.status = 'loaded';
            })
            .addCase(fetchReviews.rejected, (state) => {
                state.reviews.items = [];
                state.reviews.status = 'error';
            })
            .addCase(fetchPostReviews.pending, (state) => {
                state.reviews.items = null;
                state.reviews.status = 'loading';
            })
            .addCase(fetchPostReviews.fulfilled, (state, action) => {
                state.reviews.items = action.payload;
                state.reviews.status = 'loaded';
            })
            .addCase(fetchPostReviews.rejected, (state) => {
                state.reviews.items = null;
                state.reviews.status = 'error';
            });
    },
});

export const reviewsReducer = reviewsSlice.reducer;