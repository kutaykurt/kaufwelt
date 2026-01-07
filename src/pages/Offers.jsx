import { useGetProductsQuery } from '../api/shopApi';
import ProductCard from '../components/ui/ProductCard';
import { ProductSkeleton } from '../components/ui/Skeleton';

const Offers = () => {
    const { data, isLoading } = useGetProductsQuery({ limit: 20 });

    // Mock filtering for offers (products with high discount)
    const offers = data?.products?.filter(p => p.discountPercentage > 10) || [];

    return (
        <div className="container section">
            <div className="offers-header mb-12 text-center">
                <span className="badge-new bg-error text-white border-none">Sale %</span>
                <h1 className="mt-4">Exklusive Angebote</h1>
                <p className="text-muted max-w-600 mx-auto">
                    Sparen Sie jetzt bis zu 50% auf ausgewählte Top-Produkte. Greifen Sie zu, solange der Vorrat reicht!
                </p>
            </div>

            {isLoading ? (
                <div className="products-grid grid">
                    {[...Array(8)].map((_, i) => <ProductSkeleton key={i} />)}
                </div>
            ) : (
                <div className="products-grid grid">
                    {offers.map(product => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            )}
        </div>
    );
};

export default Offers;
