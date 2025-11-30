import AsyncStorage from '@react-native-async-storage/async-storage';
import { ShoppingItem } from '../types';

const SHOPPING_LIST_KEY = '@shopping_list_items';

export const storage = {
    saveItems: async (items: ShoppingItem[]): Promise<void> => {
        try {
            const jsonValue = JSON.stringify(items);
            await AsyncStorage.setItem(SHOPPING_LIST_KEY, jsonValue);
        } catch (error) {
            console.error('Error saving shopping list:', error);
            throw new Error('Failed to save shopping list');
        }
    },

    loadItems: async (): Promise<ShoppingItem[]> => {
        try {
            const jsonValue = await AsyncStorage.getItem(SHOPPING_LIST_KEY);
            return jsonValue != null ? JSON.parse(jsonValue) : [];
        } catch (error) {
            console.error('Error loading shopping list:', error);
            throw new Error('Failed to load shopping list');
        }
    },

    clearItems: async (): Promise<void> => {
        try {
            await AsyncStorage.removeItem(SHOPPING_LIST_KEY);
        } catch (error) {
            console.error('Error clearing shopping list:', error);
            throw new Error('Failed to clear shopping list');
        }
    },
};