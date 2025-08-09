// src/pages/OrdersPage.tsx
import { useState, useEffect } from 'react';
import axios from 'axios';
import { Product } from '../types';

const API_URL = 'http://localhost:8000';

type Order = {
    id: number;
    total_price: number;
    status: string;
    products: Product[];
};

export default function OrdersPage() {
    const [orders, setOrders] = useState<Order[]>([]);
    const [loading, setLoading] = useState(true);
    const token = localStorage.getItem('token');

    useEffect(() => {
        if (token) {
            axios.get(`${API_URL}/orders/me`, {
                headers: { Authorization: `Bearer ${token}` }
            })
            .then(response => {
                setOrders(response.data);
                setLoading(false);
            })
            .catch(error => {
                console.error("Failed to fetch orders:", error);
                setLoading(false);
            });
        } else {
            setLoading(false);
        }
    }, [token]);

    const handleCancelOrder = async (orderId: number) => {
        if (!token) return;
        if (!window.confirm("Are you sure you want to cancel this order?")) return;

        try {
            const response = await axios.put(`${API_URL}/orders/${orderId}/cancel`, {}, {
                headers: { Authorization: `Bearer ${token}` }
            });
            // Update the specific order in the state
            setOrders(orders.map(o => o.id === orderId ? response.data : o));
            alert("Order cancelled successfully.");
        } catch (error) {
            alert("Failed to cancel order.");
        }
    };


    if (loading) return <div className="text-center py-10">Loading your orders...</div>;
    if (!token) return <div className="text-center py-10">Please log in to see your orders.</div>;

    return (
        <div className="container mx-auto px-6 py-12">
            <h1 className="text-3xl font-bold text-center mb-8">My Orders</h1>
            {orders.length === 0 ? (
                <p className="text-center text-gray-500">You have no past orders.</p>
            ) : (
                <div className="space-y-6">
                    {orders.map(order => (
                        <div key={order.id} className="bg-white p-6 rounded-lg shadow-md">
                            <div className="flex justify-between items-start">
                                <div>
                                    <h2 className="text-xl font-bold">Order #{order.id}</h2>
                                    <p className="text-gray-600">Total: ${order.total_price.toFixed(2)}</p>
                                </div>
                                <div className="text-right">
                                    <span className={`px-3 py-1 text-sm font-semibold rounded-full ${
                                        order.status === 'Cancelled' ? 'bg-red-200 text-red-800' : 'bg-green-200 text-green-800'
                                    }`}>
                                        {order.status}
                                    </span>
                                    {order.status === 'Pending' && (
                                        <button onClick={() => handleCancelOrder(order.id)} className="ml-4 text-sm text-red-600 hover:underline">
                                            Cancel
                                        </button>
                                    )}
                                </div>
                            </div>
                            <div className="mt-4 border-t pt-4">
                                <h3 className="font-semibold mb-2">Items:</h3>
                                <ul className="list-disc list-inside">
                                    {order.products.map(p => <li key={p.id}>{p.name}</li>)}
                                </ul>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}