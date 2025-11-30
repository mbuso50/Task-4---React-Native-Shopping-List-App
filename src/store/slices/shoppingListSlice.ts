import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { ShoppingItem, ShoppingListState } from '../../types/index';

const initialState: ShoppingListState = {
    items: [],
    loading: false,
};

const shoppingListSlice = createSlice({
    name: 'shoppingList',
    initialState,
    reducers: {
        addItem: (state, action: PayloadAction<Omit<ShoppingItem, 'id' | 'purchased'>>) => {
            const newItem: ShoppingItem = {
                id: Date.now().toString(),
                name: action.payload.name,
                quantity: action.payload.quantity,
                purchased: false,
            };
            state.items.push(newItem);
        },

        editItem: (state, action: PayloadAction<ShoppingItem>) => {
            const index = state.items.findIndex(item => item.id === action.payload.id);
            if (index !== -1) {
                state.items[index] = action.payload;
            }
        },

        deleteItem: (state, action: PayloadAction<string>) => {
            state.items = state.items.filter(item => item.id !== action.payload);
        },

        togglePurchased: (state, action: PayloadAction<string>) => {
            const item = state.items.find(item => item.id === action.payload);
            if (item) {
                item.purchased = !item.purchased;
            }
        },

        setLoading: (state, action: PayloadAction<boolean>) => {
            state.loading = action.payload;
        },

        setItems: (state, action: PayloadAction<ShoppingItem[]>) => {
            state.items = action.payload;
        },
    },
});

export const {
    addItem,
    editItem,
    deleteItem,
    togglePurchased,
    setLoading,
    setItems
} = shoppingListSlice.actions;

export default shoppingListSlice.reducer;