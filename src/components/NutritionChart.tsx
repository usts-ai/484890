import React from 'react';
import { motion } from 'framer-motion';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import { nutritionData } from '../data/mockData';

const CustomTooltip = ({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: Array<{ value: number; name: string; color: string }>;
  label?: string;
}) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white/95 backdrop-blur-sm rounded-xl shadow-lg border border-gray-100 px-4 py-3">
      <p className="text-sm font-semibold text-gray-700 mb-1">{label}</p>
      {payload.map((entry) => (
        <p key={entry.name} className="text-xs" style={{ color: entry.color }}>
          {entry.name === 'completes' ? 'Completes' : 'En cours'} : {entry.value}
        </p>
      ))}
    </div>
  );
};

const NutritionChart: React.FC = () => (
  <motion.div
    initial={{ opacity: 0, x: 20 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ duration: 0.6, delay: 0.4 }}
    className="bg-white rounded-2xl p-4 sm:p-6 shadow-sm border border-gray-100"
  >
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-2">
      <div>
        <h3 className="text-lg font-bold text-gray-800">Questionnaires nutritionnels</h3>
        <p className="text-sm text-gray-500">Taux de completion hebdomadaire</p>
      </div>
      <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-[#E6E6FA] text-[#6B5B95]">
        87 % de completion
      </span>
    </div>
    <div className="h-64 sm:h-72">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={nutritionData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }} barGap={4}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
          <XAxis dataKey="semaine" tick={{ fontSize: 12, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fontSize: 12, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: '#F5F5F5' }} />
          <Legend
            formatter={(value) => (value === 'completes' ? 'Completes' : 'En cours')}
            wrapperStyle={{ fontSize: 12, paddingTop: 12 }}
          />
          <Bar dataKey="completes" fill="#98FF98" radius={[6, 6, 0, 0]} animationDuration={1200} />
          <Bar dataKey="enCours" fill="#ADD8E6" radius={[6, 6, 0, 0]} animationDuration={1200} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  </motion.div>
);

export default NutritionChart;
