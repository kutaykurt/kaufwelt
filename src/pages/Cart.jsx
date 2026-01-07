import { useSelector, useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import {
    Trash2,
    Plus,
    Minus,
    ShoppingBag,
    ArrowRight,
    ArrowLeft,
    Info
} from 'lucide-react';
import {
    selectCartItems,
    selectCartTotal,
    removeFromCart,
    updateQuantity,
    clearCart
} from '../features/cart/cartSlice';
import './Cart.css';

const Cart = () => {
    const cartItems = useSelector(selectCartItems);
    const total = useSelector(selectCartTotal);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleUpdateQuantity = (id, q) => {
        dispatch(updateQuantity({ id, quantity: q }));
    };

    const handleRemove = (id) => {
        dispatch(removeFromCart(id));
    };

    if (cartItems.length === 0) {
        return (
            <div className="container section empty-cart text-center">
                <div className="empty-cart-icon">
                    <ShoppingBag size={80} />
                </div>
                <h1>Ihr Warenkorb ist leer</h1>
                <p>Es sieht so aus, als hätten Sie noch keine Produkte hinzugefügt.</p>
                <Link to="/shop" className="btn btn-primary btn-lg">
                    Jetzt Produkte entdecken
                </Link>
            </div>
        );
    }

    return (
        <div className="cart-page container section">
            <h1 className="page-title">Ihr Warenkorb</h1>

            <div className="cart-grid">
                <div className="cart-items">
                    <div className="cart-header grid">
                        <span>Produkt</span>
                        <span>Preis</span>
                        <span>Menge</span>
                        <span>Gesamt</span>
                        <span></span>
                    </div>

                    {cartItems.map((item) => (
                        <div key={item.id} className="cart-item grid">
                            <div className="item-info flex">
                                <div className="item-img">
                                    <img src={item.thumbnail} alt={item.title} />
                                </div>
                                <div>
                                    <Link to={`/produkt/${item.id}`} className="item-title">{item.title}</Link>
                                    <p className="item-meta">Standard Lieferung</p>
                                </div>
                            </div>

                            <div className="item-price">
                                {item.price.toLocaleString('de-DE', { style: 'currency', currency: 'EUR' })}
                            </div>

                            <div className="item-quantity">
                                <div className="quantity-selector">
                                    <button onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)}>
                                        <Minus size={14} />
                                    </button>
                                    <span>{item.quantity}</span>
                                    <button onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}>
                                        <Plus size={14} />
                                    </button>
                                </div>
                            </div>

                            <div className="item-total">
                                {(item.price * item.quantity).toLocaleString('de-DE', { style: 'currency', currency: 'EUR' })}
                            </div>

                            <div className="item-actions">
                                <button className="remove-btn" onClick={() => handleRemove(item.id)} aria-label="Entfernen">
                                    <Trash2 size={20} />
                                </button>
                            </div>
                        </div>
                    ))}

                    <div className="cart-footer flex-between">
                        <Link to="/shop" className="btn btn-outline flex">
                            <ArrowLeft size={18} /> Weiter einkaufen
                        </Link>
                        <button
                            className="text-primary font-bold"
                            onClick={() => dispatch(clearCart())}
                        >
                            Warenkorb leeren
                        </button>
                    </div>
                </div>

                <aside className="cart-summary">
                    <div className="summary-card">
                        <h3>Zusammenfassung</h3>

                        <div className="summary-row flex-between">
                            <span>Zwischensumme</span>
                            <span>{total.toLocaleString('de-DE', { style: 'currency', currency: 'EUR' })}</span>
                        </div>

                        <div className="summary-row flex-between">
                            <span>Versandkosten</span>
                            <span className="text-success">Kostenlos</span>
                        </div>

                        <div className="summary-row flex-between tax-row">
                            <span>MwSt. (19%)</span>
                            <span>{(total * 0.19).toLocaleString('de-DE', { style: 'currency', currency: 'EUR' })}</span>
                        </div>

                        <div className="summary-total flex-between">
                            <span>Gesamtsumme</span>
                            <span>{total.toLocaleString('de-DE', { style: 'currency', currency: 'EUR' })}</span>
                        </div>

                        <div className="promo-code">
                            <input type="text" placeholder="Gutscheincode" />
                            <button className="btn btn-outline">Anwenden</button>
                        </div>

                        <button className="btn btn-primary btn-checkout" onClick={() => navigate('/checkout')}>
                            Zur Kasse gehen <ArrowRight size={20} />
                        </button>

                        <div className="summary-extra flex">
                            <Info size={16} />
                            <p>Sichere Bezahlung garantiert (SSL)</p>
                        </div>
                    </div>
                </aside>
            </div>
        </div>
    );
};

export default Cart;
