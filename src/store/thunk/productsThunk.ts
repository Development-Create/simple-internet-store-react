import { createAsyncThunk } from "@reduxjs/toolkit";

import { type RootState } from "../store.ts";

import axios from "axios";

import { setProducts, setTotal, setIsLoading, setError } from "../slice/productsSlice.ts";


const fetchProducts = createAsyncThunk("products/fetchProducts", async ({productsTotal = 12, skip = 0, search = ""}: {productsTotal: number, skip: number, search: string}, thunkAPI) => {
    try {

        const state = thunkAPI.getState() as RootState;
        const choosenCategory = state.categories.choosen;
        
        thunkAPI.dispatch(setError(null));
        thunkAPI.dispatch(setIsLoading(true));

        if (choosenCategory !== "") {
            const response = await axios.get(`https://dummyjson.com/products/category/${choosenCategory}?limit=${productsTotal}&skip=${skip}`)
            thunkAPI.dispatch(setProducts(response.data.products))
            thunkAPI.dispatch(setTotal(response.data.total))
            thunkAPI.dispatch(setIsLoading(false));           

            return response.data.products; 
        }


        else {
            const response = await axios.get(`https://dummyjson.com/products/search?q=${search}&limit=${productsTotal}&skip=${skip}`)
            thunkAPI.dispatch(setProducts(response.data.products))
            thunkAPI.dispatch(setTotal(response.data.total))
            thunkAPI.dispatch(setIsLoading(false));           

            return response.data.products; 
        }


    } catch (error) {
        console.log(error as (string | null));
        thunkAPI.dispatch(setError(error as (string | null)));
        return thunkAPI.rejectWithValue(error as (string | null));
    }
})


export default fetchProducts;