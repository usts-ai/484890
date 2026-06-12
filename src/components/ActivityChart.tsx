import React from 'react';
import { motion } from 'framer-motion';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import { activityData } from '../data/mockData';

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
          {entry.name === 'patients' ? 'Patients' : 'Praticiens'} : {entry.value.toLocaleString('fr-FR')}
        </p>
      ))}
    </div>
  );
};

const ActivityChart: React.FC = () => (
  <motion.div
    initial={{ opacity: 0, x: -20 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ duration: 0.6, delay: 0.3 }}
    className="bg-white rounded-2xl p-4 sm:p-6 shadow-sm border border-gray-100"
  >
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-2">
      <div>
        <h3 className="text-lg font-bold text-gray-800">Activite de la plateforme</h3>
        <p className="text-sm text-gray-500">Evolution patients et praticiens</p>
      </div>
      <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-[#98FF98]/30 text-[#2D6A4F]">
        +24 % ce semestre
      </span>
    </div>
    <div className="h-64 sm:h-72">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={activityData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id="gradPatients" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#98FF98" stopOpacity={0.4} />
              <stop offset="95%" stopColor="#98FF98" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="gradPraticiens" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#ADD8E6" stopOpacity={0.5} />
              <stop offset="95%" stopColor="#ADD8E6" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis dataKey="mois" tick={{ fontSize: 12, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fontSize: 12, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
          <Tooltip content={<CustomTooltip />} />
          <Legend
            formatter={(value) => (value === 'patients' ? 'Patients' : 'Praticiens')}
            wrapperStyle={{ fontSize: 12, paddingTop: 12 }}
          />
          <Area
            type="monotone"
            dataKey="patients"
            stroke="#7DD3A0"
            strokeWidth={2.5}
            fill="url(#gradPatients)"
            animationDuration={1500}
          />
          <Area
            type="monotone"
            dataKey="praticiens"
            stroke="#6BB5D8"
            strokeWidth={2.5}
            fill="url(#gradPraticiens)"
            animationDuration={1500}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  </motion.div>
);

export default ActivityChart;
