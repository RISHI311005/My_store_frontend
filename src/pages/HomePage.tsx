// src/pages/HomePage.tsx
import { useState, useEffect } from 'react';
import axios from 'axios';
import { Product } from '../types';
import { addToCart } from '../utils/cart';

const API_URL = 'http://localhost:8000';

export default function HomePage() {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        axios.get(`${API_URL}/products/`)
            .then(response => {
                setProducts(response.data);
                setLoading(false);
            })
            .catch(error => {
                console.error("Failed to fetch products:", error);
                setLoading(false);
            });
    }, []);

    const handleAddToCart = (product: Product) => {
        addToCart(product);
        alert(`${product.name} added to cart!`);
    };

    if (loading) return <div className="text-center py-10">Loading...</div>;

    return (
        <div>
            {/* Hero Section */}
            <section className="bg-cover bg-center h-[60vh] text-white flex items-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=2070')" }}>
                <div className="container mx-auto px-6 text-center">
                    <h1 className="text-4xl md:text-6xl font-bold drop-shadow-lg">New Season Arrivals</h1>
                </div>
            </section>

            {/* Products Section */}
            <section className="py-16">
                <div className="container mx-auto px-6">
                    <h2 className="text-3xl font-bold text-center mb-10">Featured Products</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                        {products.map((product) => (
                            <div key={product.id} className="bg-white rounded-lg shadow-lg overflow-hidden flex flex-col">
                                <img src={product.image_url} alt={product.name} className="w-full h-64 object-cover" />
                                <div className="p-6 flex-grow flex flex-col">
                                    <h3 className="text-lg font-semibold text-gray-800">{product.name}</h3>
                                    <p className="text-gray-500 mt-1">{product.category}</p>
                                    <p className="text-xl font-bold text-gray-900 mt-2 flex-grow">${product.price.toFixed(2)}</p>
                                    <button onClick={() => handleAddToCart(product)} className="mt-4 w-full bg-gray-800 text-white py-2 rounded hover:bg-gray-900 transition-colors">
                                        Add to Cart
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}