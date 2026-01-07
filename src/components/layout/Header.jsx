import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import {
    ShoppingBag,
    Search,
    Sun,
    Moon,
    User,
    Menu,
    X,
    Heart,
    ChevronDown
} from 'lucide-react';
import { useTheme } from '../../hooks/useTheme';
import { selectCartCount } from '../../features/cart/cartSlice';
import { useSearchProductsQuery, useGetCategoriesQuery } from '../../api/shopApi';
import './Header.css';

const Header = () => {
    const { isDark, toggle } = useTheme();
    const cartCount = useSelector(selectCartCount);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [showSearch, setShowSearch] = useState(false);
    const [showCatDropdown, setShowCatDropdown] = useState(false);
    const navigate = useNavigate();

    const { data: catData } = useGetCategoriesQuery();

    const { data: searchResults } = useSearchProductsQuery(searchQuery, {
        skip: searchQuery.length < 2,
    });

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            navigate(`/shop?q=${searchQuery}`);
            setSearchQuery('');
            setShowSearch(false);
        }
    };

    return (
        <header className="header sticky">
            <div className="container flex-between">
                {/* Logo */}
                <Link to="/" className="logo">
                    <span className="logo-accent">K</span>aufWelt
                </Link>

                {/* Desktop Navigation */}
                <nav className="nav-desktop">
                    <Link to="/">Startseite</Link>
                    <Link to="/shop">Shop</Link>
                    <div
                        className="nav-item-dropdown"
                        onMouseEnter={() => setShowCatDropdown(true)}
                        onMouseLeave={() => setShowCatDropdown(false)}
                    >
                        <Link to="/kategorien" className="flex align-center gap-1">
                            Kategorien <ChevronDown size={14} />
                        </Link>
                        {showCatDropdown && catData && (
                            <div className="cat-dropdown-menu">
                                <div className="grid grid-2 cat-grid-mini">
                                    {catData.slice(0, 10).map((cat) => (
                                        <Link
                                            key={cat.slug}
                                            to={`/shop?category=${cat.slug}`}
                                            onClick={() => setShowCatDropdown(false)}
                                        >
                                            {cat.name}
                                        </Link>
                                    ))}
                                    <Link to="/kategorien" className="all-cats-link">Alle Kategorien...</Link>
                                </div>
                            </div>
                        )}
                    </div>
                    <Link to="/angebote">Angebote</Link>
                </nav>

                {/* Desktop Actions */}
                <div className="header-actions flex">
                    <div className="search-container">
                        <button
                            className="icon-btn"
                            onClick={() => setShowSearch(!showSearch)}
                            aria-label="Suche öffnen"
                        >
                            <Search size={20} />
                        </button>

                        {showSearch && (
                            <div className="search-dropdown">
                                <form onSubmit={handleSearch}>
                                    <input
                                        type="text"
                                        placeholder="Suchen..."
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                        autoFocus
                                    />
                                </form>
                                {searchResults?.products?.length > 0 && (
                                    <ul className="search-results">
                                        {searchResults.products
                                            .map(p => {
                                                const query = searchQuery.toLowerCase().trim();
                                                const title = p.title.toLowerCase();
                                                const brand = p.brand?.toLowerCase() || '';
                                                let score = 0;

                                                if (title === query) score += 500;
                                                else if (brand === query) score += 400;
                                                else if (title.startsWith(query)) score += 300;
                                                else if (brand.includes(query)) score += 200;
                                                else if (title.includes(query)) score += 100;

                                                return { ...p, _score: score };
                                            })
                                            .sort((a, b) => b._score - a._score)
                                            .slice(0, 5)
                                            .map(product => (
                                                <li key={product.id}>
                                                    <Link to={`/produkt/${product.id}`} onClick={() => setShowSearch(false)}>
                                                        <div className="flex-between">
                                                            <span>{product.title}</span>
                                                            {product.brand && <span className="text-muted" style={{ fontSize: '0.75rem' }}>{product.brand}</span>}
                                                        </div>
                                                    </Link>
                                                </li>
                                            ))}
                                    </ul>
                                )}
                            </div>
                        )}
                    </div>

                    <button className="icon-btn theme-toggle" onClick={toggle} aria-label="Farbschema umschalten">
                        {isDark ? <Sun size={20} /> : <Moon size={20} />}
                    </button>

                    <Link to="/favoriten" className="icon-btn" aria-label="Wunschliste">
                        <Heart size={20} />
                    </Link>

                    <Link to="/warenkorb" className="icon-btn cart-btn" aria-label="Warenkorb">
                        <ShoppingBag size={20} />
                        {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
                    </Link>

                    <Link to="/profil" className="icon-btn" aria-label="Profil">
                        <User size={20} />
                    </Link>

                    <button
                        className="icon-btn mobile-menu-btn"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                    >
                        {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {isMenuOpen && (
                <div className="mobile-menu">
                    <nav>
                        <Link to="/" onClick={() => setIsMenuOpen(false)}>Startseite</Link>
                        <Link to="/shop" onClick={() => setIsMenuOpen(false)}>Shop</Link>
                        <Link to="/kategorien" onClick={() => setIsMenuOpen(false)}>Kategorien</Link>
                        <Link to="/angebote" onClick={() => setIsMenuOpen(false)}>Angebote</Link>
                        <hr />
                        <Link to="/profil" onClick={() => setIsMenuOpen(false)}>Mein Profil</Link>
                        <Link to="/favoriten" onClick={() => setIsMenuOpen(false)}>Wunschliste</Link>
                    </nav>
                </div>
            )}
        </header>
    );
};

export default Header;
