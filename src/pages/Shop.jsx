import { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useGetProductsQuery, useGetCategoriesQuery } from '../api/shopApi';
import ProductCard from '../components/ui/ProductCard';
import { ProductSkeleton } from '../components/ui/Skeleton';
import {
    Filter,
    ChevronDown,
    Grid2X2,
    List,
    Search,
    SlidersHorizontal,
    X
} from 'lucide-react';
import './Shop.css';

const Shop = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const urlCategory = searchParams.get('category') || '';
    const urlSearch = searchParams.get('q') || '';

    const [category, setCategory] = useState(urlCategory);
    const [sortBy, setSortBy] = useState('title');
    const [order, setOrder] = useState('asc');
    const [search, setSearch] = useState(urlSearch);
    const [view, setView] = useState('grid');
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    // Sync state with URL params when they change
    useEffect(() => {
        setCategory(urlCategory);
    }, [urlCategory]);

    useEffect(() => {
        setSearch(urlSearch);
    }, [urlSearch]);

    const updateCategory = (newCat) => {
        setCategory(newCat);
        if (newCat) {
            searchParams.set('category', newCat);
        } else {
            searchParams.delete('category');
        }
        setSearchParams(searchParams);
    };

    const { data: catData } = useGetCategoriesQuery();
    const { data, isLoading, isFetching } = useGetProductsQuery({
        category: category,
        sortBy: sortBy,
        order: order,
        q: search
    });

    const filteredProducts = useMemo(() => {
        if (!data?.products) return [];
        if (!search) return data.products;

        const query = search.toLowerCase().trim();

        // Scoring logic for relevance
        const scored = data.products.map(p => {
            let score = 0;
            const title = p.title.toLowerCase();
            const desc = p.description.toLowerCase();

            if (title === query) score += 200; // Exact match
            else if (title.startsWith(query)) score += 100; // Starts with
            else if (title.includes(query)) score += 50; // Includes in title

            if (desc.includes(query)) score += 10; // Includes in description

            return { ...p, _score: score };
        });

        // Filter and sort by score
        return scored
            .filter(p => p._score > 0)
            .sort((a, b) => b._score - a._score);
    }, [data, search]);

    const handleSort = (e) => {
        const value = e.target.value;
        if (value === 'price-asc') {
            setSortBy('price');
            setOrder('asc');
        } else if (value === 'price-desc') {
            setSortBy('price');
            setOrder('desc');
        } else if (value === 'rating') {
            setSortBy('rating');
            setOrder('desc');
        } else {
            setSortBy('title');
            setOrder('asc');
        }
    };

    return (
        <div className="shop-page container section">
            <div className="shop-layout">
                {/* Sidebar Filter */}
                <aside className={`shop-sidebar ${isSidebarOpen ? 'open' : ''}`}>
                    <div className="sidebar-header flex-between">
                        <h3>Filter</h3>
                        <button className="close-btn" onClick={() => setIsSidebarOpen(false)}><X size={24} /></button>
                    </div>

                    <div className="filter-group">
                        <label>Kategorien</label>
                        <div className="category-list">
                            <button
                                className={`cat-item ${category === '' ? 'active' : ''}`}
                                onClick={() => updateCategory('')}
                            >
                                Alle Produkte
                            </button>
                            {catData?.map((cat) => (
                                <button
                                    key={cat.slug}
                                    className={`cat-item ${category === cat.slug ? 'active' : ''}`}
                                    onClick={() => updateCategory(cat.slug)}
                                >
                                    {cat.name}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="filter-group">
                        <label>Preisbereich (Demo)</label>
                        <div className="price-inputs flex">
                            <input type="number" placeholder="Min €" />
                            <span>-</span>
                            <input type="number" placeholder="Max €" />
                        </div>
                    </div>

                    <div className="filter-group">
                        <label>Bewertung</label>
                        <div className="rating-filter">
                            {[5, 4, 3, 2, 1].map(star => (
                                <label key={star} className="rating-label">
                                    <input type="radio" name="rating" />
                                    <div className="flex">
                                        {[...Array(5)].map((_, i) => (
                                            <Star key={i} size={14} fill={i < star ? 'currentColor' : 'none'} className={i < star ? 'star-icon' : ''} />
                                        ))}
                                        <span>& höher</span>
                                    </div>
                                </label>
                            ))}
                        </div>
                    </div>
                </aside>
                {/* Main Content */}
                <main className="shop-main">
                    <div className="shop-toolbar flex-between">
                        <div className="toolbar-left flex">
                            <button className="btn btn-outline mobile-only mr-2" onClick={() => setIsSidebarOpen(true)}>
                                <Filter size={18} />
                            </button>
                            <div className="search-bar flex">
                                <Search size={18} />
                                <input
                                    type="text"
                                    placeholder="Suche..."
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                />
                            </div>
                        </div>

                        <div className="shop-controls flex">
                            <div className="sort-wrapper flex">
                                <SlidersHorizontal size={18} />
                                <select onChange={handleSort}>
                                    <option value="title">Alphabetisch</option>
                                    <option value="price-asc">€ Aufsteigend</option>
                                    <option value="price-desc">€ Absteigend</option>
                                    <option value="rating">Sterne</option>
                                </select>
                            </div>

                            <div className="view-toggle flex">
                                <button className={`icon-btn ${view === 'grid' ? 'active' : ''}`} onClick={() => setView('grid')}><Grid2X2 size={20} /></button>
                                <button className={`icon-btn ${view === 'list' ? 'active' : ''}`} onClick={() => setView('list')}><List size={20} /></button>
                            </div>
                        </div>
                    </div>

                    <div className="results-count">
                        {isFetching ? 'Lade...' : `${filteredProducts.length} Produkte gefunden`}
                    </div>

                    {(isLoading || isFetching) ? (
                        <div className={`products-${view}`}>
                            {[...Array(12)].map((_, i) => <ProductSkeleton key={i} />)}
                        </div>
                    ) : filteredProducts.length === 0 ? (
                        <div className="no-results text-center section">
                            <div className="no-results-icon"><Search size={48} /></div>
                            <h2>Keine Produkte gefunden</h2>
                            <p>Passen Sie Ihre Filter an oder suchen Sie nach etwas anderem.</p>
                            <button className="btn btn-primary" onClick={() => { setSearch(''); updateCategory(''); }}>Filter zurücksetzen</button>
                        </div>
                    ) : (
                        <div className={`products-${view}`}>
                            {filteredProducts.map(product => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </div>
                    )}
                </main>
            </div>
        </div>
    );
};

// Internal Star helper component since we didn't import it for the radio labels
const Star = ({ size, fill, className }) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill={fill}
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
    >
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
    </svg>
);

export default Shop;
