import { Link } from 'react-router-dom';
import { ShoppingCart, Heart, Star, Eye } from 'lucide-react';
import { useDispatch } from 'react-redux';
import { addToCart } from '../../features/cart/cartSlice';
import './ProductCard.css';

const ProductCard = ({ product }) => {
    const dispatch = useDispatch();
    const {
        id,
        title,
        price,
        thumbnail,
        category,
        rating,
        discountPercentage
    } = product;

    const handleAddToCart = (e) => {
        e.preventDefault();
        dispatch(addToCart({ id, title, price, thumbnail, quantity: 1 }));
    };

    return (
        <div className="product-card hover-lift">
            <Link to={`/produkt/${id}`} className="product-image-container">
                <img src={thumbnail} alt={title} className="product-image" loading="lazy" />
                {discountPercentage > 0 && (
                    <span className="product-badge">-{Math.round(discountPercentage)}%</span>
                )}
                <div className="product-actions">
                    <button className="icon-btn-sm" aria-label="Zur Wunschliste hinzufügen">
                        <Heart size={18} />
                    </button>
                    <button className="icon-btn-sm" aria-label="Schnellansicht">
                        <Eye size={18} />
                    </button>
                </div>
            </Link>

            <div className="product-info">
                <div className="product-meta flex-between">
                    <span className="product-category">{category}</span>
                    <div className="product-rating flex">
                        <Star size={14} fill="currentColor" className="star-icon" />
                        <span>{rating}</span>
                    </div>
                </div>

                <Link to={`/produkt/${id}`}>
                    <h3 className="product-title">{title}</h3>
                </Link>

                <div className="product-footer flex-between">
                    <div className="product-price">
                        <span className="price-current">{price.toLocaleString('de-DE', { style: 'currency', currency: 'EUR' })}</span>
                    </div>
                    <button
                        className="btn-add-cart"
                        onClick={handleAddToCart}
                        aria-label="In den Warenkorb"
                    >
                        <ShoppingCart size={18} />
                        <span>Kaufen</span>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
