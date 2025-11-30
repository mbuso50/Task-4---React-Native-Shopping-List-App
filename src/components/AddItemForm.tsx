import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface AddItemFormProps {
    onAddItem: (name: string, quantity: number) => void;
}

export const AddItemForm: React.FC<AddItemFormProps> = ({ onAddItem }) => {
    const [itemName, setItemName] = useState('');
    const [quantity, setQuantity] = useState('1');

    const handleAddItem = () => {
        if (!itemName.trim()) {
            Alert.alert('Error', 'Please enter an item name');
            return;
        }

        const qty = parseInt(quantity) || 1;
        onAddItem(itemName.trim(), qty > 0 ? qty : 1);
        setItemName('');
        setQuantity('1');
    };

    return (
        <View style={styles.container}>
            <TextInput
                style={styles.input}
                placeholder="Add a new item..."
                value={itemName}
                onChangeText={setItemName}
                onSubmitEditing={handleAddItem}
            />
            <TextInput
                style={styles.quantityInput}
                value={quantity}
                onChangeText={setQuantity}
                placeholder="Qty"
                keyboardType="numeric"
            />
            <TouchableOpacity style={styles.addButton} onPress={handleAddItem}>
                <Ionicons name="add" size={24} color="white" />
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'white',
        padding: 12,
        borderRadius: 8,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
        marginBottom: 16,
    },
    input: {
        flex: 1,
        fontSize: 16,
        padding: 8,
    },
    quantityInput: {
        width: 60,
        fontSize: 16,
        padding: 8,
        marginHorizontal: 8,
        textAlign: 'center',
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 6,
    },
    addButton: {
        backgroundColor: '#007AFF',
        padding: 8,
        borderRadius: 6,
    },
});