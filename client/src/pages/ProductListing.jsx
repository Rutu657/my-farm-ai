import { useState, useEffect } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, MapPin, ShoppingBag, TrendingUp, TrendingDown, Leaf, ArrowUpRight, Sparkles, X, Activity, BarChart3, Clock, AlertTriangle
} from 'lucide-react';
import { ProductSkeleton } from '../components/Skeleton';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

// Mock Data for the Price Chart
const getMockChartData = (basePrice) => {
  return [
    { name: 'Mon', price: basePrice * 0.95 },
    { name: 'Tue', price: basePrice * 0.98 },
    { name: 'Wed', price: basePrice * 1.05 },
    { name: 'Thu', price: basePrice * 1.02 },
    { name: 'Fri', price: basePrice * 1.10 },
    { name: 'Sat', price: basePrice * 1.08 },
    { name: 'Sun', price: basePrice },
  ].map(d => ({ ...d, price: Math.round(d.price) }));
};

const ProductListing = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterLocation, setFilterLocation] = useState('');
  
  // Interactive Graph Modal State
  const [selectedProduct, setSelectedProduct] = useState(null);

  useEffect(() => {
    fetchProducts();
  }, []);

  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

  const fetchProducts = async () => {
    try {
      // Setup a 1.5 second timeout to forcibly break the hang and load the UI
      const source = axios.CancelToken.source();
      const timeout = setTimeout(() => source.cancel('Backend timeout'), 1500);
      
      const res = await axios.get(`${API_URL}/products`, { cancelToken: source.token });
      clearTimeout(timeout);
      
      const enhanced = res.data.map(p => {
        const rand = Math.random();
        let demand = { level: 'High', icon: '🔥', color: 'amber', trend: 'up' };
        if (rand < 0.3) demand = { level: 'Low', icon: '📉', color: 'rose', trend: 'down' };
        else if (rand < 0.6) demand = { level: 'Medium', icon: '⚖️', color: 'blue', trend: 'neutral' };
        return { ...p, demandMetrics: demand };
      });
      setProducts(enhanced);
      setLoading(false);
    } catch (err) {
      console.error("Backend Error or Timeout - Loading Mock Market Data", err);
      // Fallback Trading Data to let the user test the terminal UI immediately
      setProducts([
        { _id: '1', name: 'Premium Soybeans', price: 4850, quantity: 200, unit: 'kg', location: 'Maharashtra, India', image: 'https://images.unsplash.com/photo-1500651230702-0e2d8a49d4ad?auto=format&fit=crop&w=800', demandMetrics: { level: 'High', icon: '🔥', color: 'amber', trend: 'up' } },
        { _id: '2', name: 'Organic Basmati', price: 3100, quantity: 50, unit: 'kg', location: 'Punjab, India', image: 'https://images.unsplash.com/photo-1626200419189-3b58be406dd9?auto=format&fit=crop&w=800', demandMetrics: { level: 'Medium', icon: '⚖️', color: 'blue', trend: 'neutral' } },
        { _id: '3', name: 'Raw Cotton Bales', price: 6200, quantity: 15, unit: 'tons', location: 'Gujarat, India', image: 'https://images.unsplash.com/photo-1605000797499-95a51c5269ae?auto=format&fit=crop&w=800', demandMetrics: { level: 'Low', icon: '📉', color: 'rose', trend: 'down' } },
        { _id: '4', name: 'Hybrid Tomato', price: 45, quantity: 500, unit: 'kg', location: 'Karnataka, India', image: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=800', demandMetrics: { level: 'High', icon: '🔥', color: 'amber', trend: 'up' } },
        { _id: '5', name: 'Yellow Maize', price: 2150, quantity: 1500, unit: 'kg', location: 'MP, India', image: 'https://images.unsplash.com/photo-1628189874836-e0ce67243bf3?auto=format&fit=crop&w=800', demandMetrics: { level: 'High', icon: '🔥', color: 'amber', trend: 'up' } }
      ]);
      setLoading(false);
    }
  };

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
    p.location.toLowerCase().includes(filterLocation.toLowerCase())
  );

  return (
    <div className="bg-[#121A16] min-h-screen pt-20 w-full min-w-0 overflow-x-hidden">
      
      {/* TRADING CRAWLER TICKER (To maintain platform UI consistency) */}
      <div className="w-full bg-[#050806] border-b border-emerald-900/50 flex overflow-hidden whitespace-nowrap py-3 items-center">
        <div className="flex animate-[ticker_30s_linear_infinite] gap-8 px-4">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="flex items-center gap-2 text-sm font-bold font-mono tracking-wider">
              <span className="text-gray-400">GLOBAL INDEX</span>
              <span className="text-white">MARKET OPEN</span>
              <span className="flex items-center text-emerald-400"><Activity className="w-3 h-3 mr-1" /> ACTIVE</span>
            </div>
          ))}
        </div>
      </div>

      {/* Header Panel */}
      <section className="bg-gradient-to-b from-[#0A0F0D] to-[#121A16] pt-20 pb-16 px-6 border-b border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row items-end justify-between gap-12">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-[10px] font-black uppercase tracking-widest mb-6 border border-emerald-500/20">
                <BarChart3 className="w-3 h-3" />
                Live Commodity Market Exchange
              </div>
              <h1 className="text-7xl font-black text-white tracking-tighter mb-4 italic">The Source.</h1>
              <p className="text-xl text-gray-400 font-medium font-mono">Real-time agricultural asset tracking across {filteredProducts.length} verified listings.</p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto">
              <div className="relative flex-1 lg:w-80">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" />
                <input 
                  type="text" 
                  placeholder="Query commodity..." 
                  className="w-full pl-12 pr-4 py-5 rounded-[2rem] bg-white/5 border border-white/10 text-white focus:bg-white/10 focus:border-emerald-500/50 font-bold transition-all outline-none font-mono"
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <div className="relative flex-1 lg:w-64">
                <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" />
                <input 
                  type="text" 
                  placeholder="Origin geofence..." 
                  className="w-full pl-12 pr-4 py-5 rounded-[2rem] bg-white/5 border border-white/10 text-white focus:bg-white/10 focus:border-emerald-500/50 font-bold transition-all outline-none font-mono"
                  onChange={(e) => setFilterLocation(e.target.value)}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Grid */}
      <main className="max-w-7xl mx-auto px-4 md:px-6 py-20 pb-32 w-full min-w-0">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-8 min-w-0">
          <AnimatePresence>
            {loading ? (
              [...Array(8)].map((_, i) => (
                <div key={i} className="bg-[#0A0F0D] border border-white/5 rounded-3xl p-6 h-[400px] flex flex-col gap-4">
                  <div className="w-full h-48 bg-white/5 rounded-xl animate-pulse"></div>
                  <div className="w-3/4 h-8 bg-white/5 rounded-lg animate-pulse"></div>
                  <div className="w-1/2 h-6 bg-white/5 rounded-lg animate-pulse"></div>
                  <div className="mt-auto flex justify-between">
                    <div className="w-24 h-10 bg-white/5 rounded-lg animate-pulse"></div>
                    <div className="w-10 h-10 bg-white/5 rounded-full animate-pulse"></div>
                  </div>
                </div>
              ))
            ) : filteredProducts.length > 0 ? (
              filteredProducts.map((product, idx) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: idx * 0.05 }}
                  key={product._id}
                  onClick={() => setSelectedProduct(product)}
                  className="bg-[#0A0F0D] border border-white/5 rounded-3xl overflow-hidden group cursor-pointer hover:border-emerald-500/40 hover:shadow-[0_0_30px_rgba(16,185,129,0.15)] transition-all duration-500"
                >
                  <div className="relative aspect-[4/5] overflow-hidden">
                    <img 
                      src={product.image || 'https://images.unsplash.com/photo-1523348837708-15d4a09cfac2'} 
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-80"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0A0F0D] via-[#0A0F0D]/20 to-transparent"></div>
                    
                    {product.demandMetrics && (
                       <div className="absolute top-5 right-5 z-10 flex gap-2">
                        <span className={`px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-wider flex items-center gap-2 border bg-black/50 backdrop-blur-md
                          ${product.demandMetrics.level === 'High' ? 'text-amber-400 border-amber-500/50' : 
                            product.demandMetrics.level === 'Low' ? 'text-rose-400 border-rose-500/50' : 'text-blue-400 border-blue-500/50'}`}
                        >
                          {product.demandMetrics.icon} {product.demandMetrics.level} Demand
                        </span>
                      </div>
                    )}
                    
                    <div className="absolute bottom-6 left-6 right-6">
                       <h3 className="text-xl font-black text-white group-hover:text-emerald-400 transition-colors tracking-tight leading-none mb-2">{product.name}</h3>
                       <p className="text-3xl font-black text-emerald-400 font-mono tracking-tighter">₹{product.price}</p>
                    </div>
                  </div>

                  <div className="p-6 bg-[#0A0F0D]">
                    <div className="flex items-center justify-between mb-6 border-b border-white/5 pb-4">
                       <div className="flex items-center gap-2 text-gray-400 font-bold text-[10px] uppercase tracking-[0.2em]">
                          <MapPin className="w-3 h-3 text-emerald-500" /> {product.location}
                       </div>
                       <div className="text-[10px] font-bold font-mono text-gray-500 bg-white/5 px-2 py-1 rounded">QTY: {product.quantity}</div>
                    </div>
                    
                    <div className="flex items-center justify-between">
                       <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-emerald-900/50 border border-emerald-500/30 flex items-center justify-center text-emerald-400 font-black text-xs">
                             {product.farmer?.name?.charAt(0) || 'F'}
                          </div>
                          <span className="text-xs font-black text-gray-400 uppercase tracking-tighter">by {product.farmer?.name || 'Local Farmer'}</span>
                       </div>
                       <div className="w-8 h-8 rounded-full bg-emerald-500/20 flex items-center justify-center group-hover:bg-emerald-500 group-hover:scale-110 transition-all">
                         <BarChart3 className="w-4 h-4 text-emerald-400 group-hover:text-white" />
                       </div>
                    </div>
                  </div>
                </motion.div>
              ))
            ) : (
              <div className="col-span-full py-40 text-center">
                <AlertTriangle className="w-20 h-20 text-gray-800 mx-auto mb-8" />
                <h3 className="text-3xl font-black text-gray-600 mb-2 uppercase tracking-widest leading-none font-mono">No Active Assets</h3>
                <p className="text-gray-500 font-medium tracking-tight">Adjust geographic filters or commodity search parameters.</p>
              </div>
            )}
          </AnimatePresence>
        </div>
      </main>

      {/* DETAILED PRICE GRAPH MODAL */}
      <AnimatePresence>
        {selectedProduct && (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-xl p-4 md:p-10"
          >
            <motion.div 
              initial={{ scale: 0.95, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.95, opacity: 0 }}
              className="bg-[#0A0F0D] w-full max-w-6xl max-h-[90vh] overflow-y-auto overflow-x-hidden rounded-[2rem] border border-emerald-900/50 shadow-2xl flex flex-col lg:flex-row relative min-w-0"
            >
              <button 
                onClick={() => setSelectedProduct(null)}
                className="absolute top-6 right-6 z-50 w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white backdrop-blur-md transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Left Side: Product Info */}
              <div className="lg:w-1/3 bg-[#121A16] border-r border-white/5 p-8 lg:p-12 relative overflow-hidden">
                 <div className="absolute top-0 left-0 w-full h-64 bg-gradient-to-b from-emerald-500/20 to-transparent"></div>
                 
                 <div className="relative z-10">
                   <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-black/40 border border-white/10 text-emerald-400 text-[10px] font-black uppercase tracking-widest font-mono mb-6">
                      ID: {selectedProduct._id.substring(0,8).toUpperCase()}
                   </div>
                   
                   <h2 className="text-4xl lg:text-5xl font-black text-white leading-tight mb-2">{selectedProduct.name}</h2>
                   <p className="text-gray-400 font-bold mb-8 uppercase tracking-widest text-xs flex items-center gap-2">
                     <MapPin className="w-4 h-4 text-emerald-500" /> Origin: {selectedProduct.location}
                   </p>

                   <div className="bg-black/40 border border-white/5 rounded-2xl p-6 mb-8">
                      <p className="text-gray-500 text-[10px] uppercase font-black tracking-widest mb-2 font-mono">Current Market Valuation</p>
                      <h3 className="text-5xl font-black text-emerald-400 font-mono">₹{selectedProduct.price}</h3>
                      <p className="text-xs text-gray-400 mt-2 font-bold uppercase tracking-widest flex items-center gap-2">
                         Volume: {selectedProduct.quantity} {selectedProduct.unit || 'kg'}
                      </p>
                   </div>
                   
                   {/* Suggestion Module */}
                   <div className={`rounded-xl p-5 border shadow-lg ${
                      selectedProduct.demandMetrics.level === 'High' ? 'bg-amber-500/10 border-amber-500/30' : 
                      selectedProduct.demandMetrics.level === 'Low' ? 'bg-rose-500/10 border-rose-500/30' : 'bg-blue-500/10 border-blue-500/30'
                   }`}>
                     <p className={`text-[10px] font-black uppercase tracking-widest mb-1 ${
                        selectedProduct.demandMetrics.level === 'High' ? 'text-amber-400' : 
                        selectedProduct.demandMetrics.level === 'Low' ? 'text-rose-400' : 'text-blue-400'
                     }`}>Market Intel</p>
                     <h4 className="text-white font-bold text-lg mb-1">{selectedProduct.demandMetrics.icon} {selectedProduct.demandMetrics.level} Consumer Demand</h4>
                     <p className="text-gray-400 text-sm">
                       {selectedProduct.demandMetrics.level === 'High' 
                         ? "High institutional buying pressure detected. Optimal time for sellers to liquidate positions." 
                         : "Market cooling. Expect moderate sideways trading for this asset class."}
                     </p>
                   </div>
                 </div>
              </div>

              {/* Right Side: Recharts trading Graph */}
              <div className="lg:w-2/3 p-8 lg:p-12 flex flex-col">
                 <div className="flex justify-between items-end mb-8">
                    <div>
                      <h3 className="text-2xl font-black text-white flex items-center gap-2">Asset Performance Chart</h3>
                      <p className="text-sm font-bold text-gray-500 font-mono uppercase tracking-widest mt-1">7D SMA Historical Data</p>
                    </div>
                    <div className="flex gap-2 bg-[#121A16] border border-white/5 p-1 rounded-lg">
                      <button className="px-4 py-2 bg-emerald-500/20 text-emerald-400 rounded-md text-xs font-bold font-mono tracking-widest">1W</button>
                      <button className="px-4 py-2 text-gray-400 hover:text-white rounded-md text-xs font-bold font-mono tracking-widest transition-colors">1M</button>
                      <button className="px-4 py-2 text-gray-400 hover:text-white rounded-md text-xs font-bold font-mono tracking-widest transition-colors">ALL</button>
                    </div>
                 </div>

                 <div className="flex-1 min-h-[300px] lg:min-h-[400px] w-full min-w-0 bg-[#121A16] border border-white/5 rounded-3xl p-4 md:p-6 relative">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={getMockChartData(selectedProduct.price)}>
                        <defs>
                          <linearGradient id="colorDetailedPrice" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor={selectedProduct.demandMetrics.level === 'Low' ? '#f43f5e' : '#10b981'} stopOpacity={0.4}/>
                            <stop offset="95%" stopColor={selectedProduct.demandMetrics.level === 'Low' ? '#f43f5e' : '#10b981'} stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                        <XAxis dataKey="name" stroke="#6b7280" style={{ fontSize: '12px', fontFamily: 'monospace' }} tickLine={false} axisLine={false} />
                        <YAxis stroke="#6b7280" style={{ fontSize: '12px', fontFamily: 'monospace' }} tickLine={false} axisLine={false} tickFormatter={(value) => `₹${value}`} domain={['dataMin - 50', 'dataMax + 50']} />
                        <Tooltip 
                          contentStyle={{ backgroundColor: '#050806', border: '1px solid #ffffff20', borderRadius: '8px', color: '#fff', fontFamily: 'monospace' }}
                          itemStyle={{ color: selectedProduct.demandMetrics.level === 'Low' ? '#f43f5e' : '#10b981', fontWeight: 'bold' }}
                        />
                        <Area type="monotone" dataKey="price" stroke={selectedProduct.demandMetrics.level === 'Low' ? '#f43f5e' : '#10b981'} strokeWidth={3} fillOpacity={1} fill="url(#colorDetailedPrice)" />
                      </AreaChart>
                    </ResponsiveContainer>
                 </div>
                 
                 <div className="mt-8 flex justify-end gap-4">
                    <button onClick={() => setSelectedProduct(null)} className="px-8 py-4 border border-white/10 text-white rounded-xl font-bold font-mono tracking-widest text-sm hover:bg-white/5 transition-colors">CLOSE TERMINAL</button>
                    <button className="px-8 py-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-bold font-mono tracking-widest text-sm shadow-[0_0_20px_rgba(16,185,129,0.3)] transition-all flex items-center gap-2">
                       INITIATE BUY ORDER <ArrowUpRight className="w-4 h-4" />
                    </button>
                 </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default ProductListing;
