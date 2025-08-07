import { configureStore } from '@reduxjs/toolkit';
import { detailsReducer } from './slices/details';
import { reviewsReducer } from './slices/reviews';
import { postsReducer } from './slices/posts';
import { authReducer } from './slices/auth';


const store = configureStore({
    reducer: {
        details : detailsReducer,
        reviews : reviewsReducer,
        posts : postsReducer,
        auth : authReducer,
    },

});

export default store;
