import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Sidebar from '../components/Sidebar';
import StatCard from '../components/StatCard';
import ActivityChart from '../components/ActivityChart';
import NutritionChart from '../components/NutritionChart';
import ModuleCard from '../components/ModuleCard';
import RecentActivity from '../components/RecentActivity';
import ComplianceGauge from '../components/ComplianceGauge';
import { stats, modules, navItems } from '../data/mockData';
import { GridIcon, UsersIcon, BookIcon, HeartPulseIcon } from '../components/Icons';

const sectionIcons: Record<string, React.FC<{ className?: string }>> = {
  overview: GridIcon,
  users: UsersIcon,
  formations: BookIcon,
  modules: HeartPulseIcon,
};

const mockUsers = [
  {
    name: 'Dr. Sophie Martin',
    role: 'Praticienne',
    status: 'Actif',
    avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=80&h=80&fit=crop',
  },
  {
    name: 'Marie Dupont',
    role: 'Patiente',
    status: 'Actif',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=80&h=80&fit=crop',
  },
  {
    name: 'Thomas Leroy',
    role: 'Praticien',
    status: 'Actif',
    avatar: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=80&h=80&fit=crop',
  },
  {
    name: 'NutriCorp SAS',
    role: 'Entreprise B2B',
    status: 'Premium',
    avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=80&h=80&fit=crop',
  },
];

const mockFormations = [
  {
    title: 'Microbiote intestinal',
    students: 1240,
    completion: 89,
    image: 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?w=400&h=250&fit=crop',
  },
  {
    title: 'Nutrition sportive',
    students: 890,
    completion: 76,
    image: 'https://images.unsplash.com/photo-1498837167922-ddd27525cd47?w=400&h=250&fit=crop',
  },
  {
    title: 'Alimentation anti-inflammatoire',
    students: 1560,
    completion: 92,
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=250&fit=crop',
  },
];

