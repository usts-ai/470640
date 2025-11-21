import React from 'react';
import { motion } from 'framer-motion';

const ProfileSection: React.FC = () => {
  const stats = [
    { label: 'Commandes', value: '12', icon: '📦' },
    { label: 'Abonnements actifs', value: '2', icon: '🔄' },
    { label: 'Points fidélité', value: '450', icon: '⭐' }
  ];

  const preferences = [
    { label: 'Fruits préférés', values: ['Ananas', 'Mangues', 'Bananes'] },
    { label: 'Allergies', values: ['Aucune'] },
    { label: 'Adresse de livraison', values: ['123 Rue de la République, Fort-de-France'] }
  ];

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-2xl shadow-lg p-6 text-center"
      >
        <motion.div
          className="w-24 h-24 bg-gradient-to-br from-green-400 to-green-600 rounded-full mx-auto mb-4 flex items-center justify-center text-4xl"
          whileHover={{ scale: 1.1, rotate: 5 }}
        >
          👤
        </motion.div>
        <h2 className="text-2xl font-bold text-green-800 mb-2">Marie Dupont</h2>
        <p className="text-gray-600 mb-4">marie.dupont@example.com</p>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-green-100 text-green-700 px-6 py-2 rounded-full font-semibold hover:bg-green-200 transition-colors"
        >
          Modifier mon profil
        </motion.button>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-3 gap-4"
      >
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 + index * 0.1 }}
            whileHover={{ scale: 1.05, y: -5 }}
            className="bg-white rounded-xl shadow-md p-4 text-center"
          >
            <div className="text-3xl mb-2">{stat.icon}</div>
            <div className="text-2xl font-bold text-green-600 mb-1">{stat.value}</div>
            <div className="text-xs text-gray-600">{stat.label}</div>
          </motion.div>
        ))}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-white rounded-2xl shadow-lg p-6"
      >
        <h3 className="text-xl font-bold text-green-800 mb-4">Mes préférences</h3>
        <div className="space-y-4">
          {preferences.map((pref, index) => (
            <motion.div
              key={pref.label}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 + index * 0.1 }}
              className="border-b border-gray-200 pb-4 last:border-0"
            >
              <p className="font-semibold text-gray-700 mb-2">{pref.label}</p>
              <div className="flex flex-wrap gap-2">
                {pref.values.map((value, idx) => (
                  <motion.span
                    key={idx}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5 + idx * 0.05 }}
                    className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm"
                  >
                    {value}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="bg-white rounded-2xl shadow-lg p-6"
      >
        <h3 className="text-xl font-bold text-green-800 mb-4">Actions rapides</h3>
        <div className="space-y-3">
          {[
            { label: 'Historique des commandes', icon: '📋' },
            { label: 'Mes abonnements', icon: '🔄' },
            { label: 'Paramètres de notification', icon: '🔔' },
            { label: 'Aide et support', icon: '💬' }
          ].map((action, index) => (
            <motion.button
              key={action.label}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.7 + index * 0.1 }}
              whileHover={{ x: 5, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full flex items-center space-x-3 p-3 bg-green-50 rounded-lg hover:bg-green-100 transition-colors text-left"
            >
              <span className="text-2xl">{action.icon}</span>
              <span className="font-medium text-gray-700">{action.label}</span>
            </motion.button>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default ProfileSection;
