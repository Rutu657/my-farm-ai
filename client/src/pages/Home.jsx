import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  ShoppingBag, ShieldCheck, ArrowRight, MapPin, 
  Activity, Upload, Bot, Handshake, Flame, TrendingUp,
  BarChart3, Scale, BadgeCheck, Users, Map, Wheat, Lock, Banknote
} from 'lucide-react';

const FADE_UP = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

const STAGGER_CONTAINER = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
};

const mockProducts = [
  { id: 1, name: "Premium Saffron", price: "₹2,50,000/kg", aiPrice: "₹2,55,000", loc: "Pulwama, JN", farmer: "Ahmad W.", img: "https://images.unsplash.com/photo-1596647248359-5483a9c72174?auto=format&fit=crop&q=80&w=800", demand: "High 🔥" },
  { id: 2, name: "Organic Avocados", price: "₹450/kg", aiPrice: "₹420", loc: "Pune, MH", farmer: "Vikram S.", img: "https://images.unsplash.com/photo-1519162808019-7de1683fa2ad?auto=format&fit=crop&q=80&w=800", demand: "Medium" },
  { id: 3, name: "Arabica Beans", price: "₹850/kg", aiPrice: "₹900", loc: "Coorg, KA", farmer: "Rajesh K.", img: "https://images.unsplash.com/photo-1559525839-b184a4d698c7?auto=format&fit=crop&q=80&w=800", demand: "High 🔥" },
  { id: 4, name: "Export Mangoes", price: "₹1,200/box", aiPrice: "₹1,350", loc: "Ratnagiri, MH", farmer: "Sanjay D.", img: "https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&q=80&w=800", demand: "High 🔥" },
];

