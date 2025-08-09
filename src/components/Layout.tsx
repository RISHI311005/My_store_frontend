// src/components/Layout.tsx
import { useState, useEffect } from 'react';
import { Link, Outlet, useNavigate } from 'react-router-dom';
import { FiMenu, FiX, FiShoppingCart, FiUser } from 'react-icons/fi';
import { getCart } from '../utils/cart'; // We will create this helper file

export default function Layout() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [cartCount, setCartCount] = useState(0);
    const token = localStorage.getItem('token');
    const navigate = useNavigate();

    useEffect(() => {
        setCartCount(getCart().length);
        // Listen for custom cart update event
        window.addEventListener('cartUpdated', () => {
            setCartCount(getCart().length);
        });
        return () => window.removeEventListener('cartUpdated', () => {});
    }, []);

    const handleLogout = () => {
        localStorage.removeItem('token');
        navigate('/');
        window.location.reload();
    };

    return (
        <div className="font-sans">
            <header className="bg-white shadow-md sticky top-0 z-40">
                <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
                    <Link to="/" className="text-2xl font-bold text-gray-800">VOGUE</Link>
                    
                    <div className="hidden md:flex items-center space-x-6">
                        <Link to="/" className="text-gray-600 hover:text-gray-900">Shop</Link>
                        {token && <Link to="/my-orders" className="text-gray-600 hover:text-gray-900">My Orders</Link>}
                    </div>

                    <div className="hidden md:flex items-center space-x-5">
                        <Link to="/cart" className="relative text-gray-600 hover:text-gray-900">
                            <FiShoppingCart size={22} />
                            {cartCount > 0 && <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">{cartCount}</span>}
                        </Link>
                        {token ? (
                            <button onClick={handleLogout} className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600">Logout</button>
                        ) : (
                            <Link to="/login" className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">Login</Link>
                        )}
                    </div>
                    
                    <div className="md:hidden">
                        {/* Mobile menu can be enhanced similarly */}
                        <button onClick={() => setIsMenuOpen(!isMenuOpen)}>
                            {isMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
                        </button>
                    </div>
                </nav>
            </header>
            <main>
                <Outlet /> {/* Pages will be rendered here */}
            </main>
            <footer className="bg-gray-800 text-white py-12 mt-auto">
                <div className="container mx-auto text-center">
                    <p>&copy; {new Date().getFullYear()} Vogue. All Rights Reserved.</p>
                </div>
            </footer>
        </div>
    );
}