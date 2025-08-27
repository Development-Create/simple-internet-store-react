import { createSlice } from "@reduxjs/toolkit"

interface ISearch {
    search: string;
}

const initialState: ISearch = {
    search: ""
}

const searchSlice = createSlice({
    name: "search",
    initialState,
    reducers: {
        setSearchState: (state, action) => {
            state.search = action.payload;
        }
    }
})


export const { setSearchState } = searchSlice.actions;

export default searchSlice.reducer