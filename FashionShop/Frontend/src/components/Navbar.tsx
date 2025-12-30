import { ShoppingBag, User } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export function Navbar() {
    const { toggleCart, cartCount } = useCart();

    return (
        <nav className="navbar">
            <div className="container navbar-content">
                <Link to="/" className="logo">FashionShop</Link>
                <div className="nav-links">
                    <Link to="/">Home</Link>
                    <Link to="/shop">Shop</Link>
                </div>
                <div className="nav-actions">
                    <button className="icon-btn" aria-label="User Account"><User size={24} /></button>
                    <button className="icon-btn" onClick={toggleCart} aria-label="Shopping Cart">
                        <div className="cart-icon-wrapper">
                            <ShoppingBag size={24} />
                            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
                        </div>
                    </button>
                </div>
            </div>
        </nav>
    );
}
