import { createAsyncThunk } from "@reduxjs/toolkit";


import axios from "axios";
import { setCategories, setError, setIsLoading } from "../slice/categoriesSlice";


const fetchCategories = createAsyncThunk("categories/fetchCategories", async (_, thunkAPI) => {
    try {
        thunkAPI.dispatch(setError(null));
        thunkAPI.dispatch(setIsLoading(true));
        const response = await axios.get("https://dummyjson.com/products/categories");

        thunkAPI.dispatch(setCategories(response.data));

        thunkAPI.dispatch(setIsLoading(false));
        return response.data;
        
    }

    catch (error) {
        if (error instanceof Error) {
            thunkAPI.dispatch(setError(error.message))

            return thunkAPI.rejectWithValue(error.message)
        }

    }
})

export default fetchCategories;