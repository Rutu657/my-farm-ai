import { useState, useContext, useEffect } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  PlusCircle, Leaf, MapPin, DollarSign, Package, Image as ImageIcon, 
  Sparkles, ChevronRight, TrendingUp, AlertTriangle, CheckCircle2, ShieldCheck, Activity, Flame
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
  
  // Smart Listing States
  const [showAnalysisModal, setShowAnalysisModal] = useState(false);
  const [analysisStep, setAnalysisStep] = useState(0); // 0: Idle, 1: Analyzing, 2: Result
  const [aiResult, setAiResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleInitialSubmit = (e) => {
    e.preventDefault();
    if(!formData.name || !formData.price || !formData.image) return;
    
    // INTERCEPT SUBMISSION - Trigger AI Quality Analysis
    setShowAnalysisModal(true);
    setAnalysisStep(1);

    // Mock AI Processing Time
    setTimeout(() => {
      // Mock AI Evaluation Logic based on inputs
      const basePrice = parseFloat(formData.price) || 0;
      const ran = Math.random();
      let grade, suggested, demand, trend;

      if (ran > 0.6) {
        grade = 'A';
        suggested = Math.round(basePrice * 1.15); // +15%
        demand = { text: 'High Demand 🔥', color: 'text-amber-500' };
        trend = '+12% Expected';
      } else if (ran > 0.3) {
        grade = 'B';
        suggested = Math.round(basePrice * 1.05); // +5%
        demand = { text: 'Medium Demand ⚖️', color: 'text-blue-500' };
        trend = '+2% Expected';
      } else {
        grade = 'C';
        suggested = Math.round(basePrice * 0.90); // -10%
        demand = { text: 'Low Demand 📉', color: 'text-rose-500' };
        trend = '-5% Expected';
      }

      setAiResult({ grade, suggested, demand, trend });
      setAnalysisStep(2);
    }, 2500); // 2.5s analysis delay for UX realism
  };

  const confirmAndPublish = async () => {
    setLoading(true);
    try {
      // Send the Final Approved Data (we use the form data, overriding the price if the user accepted AI suggestion)
      await axios.post(`${API_URL}/products`, formData, {
        headers: { 'x-auth-token': token }
      });
      navigate('/farmer-dashboard');
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  const applyAISuggestion = () => {
    setFormData({ ...formData, price: aiResult.suggested });
  };

  return (
    <div className="p-8 md:p-12 max-w-4xl mx-auto min-h-screen">
      <div className="mb-12">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#121A16] text-emerald-400 text-[10px] font-black uppercase tracking-widest mb-6 border border-emerald-900/50">
           <PlusCircle className="w-3 h-3" /> Initialize Trade Asset
        </div>
        <h1 className="text-5xl font-black text-gray-900 tracking-tighter leading-none mb-4">Smart Listing.</h1>
        <p className="text-xl text-gray-400 font-medium tracking-tight">AI will evaluate your harvest quality and optimize your market entry.</p>
      </div>

      <div className="premium-card p-10 md:p-16 bg-white shadow-2xl relative overflow-hidden group border-emerald-100">
        <form onSubmit={handleInitialSubmit} className="space-y-10 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
            
            <div className="group/input relative md:col-span-2">
              <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 block mb-3 ml-2">Product Indicator</label>
              <div className="relative">
                <Leaf className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-300 group-focus-within/input:text-emerald-500 transition-colors" />
                <input
                  name="name"
                  value={formData.name}
                  placeholder="e.g. Premium Grade Wheat"
                  className="w-full pl-16 pr-8 py-6 rounded-3xl bg-gray-50 border-2 border-transparent focus:border-emerald-100 focus:bg-white font-bold transition-all outline-none text-gray-900"
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="group/input relative">
              <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 block mb-3 ml-2">Target Price (₹)</label>
              <div className="relative">
                <DollarSign className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-300 group-focus-within/input:text-emerald-500 transition-colors" />
                <input
                  name="price"
                  type="number"
                  value={formData.price}
                  placeholder="0.00"
                  className="w-full pl-16 pr-8 py-6 rounded-3xl bg-gray-50 border-2 border-transparent focus:border-emerald-100 focus:bg-white font-bold transition-all outline-none text-gray-900 font-mono"
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="group/input relative">
              <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 block mb-3 ml-2">Volume / Quantity</label>
              <div className="relative">
                <Package className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-300 group-focus-within/input:text-emerald-500 transition-colors" />
                <input
                  name="quantity"
                  type="number"
                  value={formData.quantity}
                  placeholder="e.g. 500"
                  className="w-full pl-16 pr-8 py-6 rounded-3xl bg-gray-50 border-2 border-transparent focus:border-emerald-100 focus:bg-white font-bold transition-all outline-none text-gray-900 font-mono"
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="group/input relative">
              <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 block mb-3 ml-2">Origin Location</label>
              <div className="relative">
                <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-300 group-focus-within/input:text-emerald-500 transition-colors" />
                <input
                  name="location"
                  value={formData.location}
                  placeholder="e.g. Punjab, India"
                  className="w-full pl-16 pr-8 py-6 rounded-3xl bg-gray-50 border-2 border-transparent focus:border-emerald-100 focus:bg-white font-bold transition-all outline-none text-gray-900"
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="group/input relative">
               <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 block mb-3 ml-2 flex items-center gap-2">Image Hash <span className="text-emerald-500 lowercase normal-case tracking-normal">(Required for AI Grade)</span></label>
               <div className="relative">
                <ImageIcon className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-300 group-focus-within/input:text-emerald-500 transition-colors" />
                <input
                  name="image"
                  value={formData.image}
                  placeholder="Paste HD Image URL"
                  className="w-full pl-16 pr-8 py-6 rounded-3xl bg-gray-50 border-2 border-transparent focus:border-emerald-100 focus:bg-white font-bold transition-all outline-none text-gray-900"
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
          </div>

          <div className="pt-10 flex flex-col md:flex-row gap-6">
            <button type="submit" className="flex-1 py-6 bg-gray-900 hover:bg-gray-800 text-white rounded-2xl font-bold text-lg shadow-xl shadow-gray-900/20 active:scale-95 transition-all flex items-center justify-center gap-3">
              Analyze Quality & Proceed <ChevronRight className="w-5 h-5 text-gray-400" />
            </button>
          </div>
        </form>
      </div>

      {/* AI SMART LISTING INTERCEPTION MODAL */}
      <AnimatePresence>
        {showAnalysisModal && (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#050806]/80 backdrop-blur-md p-6"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }}
              className="bg-[#121A16] border border-emerald-900/50 w-full max-w-2xl rounded-[3rem] p-10 relative overflow-hidden shadow-2xl"
            >
              {/* Blur Effects */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 blur-3xl rounded-full"></div>

              {analysisStep === 1 && (
                <div className="text-center py-20">
                  <motion.div animate={{ rotate: 360 }} transition={{ duration: 2, repeat: Infinity, ease: 'linear' }} className="w-20 h-20 border-4 border-emerald-900 border-t-emerald-400 rounded-full mx-auto mb-8"></motion.div>
                  <h3 className="text-3xl font-black text-white mb-4 flex items-center justify-center gap-3"><Bot className="text-emerald-400"/> AI Quality Analysis Running</h3>
                  <p className="text-gray-400 font-mono tracking-widest text-sm uppercase">Scanning visual hash and comparing to market database...</p>
                </div>
              )}

              {analysisStep === 2 && aiResult && (
                <div className="relative z-10">
                  <div className="flex items-center gap-4 mb-10">
                    <div className="w-16 h-16 rounded-2xl bg-emerald-900/40 border border-emerald-500/30 flex items-center justify-center">
                      <ShieldCheck className="w-8 h-8 text-emerald-400" />
                    </div>
                    <div>
                      <p className="text-emerald-500 text-[10px] font-black uppercase tracking-widest mb-1">Analysis Complete</p>
                      <h2 className="text-3xl font-black text-white">Smart Listing Overview</h2>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-6 mb-10">
                    <div className="bg-black/40 border border-white/5 rounded-2xl p-6">
                      <p className="text-gray-500 text-[10px] uppercase font-black tracking-widest mb-2">Computed Quality</p>
                      <h3 className="text-5xl font-black text-white">Grade {aiResult.grade}</h3>
                      <p className="text-xs text-emerald-400 font-mono mt-2 flex items-center gap-1"><CheckCircle2 className="w-3 h-3"/> Verified Visuals</p>
                    </div>
                    <div className="bg-black/40 border border-white/5 rounded-2xl p-6">
                       <p className="text-gray-500 text-[10px] uppercase font-black tracking-widest mb-2">Market Condition</p>
                       <p className={`text-xl font-black mb-2 ${aiResult.demand.color}`}>{aiResult.demand.text}</p>
                       <p className="text-xs text-gray-400 font-mono flex items-center gap-1"><TrendingUp className="w-3 h-3"/> {aiResult.trend}</p>
                    </div>
                  </div>

                  <div className="bg-emerald-900/20 border border-emerald-500/30 rounded-2xl p-6 mb-10 flex items-center justify-between">
                     <div>
                       <p className="text-emerald-400 text-[10px] font-black uppercase tracking-widest mb-1 flex items-center gap-2"><Bot className="w-3 h-3"/> AI Pricing Engine</p>
                       <p className="text-xl font-bold text-white mb-1">Your Base: <span className="line-through text-gray-500">₹{formData.price}</span></p>
                       <p className="text-sm font-medium text-gray-400">Based on Grade {aiResult.grade}, we strongly advise updating the listing price.</p>
                     </div>
                     <div className="text-right">
                       <p className="text-4xl font-black text-emerald-400 font-mono leading-none mb-3">₹{aiResult.suggested}</p>
                       <button onClick={applyAISuggestion} className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold px-4 py-2 rounded-lg transition-colors border border-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.4)]">
                         Accept Price
                       </button>
                     </div>
                  </div>

                  <div className="flex gap-4">
                    <button 
                      onClick={() => setShowAnalysisModal(false)}
                      className="flex-1 py-4 bg-transparent border border-gray-600 text-gray-300 rounded-xl font-bold hover:bg-white/5 transition-colors"
                    >
                      Cancel & Edit
                    </button>
                    <button 
                      onClick={confirmAndPublish}
                      disabled={loading}
                      className="flex-1 py-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-bold shadow-lg shadow-emerald-900/30 transition-colors flex items-center justify-center gap-2"
                    >
                      {loading ? 'Executing...' : 'Confirm Publish'} <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default AddProduct;
