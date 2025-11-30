export interface ShoppingItem {
    id: string;
    name: string;
    quantity: number;
    purchased: boolean;
    updatedAt?: string;
    createdAt?: string;
}

export interface ShoppingListState {
    items: ShoppingItem[];
    loading: boolean;
}