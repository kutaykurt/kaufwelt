import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { UserPlus, Mail, Lock, User, AlertCircle, Eye, EyeOff, CheckCircle } from 'lucide-react';
import { register } from '../features/auth/authSlice';
import './Auth.css';

const Register = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: ''
    });
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState(null);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setError(null);

        if (formData.password !== formData.confirmPassword) {
            setError('Passwörter stimmen nicht überein.');
            return;
        }

        // Simulate Registration
        dispatch(register({ email: formData.email, name: formData.name, id: Date.now() }));
        navigate('/profil');
    };

    return (
        <div className="auth-page flex">
            <div className="auth-card">
                <div className="auth-header text-center">
                    <Link to="/" className="logo mb-4 d-block">
                        <span className="logo-accent">K</span>aufWelt
                    </Link>
                    <h1>Konto erstellen</h1>
                    <p className="text-muted">Werden Sie Teil unserer Shopping-Welt.</p>
                </div>

                {error && (
                    <div className="auth-error flex">
                        <AlertCircle size={18} />
                        <span>{error}</span>
                    </div>
                )}

                <form className="auth-form" onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Vollständiger Name</label>
                        <div className="input-with-icon">
                            <User size={18} className="input-icon" />
                            <input
                                type="text"
                                name="name"
                                placeholder="Max Mustermann"
                                value={formData.name}
                                onChange={handleChange}
                                required
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <label>E-Mail Adresse</label>
                        <div className="input-with-icon">
                            <Mail size={18} className="input-icon" />
                            <input
                                type="email"
                                name="email"
                                placeholder="name@beispiel.de"
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <label>Passwort</label>
                        <div className="input-with-icon">
                            <Lock size={18} className="input-icon" />
                            <input
                                type={showPassword ? 'text' : 'password'}
                                name="password"
                                placeholder="••••••••"
                                value={formData.password}
                                onChange={handleChange}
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

                    <div className="form-group">
                        <label>Passwort bestätigen</label>
                        <div className="input-with-icon">
                            <CheckCircle size={18} className="input-icon" />
                            <input
                                type={showPassword ? 'text' : 'password'}
                                name="confirmPassword"
                                placeholder="••••••••"
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                required
                            />
                        </div>
                    </div>

                    <button className="btn btn-primary btn-full">
                        Konto erstellen <UserPlus size={18} className="ml-2" />
                    </button>
                </form>

                <p className="auth-footer text-center mt-8">
                    Haben Sie bereits ein Konto? <Link to="/login" className="text-primary font-bold">Jetzt anmelden</Link>
                </p>
            </div>

            <div className="auth-image">
                <div className="auth-overlay">
                    <h2>Premium Erlebnisse <br /> warten auf Sie.</h2>
                    <p>Erhalten Sie Zugriff auf exklusive Rabatte und verfolgen Sie Ihre Bestellungen in Echtzeit.</p>
                </div>
                <img
                    src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&q=80&w=1000"
                    alt="Auth Background"
                />
            </div>
        </div>
    );
};

export default Register;
