import { useGetCategoriesQuery } from '../api/shopApi';
import { Link } from 'react-router-dom';
import Skeleton from '../components/ui/Skeleton';
import { ArrowRight } from 'lucide-react';
import './Home.css'; // Reusing some cat styles

const Categories = () => {
    const { data: categories, isLoading } = useGetCategoriesQuery();

    if (isLoading) {
        return (
            <div className="container section">
                <h1 className="mb-8">Kategorien</h1>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {[...Array(8)].map((_, i) => <Skeleton key={i} height="150px" />)}
                </div>
            </div>
        );
    }

    return (
        <div className="container section">
            <h1 className="mb-4">Unsere Kategorien</h1>
            <p className="text-muted mb-8">Entdecken Sie unser vielfältiges Sortiment geordnet nach Ihren Interessen.</p>

            <div className="categories-grid grid">
                {categories?.map((cat) => (
                    <Link to={`/shop?category=${cat.slug}`} key={cat.slug} className="cat-card hover-lift">
                        <span className="cat-emoji">📦</span>
                        <h3>{cat.name}</h3>
                        <p>Jetzt shoppen <ArrowRight size={14} /></p>
                    </Link>
                ))}
            </div>
        </div>
    );
};

export default Categories;
