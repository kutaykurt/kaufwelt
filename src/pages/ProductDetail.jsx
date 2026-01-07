import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import {
    Star,
    ShoppingCart,
    Heart,
    Truck,
    ShieldCheck,
    RotateCcw,
    Plus,
    Minus,
    ArrowLeft,
    Share2
} from 'lucide-react';
import { useGetProductQuery, useGetProductsQuery } from '../api/shopApi';
import { addToCart } from '../features/cart/cartSlice';
import ProductCard from '../components/ui/ProductCard';
import Skeleton from '../components/ui/Skeleton';
import './ProductDetail.css';

const ProductDetail = () => {
    const { id } = useParams();
    const dispatch = useDispatch();
    const [quantity, setQuantity] = useState(1);
    const [activeImg, setActiveImg] = useState(0);

    const { data: product, isLoading, error } = useGetProductQuery(id);
    const { data: relatedProducts } = useGetProductsQuery({
        category: product?.category,
        limit: 4
    }, { skip: !product });

    useEffect(() => {
        window.scrollTo(0, 0);
        setQuantity(1);
        setActiveImg(0);
    }, [id]);

    const handleAddToCart = () => {
        if (product) {
            dispatch(addToCart({
                id: product.id,
                title: product.title,
                price: product.price,
                thumbnail: product.thumbnail,
                quantity: quantity
            }));
        }
    };

    if (isLoading) return <ProductDetailSkeleton />;
    if (error) return <div className="container section text-center"><h2>Produkt nicht gefunden.</h2><Link to="/shop" className="btn btn-primary">Zurück zum Shop</Link></div>;
    if (!product) return null;

    return (
        <div className="product-detail-page container section">
            <Link to="/shop" className="back-link flex">
                <ArrowLeft size={18} /> Zurück zum Shop
            </Link>

            <div className="product-main-grid">
                {/* Gallery */}
                <div className="product-gallery">
                    <div className="main-image-container">
                        <img src={product.images[activeImg]} alt={product.title} className="main-image" />
                    </div>
                    <div className="thumbnail-grid">
                        {product.images.map((img, idx) => (
                            <button
                                key={idx}
                                className={`thumb-btn ${activeImg === idx ? 'active' : ''}`}
                                onClick={() => setActiveImg(idx)}
                            >
                                <img src={img} alt={`${product.title} ${idx + 1}`} />
                            </button>
                        ))}
                    </div>
                </div>

                {/* Info */}
                <div className="product-details">
                    <div className="product-header">
                        <span className="product-category">{product.category}</span>
                        <h1 className="product-title">{product.title}</h1>
                        <div className="product-rating-meta flex">
                            <div className="stars flex">
                                {[...Array(5)].map((_, i) => (
                                    <Star key={i} size={16} fill={i < Math.floor(product.rating) ? 'currentColor' : 'none'} className={i < Math.floor(product.rating) ? 'star-icon' : ''} />
                                ))}
                            </div>
                            <span className="text-muted">({product.rating} Bewertung)</span>
                            <span className="stock-status in-stock">Vorrätig</span>
                        </div>
                    </div>

                    <div className="product-price-section">
                        <div className="price-box">
                            <span className="current-price">{product.price.toLocaleString('de-DE', { style: 'currency', currency: 'EUR' })}</span>
                            {product.discountPercentage > 0 && (
                                <span className="old-price">
                                    {((product.price * 100) / (100 - product.discountPercentage)).toLocaleString('de-DE', { style: 'currency', currency: 'EUR' })}
                                </span>
                            )}
                        </div>
                        <p className="tax-notice">Inkl. MwSt., zzgl. Versandkosten</p>
                    </div>

                    <p className="product-description">{product.description}</p>

                    <div className="product-actions-area">
                        <div className="quantity-selector">
                            <button onClick={() => setQuantity(q => Math.max(1, q - 1))} aria-label="Weniger">
                                <Minus size={18} />
                            </button>
                            <span>{quantity}</span>
                            <button onClick={() => setQuantity(q => q + 1)} aria-label="Mehr">
                                <Plus size={18} />
                            </button>
                        </div>

                        <button className="btn btn-primary btn-add-full" onClick={handleAddToCart}>
                            <ShoppingCart size={20} /> In den Warenkorb
                        </button>

                        <button className="btn btn-outline btn-icon-only" aria-label="Auf die Wunschliste">
                            <Heart size={20} />
                        </button>
                    </div>

                    <div className="product-extra-info">
                        <div className="info-item flex">
                            <Truck size={20} />
                            <div>
                                <strong>Schneller Versand</strong>
                                <p>Lieferung in 2-3 Werktagen</p>
                            </div>
                        </div>
                        <div className="info-item flex">
                            <RotateCcw size={20} />
                            <div>
                                <strong>30 Tage Rückgaberecht</strong>
                                <p>Kostenlose Rücksendung</p>
                            </div>
                        </div>
                        <div className="info-item flex">
                            <ShieldCheck size={20} />
                            <div>
                                <strong>Sichere Bezahlung</strong>
                                <p>SSL-verschlüsselt</p>
                            </div>
                        </div>
                    </div>

                    <div className="share-section flex">
                        <span>Teilen:</span>
                        <button className="icon-btn"><Share2 size={18} /></button>
                    </div>
                </div>
            </div>

            {/* Tabs / Detailed Description */}
            <section className="product-info-tabs">
                <div className="tabs-header">
                    <button className="tab-btn active">Beschreibung</button>
                    <button className="tab-btn">Spezifikationen</button>
                    <button className="tab-btn">Bewertungen</button>
                </div>
                <div className="tab-content">
                    <h3>Über dieses Produkt</h3>
                    <p>{product.description} Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
                    <ul className="spec-list">
                        <li><strong>Marke:</strong> {product.brand || 'Premium Brand'}</li>
                        <li><strong>Gewicht:</strong> 0.5 kg</li>
                        <li><strong>Abmessungen:</strong> 20 x 15 x 10 cm</li>
                        <li><strong>Material:</strong> Hochwertiger Kunststoff & Metall</li>
                    </ul>
                </div>
            </section>

            {/* Related Products */}
            <section className="related-products section">
                <h2>Ähnliche Produkte</h2>
                <div className="products-grid grid">
                    {relatedProducts?.products?.filter(p => p.id !== product.id).slice(0, 4).map(p => (
                        <ProductCard key={p.id} product={p} />
                    ))}
                </div>
            </section>
        </div>
    );
};

