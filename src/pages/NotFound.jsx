import { Link } from 'react-router-dom';

const NotFound = () => (
    <div className="container section text-center">
        <h1 style={{ fontSize: '6rem', marginBottom: '1rem' }}>404</h1>
        <h2 className="mb-4">Seite nicht gefunden</h2>
        <p className="text-muted mb-8">Zurück zur KaufWelt?</p>
        <Link to="/" className="btn btn-primary">Zur Startseite</Link>
    </div>
);

export default NotFound;
