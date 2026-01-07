import { Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';
import Wishlist from './pages/Wishlist';
import Categories from './pages/Categories';
import Offers from './pages/Offers';
import Checkout from './pages/Checkout';
import NotFound from './pages/NotFound';
import { useTheme } from './hooks/useTheme';

function App() {
  // Initialize theme
  useTheme();

  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="shop" element={<Shop />} />
        <Route path="kategorien" element={<Categories />} />
        <Route path="angebote" element={<Offers />} />
        <Route path="produkt/:id" element={<ProductDetail />} />
        <Route path="warenkorb" element={<Cart />} />
        <Route path="favoriten" element={<Wishlist />} />
        <Route path="profil" element={<Profile />} />
        <Route path="checkout" element={<Checkout />} />
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

export default App;
