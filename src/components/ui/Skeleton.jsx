import './Skeleton.css';

const Skeleton = ({ className, width, height, circle }) => {
    const style = {
        width: width || '100%',
        height: height || '20px',
        borderRadius: circle ? '50%' : 'var(--radius-md)',
    };

    return <div className={`skeleton ${className || ''}`} style={style} />;
};

export const ProductSkeleton = () => (
    <div className="product-card skeleton-card">
        <Skeleton height="200px" className="skeleton-image" />
        <div className="product-info">
            <div className="flex-between" style={{ marginBottom: '1rem' }}>
                <Skeleton width="40%" height="12px" />
                <Skeleton width="20%" height="12px" />
            </div>
            <Skeleton width="90%" height="20px" style={{ marginBottom: '0.5rem' }} />
            <Skeleton width="60%" height="20px" style={{ marginBottom: '1.5rem' }} />
            <div className="product-footer flex-between">
                <Skeleton width="30%" height="24px" />
                <Skeleton width="40%" height="36px" />
            </div>
        </div>
    </div>
);

export default Skeleton;
