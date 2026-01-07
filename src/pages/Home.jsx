import { Link } from 'react-router-dom';
import { useGetProductsQuery } from '../api/shopApi';
import ProductCard from '../components/ui/ProductCard';
import { ProductSkeleton } from '../components/ui/Skeleton';
import { ArrowRight, ShoppingBag, Star, ShieldCheck, Truck } from 'lucide-react';
import './Home.css';

const Home = () => {
    const { data, isLoading, error } = useGetProductsQuery({ limit: 8 });

    const categories = [
        { id: 1, name: 'Elektronik', slug: 'electronics', icon: '💻' },
        { id: 2, name: 'Schmuck', slug: 'jewelery', icon: '💍' },
        { id: 3, name: 'Herrenmode', slug: 'mens-clothing', icon: '👕' },
        { id: 4, name: 'Damenmode', slug: 'womens-clothing', icon: '👗' },
    ];

    return (
        <div className="home-page">
            {/* Hero Section */}
            <section className="hero">
                <div className="container hero-grid">
                    <div className="hero-content">
                        <span className="badge-new">Neu eingetroffen 2026</span>
                        <h1>Erleben Sie Qualität <br /> <span className="text-primary">Neuerfunden</span>.</h1>
                        <p>Entdecken Sie unsere kuratierte Auswahl an Premium-Produkten. Qualität, Design und Funktionalität in perfekter Harmonie.</p>
                        <div className="hero-btns">
                            <Link to="/shop" className="btn btn-primary btn-lg">
                                Jetzt shoppen <ArrowRight size={20} />
                            </Link>
                            <Link to="/angebote" className="btn btn-outline btn-lg">
                                Angebote ansehen
                            </Link>
                        </div>

                        <div className="hero-stats flex">
                            <div className="stat-item">
                                <strong>50k+</strong>
                                <span>Kunden</span>
                            </div>
                            <div className="stat-divider"></div>
                            <div className="stat-item">
                                <strong>10k+</strong>
                                <span>Produkte</span>
                            </div>
                            <div className="stat-divider"></div>
                            <div className="stat-item">
                                <strong>4.9/5</strong>
                                <span>Bewertung</span>
                            </div>
                        </div>
                    </div>
                    <div className="hero-image-wrapper">
                        <div className="hero-blob"></div>
                        <img
                            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=800"
                            alt="Hero Shop"
                            className="hero-img"
                        />
                    </div>
                </div>
            </section>

            {/* Features */}
            <section className="features section bg-alt">
                <div className="container grid features-grid">
                    <div className="feature-card">
                        <div className="feature-icon"><Truck /></div>
                        <h3>Gratis Versand</h3>
                        <p>Ab einem Bestellwert von 50 € liefern wir kostenlos direkt zu Ihnen.</p>
                    </div>
                    <div className="feature-card">
                        <div className="feature-icon"><ShieldCheck /></div>
                        <h3>Sicher Einkaufen</h3>
                        <p>Ihre Daten sind bei uns durch modernste Verschlüsselung geschützt.</p>
                    </div>
                    <div className="feature-card">
                        <div className="feature-icon"><Star /></div>
                        <h3>Premium Qualität</h3>
                        <p>Wir wählen jedes Produkt in unserem Shop sorgfältig für Sie aus.</p>
                    </div>
                </div>
            </section>

            {/* Categories */}
            <section className="categories section">
                <div className="container">
                    <div className="section-header flex-between">
                        <h2>Beliebte Kategorien</h2>
                        <Link to="/kategorien" className="link-more">Alle ansehen <ArrowRight size={16} /></Link>
                    </div>
                    <div className="categories-grid grid">
                        {categories.map(cat => (
                            <Link to={`/shop?category=${cat.slug}`} key={cat.id} className="cat-card hover-lift">
                                <span className="cat-emoji">{cat.icon}</span>
                                <h3>{cat.name}</h3>
                                <p>Jetzt entdecken</p>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Products */}
            <section className="featured section bg-alt">
                <div className="container">
                    <div className="section-header flex-between">
                        <div>
                            <h2>Unsere Bestseller</h2>
                            <p className="text-muted">Entdecke, was unsere Kunden am meisten lieben.</p>
                        </div>
                        <Link to="/shop" className="btn btn-outline">Alle Produkte</Link>
                    </div>

                    {isLoading ? (
                        <div className="products-grid grid">
                            {[...Array(8)].map((_, i) => <ProductSkeleton key={i} />)}
                        </div>
                    ) : error ? (
                        <div className="error-message text-center">
                            <p>Hoppla! Da ist etwas schiefgelaufen. Bitte versuche es später erneut.</p>
                        </div>
                    ) : (
                        <div className="products-grid grid">
                            {data?.products?.map(product => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </div>
                    )}
                </div>
            </section>

            {/* CTA Section */}
            <section className="cta-section section">
                <div className="container">
                    <div className="cta-card">
                        <div className="cta-content">
                            <h2>Abonnieren Sie unseren Newsletter</h2>
                            <p>Erhalten Sie 10% Rabatt auf Ihre erste Bestellung und bleiben Sie über neue Kollektionen informiert.</p>
                            <form className="cta-form" onSubmit={(e) => e.preventDefault()}>
                                <input type="email" placeholder="E-Mail Adresse eingeben" required />
                                <button type="submit" className="btn btn-primary">Anmelden</button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
