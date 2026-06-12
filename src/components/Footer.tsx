import React from 'react';
import { motion } from 'framer-motion';
import {
  HeartPulseIcon,
  LinkedInIcon,
  TwitterIcon,
  InstagramIcon,
  YoutubeIcon,
} from './Icons';

const footerLinks = {
  Produit: ['Fonctionnalites', 'Tarifs', 'Integrations', 'API'],
  Ressources: ['Documentation', 'Blog', 'Webinaires', 'Support'],
  Legal: ['Mentions legales', 'Politique RGPD', 'CGU', 'Cookies'],
};

const socials = [
  { Icon: LinkedInIcon, label: 'LinkedIn' },
  { Icon: TwitterIcon, label: 'Twitter' },
  { Icon: InstagramIcon, label: 'Instagram' },
  { Icon: YoutubeIcon, label: 'YouTube' },
];

const Footer: React.FC = () => (
  <footer className="relative mt-12 overflow-hidden">
    <div className="absolute inset-0 bg-gradient-to-b from-[#F5F5F5] to-[#E6E6FA]/30" />
    <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#98FF98] to-transparent" />

    <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-10">
        <div className="col-span-2 md:col-span-1">
          <motion.div
            className="flex items-center gap-2.5 mb-4"
            whileHover={{ scale: 1.02 }}
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#98FF98] to-[#ADD8E6] flex items-center justify-center">
              <HeartPulseIcon className="w-5 h-5 text-white" />
            </div>
            <span className="text-lg font-bold text-gray-800">NutriVital</span>
          </motion.div>
          <p className="text-sm text-gray-500 leading-relaxed max-w-xs">
            Plateforme SaaS de sante et nutrition. Refonte v2 conforme RGPD pour patients, praticiens et entreprises.
          </p>
        </div>

        {Object.entries(footerLinks).map(([title, links]) => (
          <div key={title}>
            <h4 className="text-sm font-bold text-gray-800 mb-3">{title}</h4>
            <ul className="space-y-2">
              {links.map((link) => (
                <li key={link}>
                  <motion.a
                    href="#"
                    className="text-sm text-gray-500 hover:text-[#2D6A4F] transition-colors inline-block"
                    whileHover={{ x: 4 }}
                  >
                    {link}
                  </motion.a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pt-8 border-t border-gray-200/60">
        <p className="text-xs text-gray-400 text-center sm:text-left">
          2026 NutriVital. Tous droits reserves. Donnees hebergees en Union Europeenne.
        </p>
        <div className="flex items-center gap-3">
          {socials.map(({ Icon, label }) => (
            <motion.a
              key={label}
              href="#"
              aria-label={label}
              className="w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center text-gray-500 hover:text-[#2D6A4F] hover:border-[#98FF98] hover:shadow-md transition-all"
              whileHover={{ y: -3, scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <Icon className="w-4 h-4" />
            </motion.a>
          ))}
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
