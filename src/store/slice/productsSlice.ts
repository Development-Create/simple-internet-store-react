import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface IProduct {
    id: number;
    title: string;
    description: string;
    price: number;
    discountPercentage: number;
    images: string[];
    brand: string;
    sku: string;
    weight: number;
    warrantyInformation: string;
    shippingInformation: string;
    availabilityStatus: string;
    dimensions: {length: number, width: number, height: number};

}

interface IAllProducts {
    products: IProduct[];
    isLoading: boolean;
    error: string | null;
    total: number;
}

const initialState: IAllProducts = {
    products: [] as IProduct[],
    isLoading: false,
    error: null,
    total: 0,
}

const productsSlice = createSlice({
    name: <string> "products",
    initialState,
    reducers: {
        setProducts: (state, action: PayloadAction<IProduct[]>) => {
            state.products = action.payload;
        },

        setTotal: (state, action: PayloadAction<number>) => {
            state.total = action.payload
        },

        setIsLoading: (state, action: PayloadAction<boolean>) => {
            state.isLoading = action.payload;
        },

        setError: (state, action: PayloadAction<string | null>) => {
            state.error = action.payload;
        }
    
    }
})

export { type IProduct, type IAllProducts };
export const { setProducts, setTotal,setIsLoading, setError } = productsSlice.actions;
export default productsSlice.reducer;