const DashboardPage: React.FC = () => {
  const [activeSection, setActiveSection] = useState('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F5F5F5] flex flex-col">
      <Header
        activeSection={activeSection}
        onSectionChange={setActiveSection}
        onMenuToggle={() => setSidebarOpen(true)}
      />
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        activeSection={activeSection}
        onSectionChange={setActiveSection}
      />

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 py-6 sm:py-8">
        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="relative rounded-3xl overflow-hidden mb-8 sm:mb-10"
        >
          <div className="absolute inset-0">
            <img
              src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=1200&h=400&fit=crop"
              alt=""
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#2D6A4F]/90 via-[#1E6091]/80 to-[#6B5B95]/70" />
          </div>
          <motion.div
            className="absolute inset-0 opacity-30"
            animate={{
              backgroundPosition: ['0% 0%', '100% 100%', '0% 0%'],
            }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            style={{
              backgroundImage:
                'radial-gradient(circle at 20% 50%, #98FF98 0%, transparent 50%), radial-gradient(circle at 80% 50%, #ADD8E6 0%, transparent 50%)',
              backgroundSize: '200% 200%',
            }}
          />
          <div className="relative z-10 px-6 sm:px-10 py-10 sm:py-14">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-white/20 text-white backdrop-blur-sm mb-4">
                Plateforme SaaS v2 — Refonte complete
              </span>
              <h1 className="text-2xl sm:text-4xl font-bold text-white leading-tight mb-3">
                Bienvenue sur votre
                <motion.span
                  className="block mt-1 bg-gradient-to-r from-[#98FF98] to-[#ADD8E6] bg-clip-text text-transparent"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5, duration: 0.6 }}
                >
                  espace administration sante
                </motion.span>
              </h1>
              <p className="text-sm sm:text-base text-white/80 max-w-xl leading-relaxed">
                Pilotez votre plateforme nutritionnelle : utilisateurs, formations, questionnaires adaptatifs et conformite RGPD en temps reel.
              </p>
            </motion.div>
            <motion.div
              className="hidden lg:flex gap-2 mt-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              {navItems.map((item) => {
                const Icon = sectionIcons[item.id] || GridIcon;
                return (
                  <motion.button
                    key={item.id}
                    onClick={() => setActiveSection(item.id)}
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 ${
                      activeSection === item.id
                        ? 'bg-white text-[#2D6A4F] shadow-lg'
                        : 'bg-white/15 text-white hover:bg-white/25 backdrop-blur-sm'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {item.label}
                  </motion.button>
                );
              })}
            </motion.div>
          </div>
        </motion.section>

        <AnimatePresence mode="wait">
          {activeSection === 'overview' && (
            <motion.div
              key="overview"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
            >
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 mb-6 sm:mb-8">
                {stats.map((stat, i) => (
                  <StatCard key={stat.id} {...stat} index={i} />
                ))}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-6 sm:mb-8">
                <div className="lg:col-span-2">
                  <ActivityChart />
                </div>
                <ComplianceGauge />
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-6 sm:mb-8">
                <NutritionChart />
                <RecentActivity />
              </div>

              <div>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="flex items-center justify-between mb-5"
                >
                  <div>
                    <h2 className="text-xl font-bold text-gray-800">Nouveaux modules</h2>
                    <p className="text-sm text-gray-500">Fonctionnalites avancees de la v2</p>
                  </div>
                </motion.div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {modules.map((mod, i) => (
                    <ModuleCard key={mod.id} {...mod} index={i} />
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {activeSection === 'users' && (
            <motion.div
              key="users"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
            >
              <div className="mb-6">
                <h2 className="text-xl font-bold text-gray-800">Gestion des utilisateurs</h2>
                <p className="text-sm text-gray-500">Patients, praticiens et comptes entreprise</p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {mockUsers.map((user, i) => (
                  <motion.div
                    key={user.name}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    whileHover={{ y: -4, boxShadow: '0 12px 40px rgba(0,0,0,0.08)' }}
                    className="bg-white rounded-2xl p-5 flex items-center gap-4 border border-gray-100 shadow-sm cursor-pointer"
                  >
                    <img
                      src={user.avatar}
                      alt={user.name}
                      className="w-14 h-14 rounded-full object-cover ring-2 ring-[#98FF98]/40"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-gray-800 truncate">{user.name}</p>
                      <p className="text-sm text-gray-500">{user.role}</p>
                    </div>
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#98FF98]/30 text-[#2D6A4F]">
                      {user.status}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {activeSection === 'formations' && (
            <motion.div
              key="formations"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
            >
              <div className="mb-6">
                <h2 className="text-xl font-bold text-gray-800">Formations en ligne</h2>
                <p className="text-sm text-gray-500">Contenus educatifs et taux de completion</p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {mockFormations.map((formation, i) => (
                  <motion.div
                    key={formation.title}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.12 }}
                    whileHover={{ y: -6 }}
                    className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm group cursor-pointer"
                  >
                    <div className="relative h-40 overflow-hidden">
                      <motion.img
                        src={formation.image}
                        alt={formation.title}
                        className="w-full h-full object-cover"
                        whileHover={{ scale: 1.06 }}
                        transition={{ duration: 0.5 }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                    </div>
                    <div className="p-5">
                      <h3 className="font-bold text-gray-800 mb-2 group-hover:text-[#2D6A4F] transition-colors">
                        {formation.title}
                      </h3>
                      <div className="flex justify-between text-sm text-gray-500 mb-3">
                        <span>{formation.students.toLocaleString('fr-FR')} inscrits</span>
                        <span className="font-semibold text-[#2D6A4F]">{formation.completion} %</span>
                      </div>
                      <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                        <motion.div
                          className="h-full rounded-full bg-gradient-to-r from-[#98FF98] to-[#ADD8E6]"
                          initial={{ width: 0 }}
                          animate={{ width: `${formation.completion}%` }}
                          transition={{ delay: 0.4 + i * 0.15, duration: 0.8 }}
                        />
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {activeSection === 'modules' && (
            <motion.div
              key="modules"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
            >
              <div className="mb-6">
                <h2 className="text-xl font-bold text-gray-800">Modules avances</h2>
                <p className="text-sm text-gray-500">
                  Questionnaires adaptatifs, espace praticiens et portail B2B
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {modules.map((mod, i) => (
                  <ModuleCard key={mod.id} {...mod} index={i} />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <Footer />
    </div>
  );
};

export default DashboardPage;
