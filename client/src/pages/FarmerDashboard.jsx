import { useState, useEffect, useContext, useMemo } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Package, TrendingUp, TrendingDown, DollarSign, Plus, Eye, MoreVertical, 
  ArrowUpRight, Clock, AlertCircle, ShoppingBag, Activity, Bot, Zap, Flame, BarChart3
} from 'lucide-react';
import { Link } from 'react-router-dom';
import StatCard from '../components/StatCard';
import { StatSkeleton } from '../components/Skeleton';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

// Mock Data for the Price Chart
const chartData = [
  { name: 'Mon', price: 2100 },
  { name: 'Tue', price: 2150 },
  { name: 'Wed', price: 2120 },
  { name: 'Thu', price: 2280 },
  { name: 'Fri', price: 2350 },
  { name: 'Sat', price: 2300 },
  { name: 'Sun', price: 2450 },
];

const liveTickers = [
  { symbol: 'WHEAT', price: '₹2,450', change: '+5.2%', isUp: true },
  { symbol: 'RICE', price: '₹3,100', change: '-1.4%', isUp: false },
  { symbol: 'TOMATO', price: '₹45/kg', change: '+12.5%', isUp: true },
  { symbol: 'ONION', price: '₹30/kg', change: '-3.1%', isUp: false },
  { symbol: 'COTTON', price: '₹6,200', change: '+2.1%', isUp: true },
  { symbol: 'SOYBEAN', price: '₹4,800', change: '+0.8%', isUp: true }
];

