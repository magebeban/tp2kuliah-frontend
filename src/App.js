import { useEffect } from 'react';
import './App.css';
import Footer from './components/Footer';
import Header from './components/Header';
import ProtectedRoute from './components/ProtectedRoute';
import CartPage from './pages/CartPage';
import HomePage from './pages/HomePage';
import ProductsPage from './pages/ProductsPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { trackPageview } from './analytics';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';

// Dipasang di dalam <BrowserRouter> supaya bisa memakai useLocation, lalu
// mengirim satu event page_view ke Google Analytics setiap kali route
// berganti (React Router = single-page app, jadi ini tidak terjadi otomatis).
function AnalyticsRouteTracker() {
  const location = useLocation();

  useEffect(() => {
    trackPageview(location.pathname + location.search);
  }, [location]);

  return null;
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <CartProvider>
          <AnalyticsRouteTracker />
          <div className="App">
            <Header />

            <Routes>
              <Route path='/' element={<HomePage />}></Route>
              <Route path='/products' element={<ProductsPage />}></Route>
              <Route path='/login' element={<LoginPage />}></Route>
              <Route path='/register' element={<RegisterPage />}></Route>
              <Route
                path='/cart'
                element={
                  <ProtectedRoute>
                    <CartPage />
                  </ProtectedRoute>
                }
              ></Route>
            </Routes>

            <Footer />
          </div>
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
