import {configureStore} from "@reduxjs/toolkit";
import authReducer from "../Feature/Auth/state/auth.slice";

export const store = configureStore({
    reducer: {
        auth: authReducer,
    },
});