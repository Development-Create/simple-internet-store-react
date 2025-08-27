import { createSlice } from "@reduxjs/toolkit";

import {type PayloadAction } from "@reduxjs/toolkit"


interface ICategories {
    choosen: string;
    data: ICategory[] | null;
    isLoading: boolean;
    error: string | null;
}


interface ICategory {
    slug: string;
    name: string;
    url: string;
}

const initialState: ICategories = {
    choosen: "",
    data: null,
    isLoading: false,
    error: null,
}

const categoriesSlice = createSlice({
    name: "categories",
    initialState,
    reducers: {
        setChoosen: (state, action: PayloadAction<string>) => {
            state.choosen = action.payload;
        },

        setCategories: (state, action: PayloadAction<ICategory[]>) => {
            state.data = action.payload
        },

        setIsLoading: (state, action: PayloadAction<boolean>) => {
            state.isLoading = action.payload;
        },

        setError: (state, action: PayloadAction<string | null>) => {
            state.error = action.payload;
        }
    }
})

export type { ICategory }
export const { setCategories, setIsLoading, setError, setChoosen } = categoriesSlice.actions;
export default categoriesSlice.reducer;