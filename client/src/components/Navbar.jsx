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
      <div className={`max-w-7xl mx-auto rounded-3xl transition-all duration-500 ${isScrolled ? 'bg-[#0A0F0D]/80 backdrop-blur-xl border border-emerald-900/40 px-6 py-3 shadow-[0_0_20px_rgba(16,185,129,0.15)]' : 'px-8 py-5'}`}>
        <div className="flex justify-between items-center">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-12 h-12 bg-emerald-500/20 rounded-2xl flex items-center justify-center text-emerald-400 border border-emerald-500/30 font-black group-hover:rotate-12 transition-transform shadow-[0_0_15px_rgba(16,185,129,0.2)]">
               <span className="text-xl">MF</span>
            </div>
            <div>
              <span className="text-2xl font-black text-white tracking-tighter leading-none block font-outfit drop-shadow-md">My Farm</span>
              <span className="text-[10px] font-black uppercase text-emerald-400 tracking-[0.2em] leading-none mt-1 block">AI Trading</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-10">
            {['Home', 'Marketplace', 'About', 'Research'].map((item) => (
              <Link 
                key={item}
                to={item === 'Home' ? '/' : item === 'Marketplace' ? '/products' : `/${item.toLowerCase()}`}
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
                className="bg-emerald-600 hover:bg-emerald-500 text-white shadow-[0_0_15px_rgba(16,185,129,0.3)] px-6 py-3 rounded-full text-xs font-bold transition-all"
              >
                Dashboard
              </Link>
            ) : (
              <div className="flex items-center gap-4">
                <Link to="/login" className="text-sm font-black text-gray-400 hover:text-emerald-400 uppercase tracking-widest px-4 py-2 transition-colors">
                  Login
                </Link>
                <Link to="/signup" className="bg-emerald-600 hover:bg-emerald-500 text-white shadow-[0_0_15px_rgba(16,185,129,0.3)] px-8 py-3 rounded-full text-xs font-bold transition-all">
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
