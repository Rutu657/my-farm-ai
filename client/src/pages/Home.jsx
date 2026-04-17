import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ShoppingBag, TrendingUp, ShieldCheck, Zap, Globe, ArrowRight, MousePointer2, Leaf, Sparkles } from 'lucide-react';

const Home = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const y2 = useTransform(scrollY, [0, 500], [0, -150]);

  return (
    <div className="bg-white selection:bg-emerald-200">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20 pb-32 overflow-hidden bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-emerald-50 via-white to-white">
        
        {/* Animated Background Elements */}
        <motion.div style={{ y: y1 }} className="absolute top-[10%] right-[5%] w-[40rem] h-[40rem] bg-emerald-100/40 rounded-full blur-[120px] -z-10" />
        <motion.div style={{ y: y2 }} className="absolute bottom-[20%] left-[5%] w-[30rem] h-[30rem] bg-amber-50/50 rounded-full blur-[100px] -z-10" />

        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10 w-full">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            
            <div className="text-left">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-emerald-900/5 border border-emerald-900/10 text-emerald-800 font-black text-xs uppercase tracking-widest mb-10"
              >
                <Sparkles className="w-4 h-4 text-amber-500 fill-amber-500" />
                <span>Modern Agriculture, Decoupled</span>
              </motion.div>
              
              <motion.h1 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "circOut" }}
                className="text-7xl md:text-8xl font-black text-gray-900 leading-[0.9] mb-10 tracking-tighter"
              >
                Farm <br />
                Connect <span className="text-emerald-700">AI</span>
              </motion.h1>

              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.8 }}
                className="text-xl text-gray-500 mb-12 max-w-lg leading-relaxed font-medium"
              >
                The Silicon Valley of agriculture. We bridge the gap between hard-working farmers and the world using AI-driven marketplace dynamics.
              </motion.p>

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="flex flex-col sm:flex-row items-center gap-6"
              >
                <Link to="/products" className="btn-premium-primary text-lg px-10 py-5 w-full sm:w-auto shadow-2xl shadow-emerald-900/20">
                  Enter Marketplace
                </Link>
                <Link to="/signup" className="btn-premium-secondary text-lg px-10 py-5 w-full sm:w-auto font-black">
                  Start Selling
                </Link>
              </motion.div>
            </div>

            <div className="relative hidden lg:block">
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 1, type: "spring", bounce: 0.4 }}
                className="relative z-20"
              >
                <div className="premium-card p-4 bg-white/80 backdrop-blur-3xl border-emerald-100 rotate-3 translate-x-10 hover:rotate-0 transition-transform duration-700">
                  <img src="https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&q=80&w=1000" className="rounded-[1.5rem] w-full aspect-square object-cover" />
                  <div className="mt-6 flex justify-between items-center px-2">
                    <div>
                      <h4 className="font-black text-xl text-gray-900 italic">Organic Wheat</h4>
                      <p className="text-emerald-600 font-bold">₹2,400 / bag</p>
                    </div>
                    <div className="bg-emerald-900 text-white p-3 rounded-2xl">
                      <ShoppingBag className="w-5 h-5" />
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Floaties */}
              <motion.div
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute -top-10 -left-10 z-30 glass p-6 rounded-3xl border-emerald-200/50 shadow-2xl"
              >
                <TrendingUp className="w-8 h-8 text-emerald-700 mb-2" />
                <p className="text-[10px] uppercase font-black text-gray-400">Demand Indicator</p>
                <p className="text-xl font-black text-emerald-900 tracking-tight">High Demand</p>
              </motion.div>

              <motion.div
                animate={{ y: [0, 20, 0], x: [0, 10, 0] }}
                transition={{ duration: 5, repeat: Infinity }}
                className="absolute top-1/2 -right-16 z-10 glass p-4 rounded-3xl border-emerald-200 shadow-2xl"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-emerald-600 border-4 border-white" />
                  <div>
                    <p className="text-xs font-black text-gray-900">Suresh Jadav</p>
                    <p className="text-[10px] font-bold text-gray-400">Verified Farmer</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-32 bg-[#F9FBF9]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-16">
            <div className="max-w-xl">
               <h2 className="text-5xl font-black text-gray-900 tracking-tighter mb-8 leading-tight">Empowering growth <br /> from the <span className="text-emerald-700 italic">grounds up.</span></h2>
               <p className="text-lg text-gray-500 font-medium">We've eliminated the friction of traditional supply chains. No middlemen, no hidden fees, just pure connection.</p>
            </div>
            
            <div className="grid grid-cols-2 gap-8 w-full max-w-lg">
               {[
                 { icon: <Zap className="w-6 h-6" />, title: "Instant Access", desc: "Live market data." },
                 { icon: <ShieldCheck className="w-6 h-6" />, title: "Secure Escrow", desc: "Fraud-free trading." },
                 { icon: <Globe className="w-6 h-6" />, title: "Global Scale", desc: "Connect anywhere." },
                 { icon: <Leaf className="w-6 h-6" />, title: "Sustainable", desc: "Eco-friendly supply." }
               ].map((item, idx) => (
                 <div key={idx} className="glass p-8 rounded-[2rem] border-emerald-50 hover:-translate-y-2 transition-transform cursor-pointer">
                    <div className="p-3 bg-emerald-100/50 w-fit rounded-xl text-emerald-900 mb-6">{item.icon}</div>
                    <h3 className="font-black text-gray-900 mb-2">{item.title}</h3>
                    <p className="text-sm text-gray-400 font-medium">{item.desc}</p>
                 </div>
               ))}
            </div>
          </div>
        </div>
      </section>
      
      {/* Footer / CTA */}
      <section className="py-24 px-6">
         <div className="max-w-7xl mx-auto bg-emerald-950 rounded-[4rem] p-12 lg:p-24 text-center overflow-hidden relative">
            <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/20 blur-[150px]" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-amber-500/10 blur-[100px]" />
            
            <h2 className="text-5xl md:text-7xl font-black text-white tracking-widest leading-none mb-12">CONNECT <br /> TO THE <br /> EARTH</h2>
            <Link to="/signup" className="inline-flex items-center gap-4 px-12 py-6 bg-white text-emerald-950 rounded-full font-black text-xl hover:scale-110 transition-transform">
              Get Started Now <ArrowRight />
            </Link>
         </div>
      </section>
    </div>
  );
};

export default Home;
