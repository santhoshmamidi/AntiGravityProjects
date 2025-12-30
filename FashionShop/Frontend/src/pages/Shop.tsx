import { useEffect, useState } from 'react';
import { type Product, getProducts } from '../services/api';
import { useCart } from '../context/CartContext';

export function Shop() {
    const [products, setProducts] = useState<Product[]>([]);
    const { addToCart } = useCart();

    useEffect(() => {
        getProducts().then(setProducts).catch(console.error);
    }, []);

    return (
        <div className="shop-page container">
            <h1>Shop All Products</h1>
            <div className="product-grid">
                {products.map(product => (
                    <div key={product.id} className="product-card">
                        <div className="product-image-container">
                            <img src={product.imageUrl} alt={product.name} />
                        </div>
                        <div className="product-info">
                            <h3>{product.name}</h3>
                            <p className="category">{product.category}</p>
                            <div className="product-footer">
                                <p className="price">${product.price}</p>
                                <button className="btn btn-secondary" onClick={() => addToCart(product)}>Add to Cart</button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
