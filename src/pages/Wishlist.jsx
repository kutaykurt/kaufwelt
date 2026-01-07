import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, ArrowLeft } from 'lucide-react';
import './Wishlist.css';

const Wishlist = () => {
    // Demo state - usually persistent in redux
    const wishlistItems = [];

    return (
        <div className="wishlist-page container section">
            <h1 className="mb-8">Meine Wunschliste</h1>

            {wishlistItems.length === 0 ? (
                <div className="empty-wishlist text-center py-16">
                    <div className="icon-wrapper mb-6">
                        <Heart size={80} className="text-muted opacity-20" />
                    </div>
                    <h2>Keine Favoriten gespeichert</h2>
                    <p className="text-muted mb-8">Speichern Sie Ihre Lieblingsprodukte, um sie später einfacher wiederzufinden.</p>
                    <Link to="/shop" className="btn btn-primary">
                        Jetzt Produkte entdecken
                    </Link>
                </div>
            ) : (
                <div className="products-grid grid">
                    {/* Wishlist item cards */}
                </div>
            )}
        </div>
    );
};

export default Wishlist;
