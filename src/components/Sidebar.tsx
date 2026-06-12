import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CloseIcon, GridIcon, UsersIcon, BookIcon, HeartPulseIcon } from './Icons';
import { navItems } from '../data/mockData';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  activeSection: string;
  onSectionChange: (id: string) => void;
}

const sectionIcons: Record<string, React.FC<{ className?: string }>> = {
  overview: GridIcon,
  users: UsersIcon,
  formations: BookIcon,
  modules: HeartPulseIcon,
};

const Sidebar: React.FC<SidebarProps> = ({
  isOpen,
  onClose,
  activeSection,
  onSectionChange,
}) => {
  const handleSelect = (id: string) => {
    onSectionChange(id);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40 lg:hidden"
            onClick={onClose}
          />
          <motion.aside
            initial={{ x: -300 }}
            animate={{ x: 0 }}
            exit={{ x: -300 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed top-0 left-0 bottom-0 w-72 bg-white z-50 shadow-2xl lg:hidden"
          >
            <div className="flex items-center justify-between p-4 border-b border-gray-100">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#98FF98] to-[#ADD8E6] flex items-center justify-center">
                  <HeartPulseIcon className="w-4 h-4 text-white" />
                </div>
                <span className="font-bold text-gray-800">NutriVital</span>
              </div>
              <button onClick={onClose} className="p-2 rounded-lg hover:bg-gray-100" aria-label="Fermer">
                <CloseIcon className="w-5 h-5 text-gray-600" />
              </button>
            </div>
            <nav className="p-4 space-y-1">
              {navItems.map((item, index) => {
                const Icon = sectionIcons[item.id] || GridIcon;
                const isActive = activeSection === item.id;
                return (
                  <motion.button
                    key={item.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.08 }}
                    onClick={() => handleSelect(item.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                      isActive
                        ? 'bg-gradient-to-r from-[#98FF98]/30 to-[#ADD8E6]/30 text-[#2D6A4F] shadow-sm'
                        : 'text-gray-600 hover:bg-[#F5F5F5]'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    {item.label}
                  </motion.button>
                );
              })}
            </nav>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};

export default Sidebar;
