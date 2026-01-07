import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import {
    CheckCircle,
    CreditCard,
    Truck,
    MapPin,
    ArrowRight,
    ArrowLeft,
    ShoppingBag
} from 'lucide-react';
import { selectCartItems, selectCartTotal, clearCart } from '../features/cart/cartSlice';
import './Checkout.css';

const Checkout = () => {
    const [step, setStep] = useState(1);
    const cartItems = useSelector(selectCartItems);
    const total = useSelector(selectCartTotal);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        email: '',
        firstName: '',
        lastName: '',
        address: '',
        city: '',
        zip: '',
        paymentMethod: 'card'
    });

    const handleInputChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const nextStep = () => setStep(step + 1);
    const prevStep = () => setStep(step - 1);

    const handleFinish = () => {
        dispatch(clearCart());
        setStep(4);
    };

    if (cartItems.length === 0 && step < 4) {
        return (
            <div className="container section text-center">
                <h2>Ihr Warenkorb ist leer</h2>
                <Link to="/shop" className="btn btn-primary mt-4">Zum Shop</Link>
            </div>
        );
    }

    return (
        <div className="checkout-page container section">
            <div className="checkout-progress flex-between">
                {[1, 2, 3].map((s) => (
                    <div key={s} className={`step-indicator ${step >= s ? 'active' : ''} ${step > s ? 'completed' : ''}`}>
                        <div className="step-number">{step > s ? <CheckCircle size={18} /> : s}</div>
                        <span className="step-label">
                            {s === 1 ? 'Versand' : s === 2 ? 'Zahlung' : 'Review'}
                        </span>
                    </div>
                ))}
            </div>

            <div className="checkout-layout">
                <div className="checkout-main">
                    {step === 1 && (
                        <div className="checkout-step card">
                            <div className="flex align-center gap-2 mb-6">
                                <MapPin className="text-primary" />
                                <h2>Versandinformationen</h2>
                            </div>
                            <form className="grid checkout-form">
                                <div className="form-group span-2">
                                    <label>E-Mail Adresse</label>
                                    <input type="email" name="email" value={formData.email} onChange={handleInputChange} required />
                                </div>
                                <div className="form-group">
                                    <label>Vorname</label>
                                    <input type="text" name="firstName" value={formData.firstName} onChange={handleInputChange} required />
                                </div>
                                <div className="form-group">
                                    <label>Nachname</label>
                                    <input type="text" name="lastName" value={formData.lastName} onChange={handleInputChange} required />
                                </div>
                                <div className="form-group span-2">
                                    <label>Adresse</label>
                                    <input type="text" name="address" value={formData.address} onChange={handleInputChange} required />
                                </div>
                                <div className="form-group">
                                    <label>Stadt</label>
                                    <input type="text" name="city" value={formData.city} onChange={handleInputChange} required />
                                </div>
                                <div className="form-group">
                                    <label>PLZ</label>
                                    <input type="text" name="zip" value={formData.zip} onChange={handleInputChange} required />
                                </div>
                            </form>
                            <div className="step-actions flex-between mt-8">
                                <Link to="/warenkorb" className="btn btn-outline flex"><ArrowLeft size={18} /> Warenkorb</Link>
                                <button className="btn btn-primary flex" onClick={nextStep}>Weiter <ArrowRight size={18} /></button>
                            </div>
                        </div>
                    )}

                    {step === 2 && (
                        <div className="checkout-step card">
                            <div className="flex align-center gap-2 mb-6">
                                <CreditCard className="text-primary" />
                                <h2>Zahlungsart</h2>
                            </div>
                            <div className="payment-options grid">
                                <label className={`payment-card ${formData.paymentMethod === 'card' ? 'active' : ''}`}>
                                    <input type="radio" name="paymentMethod" value="card" checked={formData.paymentMethod === 'card'} onChange={handleInputChange} />
                                    <div className="payment-info">
                                        <strong>Kreditkarte</strong>
                                        <p>Visa, Mastercard, AMEX</p>
                                    </div>
                                </label>
                                <label className={`payment-card ${formData.paymentMethod === 'paypal' ? 'active' : ''}`}>
                                    <input type="radio" name="paymentMethod" value="paypal" checked={formData.paymentMethod === 'paypal'} onChange={handleInputChange} />
                                    <div className="payment-info">
                                        <strong>PayPal</strong>
                                        <p>Einfach und sicher</p>
                                    </div>
                                </label>
                                <label className={`payment-card ${formData.paymentMethod === 'klarna' ? 'active' : ''}`}>
                                    <input type="radio" name="paymentMethod" value="klarna" checked={formData.paymentMethod === 'klarna'} onChange={handleInputChange} />
                                    <div className="payment-info">
                                        <strong>Klarna</strong>
                                        <p>Rechnung oder Ratenkauf</p>
                                    </div>
                                </label>
                            </div>

                            <div className="payment-details mt-8">
                                {formData.paymentMethod === 'card' && (
                                    <div className="grid checkout-form">
                                        <div className="form-group span-2">
                                            <label>Kartennummer</label>
                                            <input type="text" placeholder="**** **** **** ****" />
                                        </div>
                                        <div className="form-group">
                                            <label>Ablaufdatum</label>
                                            <input type="text" placeholder="MM/YY" />
                                        </div>
                                        <div className="form-group">
                                            <label>CVC</label>
                                            <input type="text" placeholder="***" />
                                        </div>
                                    </div>
                                )}
                            </div>

                            <div className="step-actions flex-between mt-8">
                                <button className="btn btn-outline flex" onClick={prevStep}><ArrowLeft size={18} /> Zurück</button>
                                <button className="btn btn-primary flex" onClick={nextStep}>Zum Review <ArrowRight size={18} /></button>
                            </div>
                        </div>
                    )}

                    {step === 3 && (
                        <div className="checkout-step card">
                            <h2>Bestellübersicht</h2>
                            <p className="mb-6">Bitte überprüfen Sie Ihre Angaben vor dem Abschluss.</p>

                            <div className="review-section grid">
                                <div className="review-box">
                                    <div className="flex-between mb-2">
                                        <strong>Versandadresse</strong>
                                        <button className="text-primary text-xs" onClick={() => setStep(1)}>Ändern</button>
                                    </div>
                                    <p>{formData.firstName} {formData.lastName}</p>
                                    <p>{formData.address}</p>
                                    <p>{formData.zip} {formData.city}</p>
                                    <p>{formData.email}</p>
                                </div>
                                <div className="review-box">
                                    <div className="flex-between mb-2">
                                        <strong>Zahlung</strong>
                                        <button className="text-primary text-xs" onClick={() => setStep(2)}>Ändern</button>
                                    </div>
                                    <p>Methode: {formData.paymentMethod.toUpperCase()}</p>
                                    <p>Status: Demo Modus</p>
                                </div>
                            </div>

                            <div className="step-actions flex-between mt-12">
                                <button className="btn btn-outline flex" onClick={prevStep}><ArrowLeft size={18} /> Zurück</button>
                                <button className="btn btn-primary btn-lg flex" onClick={handleFinish}>
                                    Jetzt zahlungspflichtig bestellen
                                </button>
                            </div>
                        </div>
                    )}

                    {step === 4 && (
                        <div className="checkout-success text-center">
                            <div className="success-icon">
                                <CheckCircle size={100} className="text-success" />
                            </div>
                            <h1>Vielen Dank für Ihre Bestellung!</h1>
                            <p>Ihre Bestellung wurde erfolgreich aufgenommen. Eine Bestätigungsmail ist auf dem Weg zu Ihnen.</p>
                            <p className="order-number">Bestellnummer: #ESH-{Math.floor(Math.random() * 999999)}</p>
                            <Link to="/shop" className="btn btn-primary mt-8">Zurück zum Shop</Link>
                        </div>
                    )}
                </div>

                {step < 4 && (
                    <aside className="checkout-sidebar">
                        <div className="card summary-card">
                            <h3>Bestellung</h3>
                            <div className="summary-items">
                                {cartItems.map(item => (
                                    <div key={item.id} className="summary-item flex">
                                        <img src={item.thumbnail} alt={item.title} />
                                        <div className="flex-grow">
                                            <strong>{item.title}</strong>
                                            <div className="flex-between">
                                                <span>{item.quantity}x</span>
                                                <span>{(item.price * item.quantity).toLocaleString('de-DE', { style: 'currency', currency: 'EUR' })}</span>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <div className="summary-totals">
                                <div className="flex-between mt-4">
                                    <span>Zwischensumme</span>
                                    <span>{total.toLocaleString('de-DE', { style: 'currency', currency: 'EUR' })}</span>
                                </div>
                                <div className="flex-between mt-2">
                                    <span>Versand</span>
                                    <span className="text-success">Gratis</span>
                                </div>
                                <div className="flex-between total-row mt-6">
                                    <span>Gesamt</span>
                                    <span>{total.toLocaleString('de-DE', { style: 'currency', currency: 'EUR' })}</span>
                                </div>
                            </div>
                        </div>
                    </aside>
                )}
            </div>
        </div>
    );
};

export default Checkout;
