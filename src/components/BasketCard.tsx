import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const BasketCard: React.FC = () => {
  const [items] = useState([
    { id: 1, name: 'Ananas Victoria', price: 8.50, quantity: 2 },
    { id: 2, name: 'Mangues', price: 6.90, quantity: 1 },
    { id: 3, name: 'Patates douces', price: 2.80, quantity: 3 }
  ]);

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-2xl shadow-xl p-6 sticky bottom-4"
    >
      <h3 className="text-2xl font-bold text-green-800 mb-4">Mon panier</h3>
      
      <AnimatePresence>
        <div className="space-y-3 mb-6">
          {items.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center justify-between p-3 bg-green-50 rounded-lg"
            >
              <div className="flex-1">
                <p className="font-semibold text-gray-800">{item.name}</p>
                <p className="text-sm text-gray-600">
                  {item.quantity} x {item.price}€
                </p>
              </div>
              <div className="flex items-center space-x-3">
                <span className="font-bold text-green-600">
                  {(item.price * item.quantity).toFixed(2)}€
                </span>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="text-red-500 text-xl"
                >
                  ✕
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </AnimatePresence>

      <div className="border-t-2 border-green-200 pt-4 mb-4">
        <div className="flex justify-between items-center mb-4">
          <span className="text-lg font-semibold text-gray-700">Total</span>
          <span className="text-2xl font-bold text-green-600">{total.toFixed(2)}€</span>
        </div>
      </div>

      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="w-full bg-gradient-to-r from-green-600 to-green-500 text-white py-4 rounded-xl font-bold text-lg shadow-lg hover:shadow-xl transition-shadow"
      >
        Valider ma commande
      </motion.button>
    </motion.div>
  );
};

export default BasketCard;
