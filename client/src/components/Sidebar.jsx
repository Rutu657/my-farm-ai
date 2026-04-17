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
    <aside className="w-80 h-screen sticky top-0 bg-[#F4F7F4] border-r border-emerald-100 flex flex-col p-8 transition-all duration-300">
      <div className="mb-12 flex items-center gap-3">
        <div className="w-12 h-12 bg-emerald-700 rounded-[1rem] flex items-center justify-center text-white font-black text-xl">FC</div>
        <div>
          <h1 className="text-xl font-black text-gray-900 leading-none">FarmConnect</h1>
          <p className="text-[10px] text-emerald-600 font-bold uppercase tracking-widest mt-1">AI Marketplace</p>
        </div>
      </div>

      <nav className="flex-1 flex flex-col gap-2">
        {links.map((link) => {
          const isActive = location.pathname === link.path;
          return (
            <Link
              key={link.name}
              to={link.path}
              className={`flex items-center justify-between group p-4 rounded-2xl font-semibold transition-all duration-300 ${
                isActive 
                ? 'bg-emerald-700 text-white shadow-lg shadow-emerald-900/20' 
                : 'text-gray-500 hover:bg-emerald-50 hover:text-emerald-700'
              }`}
            >
              <div className="flex items-center gap-4">
                <link.icon className={`w-5 h-5 ${isActive ? 'text-white' : 'text-gray-400 group-hover:text-emerald-600'}`} />
                <span>{link.name}</span>
              </div>
              {isActive && <motion.div layoutId="activeDot" className="w-1.5 h-1.5 bg-white rounded-full" />}
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto flex flex-col gap-4 pt-8 border-t border-emerald-100">
        <div className="flex items-center gap-4 bg-white p-4 rounded-3xl border border-emerald-50">
          <div className="w-10 h-10 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
            <User className="w-5 h-5" />
          </div>
          <div className="flex-1 overflow-hidden">
            <p className="text-sm font-black text-gray-900 truncate">Suresh Jadav</p>
            <p className="text-[10px] text-gray-400 font-bold uppercase">{role}</p>
          </div>
        </div>
        
        <button
          onClick={handleLogout}
          className="flex items-center gap-4 p-4 rounded-2xl text-rose-500 font-bold hover:bg-rose-50 transition-all duration-300"
        >
          <LogOut className="w-5 h-5" />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
