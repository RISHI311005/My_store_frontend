// src/utils/cart.ts
import { Product } from '../types'; // We will create this type definition file

export const getCart = (): Product[] => {
    const cart = localStorage.getItem('cart');
    return cart ? JSON.parse(cart) : [];
};

export const addToCart = (product: Product) => {
    const cart = getCart();
    cart.push(product);
    localStorage.setItem('cart', JSON.stringify(cart));
    window.dispatchEvent(new Event('cartUpdated')); // Notify layout to update count
};

export const removeFromCart = (productId: number): Product[] => {
    let cart = getCart();
    cart = cart.filter(p => p.id !== productId);
    localStorage.setItem('cart', JSON.stringify(cart));
    window.dispatchEvent(new Event('cartUpdated'));
    return cart;
};

export const clearCart = () => {
    localStorage.removeItem('cart');
    window.dispatchEvent(new Event('cartUpdated'));
};