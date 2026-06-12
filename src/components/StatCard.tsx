import React from 'react';
import { motion } from 'framer-motion';
import { TrendUpIcon } from './Icons';

interface StatCardProps {
  label: string;
  value: string;
  change: string;
  color: string;
  index: number;
}

const StatCard: React.FC<StatCardProps> = ({ label, value, change, color, index }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: index * 0.1, duration: 0.5, ease: 'easeOut' }}
    whileHover={{ y: -6, scale: 1.02 }}
    className="relative overflow-hidden rounded-2xl bg-white p-5 shadow-sm border border-gray-100 cursor-default group"
  >
    <div
      className="absolute -right-4 -top-4 w-24 h-24 rounded-full opacity-20 blur-2xl transition-all duration-500 group-hover:opacity-40 group-hover:scale-150"
      style={{ backgroundColor: color }}
    />
    <div className="relative z-10">
      <p className="text-sm text-gray-500 font-medium mb-2">{label}</p>
      <p className="text-2xl sm:text-3xl font-bold text-gray-800 tracking-tight">{value}</p>
      <div className="flex items-center gap-1.5 mt-3">
        <span
          className="flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full"
          style={{ backgroundColor: `${color}40`, color: '#2D6A4F' }}
        >
          <TrendUpIcon className="w-3 h-3" />
          {change}
        </span>
        <span className="text-xs text-gray-400">vs mois dernier</span>
      </div>
    </div>
    <motion.div
      className="absolute bottom-0 left-0 h-1 rounded-full"
      style={{ backgroundColor: color }}
      initial={{ width: 0 }}
      animate={{ width: '100%' }}
      transition={{ delay: 0.5 + index * 0.15, duration: 0.8 }}
    />
  </motion.div>
);

export default StatCard;
