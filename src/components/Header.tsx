import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BellIcon, ChevronDownIcon, HeartPulseIcon, MenuIcon } from './Icons';
import { headerDropdowns } from '../data/mockData';

interface HeaderProps {
  activeSection: string;
  onSectionChange: (id: string) => void;
  onMenuToggle: () => void;
}

const dropdownLabels: Record<string, string> = {
  plateforme: 'Plateforme',
  gestion: 'Gestion',
  contenu: 'Contenu',
};

const Header: React.FC<HeaderProps> = ({ activeSection, onSectionChange, onMenuToggle }) => {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-gray-100"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 sm:h-18">
          <div className="flex items-center gap-3">
            <button
              onClick={onMenuToggle}
              className="lg:hidden p-2 rounded-lg hover:bg-[#F5F5F5] transition-colors"
              aria-label="Menu"
            >
              <MenuIcon className="w-5 h-5 text-gray-700" />
            </button>
            <motion.div
              className="flex items-center gap-2.5"
              whileHover={{ scale: 1.02 }}
            >
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#98FF98] to-[#ADD8E6] flex items-center justify-center shadow-sm">
                <HeartPulseIcon className="w-5 h-5 text-white" />
              </div>
              <div className="hidden sm:block">
                <span className="text-lg font-bold text-gray-800 tracking-tight">NutriVital</span>
                <span className="block text-[10px] text-gray-400 -mt-0.5 tracking-widest uppercase">
                  Sante & Nutrition
                </span>
              </div>
            </motion.div>
          </div>

          <nav className="hidden lg:flex items-center gap-1">
            {Object.entries(headerDropdowns).map(([key, items]) => (
              <div
                key={key}
                className="relative"
                onMouseEnter={() => setOpenDropdown(key)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <button className="flex items-center gap-1 px-4 py-2 text-sm font-medium text-gray-600 hover:text-[#2D6A4F] rounded-lg hover:bg-[#98FF98]/10 transition-all duration-300">
                  {dropdownLabels[key]}
                  <motion.span
                    animate={{ rotate: openDropdown === key ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <ChevronDownIcon className="w-4 h-4" />
                  </motion.span>
                </button>
                <AnimatePresence>
                  {openDropdown === key && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                      className="absolute top-full left-0 mt-1 w-52 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden py-1"
                    >
                      {items.map((item, i) => (
                        <motion.button
                          key={item}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.05 }}
                          className="w-full text-left px-4 py-2.5 text-sm text-gray-600 hover:bg-[#E6E6FA]/40 hover:text-[#2D6A4F] transition-colors"
                        >
                          {item}
                        </motion.button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="relative p-2 rounded-lg hover:bg-[#F5F5F5] transition-colors"
            >
              <BellIcon className="w-5 h-5 text-gray-600" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#E2725B] rounded-full" />
            </motion.button>
            <div className="hidden sm:flex items-center gap-2 pl-2 border-l border-gray-200">
              <img
                src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop"
                alt="Admin"
                className="w-8 h-8 rounded-full object-cover ring-2 ring-[#98FF98]/50"
              />
              <div className="hidden md:block">
                <p className="text-sm font-semibold text-gray-800 leading-tight">Admin</p>
                <p className="text-[10px] text-gray-400">Super administrateur</p>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:hidden flex gap-1 pb-3 overflow-x-auto scrollbar-hide -mx-1 px-1">
          {[
            { id: 'overview', label: 'Vue densemble' },
            { id: 'users', label: 'Utilisateurs' },
            { id: 'formations', label: 'Formations' },
            { id: 'modules', label: 'Modules' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => onSectionChange(item.id)}
              className={`flex-shrink-0 px-4 py-1.5 rounded-full text-xs font-semibold transition-all duration-300 ${
                activeSection === item.id
                  ? 'bg-gradient-to-r from-[#98FF98] to-[#ADD8E6] text-gray-800 shadow-sm'
                  : 'bg-[#F5F5F5] text-gray-500'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </motion.header>
  );
};

export default Header;