const FarmerDashboard = () => {
  const { token, user } = useContext(AuthContext);
  const [listings, setListings] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  // Live Ticker State Simulation
  const [tickers, setTickers] = useState(liveTickers);

  useEffect(() => {
    fetchData();
    // Simulate live ticker updates
    const tickerInterval = setInterval(() => {
      setTickers(prev => prev.map(t => {
        const fluctuate = (Math.random() - 0.5) * 2; // -1 to +1
        const isUp = fluctuate > 0;
        return {
          ...t,
          isUp,
          change: `${isUp ? '+' : ''}${(Math.abs(parseFloat(t.change)) + fluctuate).toFixed(1)}%`
        };
      }));
    }, 5000);
    return () => clearInterval(tickerInterval);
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
    <div className="p-12 max-w-[1600px] mx-auto min-h-screen bg-[#0A0F0D]">
      <div className="animate-pulse bg-white/5 rounded-3xl h-12 w-full mb-8"></div>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
        <StatSkeleton /><StatSkeleton /><StatSkeleton /><StatSkeleton />
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#0A0F0D] text-emerald-50 min-w-0 w-full overflow-x-hidden">
      
      {/* TRADING TICKER TAPE */}
      <div className="w-full bg-[#050806] border-b border-emerald-900/50 flex overflow-hidden whitespace-nowrap py-3 items-center">
        <div className="flex animate-[ticker_30s_linear_infinite] gap-8 px-4">
          {[...tickers, ...tickers, ...tickers].map((ticker, i) => (
            <div key={i} className="flex items-center gap-2 text-sm font-bold font-mono tracking-wider">
              <span className="text-gray-400">{ticker.symbol}</span>
              <span className="text-white">{ticker.price}</span>
              <span className={`flex items-center ${ticker.isUp ? 'text-emerald-400' : 'text-rose-500'}`}>
                {ticker.isUp ? <TrendingUp className="w-3 h-3 mr-1" /> : <TrendingDown className="w-3 h-3 mr-1" />}
                {ticker.change}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="p-4 md:p-8 lg:p-10 max-w-[1600px] mx-auto w-full min-w-0">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="flex items-center gap-3 mb-2">
              <span className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_10px_#10b981]" />
              <span className="text-emerald-500 text-xs font-black uppercase tracking-widest font-mono">Live Session</span>
            </motion.div>
            <motion.h1 initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="text-4xl font-black text-white tracking-tight mb-2">
              Trading Console
            </motion.h1>
            <p className="text-gray-400 font-medium flex items-center gap-2">
              Welcome back, <span className="text-emerald-400 font-bold">{user?.name}</span>. Market is currently active.
            </p>
          </div>
          <Link to="/add-product" className="group flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white px-6 py-3 rounded-xl font-bold transition-all shadow-[0_0_20px_rgba(5,150,105,0.3)] hover:shadow-[0_0_30px_rgba(5,150,105,0.5)] active:scale-95">
            <Plus className="w-5 h-5" /> Smart Listing
          </Link>
        </div>

        {/* Analytics Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {[
            { t: "Total Revenue", v: `₹${stats.revenue}`, i: DollarSign, tr: "up", color: "text-emerald-400" },
            { t: "Active Orders", v: stats.activeOrders, i: Clock, tr: "neutral", color: "text-amber-400" },
            { t: "Live Listings", v: stats.totalListings, i: Activity, tr: "up", color: "text-blue-400" },
            { t: "Market Index (Avg)", v: `₹${stats.averagePrice}`, i: BarChart3, tr: "up", color: "text-emerald-400" }
          ].map((s, idx) => (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.1 }} key={idx} className="bg-[#121A16] border border-emerald-900/30 rounded-2xl p-6 shadow-2xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:scale-110 transition-transform"><s.i className={`w-16 h-16 ${s.color}`} /></div>
              <p className="text-gray-400 text-xs font-black uppercase tracking-widest mb-2">{s.t}</p>
              <h3 className="text-3xl font-black text-white font-mono">{s.v}</h3>
              <div className="mt-4 flex items-center gap-2">
                <span className="text-[10px] font-bold uppercase border border-emerald-800/50 bg-emerald-900/20 text-emerald-400 px-2 py-1 rounded">Live Data</span>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          
          {/* Main Content: Chart & Listings */}
          <div className="xl:col-span-2 space-y-8 min-w-0 w-full">
            
            {/* Live Chart UI */}
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-[#121A16] border border-emerald-900/30 rounded-3xl p-4 md:p-6 w-full min-w-0 overflow-hidden">
              <div className="flex justify-between items-start mb-6">
                 <div>
                   <h2 className="text-xl font-black text-white flex items-center gap-2"><BarChart3 className="w-5 h-5 text-emerald-500" /> Primary Crop Index: Wheat</h2>
                   <p className="text-xs font-bold text-gray-400 mt-1 uppercase tracking-wider">7-Day Moving Average</p>
                 </div>
                 <div className="flex gap-2 font-mono text-xs font-bold">
                    <button className="px-3 py-1 bg-emerald-900/50 text-emerald-400 rounded hover:bg-emerald-800/50 transition-colors">1W</button>
                    <button className="px-3 py-1 text-gray-500 hover:text-gray-300 transition-colors">1M</button>
                    <button className="px-3 py-1 text-gray-500 hover:text-gray-300 transition-colors">YTD</button>
                 </div>
              </div>
              
              <div className="h-[250px] md:h-[300px] w-full min-w-0">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData}>
                    <defs>
                      <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" vertical={false} />
                    <XAxis dataKey="name" stroke="#6b7280" style={{ fontSize: '12px', fontFamily: 'monospace' }} tickLine={false} axisLine={false} />
                    <YAxis stroke="#6b7280" style={{ fontSize: '12px', fontFamily: 'monospace' }} tickLine={false} axisLine={false} tickFormatter={(value) => `₹${value}`} domain={['dataMin - 100', 'dataMax + 100']} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#050806', border: '1px solid #065f46', borderRadius: '8px', color: '#fff', fontFamily: 'monospace' }}
                      itemStyle={{ color: '#10b981' }}
                    />
                    <Area type="monotone" dataKey="price" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorPrice)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </motion.div>

            {/* Active Positions (Listings) */}
            <div>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-black text-white">Active Positions (My Inventory)</h2>
              </div>
              <div className="space-y-4">
                <AnimatePresence>
                  {listings.length > 0 ? listings.slice(0, 5).map((listing, idx) => (
                    <motion.div 
                      initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: idx * 0.1 }} key={listing._id}
                      className="bg-[#121A16] border border-emerald-900/30 p-4 rounded-2xl hover:bg-[#16201b] transition-colors group"
                    >
                      <div className="flex items-center gap-6">
                        <div className="w-16 h-16 rounded-xl overflow-hidden bg-gray-800 flex-shrink-0 relative">
                          <img src={listing.image} alt={listing.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 opacity-80" />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                          <span className="absolute bottom-1 left-1 text-[8px] font-mono font-bold text-white tracking-widest">{listing.category.substring(0,3).toUpperCase()}</span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-1 gap-1 md:gap-0">
                            <h3 className="font-bold text-base md:text-lg text-white truncate max-w-full">{listing.name}</h3>
                            <span className="text-base md:text-lg font-black text-emerald-400 font-mono">₹{listing.price}</span>
                          </div>
                          <div className="flex items-center gap-3 text-xs font-bold text-gray-500 uppercase tracking-widest">
                            <span className="bg-white/5 px-2 py-1 rounded border border-white/5">Q: {listing.quantity} {listing.unit || 'kg'}</span>
                            <span className="flex items-center gap-1 text-amber-500"><Flame className="w-3 h-3"/> High Demand</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <button className="p-2 text-gray-500 hover:text-emerald-400 hover:bg-emerald-900/20 rounded-lg transition-colors border border-transparent hover:border-emerald-900/50">
                            <Eye className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  )) : (
                    <div className="bg-[#121A16] border border-dashed border-gray-800 p-12 text-center text-gray-500 rounded-3xl">
                      <Package className="w-12 h-12 mx-auto mb-4 opacity-20" />
                      <p className="font-bold">No active positions</p>
                      <Link to="/add-product" className="text-emerald-500 hover:text-emerald-400 text-sm mt-2 block font-bold transition-colors">Initialize first listing →</Link>
                    </div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* Sidebar Panel: AI Suggestions & Orders */}
          <div className="space-y-8">
             
             {/* AI Sell Suggestion Assistant */}
             <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="bg-gradient-to-br from-emerald-900/40 to-[#121A16] border border-emerald-500/30 p-6 rounded-3xl relative overflow-hidden shadow-[0_0_30px_rgba(16,185,129,0.1)]">
                <div className="absolute -top-10 -right-10 w-32 h-32 bg-emerald-500/10 blur-3xl rounded-full"></div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/20 flex items-center justify-center border border-emerald-500/50">
                    <Bot className="w-5 h-5 text-emerald-400" />
                  </div>
                  <div>
                    <h3 className="font-black text-white text-lg">AI Assistant</h3>
                    <p className="text-[10px] text-emerald-400 uppercase tracking-widest font-bold">Market Analysis</p>
                  </div>
                </div>
                
                <div className="bg-black/40 border border-white/5 rounded-xl p-4 mb-4 backdrop-blur-sm">
                   <p className="text-gray-300 text-sm font-medium leading-relaxed mb-4">
                     Based on multi-year demand trends and current festival season spikes, Wheat prices are highly volatile.
                   </p>
                   <div className="bg-emerald-500/10 border border-emerald-500/40 rounded-lg p-3">
                     <p className="text-xs text-emerald-300 font-bold uppercase tracking-widest mb-1 flex items-center gap-1"><Zap className="w-3 h-3"/> AI Recommendation</p>
                     <p className="text-lg font-black text-white">Wait 3 Days to Sell</p>
                     <p className="text-xs text-gray-400 mt-1 font-mono">Expected Rally: +8% to ₹2,600</p>
                   </div>
                </div>
                
                <button className="w-full py-3 bg-white/5 hover:bg-white/10 text-white rounded-xl text-sm font-bold transition-colors border border-white/10">
                  Analyze Full Inventory
                </button>
             </motion.div>
             
             {/* Recent Executed Orders */}
             <div className="bg-[#121A16] p-6 rounded-3xl border border-emerald-900/30">
              <h2 className="text-lg font-black text-white mb-6">Recent Executions</h2>
              <div className="space-y-4">
                {orders.length > 0 ? orders.slice(0, 4).map((order) => (
                  <div key={order._id} className="flex items-start gap-3 bg-[#16201b] p-3 rounded-xl border border-gray-800/50 hover:border-emerald-900/50 transition-colors">
                    <div className={`mt-1 h-2 w-2 rounded-full shrink-0 shadow-[0_0_5px_currentColor] ${order.status === 'delivered' ? 'bg-emerald-500 text-emerald-500' : 'bg-amber-500 text-amber-500'}`} />
                    <div className="flex-1 overflow-hidden">
                      <div className="flex justify-between items-start mb-1">
                         <p className="font-bold text-white truncate text-sm">{order.product?.name || 'Asset Trade'}</p>
                         <span className="text-sm font-black text-emerald-400 font-mono">₹{order.totalPrice}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest font-mono">Qty: {order.quantity}</p>
                        <span className="text-[9px] font-black uppercase text-gray-400 px-2 py-0.5 bg-gray-800 rounded">{order.status}</span>
                      </div>
                    </div>
                  </div>
                )) : (
                  <div className="text-center py-6">
                    <AlertCircle className="w-8 h-8 text-gray-700 mx-auto mb-2" />
                    <p className="text-gray-500 font-bold text-xs">No trades executed</p>
                  </div>
                )}
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default FarmerDashboard;
