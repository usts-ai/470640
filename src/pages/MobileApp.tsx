import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import Footer from '../components/Footer';
import SubscriptionCard from '../components/SubscriptionCard';
import BasketCard from '../components/BasketCard';
import DeliveryCard from '../components/DeliveryCard';
import ProductCard from '../components/ProductCard';
import ProfileSection from '../components/ProfileSection';

const MobileApp: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'home' | 'basket' | 'delivery' | 'profile'>('home');

  const products = [
    {
      id: 1,
      name: 'Ananas Victoria',
      price: 8.50,
      image: 'https://images.unsplash.com/photo-1550258987-190a2d41a8ba?w=400&h=400&fit=crop',
      category: 'Fruits'
    },
    {
      id: 2,
      name: 'Bananes plantains',
      price: 4.20,
      image: 'https://images.unsplash.com/photo-1603833665858-e61d17a86224?w=400&h=400&fit=crop',
      category: 'Fruits'
    },
    {
      id: 3,
      name: 'Mangues',
      price: 6.90,
      image: 'https://images.unsplash.com/photo-1605027990121-28e1b5c9465b?w=400&h=400&fit=crop',
      category: 'Fruits'
    },
    {
      id: 4,
      name: 'Giraumon',
      price: 3.50,
      image: 'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=400&h=400&fit=crop',
      category: 'Légumes'
    },
    {
      id: 5,
      name: 'Patates douces',
      price: 2.80,
      image: 'https://images.unsplash.com/photo-1518977822534-7049a61ee0c2?w=400&h=400&fit=crop',
      category: 'Légumes'
    },
    {
      id: 6,
      name: 'Confiture de goyave',
      price: 5.90,
      image: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=400&h=400&fit=crop',
      category: 'Artisanat'
    }
  ];

  const subscriptions = [
    {
      id: 1,
      name: 'Panier Découverte',
      price: 25,
      frequency: 'Hebdomadaire',
      description: 'Un panier varié pour découvrir nos produits locaux',
      image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=400&h=300&fit=crop'
    },
    {
      id: 2,
      name: 'Panier Famille',
      price: 45,
      frequency: 'Hebdomadaire',
      description: 'Idéal pour les familles, produits frais et variés',
      image: 'https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=400&h=300&fit=crop'
    },
    {
      id: 3,
      name: 'Panier Premium',
      price: 65,
      frequency: 'Bi-mensuel',
      description: 'Nos meilleurs produits sélectionnés avec soin',
      image: 'https://images.unsplash.com/photo-1606787842090-4cfe0e0e0b65?w=400&h=300&fit=crop'
    }
  ];

  const deliveries = [
    {
      id: 1,
      date: '2024-01-15',
      status: 'En cours',
      address: '123 Rue de la République, Fort-de-France',
      products: ['Panier Découverte', 'Ananas Victoria', 'Mangues'],
      progress: 75
    },
    {
      id: 2,
      date: '2024-01-08',
      status: 'Livré',
      address: '123 Rue de la République, Fort-de-France',
      products: ['Panier Famille', 'Bananes plantains'],
      progress: 100
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-yellow-50 to-orange-50">
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="pb-20">
        {activeTab === 'home' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <section className="relative overflow-hidden pt-20 pb-12 px-4">
              <motion.div
                initial={{ scale: 1.1, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.8 }}
                className="text-center mb-8"
              >
                <h1 className="text-4xl md:text-5xl font-bold text-green-800 mb-4">
                  Artis Fruit
                </h1>
                <p className="text-lg text-green-700 mb-6">
                  Vos paniers de fruits, légumes et produits artisanaux martiniquais
                </p>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-block"
                >
                  <button className="bg-gradient-to-r from-green-600 to-green-500 text-white px-8 py-3 rounded-full font-semibold shadow-lg hover:shadow-xl transition-shadow">
                    Découvrir nos produits
                  </button>
                </motion.div>
              </motion.div>

              <motion.div
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.6 }}
                className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12"
              >
                {subscriptions.map((subscription, index) => (
                  <SubscriptionCard key={subscription.id} subscription={subscription} index={index} />
                ))}
              </motion.div>
            </section>

            <section className="px-4 mb-12">
              <motion.h2
                initial={{ x: -50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="text-3xl font-bold text-green-800 mb-6"
              >
                Nos produits du moment
              </motion.h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {products.map((product, index) => (
                  <ProductCard key={product.id} product={product} index={index} />
                ))}
              </div>
            </section>
          </motion.div>
        )}

        {activeTab === 'basket' && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="px-4 pt-20"
          >
            <h2 className="text-3xl font-bold text-green-800 mb-6">Composer mon panier</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
              {products.map((product, index) => (
                <ProductCard key={product.id} product={product} index={index} />
              ))}
            </div>
            <BasketCard />
          </motion.div>
        )}

        {activeTab === 'delivery' && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="px-4 pt-20"
          >
            <h2 className="text-3xl font-bold text-green-800 mb-6">Suivi des livraisons</h2>
            <div className="space-y-6">
              {deliveries.map((delivery, index) => (
                <DeliveryCard key={delivery.id} delivery={delivery} index={index} />
              ))}
            </div>
          </motion.div>
        )}

        {activeTab === 'profile' && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="px-4 pt-20"
          >
            <ProfileSection />
          </motion.div>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default MobileApp;