const ProductDetailSkeleton = () => (
    <div className="product-detail-page container section">
        <Skeleton width="150px" height="20px" style={{ marginBottom: '2rem' }} />
        <div className="product-main-grid">
            <div className="product-gallery">
                <Skeleton height="500px" style={{ marginBottom: '1rem' }} />
                <div className="thumbnail-grid flex" style={{ gap: '1rem' }}>
                    {[...Array(4)].map((_, i) => <Skeleton key={i} width="80px" height="80px" />)}
                </div>
            </div>
            <div className="product-details">
                <Skeleton width="30%" height="15px" style={{ marginBottom: '1rem' }} />
                <Skeleton width="80%" height="40px" style={{ marginBottom: '1.5rem' }} />
                <Skeleton width="40%" height="20px" style={{ marginBottom: '2rem' }} />
                <Skeleton width="100%" height="100px" style={{ marginBottom: '2.5rem' }} />
                <div className="flex" style={{ gap: '1rem', marginBottom: '2.5rem' }}>
                    <Skeleton width="120px" height="50px" />
                    <Skeleton width="200px" height="50px" />
                </div>
                <div className="grid" style={{ gap: '1rem' }}>
                    {[...Array(3)].map((_, i) => <Skeleton key={i} height="60px" />)}
                </div>
            </div>
        </div>
    </div>
);

export default ProductDetail;
