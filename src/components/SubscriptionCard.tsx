import React from 'react';
import { motion } from 'framer-motion';

interface Subscription {
  id: number;
  name: string;
  price: number;
  frequency: string;
  description: string;
  image: string;
}

interface SubscriptionCardProps {
  subscription: Subscription;
  index: number;
}

const SubscriptionCard: React.FC<SubscriptionCardProps> = ({ subscription, index }) => {
  return (
    <motion.div
      initial={{ y: 50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      whileHover={{ y: -10, scale: 1.02 }}
      className="bg-white rounded-2xl shadow-lg overflow-hidden cursor-pointer"
    >
      <div className="relative h-48 overflow-hidden">
        <motion.img
          src={subscription.image}
          alt={subscription.name}
          className="w-full h-full object-cover"
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.3 }}
        />
        <motion.div
          className="absolute top-4 right-4 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold"
          whileHover={{ scale: 1.1 }}
        >
          {subscription.frequency}
        </motion.div>
      </div>
      
      <div className="p-5">
        <h3 className="text-xl font-bold text-green-800 mb-2">{subscription.name}</h3>
        <p className="text-gray-600 text-sm mb-4">{subscription.description}</p>
        
        <div className="flex items-center justify-between">
          <div>
            <span className="text-2xl font-bold text-green-600">{subscription.price}€</span>
            <span className="text-gray-500 text-sm">/semaine</span>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-gradient-to-r from-green-500 to-green-600 text-white px-6 py-2 rounded-full font-semibold shadow-md hover:shadow-lg transition-shadow"
          >
            S'abonner
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default SubscriptionCard;
