import { useState, useEffect, useContext } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, User, LogOut, Menu, X, Leaf } from 'lucide-react';

const Navbar = () => {
  const { user, token } = useContext(AuthContext);
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-6 py-4 ${isScrolled ? 'pt-2' : 'pt-6'}`}>
      <div className={`max-w-7xl mx-auto glass rounded-3xl transition-all duration-500 ${isScrolled ? 'px-6 py-3 shadow-2xl shadow-emerald-900/10' : 'px-8 py-5'}`}>
        <div className="flex justify-between items-center">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-emerald-700 rounded-2xl flex items-center justify-center text-white font-black group-hover:rotate-12 transition-transform">
               FC
            </div>
            <div>
              <span className="text-xl font-black text-gray-900 tracking-tighter leading-none block">FarmConnect</span>
              <span className="text-[10px] font-black uppercase text-emerald-600 tracking-[0.2em] leading-none">AI Product</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-10">
            {['Marketplace', 'About', 'Research'].map((item) => (
              <Link 
                key={item}
                to={item === 'Marketplace' ? '/products' : `/${item.toLowerCase()}`}
                className="text-sm font-black text-gray-400 hover:text-emerald-700 uppercase tracking-widest transition-colors"
              >
                {item}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-4">
            {token ? (
              <Link 
                to={user?.role === 'farmer' ? '/farmer-dashboard' : '/buyer-dashboard'}
                className="btn-premium-primary px-6 py-3 text-xs"
              >
                Dashboard
              </Link>
            ) : (
              <div className="flex items-center gap-4">
                <Link to="/login" className="text-sm font-black text-gray-400 hover:text-emerald-700 uppercase tracking-widest px-4 py-2">
                  Login
                </Link>
                <Link to="/signup" className="btn-premium-primary px-8 py-3 text-xs">
                  Join Now
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
