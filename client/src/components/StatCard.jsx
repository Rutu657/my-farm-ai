import { motion } from 'framer-motion';

const StatCard = ({ title, value, icon: Icon, trend, trendValue, color = "emerald" }) => {
  const colorMap = {
    emerald: "bg-emerald-50 text-emerald-600 border-emerald-100",
    amber: "bg-amber-50 text-amber-600 border-amber-100",
    blue: "bg-blue-50 text-blue-600 border-blue-100",
    rose: "bg-rose-50 text-rose-600 border-rose-100",
  };

  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className="premium-card p-8 bg-white"
    >
      <div className="flex justify-between items-start mb-6">
        <div className={`p-4 rounded-[1.5rem] border ${colorMap[color]}`}>
          <Icon className="w-6 h-6" />
        </div>
        {trend && (
          <span className={`px-3 py-1 rounded-full text-xs font-bold ${trend === 'up' ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'}`}>
            {trend === 'up' ? '↑' : '↓'} {trendValue}%
          </span>
        )}
      </div>
      <div>
        <h3 className="text-gray-500 font-medium text-sm mb-1 uppercase tracking-wider">{title}</h3>
        <p className="text-4xl font-black text-gray-900 tracking-tight">{value}</p>
      </div>
    </motion.div>
  );
};

export default StatCard;
