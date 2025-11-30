import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ShoppingItem as ShoppingItemType } from '../types';

interface ShoppingItemProps {
    item: ShoppingItemType;
    onEdit: (item: ShoppingItemType) => void;
    onDelete: (id: string) => void;
    onTogglePurchased: (id: string) => void;
}

export const ShoppingItem: React.FC<ShoppingItemProps> = ({
    item,
    onEdit,
    onDelete,
    onTogglePurchased,
}) => {
    const [isEditing, setIsEditing] = useState(false);
    const [editName, setEditName] = useState(item.name);
    const [editQuantity, setEditQuantity] = useState(item.quantity.toString());

    const handleSave = () => {
        if (!editName.trim()) {
            Alert.alert('Error', 'Item name cannot be empty');
            return;
        }

        const quantity = parseInt(editQuantity) || 1;
        onEdit({
            ...item,
            name: editName.trim(),
            quantity: quantity > 0 ? quantity : 1,
            updatedAt: new Date().toISOString(),
        });
        setIsEditing(false);
    };

    const handleCancel = () => {
        setEditName(item.name);
        setEditQuantity(item.quantity.toString());
        setIsEditing(false);
    };

    const handleDelete = () => {
        Alert.alert(
            'Delete Item',
            `Are you sure you want to delete "${item.name}"?`,
            [
                { text: 'Cancel', style: 'cancel' },
                { text: 'Delete', style: 'destructive', onPress: () => onDelete(item.id) },
            ]
        );
    };

    return (
        <View style={[styles.container, item.purchased && styles.purchased]}>
            <TouchableOpacity
                style={styles.checkbox}
                onPress={() => onTogglePurchased(item.id)}
            >
                <Ionicons
                    name={item.purchased ? 'checkbox' : 'square-outline'}
                    size={24}
                    color={item.purchased ? '#4CAF50' : '#666'}
                />
            </TouchableOpacity>

            <View style={styles.content}>
                {isEditing ? (
                    <View style={styles.editContainer}>
                        <TextInput
                            style={styles.editInput}
                            value={editName}
                            onChangeText={setEditName}
                            placeholder="Item name"
                            autoFocus
                        />
                        <TextInput
                            style={[styles.editInput, styles.quantityInput]}
                            value={editQuantity}
                            onChangeText={setEditQuantity}
                            placeholder="Qty"
                            keyboardType="numeric"
                        />
                        <View style={styles.editButtons}>
                            <TouchableOpacity onPress={handleSave} style={styles.saveButton}>
                                <Ionicons name="checkmark" size={20} color="white" />
                            </TouchableOpacity>
                            <TouchableOpacity onPress={handleCancel} style={styles.cancelButton}>
                                <Ionicons name="close" size={20} color="#666" />
                            </TouchableOpacity>
                        </View>
                    </View>
                ) : (
                    <View style={styles.itemContent}>
                        <Text style={[styles.name, item.purchased && styles.purchasedText]}>
                            {item.name}
                        </Text>
                        <Text style={styles.quantity}>Qty: {item.quantity}</Text>
                        <View style={styles.actions}>
                            <TouchableOpacity
                                onPress={() => setIsEditing(true)}
                                style={styles.actionButton}
                            >
                                <Ionicons name="create-outline" size={18} color="#007AFF" />
                            </TouchableOpacity>
                            <TouchableOpacity onPress={handleDelete} style={styles.actionButton}>
                                <Ionicons name="trash-outline" size={18} color="#FF3B30" />
                            </TouchableOpacity>
                        </View>
                    </View>
                )}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'white',
        padding: 12,
        marginVertical: 4,
        borderRadius: 8,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
        elevation: 2,
    },
    purchased: {
        opacity: 0.6,
        backgroundColor: '#f8f9fa',
    },
    checkbox: {
        padding: 4,
        marginRight: 12,
    },
    content: {
        flex: 1,
    },
    editContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    editInput: {
        flex: 1,
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 6,
        padding: 8,
        backgroundColor: 'white',
    },
    quantityInput: {
        flex: 0.3,
    },
    editButtons: {
        flexDirection: 'row',
        gap: 4,
    },
    saveButton: {
        backgroundColor: '#4CAF50',
        padding: 8,
        borderRadius: 6,
    },
    cancelButton: {
        backgroundColor: '#f0f0f0',
        padding: 8,
        borderRadius: 6,
    },
    itemContent: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    name: {
        flex: 1,
        fontSize: 16,
        fontWeight: '500',
        color: '#333',
    },
    purchasedText: {
        textDecorationLine: 'line-through',
        color: '#666',
    },
    quantity: {
        fontSize: 14,
        color: '#666',
        marginHorizontal: 12,
    },
    actions: {
        flexDirection: 'row',
        gap: 8,
    },
    actionButton: {
        padding: 6,
    },
});