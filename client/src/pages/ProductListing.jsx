import { useState, useEffect } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, 
  MapPin, 
  ShoppingBag, 
  TrendingUp, 
  Leaf,
  ArrowUpRight,
  Sparkles
} from 'lucide-react';
import { ProductSkeleton } from '../components/Skeleton';

const ProductListing = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterLocation, setFilterLocation] = useState('');

  useEffect(() => {
    fetchProducts();
  }, []);

  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

  const fetchProducts = async () => {
    try {
      const res = await axios.get(`${API_URL}/products`);
      setProducts(res.data);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
    p.location.toLowerCase().includes(filterLocation.toLowerCase())
  );

  return (
    <div className="bg-[#F4F7F4] min-h-screen">
      {/* Header Panel */}
      <section className="bg-white pt-32 pb-16 px-6 border-b border-emerald-50">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row items-end justify-between gap-12">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-black uppercase tracking-widest mb-6 border border-emerald-100">
                <Sparkles className="w-3 h-3" />
                Live Marketplace
              </div>
              <h1 className="text-7xl font-black text-gray-900 tracking-tighter mb-4 italic">The Source.</h1>
              <p className="text-xl text-gray-400 font-medium">Browse fresh, seasonal produce directly from the ground.</p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto">
              <div className="relative flex-1 lg:w-80">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input 
                  type="text" 
                  placeholder="Search produce..." 
                  className="w-full pl-12 pr-4 py-5 rounded-[2rem] bg-gray-50 border-emerald-50 focus:bg-white focus:ring-2 focus:ring-emerald-500/20 font-bold transition-all outline-none"
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <div className="relative flex-1 lg:w-64">
                <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input 
                  type="text" 
                  placeholder="Location..." 
                  className="w-full pl-12 pr-4 py-5 rounded-[2rem] bg-gray-50 border-emerald-50 focus:bg-white focus:ring-2 focus:ring-emerald-500/20 font-bold transition-all outline-none"
                  onChange={(e) => setFilterLocation(e.target.value)}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Grid */}
      <main className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10">
          <AnimatePresence>
            {loading ? (
              [...Array(8)].map((_, i) => <ProductSkeleton key={i} />)
            ) : filteredProducts.length > 0 ? (
              filteredProducts.map((product, idx) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: idx * 0.05 }}
                  key={product._id}
                  className="premium-card group cursor-pointer"
                >
                  <div className="relative aspect-[4/5] overflow-hidden">
                    <img 
                      src={product.image || 'https://images.unsplash.com/photo-1523348837708-15d4a09cfac2'} 
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute top-5 left-5 z-10">
                      <span className="glass px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-wider text-emerald-900 flex items-center gap-2">
                        <Leaf className="w-3 h-3" /> Fresh
                      </span>
                    </div>
                    {product.demandLevel && (
                       <div className="absolute top-5 right-5 z-10">
                        <span className={`px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-wider flex items-center gap-2 shadow-lg ${
                          product.demandLevel === 'High' ? 'bg-amber-400 text-amber-950 font-black' : 'glass text-gray-500'
                        }`}>
                          <TrendingUp className="w-3 h-3" /> {product.demandLevel} Demand
                        </span>
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                       <button className="btn-premium-primary w-full shadow-2xl shadow-emerald-900/40">
                          Purchase Now
                       </button>
                    </div>
                  </div>

                  <div className="p-8">
                    <div className="flex justify-between items-start mb-3">
                       <h3 className="text-2xl font-black text-gray-900 group-hover:text-emerald-700 transition-colors uppercase italic tracking-tighter leading-none">{product.name}</h3>
                       <p className="text-2xl font-black text-emerald-700 tracking-tighter">₹{product.price}</p>
                    </div>
                    <div className="flex items-center gap-2 text-gray-400 font-bold text-[10px] mb-6 uppercase tracking-[0.2em]">
                       <MapPin className="w-3 h-3" /> {product.location}
                    </div>
                    
                    <div className="pt-6 border-t border-gray-50 flex items-center justify-between">
                       <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700 font-black text-xs">
                             {product.farmer?.name?.charAt(0) || 'F'}
                          </div>
                          <span className="text-xs font-black text-gray-400 uppercase tracking-tighter">by {product.farmer?.name || 'Local Farmer'}</span>
                       </div>
                       <ArrowUpRight className="w-5 h-5 text-gray-300 group-hover:text-emerald-700 transition-all transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </div>
                  </div>
                </motion.div>
              ))
            ) : (
              <div className="col-span-full py-40 text-center">
                <Sparkles className="w-20 h-20 text-gray-200 mx-auto mb-8" />
                <h3 className="text-3xl font-black text-gray-300 italic mb-2 uppercase tracking-widest leading-none">The baskets are empty</h3>
                <p className="text-gray-400 font-medium tracking-tight">Try adjusting your filters to find fresh produce.</p>
              </div>
            )}
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
};

export default ProductListing;
