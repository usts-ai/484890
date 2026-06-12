import React from 'react';
import { motion } from 'framer-motion';
import { recentActivities } from '../data/mockData';

const RecentActivity: React.FC = () => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay: 0.5 }}
    className="bg-white rounded-2xl p-4 sm:p-6 shadow-sm border border-gray-100"
  >
    <div className="flex items-center justify-between mb-5">
      <div>
        <h3 className="text-lg font-bold text-gray-800">Activite recente</h3>
        <p className="text-sm text-gray-500">Dernieres actions sur la plateforme</p>
      </div>
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="text-xs font-semibold text-[#2D6A4F] px-3 py-1.5 rounded-lg bg-[#98FF98]/20 hover:bg-[#98FF98]/40 transition-colors"
      >
        Tout voir
      </motion.button>
    </div>
    <div className="space-y-1">
      {recentActivities.map((activity, index) => (
        <motion.div
          key={activity.id}
          initial={{ opacity: 0, x: -15 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.6 + index * 0.1 }}
          whileHover={{ x: 4, backgroundColor: '#F5F5F5' }}
          className="flex items-center gap-3 sm:gap-4 p-3 rounded-xl transition-colors cursor-pointer"
        >
          <div className="relative flex-shrink-0">
            <img
              src={activity.avatar}
              alt={activity.user}
              className="w-10 h-10 sm:w-11 sm:h-11 rounded-full object-cover ring-2 ring-[#98FF98]/40"
            />
            <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-[#98FF98] rounded-full border-2 border-white" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm text-gray-800">
              <span className="font-semibold">{activity.user}</span>{' '}
              <span className="text-gray-500">{activity.action}</span>
            </p>
            <p className="text-xs text-gray-400 mt-0.5">{activity.time}</p>
          </div>
          <motion.div
            className="hidden sm:block w-2 h-2 rounded-full bg-[#ADD8E6]"
            animate={{ scale: [1, 1.3, 1] }}
            transition={{ repeat: Infinity, duration: 2, delay: index * 0.3 }}
          />
        </motion.div>
      ))}
    </div>
  </motion.div>
);

export default RecentActivity;
