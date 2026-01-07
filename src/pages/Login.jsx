import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { LogIn, Mail, Lock, AlertCircle, Eye, EyeOff, Github, Chrome } from 'lucide-react';
import { loginStart, loginSuccess, loginFailure } from '../features/auth/authSlice';
import './Auth.css';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { loading, error } = useSelector((state) => state.auth);

    const handleSubmit = (e) => {
        e.preventDefault();
        dispatch(loginStart());

        // Simulate API Login
        setTimeout(() => {
            if (email === 'demo@test.de' && password === 'demo123') {
                dispatch(loginSuccess({ email, name: 'Max Mustermann', id: 1 }));
                navigate('/profil');
            } else {
                dispatch(loginFailure('E-Mail oder Passwort ist falsch. (Demo: demo@test.de / demo123)'));
            }
        }, 1000);
    };

    return (
        <div className="auth-page flex">
            <div className="auth-card">
                <div className="auth-header text-center">
                    <Link to="/" className="logo mb-4 d-block">
                        <span className="logo-accent">K</span>aufWelt
                    </Link>
                    <h1>Willkommen zurück</h1>
                    <p className="text-muted">Bitte melden Sie sich an, um fortzufahren.</p>
                </div>

                {error && (
                    <div className="auth-error flex">
                        <AlertCircle size={18} />
                        <span>{error}</span>
                    </div>
                )}

                <form className="auth-form" onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>E-Mail Adresse</label>
                        <div className="input-with-icon">
                            <Mail size={18} className="input-icon" />
                            <input
                                type="email"
                                placeholder="name@beispiel.de"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <div className="flex-between">
                            <label>Passwort</label>
                            <Link to="/forgot" className="text-xs text-primary font-bold">Passwort vergessen?</Link>
                        </div>
                        <div className="input-with-icon">
                            <Lock size={18} className="input-icon" />
                            <input
                                type={showPassword ? 'text' : 'password'}
                                placeholder="••••••••"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                            <button
                                type="button"
                                className="password-toggle"
                                onClick={() => setShowPassword(!showPassword)}
                            >
                                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                            </button>
                        </div>
                    </div>

                    <button className="btn btn-primary btn-full" disabled={loading}>
                        {loading ? 'Anmelden...' : 'Anmelden'} <LogIn size={18} className="ml-2" />
                    </button>
                </form>

                <div className="auth-divider">
                    <span>Oder weiter mit</span>
                </div>

                <div className="social-auth grid">
                    <button className="btn btn-outline flex">
                        <Chrome size={18} /> Google
                    </button>
                    <button className="btn btn-outline flex">
                        <Github size={18} /> GitHub
                    </button>
                </div>

                <p className="auth-footer text-center mt-8">
                    Noch kein Konto? <Link to="/register" className="text-primary font-bold">Jetzt registrieren</Link>
                </p>
            </div>

            <div className="auth-image">
                <div className="auth-overlay">
                    <h2>Beste Produkte, <br /> beste Preise.</h2>
                    <p>Treten Sie unserer Community bei und erhalten Sie exklusive Angebote und News.</p>
                </div>
                <img
                    src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&q=80&w=1000"
                    alt="Auth Background"
                />
            </div>
        </div>
    );
};

export default Login;
