// src/pages/CartPage.tsx
import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { getCart, removeFromCart, clearCart } from '../utils/cart';
import { Product } from '../types';

const API_URL = 'http://localhost:8000';

export default function CartPage() {
    const [cartItems, setCartItems] = useState<Product[]>([]);
    const navigate = useNavigate();
    const token = localStorage.getItem('token');

    useEffect(() => {
        setCartItems(getCart());
    }, []);

    const handleRemove = (productId: number) => {
        setCartItems(removeFromCart(productId));
    };

    const handlePlaceOrder = async () => {
        if (!token) {
            alert("Please log in to place an order.");
            navigate('/login');
            return;
        }

        const product_ids = cartItems.map(item => item.id);
        
        try {
            await axios.post(`${API_URL}/orders/`, { product_ids }, {
                headers: { Authorization: `Bearer ${token}` }
            });
            alert("Order placed successfully!");
            clearCart();
            navigate('/my-orders');
        } catch (error) {
            console.error("Failed to place order:", error);
            alert("Failed to place order. Please try again.");
        }
    };

    const totalPrice = cartItems.reduce((sum, item) => sum + item.price, 0);

    return (
        <div className="container mx-auto px-6 py-12">
            <h1 className="text-3xl font-bold text-center mb-8">Your Shopping Cart</h1>
            {cartItems.length === 0 ? (
                <p className="text-center text-gray-500">Your cart is empty. <Link to="/" className="text-blue-600 hover:underline">Go shopping!</Link></p>
            ) : (
                <div>
                    {cartItems.map(item => (
                        <div key={item.id} className="flex items-center justify-between border-b py-4">
                            <div className="flex items-center">
                                <img src={item.image_url} alt={item.name} className="w-20 h-20 object-cover rounded mr-4" />
                                <div>
                                    <h2 className="font-semibold">{item.name}</h2>
                                    <p className="text-gray-600">${item.price.toFixed(2)}</p>
                                </div>
                            </div>
                            <button onClick={() => handleRemove(item.id)} className="text-red-500 hover:text-red-700 font-semibold">Remove</button>
                        </div>
                    ))}
                    <div className="mt-8 text-right">
                        <h2 className="text-2xl font-bold">Total: ${totalPrice.toFixed(2)}</h2>
                        <button onClick={handlePlaceOrder} className="mt-4 px-8 py-3 bg-green-600 text-white font-bold rounded-lg hover:bg-green-700">
                            Place Order
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}