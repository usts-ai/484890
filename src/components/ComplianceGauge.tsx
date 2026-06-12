import React from 'react';
import { motion } from 'framer-motion';
import { ShieldIcon } from './Icons';

const ComplianceGauge: React.FC = () => {
  const score = 99.2;
  const circumference = 2 * Math.PI * 54;
  const offset = circumference - (score / 100) * circumference;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: 0.4 }}
      className="bg-white rounded-2xl p-4 sm:p-6 shadow-sm border border-gray-100 flex flex-col items-center justify-center"
    >
      <div className="flex items-center gap-2 mb-4 self-start">
        <ShieldIcon className="w-5 h-5 text-[#2D6A4F]" />
        <h3 className="text-lg font-bold text-gray-800">Conformite RGPD</h3>
      </div>
      <div className="relative w-36 h-36 sm:w-40 sm:h-40">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
          <circle cx="60" cy="60" r="54" fill="none" stroke="#F5F5F5" strokeWidth="10" />
          <motion.circle
            cx="60"
            cy="60"
            r="54"
            fill="none"
            stroke="url(#gaugeGrad)"
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 1.5, ease: 'easeOut', delay: 0.5 }}
          />
          <defs>
            <linearGradient id="gaugeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#98FF98" />
              <stop offset="100%" stopColor="#ADD8E6" />
            </linearGradient>
          </defs>
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <motion.span
            className="text-3xl sm:text-4xl font-bold text-gray-800"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
          >
            {score}%
          </motion.span>
          <span className="text-xs text-gray-400 mt-1">Conforme</span>
        </div>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-3 w-full">
        {[
          { label: 'Donnees chiffrees', ok: true },
          { label: 'Consentements', ok: true },
          { label: 'Audits passes', ok: true },
          { label: 'DPO designe', ok: true },
        ].map((item) => (
          <div key={item.label} className="flex items-center gap-2 text-xs text-gray-600">
            <span className="w-2 h-2 rounded-full bg-[#98FF98]" />
            {item.label}
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default ComplianceGauge;
