import { useState, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  PlusCircle, 
  Leaf, 
  MapPin, 
  DollarSign, 
  Package, 
  Image as ImageIcon, 
  Sparkles,
  ChevronRight,
  TrendingUp
} from 'lucide-react';

const AddProduct = () => {
  const { token } = useContext(AuthContext);
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    quantity: '',
    location: '',
    image: '',
    unit: 'kg'
  });
  const [aiPrice, setAiPrice] = useState(null);
  const [loading, setLoading] = useState(false);

  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    // Trigger dummy AI suggestion
    if (e.target.name === 'name' && e.target.value.length > 3) {
      setAiPrice(Math.floor(Math.random() * (2000 - 500) + 500));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.post(`${API_URL}/products`, formData, {
        headers: { 'x-auth-token': token }
      });
      navigate('/farmer-dashboard');
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  return (
    <div className="p-8 md:p-12 max-w-4xl mx-auto min-h-screen">
      <div className="mb-12">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-black uppercase tracking-widest mb-6 border border-emerald-100">
           <PlusCircle className="w-3 h-3" /> New Listing
        </div>
        <h1 className="text-6xl font-black text-gray-900 tracking-tighter italic leading-none mb-4">Create Source.</h1>
        <p className="text-xl text-gray-400 font-medium">Add your fresh harvest to the FarmConnect ecosystem.</p>
      </div>

      <div className="premium-card p-10 md:p-16 bg-white shadow-2xl relative overflow-hidden group">
        <form onSubmit={handleSubmit} className="space-y-10 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
            
            <div className="group/input relative md:col-span-2">
              <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-300 block mb-3 ml-2">Product Name</label>
              <div className="relative">
                <Leaf className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-300 group-focus-within/input:text-emerald-600 transition-colors" />
                <input
                  name="name"
                  placeholder="e.g. Organic Basmati Rice"
                  className="w-full pl-16 pr-8 py-6 rounded-3xl bg-gray-50 border-none focus:ring-2 focus:ring-emerald-500/20 font-bold transition-all outline-none text-gray-900"
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="group/input relative">
              <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-300 block mb-3 ml-2">Base Price (₹)</label>
              <div className="relative">
                <DollarSign className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-300 group-focus-within/input:text-emerald-600 transition-colors" />
                <input
                  name="price"
                  type="number"
                  placeholder="0.00"
                  className="w-full pl-16 pr-8 py-6 rounded-3xl bg-gray-50 border-none focus:ring-2 focus:ring-emerald-500/20 font-bold transition-all outline-none text-gray-900"
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="group/input relative">
              <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-300 block mb-3 ml-2">Stock Amount</label>
              <div className="relative">
                <Package className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-300 group-focus-within/input:text-emerald-600 transition-colors" />
                <input
                  name="quantity"
                  type="number"
                  placeholder="e.g. 500"
                  className="w-full pl-16 pr-8 py-6 rounded-3xl bg-gray-50 border-none focus:ring-2 focus:ring-emerald-500/20 font-bold transition-all outline-none text-gray-900"
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="group/input relative">
              <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-300 block mb-3 ml-2">Farm Location</label>
              <div className="relative">
                <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-300 group-focus-within/input:text-emerald-600 transition-colors" />
                <input
                  name="location"
                  placeholder="e.g. Punjab, India"
                  className="w-full pl-16 pr-8 py-6 rounded-3xl bg-gray-50 border-none focus:ring-2 focus:ring-emerald-500/20 font-bold transition-all outline-none text-gray-900"
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="group/input relative">
               <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-300 block mb-3 ml-2">Product Image Hash/URL</label>
               <div className="relative">
                <ImageIcon className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-300 group-focus-within/input:text-emerald-600 transition-colors" />
                <input
                  name="image"
                  placeholder="Paste URL or hash"
                  className="w-full pl-16 pr-8 py-6 rounded-3xl bg-gray-50 border-none focus:ring-2 focus:ring-emerald-500/20 font-bold transition-all outline-none text-gray-900"
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
          </div>

          {aiPrice && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-emerald-950 p-8 rounded-[2rem] border border-emerald-800 flex items-center justify-between"
            >
              <div className="flex items-center gap-6">
                <div className="w-14 h-14 bg-emerald-600 rounded-2xl flex items-center justify-center text-white">
                  <Sparkles className="w-7 h-7" />
                </div>
                <div>
                  <p className="text-emerald-500 text-[10px] font-black uppercase tracking-widest mb-1">AI Price Guard</p>
                  <p className="text-white font-bold leading-snug">Fair Market Suggestion: <span className="text-emerald-400 font-black text-xl">₹{aiPrice}</span></p>
                </div>
              </div>
              <button 
                type="button" 
                onClick={() => setFormData({...formData, price: aiPrice})}
                className="px-6 py-3 bg-white text-emerald-950 rounded-2xl font-black text-xs hover:scale-105 transition-transform"
              >
                Apply
              </button>
            </motion.div>
          )}

          <div className="pt-10 flex flex-col md:flex-row gap-6">
            <button
              type="submit"
              disabled={loading}
              className="btn-premium-primary flex-1 py-7 text-xl shadow-2xl shadow-emerald-900/30"
            >
              {loading ? 'Sourcing...' : 'Publish Listing'} <ChevronRight className="w-6 h-6" />
            </button>
            <button
              type="button"
              onClick={() => navigate('/farmer-dashboard')}
              className="btn-premium-secondary px-10 py-7 font-black"
            >
              Discard
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddProduct;
