import { createSlice } from '@reduxjs/toolkit';

const dataSlice = createSlice({
    name: 'apiData',
    initialState: {
        items: [],
    },
    reducers: {
        setData: (state, action) => {
            state.items = action.payload;
        },
        addItem: (state, action) => {
            state.items.push(action.payload);
        },
        deleteItem: (state, action) => {
            state.items = state.items.filter(item => item.id !== action.payload);
        },
        updateItem: (state, action) => {
            const index = state.items.findIndex(item => item.id === action.payload.id);
            if (index !== -1) {
                state.items[index] = action.payload;
            }
        }
    },
});

export const { setData, addItem, deleteItem, updateItem } = dataSlice.actions;
export default dataSlice.reducer;