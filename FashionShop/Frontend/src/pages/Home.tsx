import { useEffect, useState } from 'react';
import { type Product, getProducts } from '../services/api';
import { Link } from 'react-router-dom';

export function Home() {
    const [products, setProducts] = useState<Product[]>([]);

    useEffect(() => {
        getProducts().then(setProducts).catch(console.error);
    }, []);

    return (
        <div className="home-page">
            <header className="hero">
                <div className="container hero-content">
                    <h1>Summer Collection 2025</h1>
                    <p>Discover the latest trends in fashion. Elevate your style with our premium selection.</p>
                    <Link to="/shop" className="btn btn-primary">Shop Now</Link>
                </div>
            </header>

            <section className="featured container">
                <h2>Featured Products</h2>
                <div className="product-grid">
                    {products.slice(0, 4).map(product => (
                        <div key={product.id} className="product-card">
                            <div className="product-image-container">
                                <img src={product.imageUrl} alt={product.name} />
                            </div>
                            <div className="product-info">
                                <h3>{product.name}</h3>
                                <p className="category">{product.category}</p>
                                <div className="product-footer">
                                    <p className="price">${product.price}</p>
                                    <button className="btn btn-secondary">Add</button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}
