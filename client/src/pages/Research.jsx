import { motion } from 'framer-motion';
import { Database, LineChart, Cpu, Satellite, Dna } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from 'recharts';

const mockPredictionData = [
  { month: 'Jan', exactness: 82, yield: 4000 },
  { month: 'Feb', exactness: 85, yield: 4500 },
  { month: 'Mar', exactness: 89, yield: 4200 },
  { month: 'Apr', exactness: 94, yield: 5800 },
  { month: 'May', exactness: 96, yield: 6400 },
  { month: 'Jun', exactness: 98, yield: 7100 },
];

const Research = () => {
  return (
    <div className="bg-[#0A0F0D] min-h-screen text-emerald-50 pt-32 pb-20 px-6 sm:px-12 md:px-24">
      <div className="max-w-[1400px] mx-auto">
        <div className="mb-16 md:mb-24 text-center md:text-left flex flex-col md:flex-row justify-between items-center gap-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-900/20 text-blue-400 text-[10px] font-black uppercase tracking-widest mb-6 border border-blue-500/20">
              <Database className="w-3 h-3" /> Core Technology
            </div>
            <h1 className="text-5xl md:text-7xl font-black text-white tracking-tighter mb-6 leading-tight">
              My Farm <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">AI Research Lab.</span>
            </h1>
            <p className="text-xl text-gray-400 leading-relaxed">
              Explore the predictive models, satellite imaging architectures, and neural networks powering the future of our commodity pricing and yield optimization systems.
            </p>
          </div>
          <div className="w-48 h-48 sm:w-64 sm:h-64 relative border border-white/5 rounded-full flex justify-center items-center p-8 bg-blue-900/5 shadow-[0_0_50px_rgba(59,130,246,0.1)]">
            <Cpu className="w-full h-full text-blue-500/80 animate-pulse" />
          </div>
        </div>

        {/* Graph Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          <div className="lg:col-span-2 bg-[#121A16] border border-blue-900/30 rounded-3xl p-6 md:p-10 min-w-0">
             <div className="flex justify-between items-start mb-8">
               <div>
                 <h2 className="text-2xl font-black text-white">Algorithmic Yield Prediction</h2>
                 <p className="text-gray-400 mt-1">Accuracy improvement mapped over 6 months utilizing Deep Learning.</p>
               </div>
               <span className="bg-blue-500/20 text-blue-400 px-3 py-1 rounded-full text-xs font-bold font-mono">v4.2.0 Model</span>
             </div>
             <div className="h-[300px] w-full min-w-0">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={mockPredictionData}>
                    <defs>
                      <linearGradient id="colorExact" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" vertical={false} />
                    <XAxis dataKey="month" stroke="#6b7280" tickLine={false} axisLine={false} style={{ fontSize: '12px' }}/>
                    <YAxis stroke="#6b7280" tickLine={false} axisLine={false} style={{ fontSize: '12px' }}/>
                    <Area type="monotone" dataKey="exactness" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorExact)" />
                  </AreaChart>
                </ResponsiveContainer>
             </div>
          </div>
          
          <div className="bg-[#121A16] border border-blue-900/30 rounded-3xl p-6 md:p-10 flex flex-col justify-center gap-8">
            <div className="flex gap-4 items-start">
               <div className="bg-emerald-900/30 p-3 rounded-xl border border-emerald-500/20 mt-1"><Satellite className="w-6 h-6 text-emerald-400" /></div>
               <div>
                 <h3 className="text-white font-black text-xl mb-1">Geospatial Mapping</h3>
                 <p className="text-gray-400 text-sm">We use low-orbit analysis to predict soil moisture and local drought probabilities 3 weeks in advance.</p>
               </div>
            </div>
            <div className="flex gap-4 items-start">
               <div className="bg-purple-900/30 p-3 rounded-xl border border-purple-500/20 mt-1"><LineChart className="w-6 h-6 text-purple-400" /></div>
               <div>
                 <h3 className="text-white font-black text-xl mb-1">Price Parity Index</h3>
                 <p className="text-gray-400 text-sm">Our neural net scans global export matrices to estimate when to trigger automatic "Wait to Sell" alerts.</p>
               </div>
            </div>
            <div className="flex gap-4 items-start">
               <div className="bg-amber-900/30 p-3 rounded-xl border border-amber-500/20 mt-1"><Dna className="w-6 h-6 text-amber-400" /></div>
               <div>
                 <h3 className="text-white font-black text-xl mb-1">Seed Optimization</h3>
                 <p className="text-gray-400 text-sm">Analyzing seed resilience against incoming temperature anomalies via generative simulations.</p>
               </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Research;
