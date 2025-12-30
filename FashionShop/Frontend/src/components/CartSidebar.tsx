import { X, Minus, Plus, Trash2 } from 'lucide-react';
import { useCart } from '../context/CartContext';

export function CartSidebar() {
    const { isCartOpen, toggleCart, items, updateQuantity, removeFromCart, cartTotal } = useCart();

    if (!isCartOpen) return null;

    return (
        <div className="cart-sidebar-overlay" onClick={toggleCart}>
            <div className="cart-sidebar" onClick={e => e.stopPropagation()}>
                <div className="cart-header">
                    <h2>Your Cart</h2>
                    <button onClick={toggleCart} className="icon-btn"><X size={24} /></button>
                </div>

                <div className="cart-items">
                    {items.length === 0 ? (
                        <p className="empty-cart">Your cart is empty</p>
                    ) : (
                        items.map(item => (
                            <div key={item.id} className="cart-item">
                                <img src={item.imageUrl} alt={item.name} className="cart-item-image" />
                                <div className="cart-item-details">
                                    <h4>{item.name}</h4>
                                    <p>${item.price}</p>
                                    <div className="quantity-controls">
                                        <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="qty-btn" disabled={item.quantity <= 1}><Minus size={16} /></button>
                                        <span>{item.quantity}</span>
                                        <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="qty-btn"><Plus size={16} /></button>
                                    </div>
                                </div>
                                <button onClick={() => removeFromCart(item.id)} className="remove-btn"><Trash2 size={20} /></button>
                            </div>
                        ))
                    )}
                </div>

                <div className="cart-footer">
                    <div className="cart-total">
                        <span>Total:</span>
                        <span>${cartTotal.toFixed(2)}</span>
                    </div>
                    <button className="btn btn-primary checkout-btn" disabled={items.length === 0}>Checkout</button>
                </div>
            </div>
        </div>
    );
}
