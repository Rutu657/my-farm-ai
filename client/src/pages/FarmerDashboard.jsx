import { useState, useEffect, useContext, useMemo } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Package, 
  TrendingUp, 
  DollarSign, 
  Plus, 
  Eye, 
  MoreVertical, 
  ArrowUpRight,
  Clock,
  CheckCircle2,
  AlertCircle,
  ShoppingBag
} from 'lucide-react';
import { Link } from 'react-router-dom';
import StatCard from '../components/StatCard';
import { StatSkeleton } from '../components/Skeleton';

const FarmerDashboard = () => {
  const { token, user } = useContext(AuthContext);
  const [listings, setListings] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

  const fetchData = async () => {
    try {
      const [listingsRes, ordersRes] = await Promise.all([
        axios.get(`${API_URL}/products/my-listings`, { headers: { 'x-auth-token': token } }),
        axios.get(`${API_URL}/orders`, { headers: { 'x-auth-token': token } })
      ]);
      setListings(listingsRes.data);
      setOrders(ordersRes.data);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  const stats = useMemo(() => {
    const totalRevenue = orders.reduce((sum, order) => sum + (order.totalPrice || 0), 0);
    const activeOrders = orders.filter(o => o.status !== 'delivered').length;
    return {
      revenue: totalRevenue,
      activeOrders,
      totalListings: listings.length,
      averagePrice: listings.length ? (listings.reduce((sum, l) => sum + l.price, 0) / listings.length).toFixed(0) : 0
    };
  }, [listings, orders]);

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
            Farmer Console
          </motion.h1>
          <p className="text-gray-500 font-medium text-lg flex items-center gap-2">
            Welcome back, <span className="text-emerald-700 font-bold">{user?.name}</span>. Here's your farm at a glance.
          </p>
        </div>
        <Link to="/add-product" className="btn-premium-primary group">
          <Plus className="w-5 h-5 group-hover:rotate-90 transition-transform" />
          Create New Listing
        </Link>
      </div>

      {/* Analytics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
        <StatCard title="Total Revenue" value={`₹${stats.revenue}`} icon={DollarSign} trend="up" trendValue={12} color="emerald" />
        <StatCard title="Active Orders" value={stats.activeOrders} icon={Clock} color="amber" />
        <StatCard title="Listings" value={stats.totalListings} icon={Package} color="blue" />
        <StatCard title="Avg Price" value={`₹${stats.averagePrice}`} icon={TrendingUp} trend="up" trendValue={5} color="emerald" />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-12">
        {/* Main Content: Listings */}
        <div className="xl:col-span-2">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-black text-gray-900">Your Listings</h2>
            <Link to="/products" className="text-emerald-700 font-bold flex items-center gap-1 hover:gap-2 transition-all">
              View All <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="space-y-4">
            <AnimatePresence>
              {listings.length > 0 ? listings.slice(0, 5).map((listing, idx) => (
                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  key={listing._id}
                  className="premium-card p-4 hover:shadow-xl hover:shadow-emerald-900/5 group"
                >
                  <div className="flex items-center gap-6">
                    <div className="w-20 h-20 rounded-2xl overflow-hidden bg-gray-100 flex-shrink-0">
                      <img src={listing.image} alt={listing.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start mb-1">
                        <h3 className="font-black text-lg text-gray-900 truncate">{listing.name}</h3>
                        <span className="text-lg font-black text-emerald-700">₹{listing.price}</span>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-gray-500 font-medium">
                        <span className="flex items-center gap-1.5"><Package className="w-4 h-4" /> {listing.quantity} {listing.unit || 'kg'} available</span>
                        <span className="text-emerald-500 bg-emerald-50 px-2 py-0.5 rounded-lg text-[10px] font-black uppercase">Active</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button className="p-3 text-gray-400 hover:text-emerald-700 hover:bg-emerald-50 rounded-xl transition-colors">
                        <Eye className="w-5 h-5" />
                      </button>
                      <button className="p-3 text-gray-400 hover:text-gray-900 hover:bg-gray-100 rounded-xl transition-colors">
                        <MoreVertical className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              )) : (
                <div className="premium-card p-12 text-center text-gray-400">
                  <Package className="w-12 h-12 mx-auto mb-4 opacity-20" />
                  <p className="font-bold">No listings found</p>
                  <Link to="/add-product" className="text-emerald-700 text-sm mt-2 block">Create your first listing</Link>
                </div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Sidebar Panel: Recent Orders */}
        <div className="glass p-8 rounded-[2.5rem] border-emerald-50 h-fit">
          <h2 className="text-2xl font-black text-gray-900 mb-8">Recent Orders</h2>
          <div className="space-y-6">
            {orders.length > 0 ? orders.slice(0, 4).map((order) => (
              <div key={order._id} className="flex items-start gap-4">
                <div className={`mt-1 h-2 w-2 rounded-full shrink-0 ${order.status === 'delivered' ? 'bg-emerald-600' : 'bg-amber-500'}`} />
                <div className="flex-1 overflow-hidden">
                  <p className="font-bold text-gray-900 truncate">{order.product?.name}</p>
                  <p className="text-xs text-gray-500 font-medium">Qty: {order.quantity} • {new Date(order.createdAt).toLocaleDateString()}</p>
                  <div className="mt-2 flex items-center justify-between">
                    <span className="text-sm font-black text-emerald-700">₹{order.totalPrice}</span>
                    <span className="text-[10px] font-black uppercase text-gray-400">{order.status}</span>
                  </div>
                </div>
              </div>
            )) : (
              <div className="text-center py-8">
                <Clock className="w-10 h-10 text-gray-200 mx-auto mb-4" />
                <p className="text-gray-400 font-bold text-sm">No recent activity</p>
              </div>
            )}
          </div>
          <button className="w-full mt-10 py-4 bg-gray-100 hover:bg-gray-200 text-gray-900 rounded-2xl font-black transition-colors text-sm">
            View Order History
          </button>
        </div>
      </div>
    </div>
  );
};

export default FarmerDashboard;
