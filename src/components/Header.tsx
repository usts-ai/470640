import React from 'react';
import { motion } from 'framer-motion';

interface HeaderProps {
  activeTab: 'home' | 'basket' | 'delivery' | 'profile';
  setActiveTab: (tab: 'home' | 'basket' | 'delivery' | 'profile') => void;
}

const Header: React.FC<HeaderProps> = ({ activeTab, setActiveTab }) => {
  const tabs = [
    { id: 'home', label: 'Accueil', icon: '🏠' },
    { id: 'basket', label: 'Panier', icon: '🛒' },
    { id: 'delivery', label: 'Livraisons', icon: '🚚' },
    { id: 'profile', label: 'Profil', icon: '👤' }
  ];

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md shadow-lg"
    >
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between mb-4">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex items-center space-x-2"
          >
            <span className="text-3xl">🍍</span>
            <h1 className="text-2xl font-bold text-green-700">Artis Fruit</h1>
          </motion.div>
          <motion.div
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="relative"
          >
            <span className="text-2xl">🔔</span>
            <motion.span
              className="absolute top-0 right-0 w-3 h-3 bg-red-500 rounded-full"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
            />
          </motion.div>
        </div>
        
        <nav className="flex space-x-2">
          {tabs.map((tab) => (
            <motion.button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`flex-1 flex flex-col items-center justify-center py-2 px-3 rounded-lg transition-all ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-green-500 to-green-600 text-white shadow-md'
                  : 'text-gray-600 hover:bg-green-50'
              }`}
            >
              <span className="text-xl mb-1">{tab.icon}</span>
              <span className="text-xs font-medium">{tab.label}</span>
            </motion.button>
          ))}
        </nav>
      </div>
    </motion.header>
  );
};

export default Header;
