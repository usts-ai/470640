import React from 'react';
import { motion } from 'framer-motion';

interface Delivery {
  id: number;
  date: string;
  status: string;
  address: string;
  products: string[];
  progress: number;
}

interface DeliveryCardProps {
  delivery: Delivery;
  index: number;
}

const DeliveryCard: React.FC<DeliveryCardProps> = ({ delivery, index }) => {
  const statusColors = {
    'En cours': 'bg-yellow-500',
    'Livré': 'bg-green-500',
    'En attente': 'bg-gray-400'
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      whileHover={{ scale: 1.02 }}
      className="bg-white rounded-2xl shadow-lg p-6"
    >
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-xl font-bold text-green-800 mb-1">
            Commande du {formatDate(delivery.date)}
          </h3>
          <motion.span
            className={`inline-block px-3 py-1 rounded-full text-white text-sm font-semibold ${
              statusColors[delivery.status as keyof typeof statusColors] || 'bg-gray-400'
            }`}
            whileHover={{ scale: 1.05 }}
          >
            {delivery.status}
          </motion.span>
        </div>
        <motion.div
          className="text-4xl"
          animate={{ rotate: [0, 10, -10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          🚚
        </motion.div>
      </div>

      <div className="mb-4">
        <p className="text-gray-600 text-sm mb-2">📍 {delivery.address}</p>
        <div className="flex flex-wrap gap-2">
          {delivery.products.map((product, idx) => (
            <motion.span
              key={idx}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 + idx * 0.1 }}
              className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-medium"
            >
              {product}
            </motion.span>
          ))}
        </div>
      </div>

      {delivery.status === 'En cours' && (
        <div className="mt-4">
          <div className="flex justify-between text-sm text-gray-600 mb-2">
            <span>Progression</span>
            <span>{delivery.progress}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
            <motion.div
              className="bg-gradient-to-r from-green-500 to-green-600 h-full rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${delivery.progress}%` }}
              transition={{ duration: 1, delay: 0.3 }}
            />
          </div>
        </div>
      )}

      {delivery.status === 'Livré' && (
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="mt-4 w-full bg-green-100 text-green-700 py-2 rounded-lg font-semibold hover:bg-green-200 transition-colors"
        >
          Réordonner
        </motion.button>
      )}
    </motion.div>
  );
};

export default DeliveryCard;
