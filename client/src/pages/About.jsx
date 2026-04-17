import { motion } from 'framer-motion';
import { Target, Shield, Zap, Globe, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const About = () => {
  return (
    <div className="bg-[#0A0F0D] min-h-screen text-emerald-50 pt-32 pb-20 px-6 sm:px-12 md:px-24">
      <div className="max-w-[1200px] mx-auto">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-24">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-900/20 text-emerald-400 text-[10px] font-black uppercase tracking-widest mb-6 border border-emerald-500/20 shadow-[0_0_15px_rgba(16,185,129,0.1)]">
            Our Vision
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-white tracking-tighter mb-6 leading-tight">
            Rewriting the Future of <br className="hidden md:block"/>
            <span className="text-emerald-500">Global Agriculture.</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
            We are bridging the gap between hardware-bound farmers and the global marketplace using AI-driven price discovery, eliminating middlemen, and maximizing yields.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
           {/* Box 1 */}
           <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="bg-[#121A16] border border-emerald-900/30 p-10 rounded-3xl relative overflow-hidden group">
             <Shield className="w-12 h-12 text-emerald-500 mb-6 group-hover:scale-110 transition-transform"/>
             <h2 className="text-3xl font-black text-white mb-4">Ecosystem Integrity</h2>
             <p className="text-gray-400 leading-relaxed text-lg">
               Our secure end-to-end marketplace eliminates predatory middlemen. Every transaction is verifiable, transparent, and settled directly into the farmer's account.
             </p>
           </motion.div>

           {/* Box 2 */}
           <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="bg-[#121A16] border border-emerald-900/30 p-10 rounded-3xl relative overflow-hidden group">
             <Zap className="w-12 h-12 text-emerald-500 mb-6 group-hover:scale-110 transition-transform"/>
             <h2 className="text-3xl font-black text-white mb-4">Precision Intelligence</h2>
             <p className="text-gray-400 leading-relaxed text-lg">
               Through ML-driven crop analysis and live market indexing, our terminal dictates precisely when a farmer should sell to optimize their profit margins by an average of 34%.
             </p>
           </motion.div>
        </div>

        {/* CTA */}
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="bg-emerald-900/20 border border-emerald-500/30 rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-emerald-900/40 via-[#0A0F0D] to-[#0A0F0D] -z-10"></div>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6">Ready to Join the Revolution?</h2>
          <p className="text-gray-300 text-lg mb-10 max-w-2xl mx-auto">Become a verified partner today and access institutional-grade agricultural trading tools.</p>
          <Link to="/signup" className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white px-8 py-4 rounded-xl font-bold transition-all shadow-[0_0_20px_rgba(5,150,105,0.4)]">
            Initialize Account <ChevronRight className="w-5 h-5" />
          </Link>
        </motion.div>
      </div>
    </div>
  );
};

export default About;
