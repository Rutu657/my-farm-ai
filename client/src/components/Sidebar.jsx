import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  LayoutDashboard, 
  ShoppingBag, 
  PlusCircle, 
  User, 
  LogOut, 
  ChevronRight,
  Home as HomeIcon,
  MessageSquare,
  Settings
} from 'lucide-react';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

const Sidebar = ({ role }) => {
  const { logout } = useContext(AuthContext);
  const location = useLocation();
  const navigate = useNavigate();

  const farmerLinks = [
    { name: 'Dashboard', icon: LayoutDashboard, path: '/farmer-dashboard' },
    { name: 'Add Product', icon: PlusCircle, path: '/add-product' },
    { name: 'My Listings', icon: ShoppingBag, path: '/products' },
    { name: 'Chats', icon: MessageSquare, path: '/chats' },
  ];

  const buyerLinks = [
    { name: 'Explore', icon: ShoppingBag, path: '/products' },
    { name: 'My Orders', icon: LayoutDashboard, path: '/buyer-dashboard' },
    { name: 'Messages', icon: MessageSquare, path: '/chats' },
  ];

  const links = role === 'farmer' ? farmerLinks : buyerLinks;

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <aside className="w-full md:w-80 h-auto md:h-screen sticky top-0 bg-[#0A0F0D] border-b md:border-b-0 md:border-r border-emerald-900/30 flex flex-col md:flex-col p-4 md:p-8 transition-all duration-300 z-50">
      <div className="mb-4 md:mb-12 flex items-center justify-between md:justify-start gap-3">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 md:w-12 md:h-12 bg-emerald-500/20 border border-emerald-500/50 rounded-[1rem] flex items-center justify-center text-emerald-400 font-black text-lg md:text-xl shadow-[0_0_15px_rgba(16,185,129,0.2)] group-hover:scale-105 transition-transform">MF</div>
          <div>
            <h1 className="text-lg md:text-xl font-black text-white leading-none group-hover:text-emerald-400 transition-colors">My Farm</h1>
            <p className="text-[9px] md:text-[10px] text-emerald-500 font-bold uppercase tracking-widest mt-1">Trading Terminal</p>
          </div>
        </Link>
        {/* Mobile quick-logout button */}
        <button onClick={handleLogout} className="md:hidden p-2 text-rose-500 hover:bg-rose-500/10 rounded-xl">
           <LogOut className="w-5 h-5" />
        </button>
      </div>

      <nav className="flex-none flex flex-row md:flex-col gap-2 overflow-x-auto md:overflow-visible pb-2 md:pb-0 scrollbar-hide">
        {links.map((link) => {
          const isActive = location.pathname === link.path;
          return (
            <Link
              key={link.name}
              to={link.path}
              className={`flex-shrink-0 flex items-center justify-center md:justify-between group p-3 md:p-4 rounded-xl md:rounded-2xl font-semibold transition-all duration-300 ${
                isActive 
                ? 'bg-emerald-600 text-white shadow-[0_0_20px_rgba(5,150,105,0.3)]' 
                : 'text-gray-500 hover:bg-emerald-900/20 hover:text-emerald-400'
              }`}
            >
              <div className="flex items-center gap-2 md:gap-4">
                <link.icon className={`w-4 h-4 md:w-5 md:h-5 ${isActive ? 'text-white' : 'text-gray-400 group-hover:text-emerald-600'}`} />
                <span className="text-xs md:text-base whitespace-nowrap">{link.name}</span>
              </div>
              {isActive && <motion.div layoutId="activeDot" className="w-1.5 h-1.5 bg-white rounded-full" />}
            </Link>
          );
        })}
      </nav>

      <div className="hidden md:flex mt-auto flex-col gap-4 pt-8 border-t border-emerald-900/30">
        <div className="flex items-center gap-4 bg-[#121A16] p-4 rounded-3xl border border-white/5">
          <div className="w-10 h-10 rounded-2xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold">
            <User className="w-5 h-5" />
          </div>
          <div className="flex-1 overflow-hidden">
            <p className="text-sm font-black text-gray-200 truncate">Priya Farmer</p>
            <p className="text-[10px] text-gray-500 font-bold uppercase">{role}</p>
          </div>
        </div>
        
        <button
          onClick={handleLogout}
          className="flex items-center gap-4 p-4 rounded-2xl text-rose-500 font-bold hover:bg-rose-500/10 transition-all duration-300"
        >
          <LogOut className="w-5 h-5" />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
