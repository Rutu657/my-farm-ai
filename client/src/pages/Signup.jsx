import { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { UserPlus, ArrowRight, Sparkles, Mail, Lock, User, Briefcase, ShoppingBag } from 'lucide-react';

const Signup = () => {
  const [formData, setFormData] = useState({ name: '', email: '', password: '', role: 'buyer' });
  const { signup } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await signup(formData);
    if (res && res.user) {
      navigate(res.user.role === 'farmer' ? '/farmer-dashboard' : '/buyer-dashboard');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-emerald-50 via-white to-white overflow-hidden relative">
      <div className="absolute top-[10%] left-[10%] w-[30rem] h-[30rem] bg-emerald-100/30 rounded-full blur-[100px] -z-10" />
      <div className="absolute bottom-[10%] right-[10%] w-[20rem] h-[20rem] bg-amber-50/40 rounded-full blur-[80px] -z-10" />

      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-2xl"
      >
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-900/5 text-emerald-800 text-[10px] font-black uppercase tracking-widest mb-6 border border-emerald-900/10">
            <Sparkles className="w-3 h-3" /> New Partnership
          </div>
          <h1 className="text-7xl font-black text-gray-900 tracking-tighter italic mb-4 leading-none">Join the <br /> Ecosystem.</h1>
          <p className="text-gray-400 font-medium">Create your My Farm AI identity.</p>
        </div>

        <div className="glass p-10 md:p-16 rounded-[4rem] border-white shadow-2xl relative overflow-hidden group">
          <form onSubmit={handleSubmit} className="space-y-8 relative z-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="group/input relative md:col-span-2">
                <User className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within/input:text-emerald-600 transition-colors" />
                <input
                  type="text"
                  placeholder="Full Name"
                  className="w-full pl-16 pr-8 py-5 rounded-3xl bg-gray-50 border-none focus:ring-2 focus:ring-emerald-500/20 font-bold transition-all outline-none"
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>
              <div className="group/input relative flex-1">
                <Mail className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within/input:text-emerald-600 transition-colors" />
                <input
                  type="email"
                  placeholder="Email"
                  className="w-full pl-16 pr-8 py-5 rounded-3xl bg-gray-50 border-none focus:ring-2 focus:ring-emerald-500/20 font-bold transition-all outline-none"
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                />
              </div>
              <div className="group/input relative flex-1">
                <Lock className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within/input:text-emerald-600 transition-colors" />
                <input
                  type="password"
                  placeholder="Password"
                  className="w-full pl-16 pr-8 py-5 rounded-3xl bg-gray-50 border-none focus:ring-2 focus:ring-emerald-500/20 font-bold transition-all outline-none"
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => setFormData({ ...formData, role: 'buyer' })}
                className={`py-8 rounded-[2rem] font-black uppercase tracking-tighter text-xl transition-all border-2 flex flex-col items-center gap-3 ${
                  formData.role === 'buyer' ? 'bg-emerald-700 text-white border-emerald-700 shadow-xl shadow-emerald-900/30' : 'bg-white border-gray-100 text-gray-300'
                }`}
              >
                <div className={`p-4 rounded-2xl ${formData.role === 'buyer' ? 'bg-emerald-600' : 'bg-gray-50'}`}>
                  <ShoppingBag className="w-8 h-8" />
                </div>
                Buyer
              </button>
              <button
                type="button"
                onClick={() => setFormData({ ...formData, role: 'farmer' })}
                className={`py-8 rounded-[2rem] font-black uppercase tracking-tighter text-xl transition-all border-2 flex flex-col items-center gap-3 ${
                  formData.role === 'farmer' ? 'bg-emerald-700 text-white border-emerald-700 shadow-xl shadow-emerald-900/30' : 'bg-white border-gray-100 text-gray-300'
                }`}
              >
                 <div className={`p-4 rounded-2xl ${formData.role === 'farmer' ? 'bg-emerald-600' : 'bg-gray-50'}`}>
                  <Briefcase className="w-8 h-8" />
                </div>
                Farmer
              </button>
            </div>

            <button type="submit" className="btn-premium-primary w-full py-6 text-xl shadow-2xl shadow-emerald-900/30">
              Create Account <ArrowRight className="w-6 h-6" />
            </button>
          </form>

          <p className="text-center mt-10 text-sm font-bold text-gray-400">
            Already part of the network? <Link to="/login" className="text-emerald-700 hover:underline">Log in</Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default Signup;
