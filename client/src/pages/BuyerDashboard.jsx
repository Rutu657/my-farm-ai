import { useState, useEffect, useContext, useMemo } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ShoppingBag, 
  Package, 
  MapPin, 
  Calendar, 
  ArrowRight, 
  TrendingUp,
  CreditCard,
  Heart,
  Truck
} from 'lucide-react';
import { Link } from 'react-router-dom';
import StatCard from '../components/StatCard';
import { StatSkeleton } from '../components/Skeleton';

const BuyerDashboard = () => {
  const { token, user } = useContext(AuthContext);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
  }, []);

  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

  const fetchOrders = async () => {
    try {
      const res = await axios.get(`${API_URL}/orders`, { headers: { 'x-auth-token': token } });
      setOrders(res.data);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  const buyerStats = useMemo(() => {
    const totalSpent = orders.reduce((sum, o) => sum + (o.totalPrice || 0), 0);
    const activeDeliveries = orders.filter(o => o.status !== 'delivered').length;
    return {
      totalSpent,
      activeDeliveries,
      orderCount: orders.length,
      savedFarmers: 0 // Placeholder
    };
  }, [orders]);

  if (loading) return (
    <div className="p-12 max-w-[1600px] mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
        <StatSkeleton /><StatSkeleton /><StatSkeleton /><StatSkeleton />
      </div>
    </div>
  );

  return (
    <div className="p-8 md:p-12 max-w-[1600px] mx-auto min-h-screen">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div>
          <motion.h1 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl font-black text-gray-900 tracking-tight mb-3"
          >
            My Pantry
          </motion.h1>
          <p className="text-gray-500 font-medium text-lg flex items-center gap-2">
            Track your farm-to-table journey, <span className="text-emerald-700 font-bold">{user?.name}</span>.
          </p>
        </div>
        <Link to="/products" className="btn-premium-primary group">
          <ShoppingBag className="w-5 h-5 group-hover:scale-110 transition-transform" />
          Browse Fresh Produce
        </Link>
      </div>

      {/* Analytics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
        <StatCard title="Total Spent" value={`₹${buyerStats.totalSpent}`} icon={CreditCard} color="blue" />
        <StatCard title="Active Shipments" value={buyerStats.activeDeliveries} icon={Truck} color="amber" />
        <StatCard title="Total Orders" value={buyerStats.orderCount} icon={Package} color="emerald" />
        <StatCard title="Saved Farmers" value={buyerStats.savedFarmers} icon={Heart} color="rose" />
      </div>

      <div>
        <h2 className="text-2xl font-black text-gray-900 mb-8">Purchase History</h2>
        
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
          <AnimatePresence>
            {orders.length > 0 ? orders.map((order, idx) => (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.05 }}
                key={order._id}
                className="premium-card p-6 bg-white flex flex-col md:flex-row gap-6 hover:shadow-2xl hover:shadow-emerald-900/5 group"
              >
                <div className="w-full md:w-40 h-40 rounded-3xl overflow-hidden bg-gray-50 shrink-0">
                  <img src={order.product?.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                </div>
                
                <div className="flex-1 flex flex-col">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-black text-gray-900 group-hover:text-emerald-700 transition-colors">{order.product?.name}</h3>
                      <p className="text-xs font-bold text-gray-400 uppercase mt-1">Order #{order._id.slice(-8)}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${
                      order.status === 'delivered' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
                    }`}>
                      {order.status}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-y-3 mt-auto">
                    <div className="flex items-center gap-2 text-sm text-gray-500 font-medium">
                      <Package className="w-4 h-4 text-emerald-600" />
                      <span>{order.quantity} units</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-500 font-medium">
                      <Calendar className="w-4 h-4 text-emerald-600" />
                      <span>{new Date(order.createdAt).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-500 font-medium col-span-2">
                       <MapPin className="w-4 h-4 text-emerald-600" />
                       <span className="truncate">Sourced from {order.farmer?.name || 'Local Farm'}</span>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-gray-50 flex items-center justify-between">
                    <span className="text-sm font-bold text-gray-400">Total Paid</span>
                    <span className="text-2xl font-black text-emerald-700">₹{order.totalPrice}</span>
                  </div>
                </div>
              </motion.div>
            )) : (
              <div className="col-span-full premium-card p-20 text-center border-dashed border-gray-200">
                <ShoppingBag className="w-20 h-20 text-gray-100 mx-auto mb-6" />
                <h3 className="text-2xl font-black text-gray-300">Your basket is empty</h3>
                <p className="text-gray-400 font-medium mt-2 mb-8">Support your local farmers and get fresh crops delivered to your door.</p>
                <Link to="/products" className="btn-premium-primary w-fit mx-auto">Start Shopping</Link>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default BuyerDashboard;