const Home = () => {
  const [livePrice, setLivePrice] = useState(2450);

  useEffect(() => {
    const interval = setInterval(() => {
      const fluctuation = Math.floor(Math.random() * 20) - 10;
      setLivePrice(prev => prev + fluctuation);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-[#FAF9F6] selection:bg-emerald-200 font-sans">
      
      {/* ----------------- 1. CINEMATIC HERO SECTION ----------------- */}
      <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
        <motion.div animate={{ scale: [1, 1.05, 1] }} transition={{ duration: 30, repeat: Infinity, ease: "linear" }} className="absolute inset-0 z-0">
          <img src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=2000" alt="Lush Farm Fields" className="w-full h-full object-cover" />
        </motion.div>
        
        <div className="absolute inset-0 z-10 bg-gradient-to-t from-emerald-950/90 via-emerald-900/50 to-transparent mix-blend-multiply"></div>
        <div className="absolute inset-0 z-10 bg-black/20"></div>

        <div className="relative z-20 max-w-5xl mx-auto px-6 text-center pt-20">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.8 }} className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass bg-white/20 border-white/30 text-emerald-50 text-xs font-black uppercase tracking-widest mb-8 backdrop-blur-md">
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>AI-Powered Agriculture Marketplace</span>
          </motion.div>
          
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease: "circOut" }} className="text-5xl md:text-7xl md:max-w-5xl md:mx-auto font-black text-white leading-[1.1] mb-6 tracking-tighter drop-shadow-2xl">
            Cultivating Your Profit, <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 to-amber-200">Directly from Seed to Sale.</span>
          </motion.h1>

          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.8 }} className="text-lg md:text-xl text-emerald-50 mb-12 max-w-3xl mx-auto leading-relaxed font-medium drop-shadow-lg">
            We empower farmers by replacing traditional middlemen with an intelligent AI pricing engine. Get the true market value for your harvest and sell directly to verified buyers.
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/products" className="btn-premium-primary border border-emerald-600/50 text-lg px-10 py-5 w-full sm:w-auto shadow-[0_0_40px_rgba(16,185,129,0.3)] hover:scale-105 active:scale-95">
              Explore Live Marketplace
            </Link>
            <Link to="/signup" className="btn-premium flex items-center justify-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 text-white text-lg px-10 py-5 w-full sm:w-auto hover:bg-white/20 hover:scale-105 active:scale-95">
              Sell Your Crop Now <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1, y: [0, -10, 0] }} transition={{ y: { duration: 4, repeat: Infinity, ease: "easeInOut" }, opacity: { delay: 1 } }} className="absolute top-20 right-0 lg:-right-10 glass bg-white/90 px-6 py-3 rounded-2xl flex items-center gap-3 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.3)]">
            <Flame className="w-6 h-6 text-orange-500" />
            <div className="text-left">
              <p className="flex items-center gap-1 text-[10px] uppercase font-bold text-gray-400 leading-none mb-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span> Live Update
              </p>
              <p className="font-black text-gray-900 leading-tight">High Demand 🔥</p>
            </div>
          </motion.div>
        </div>
        
        <motion.div animate={{ y: [0, 10, 0], opacity: [0.5, 1, 0.5] }} transition={{ duration: 2, repeat: Infinity }} className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 text-white flex flex-col items-center">
          <span className="text-xs uppercase tracking-widest font-bold mb-2">Scroll to explore</span>
          <div className="w-px h-12 bg-gradient-to-b from-white to-transparent" />
        </motion.div>
      </section>

      {/* ----------------- 2. THE CORE PROBLEM / ABOUT ----------------- */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-50 rounded-full blur-[80px] -z-10" />
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={FADE_UP}>
              <h2 className="text-4xl md:text-5xl font-black text-gray-900 tracking-tighter mb-4 leading-tight">
                Reshaping the <br/> Future of Farming.
              </h2>
              <p className="text-xl font-bold text-emerald-700 mb-6">The traditional supply chain is broken. We fixed it with AI.</p>
              <p className="text-lg text-gray-500 font-medium leading-relaxed mb-8">
                For generations, the agricultural economy has relied on a 4-tier middleman system, resulting in massive margin cuts for the farmer and inflated prices for the consumer. FarmConnect AI introduces a direct, transparent, and technology-driven ecosystem.
              </p>
              <div className="flex gap-8">
                <div>
                  <h4 className="text-3xl font-black text-gray-900 mb-1">0%</h4>
                  <p className="text-sm font-bold text-gray-400 uppercase tracking-wider">Middlemen Fees</p>
                </div>
                <div>
                  <h4 className="text-3xl font-black text-gray-900 mb-1">100%</h4>
                  <p className="text-sm font-bold text-gray-400 uppercase tracking-wider">Transparency</p>
                </div>
              </div>
            </motion.div>
            
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={FADE_UP} className="relative">
              <div className="glass bg-[#FAF9F6] p-8 rounded-[2rem] border border-gray-100 shadow-xl relative z-10">
                <div className="flex justify-between items-center bg-white p-4 rounded-xl shadow-sm border border-gray-50 mb-4 opacity-50 grayscale">
                  <div className="flex items-center gap-3"><Users className="text-gray-400 w-5 h-5"/> <span className="font-bold text-gray-500">Local Agent</span></div>
                  <span className="text-rose-500 font-bold">-15% Cut</span>
                </div>
                <div className="flex justify-between items-center bg-white p-4 rounded-xl shadow-sm border border-gray-50 mb-4 opacity-50 grayscale">
                  <div className="flex items-center gap-3"><Users className="text-gray-400 w-5 h-5"/> <span className="font-bold text-gray-500">Mandi Wholesaler</span></div>
                  <span className="text-rose-500 font-bold">-20% Cut</span>
                </div>
                <div className="flex justify-center my-6"><ArrowRight className="w-6 h-6 text-emerald-500 rotate-90 md:rotate-0" /></div>
                <div className="flex justify-between items-center bg-emerald-50 p-6 rounded-xl border border-emerald-200">
                  <div className="flex items-center gap-3"><Handshake className="text-emerald-600 w-6 h-6"/> <span className="font-black text-emerald-900 text-lg">Direct Farm-to-Buyer</span></div>
                  <span className="text-emerald-700 font-black">+40% Profit</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ----------------- 3. SERVICES / FEATURES ----------------- */}
      <section className="py-32 bg-[#FAF9F6] relative overflow-hidden flex flex-col justify-center border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={FADE_UP} className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-black tracking-tighter text-gray-900 mb-4">Technology Built for the Fields.</h2>
            <p className="text-xl text-gray-500 max-w-2xl mx-auto font-medium">An end-to-end ecosystem ensuring your harvest never goes undervalued.</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 w-full">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={FADE_UP} className="glass bg-white/80 rounded-[2rem] p-10 border border-emerald-900/5 hover:shadow-xl hover:-translate-y-2 transition-all duration-500">
              <div className="w-14 h-14 bg-emerald-50 rounded-2xl flex items-center justify-center mb-8 border border-emerald-100">
                <Bot className="w-7 h-7 text-emerald-600" />
              </div>
              <h3 className="text-2xl font-black text-gray-900 mb-4">Smart AI Pricing Engine</h3>
              <p className="text-gray-500 font-medium leading-relaxed">Our proprietary algorithm cross-references historical sales, seasonal demand, and real-time geographic data to suggest the precise, optimum selling price for your crop.</p>
            </motion.div>

            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={FADE_UP} transition={{ delay: 0.1 }} className="glass bg-white/80 rounded-[2rem] p-10 border border-emerald-900/5 hover:shadow-xl hover:-translate-y-2 transition-all duration-500">
              <div className="w-14 h-14 bg-amber-50 rounded-2xl flex items-center justify-center mb-8 border border-amber-100">
                <Activity className="w-7 h-7 text-amber-500" />
              </div>
              <h3 className="text-2xl font-black text-gray-900 mb-4">Live Market Tracking</h3>
              <p className="text-gray-500 font-medium leading-relaxed">Stop guessing what the market wants. Our platform shows you real-time 'High/Medium/Low' demand indicators for every commodity, ensuring you grow and list what sells.</p>
            </motion.div>
            
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={FADE_UP} transition={{ delay: 0.2 }} className="glass bg-white/80 rounded-[2rem] p-10 border border-emerald-900/5 hover:shadow-xl hover:-translate-y-2 transition-all duration-500">
              <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center mb-8 border border-blue-100">
                <ShieldCheck className="w-7 h-7 text-blue-600" />
              </div>
              <h3 className="text-2xl font-black text-gray-900 mb-4">Verify & Transact</h3>
              <p className="text-gray-500 font-medium leading-relaxed">Connect instantly with institutional buyers, local retailers, and consumers. Every buyer is rigorously vetted, ensuring zero fraud tolerance and 100% payment security.</p>
            </motion.div>
          </div>
        </div>
      </section>

       {/* ----------------- 4. TECHNOLOGY & INNOVATION BANNER ----------------- */}
       <section className="py-20 bg-emerald-950 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay"></div>
          <div className="max-w-4xl mx-auto px-6 relative z-10">
            <h2 className="text-3xl md:text-5xl font-black text-white mb-6">Farm Intelligence (AI & Analytics)</h2>
            <p className="text-emerald-400 font-bold uppercase tracking-widest text-sm mb-8">Silicon Valley Tech, Rural Roots.</p>
            <p className="text-xl text-emerald-100/80 leading-relaxed font-medium">
              My Farm AI isn't just a marketplace; it's an intelligent advisory board in your pocket. By harnessing big data and machine learning, we predict market fluctuations before they happen, allowing micro-entrepreneurs and farmers to lock in sales at peak market value.
            </p>
          </div>
       </section>

      {/* ----------------- 5. HOW IT WORKS ----------------- */}
      <section className="py-24 bg-white border-b border-gray-100 flex flex-col justify-center">
        <div className="max-w-7xl mx-auto px-6 text-center w-full">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={FADE_UP} className="mb-20">
            <h2 className="text-4xl md:text-5xl font-black text-gray-900 tracking-tighter mb-4">Bypass the Mandi in 3 Steps.</h2>
            <p className="text-lg text-gray-500 font-medium max-w-xl mx-auto">Upload, Validate, and Get Paid.</p>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={STAGGER_CONTAINER} className="grid md:grid-cols-3 gap-12 relative">
            <div className="hidden md:block absolute top-12 left-[18%] right-[18%] h-0.5 border-t-2 border-dashed border-gray-200 z-0"></div>
            
            {[
              { icon: <Upload className="w-6 h-6" />, title: "Upload Your Harvest", desc: "List your produce in under 60 seconds. Add photos, quantity, and your location." },
              { icon: <Bot className="w-6 h-6" />, title: "AI Price Validation", desc: "Instantly view the AI-predicted market value to ensure you list at a highly competitive, profitable rate." },
              { icon: <Handshake className="w-6 h-6" />, title: "Connect & Close", desc: "Receive direct requests from verified buyers. Accept the deal, ship the product, and get paid instantly via secure digital escrow." },
            ].map((step, idx) => (
              <motion.div key={idx} variants={FADE_UP} className="relative z-10 flex flex-col items-center group">
                <div className="w-24 h-24 rounded-3xl bg-[#FAF9F6] border border-emerald-100 flex items-center justify-center text-emerald-700 flex-shrink-0 transition-transform group-hover:scale-110 group-hover:bg-emerald-50 mb-8 shadow-sm">
                  {step.icon}
                </div>
                <h3 className="text-sm font-black text-emerald-600 uppercase tracking-widest mb-2">Step 0{idx + 1}</h3>
                <h4 className="text-2xl font-black text-gray-900 mb-3">{step.title}</h4>
                <p className="text-gray-500 font-medium leading-relaxed px-4">{step.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ----------------- 6. IMPACT & FARMER BENEFITS ----------------- */}
      <section className="py-24 bg-[#FAF9F6] relative overflow-hidden flex items-center">
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[40rem] h-[40rem] bg-emerald-50 rounded-full blur-[100px] opacity-50 -z-10" />
        
        <div className="max-w-7xl mx-auto px-6 w-full">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="max-w-lg">
              <h2 className="text-4xl md:text-5xl font-black text-gray-900 tracking-tighter mb-4 leading-tight">
                Stronger Together. <br/> <span className="text-emerald-700">Growing Faster.</span>
              </h2>
              <p className="text-xl text-emerald-700 font-bold leading-relaxed mb-12">
                When middlemen leave, profits stay where they belong: with the farmer.
              </p>
              
              {/* Huge Metrics layout */}
              <div className="space-y-10">
                <div className="border-l-4 border-emerald-500 pl-6">
                  <h3 className="text-5xl font-black text-gray-900 tracking-tighter mb-1">+40% <span className="text-2xl">Income Growth</span></h3>
                  <p className="text-gray-500 font-medium">Average increase in farmer take-home revenue compared to traditional Mandis.</p>
                </div>
                <div className="border-l-4 border-amber-500 pl-6">
                  <h3 className="text-5xl font-black text-gray-900 tracking-tighter mb-1">0% <span className="text-2xl">Commission Fees</span></h3>
                  <p className="text-gray-500 font-medium">Complete transparency. No hidden cuts, no processing fees.</p>
                </div>
                <div className="border-l-4 border-blue-500 pl-6">
                  <h3 className="text-5xl font-black text-gray-900 tracking-tighter mb-1">100% <span className="text-2xl">Direct Verification</span></h3>
                  <p className="text-gray-500 font-medium">Secure escrow payments released directly to your bank account upon delivery.</p>
                </div>
              </div>
            </motion.div>

            {/* Marketplace Preview inside the Impact Section */}
            <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="relative z-10 w-full">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                 {mockProducts.slice(0, 2).map((product) => (
                  <div key={product.id} className="premium-card bg-white border border-gray-100 flex flex-col shadow-xl hover:-translate-y-2 transition-transform">
                    <div className="relative h-48 overflow-hidden bg-gray-100">
                      <img src={product.img} alt={product.name} className="w-full h-full object-cover" />
                      <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-xl text-[10px] font-black uppercase text-emerald-800 flex items-center gap-1.5 shadow-sm">
                        {product.demand.includes('High') ? <Flame className="w-3.5 h-3.5 text-amber-500" /> : <Activity className="w-3.5 h-3.5 text-blue-500" />} {product.demand}
                      </div>
                    </div>
                    <div className="p-6">
                      <h3 className="font-black text-lg text-gray-900 mb-2">{product.name}</h3>
                      <div className="flex flex-col gap-1 mb-4">
                        <p className="text-xs font-bold text-gray-600 flex items-center gap-1">
                          <BadgeCheck className="w-4 h-4 text-emerald-600" /> {product.farmer}
                        </p>
                      </div>
                      <div className="flex justify-between items-end border-t border-gray-50 pt-4">
                        <div>
                          <p className="text-[10px] uppercase font-bold text-gray-400">Listed Rate</p>
                          <p className="font-bold text-gray-800">{product.price}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-[10px] uppercase font-bold text-emerald-600">AI Valued</p>
                          <p className="font-black text-emerald-700">{Math.random() > 0.5 ? product.aiPrice : `₹${livePrice.toLocaleString('en-IN')}`}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="text-center mt-6">
                <Link to="/products" className="inline-flex items-center gap-2 font-bold text-emerald-700 hover:bg-emerald-50 px-6 py-3 rounded-full transition-colors">
                  Explore Full Marketplace <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ----------------- 7. FAT FOOTER / CTA ----------------- */}
      <section className="py-24 px-6 bg-[#FAF9F6]">
         <div className="max-w-7xl mx-auto bg-emerald-950 rounded-[4rem] p-12 lg:p-24 text-center overflow-hidden relative shadow-[0_20px_50px_rgba(4,47,46,0.3)] group hover:shadow-[0_20px_50px_rgba(4,47,46,0.5)] transition-shadow duration-700">
            <div className="absolute top-0 right-0 w-[40rem] h-[40rem] bg-emerald-500/20 blur-[150px] pointer-events-none rounded-full group-hover:bg-emerald-400/30 transition-colors duration-1000" />
            <div className="absolute bottom-0 left-0 w-[30rem] h-[30rem] bg-amber-500/10 blur-[100px] pointer-events-none rounded-full group-hover:bg-amber-400/20 transition-colors duration-1000" />
            
            <p className="text-emerald-400 font-bold uppercase tracking-widest text-sm mb-6 relative z-10">Join the Revolution</p>
            <h2 className="text-5xl md:text-7xl font-black text-white tracking-tighter mb-8 leading-[1.1] relative z-10">Ready to Transform <br/> Your Yield?</h2>
            <p className="text-emerald-100/70 text-xl max-w-2xl mx-auto mb-12 relative z-10 font-medium">Join thousands of verified farmers and institutional buyers who have already modernized their sales channel through My Farm AI.</p>
            
            <Link to="/signup" className="relative z-10 inline-flex items-center gap-3 px-12 py-6 bg-white text-emerald-950 rounded-2xl font-black text-xl hover:scale-105 active:scale-95 transition-all shadow-xl hover:shadow-2xl hover:shadow-emerald-900/40">
              Join My Farm Free <ArrowRight className="w-6 h-6" />
            </Link>
         </div>
      </section>
    </div>
  );
};

export default Home;
