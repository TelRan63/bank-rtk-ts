import {createSlice} from "@reduxjs/toolkit";

const quoteSlice = createSlice({
    name: 'quote',
    initialState: 'Winter is coming...',
    reducers: {
        pending: () => 'Pending...',
        fulfilled: (_state, action) => action.payload,
        rejected: () => 'Failed to fetch quote. Please try again later.'
    }
})

export const {pending, fulfilled, rejected} = quoteSlice.actions
export default quoteSlice.reducer