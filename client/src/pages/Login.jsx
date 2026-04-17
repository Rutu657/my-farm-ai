import { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { LogIn, ArrowRight, Sparkles, Mail, Lock } from 'lucide-react';

const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await login(formData.email, formData.password);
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
        className="w-full max-w-xl"
      >
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-900/5 text-emerald-800 text-[10px] font-black uppercase tracking-widest mb-6 border border-emerald-900/10">
            <Sparkles className="w-3 h-3" /> Secure Access
          </div>
          <h1 className="text-7xl font-black text-gray-900 tracking-tighter italic mb-4">Welcome Back.</h1>
          <p className="text-gray-400 font-medium">Entering the My Farm AI marketplace.</p>
        </div>

        <div className="glass p-10 md:p-16 rounded-[3rem] border-white shadow-2xl relative overflow-hidden group">
          <form onSubmit={handleSubmit} className="space-y-8 relative z-10">
            <div className="space-y-6">
              <div className="group/input relative">
                <Mail className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within/input:text-emerald-600 transition-colors" />
                <input
                  type="email"
                  placeholder="Email Address"
                  className="w-full pl-16 pr-8 py-6 rounded-3xl bg-gray-50 border-none focus:ring-2 focus:ring-emerald-500/20 font-bold transition-all outline-none"
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                />
              </div>
              <div className="group/input relative">
                <Lock className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within/input:text-emerald-600 transition-colors" />
                <input
                  type="password"
                  placeholder="Password"
                  className="w-full pl-16 pr-8 py-6 rounded-3xl bg-gray-50 border-none focus:ring-2 focus:ring-emerald-500/20 font-bold transition-all outline-none"
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  required
                />
              </div>
            </div>

            <button type="submit" className="btn-premium-primary w-full py-6 text-xl shadow-2xl shadow-emerald-900/30">
              Sign In <ArrowRight className="w-6 h-6" />
            </button>
          </form>

          <p className="text-center mt-10 text-sm font-bold text-gray-400">
            Don't have an account? <Link to="/signup" className="text-emerald-700 hover:underline">Request access</Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;
