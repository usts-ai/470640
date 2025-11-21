import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  category: string;
}

interface ProductCardProps {
  product: Product;
  index: number;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, index }) => {
  const [isAdded, setIsAdded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.05, duration: 0.3 }}
      whileHover={{ y: -5, scale: 1.02 }}
      className="bg-white rounded-xl shadow-md overflow-hidden cursor-pointer"
    >
      <div className="relative h-40 overflow-hidden">
        <motion.img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover"
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.3 }}
        />
        <motion.div
          className="absolute top-2 left-2 bg-green-500 text-white px-2 py-1 rounded-full text-xs font-semibold"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          {product.category}
        </motion.div>
      </div>
      
      <div className="p-3">
        <h4 className="font-semibold text-gray-800 mb-1 text-sm line-clamp-1">{product.name}</h4>
        <div className="flex items-center justify-between">
          <span className="text-lg font-bold text-green-600">{product.price.toFixed(2)}€</span>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => {
              setIsAdded(true);
              setTimeout(() => setIsAdded(false), 2000);
            }}
            className={`px-4 py-1 rounded-full text-sm font-semibold transition-colors ${
              isAdded
                ? 'bg-green-500 text-white'
                : 'bg-green-100 text-green-700 hover:bg-green-200'
            }`}
          >
            {isAdded ? '✓ Ajouté' : '+ Ajouter'}
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
