import React from 'react';
import { motion } from 'framer-motion';

interface ModuleCardProps {
  title: string;
  description: string;
  image: string;
  tag: string;
  progress: number;
  index: number;
}

const tagColors: Record<string, string> = {
  Nouveau: 'bg-[#98FF98]/40 text-[#2D6A4F]',
  Actif: 'bg-[#ADD8E6]/50 text-[#1E6091]',
  'En dev': 'bg-[#E6E6FA] text-[#6B5B95]',
};

const ModuleCard: React.FC<ModuleCardProps> = ({
  title,
  description,
  image,
  tag,
  progress,
  index,
}) => (
  <motion.div
    initial={{ opacity: 0, y: 40 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.2 + index * 0.15, duration: 0.5 }}
    whileHover={{ y: -8 }}
    className="group relative bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 cursor-pointer"
  >
    <div className="relative h-44 sm:h-48 overflow-hidden">
      <motion.img
        src={image}
        alt={title}
        className="w-full h-full object-cover"
        whileHover={{ scale: 1.08 }}
        transition={{ duration: 0.6 }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
      <span
        className={`absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-semibold backdrop-blur-sm ${tagColors[tag] || 'bg-white/80 text-gray-700'}`}
      >
        {tag}
      </span>
    </div>
    <div className="p-5">
      <h4 className="text-base sm:text-lg font-bold text-gray-800 mb-2 group-hover:text-[#2D6A4F] transition-colors">
        {title}
      </h4>
      <p className="text-sm text-gray-500 leading-relaxed mb-4 line-clamp-2">{description}</p>
      <div className="flex items-center justify-between">
        <div className="flex-1 mr-4">
          <div className="flex justify-between text-xs text-gray-400 mb-1">
            <span>Progression</span>
            <span className="font-semibold text-gray-600">{progress} %</span>
          </div>
          <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
            <motion.div
              className="h-full rounded-full"
              style={{
                background: 'linear-gradient(90deg, #98FF98, #ADD8E6)',
              }}
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ delay: 0.6 + index * 0.2, duration: 1, ease: 'easeOut' }}
            />
          </div>
        </div>
        <motion.span
          className="text-[#2D6A4F] text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity"
          whileHover={{ x: 4 }}
        >
          Voir
        </motion.span>
      </div>
    </div>
  </motion.div>
);

export default ModuleCard;
