import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import {
    User,
    Package,
    Settings,
    LogOut,
    ChevronRight,
    Heart,
    MapPin,
    CreditCard
} from 'lucide-react';
import { logout } from '../features/auth/authSlice';
import './Profile.css';

const Profile = () => {
    const { user, isAuthenticated } = useSelector((state) => state.auth);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleLogout = () => {
        dispatch(logout());
        navigate('/login');
    };

    if (!isAuthenticated) {
        navigate('/login');
        return null;
    }

    const mockOrders = [
        { id: 'ESH-123456', date: '05.01.2026', total: 129.90, status: 'Geliefert' },
        { id: 'ESH-789012', date: '20.12.2025', total: 59.00, status: 'In Zustellung' },
    ];

    return (
        <div className="profile-page container section">
            <div className="profile-header flex align-center gap-6 mb-12">
                <div className="profile-avatar">
                    <User size={40} />
                </div>
                <div>
                    <h1>Hallo, {user?.name || 'Gast'}!</h1>
                    <p className="text-muted">{user?.email}</p>
                </div>
                <button className="btn btn-outline ml-auto" onClick={handleLogout}>
                    <LogOut size={18} /> Abmelden
                </button>
            </div>

            <div className="profile-grid">
                <aside className="profile-nav">
                    <button className="nav-item active"><User size={18} /> Mein Profil</button>
                    <button className="nav-item"><Package size={18} /> Meine Bestellungen</button>
                    <button className="nav-item"><Heart size={18} /> Wunschliste</button>
                    <button className="nav-item"><MapPin size={18} /> Adressen</button>
                    <button className="nav-item"><CreditCard size={18} /> Zahlungsweise</button>
                    <button className="nav-item"><Settings size={18} /> Einstellungen</button>
                </aside>

                <main className="profile-content">
                    <section className="profile-section card">
                        <h3>Letzte Bestellungen</h3>
                        <div className="orders-list">
                            {mockOrders.map(order => (
                                <div key={order.id} className="order-item flex-between">
                                    <div className="flex align-center gap-4">
                                        <div className="order-icon"><Package size={20} /></div>
                                        <div>
                                            <strong>Bestellung {order.id}</strong>
                                            <p className="text-xs text-muted">{order.date}</p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <strong>{order.total.toLocaleString('de-DE', { style: 'currency', currency: 'EUR' })}</strong>
                                        <span className={`status-badge ${order.status === 'Geliefert' ? 'success' : 'pending'}`}>
                                            {order.status}
                                        </span>
                                    </div>
                                    <ChevronRight size={18} className="text-muted" />
                                </div>
                            ))}
                        </div>
                        <button className="btn btn-link mt-4">Alle Bestellungen ansehen</button>
                    </section>

                    <div className="grid grid-2 mt-8">
                        <section className="profile-section card">
                            <div className="flex-between mb-4">
                                <h3>Standardadresse</h3>
                                <button className="text-primary text-xs">Bearbeiten</button>
                            </div>
                            <p>Max Mustermann</p>
                            <p>Musterstraße 123</p>
                            <p>12345 Berlin</p>
                            <p>Deutschland</p>
                        </section>
                        <section className="profile-section card">
                            <div className="flex-between mb-4">
                                <h3>Zahlungsart</h3>
                                <button className="text-primary text-xs">Bearbeiten</button>
                            </div>
                            <p className="flex align-center gap-2">
                                <CreditCard size={16} /> **** **** **** 4242
                            </p>
                            <p className="text-muted text-xs">Ablaufdatum: 12/28</p>
                        </section>
                    </div>
                </main>
            </div>
        </div>
    );
};

export default Profile;
