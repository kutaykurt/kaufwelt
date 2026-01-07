import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Youtube, Mail, Phone, MapPin } from 'lucide-react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-grid">
                    {/* Shop Info */}
                    <div className="footer-brand">
                        <Link to="/" className="logo">
                            <span className="logo-accent">K</span>aufWelt
                        </Link>
                        <p className="footer-desc">
                            KaufWelt ist dein Ziel für erstklassige Produkte und unschlagbare Preise. Entdecke Qualität, die begeistert.
                        </p>
                        <div className="social-links">
                            <a href="#" aria-label="Facebook"><Facebook size={20} /></a>
                            <a href="#" aria-label="Instagram"><Instagram size={20} /></a>
                            <a href="#" aria-label="Twitter"><Twitter size={20} /></a>
                            <a href="#" aria-label="Youtube"><Youtube size={20} /></a>
                        </div>
                    </div>

                    {/* Navigation */}
                    <div className="footer-links">
                        <h3>Shop</h3>
                        <ul>
                            <li><Link to="/shop">Alle Produkte</Link></li>
                            <li><Link to="/kategorien">Kategorien</Link></li>
                            <li><Link to="/angebote">Hot Deals</Link></li>
                            <li><Link to="/neuheiten">Neuheiten</Link></li>
                        </ul>
                    </div>

                    {/* Support */}
                    <div className="footer-links">
                        <h3>Support</h3>
                        <ul>
                            <li><Link to="/ueber-uns">Über uns</Link></li>
                            <li><Link to="/kontakt">Kontakt</Link></li>
                            <li><Link to="/versand">Versand & Rückgabe</Link></li>
                            <li><Link to="/faq">Häufige Fragen</Link></li>
                        </ul>
                    </div>

                    {/* Rechtliches */}
                    <div className="footer-links">
                        <h3>Rechtliches</h3>
                        <ul>
                            <li><Link to="/datenschutz">Datenschutz</Link></li>
                            <li><Link to="/impressum">Impressum</Link></li>
                            <li><Link to="/agb">AGB</Link></li>
                            <li><Link to="/widerruf">Widerrufsbelehrung</Link></li>
                        </ul>
                    </div>

                    {/* Kontakt */}
                    <div className="footer-contact">
                        <h3>Kontakt</h3>
                        <ul>
                            <li className="flex">
                                <MapPin size={18} />
                                <span>Musterstraße 123, 12345 Berlin</span>
                            </li>
                            <li className="flex">
                                <Phone size={18} />
                                <span>+49 (0) 30 123 456 78</span>
                            </li>
                            <li className="flex">
                                <Mail size={18} />
                                <span>info@kaufwelt.de</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="footer-bottom flex-between">
                    <p>&copy; {new Date().getFullYear()} KaufWelt Plattform. Alle Rechte vorbehalten.</p>
                    <div className="payment-methods">
                        {/* Icons placeholders */}
                        <span>PayPal</span> | <span>Visa</span> | <span>Mastercard</span> | <span>Klarna</span>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
