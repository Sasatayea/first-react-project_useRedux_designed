import { configureStore } from "@reduxjs/toolkit";
import  moviesReducer  from "./slices/movies";
import CounterReducer from "./slices/counter"
import languageReducer from "./slices/language"

import favouriteReducer from "./slices/favourite";


const store=configureStore({
    reducer:{
        movies:moviesReducer,
        favourite: favouriteReducer,
        counter:CounterReducer,
        language: languageReducer
    }
})
export default store;

