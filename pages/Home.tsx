
import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Search, ChevronDown } from 'lucide-react';
import { FOODS } from '../data/foods';
import { FoodItem, FoodCategory } from '../types';
import FoodCard from '../components/FoodCard';
import FoodModal from '../components/FoodModal';
import { containerVariants } from '../constants';

const CATEGORIES: FoodCategory[] = ['All', 'Rice', 'Swallow', 'Grill', 'Snack', 'Soup', 'Drink'];

const Home: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<FoodCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFood, setSelectedFood] = useState<FoodItem | null>(null);

  const filteredFoods = useMemo(() => {
    return FOODS.filter(food => {
      const matchesCategory = selectedCategory === 'All' || food.category === selectedCategory;
      const matchesSearch = food.name.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const scrollToGrid = () => {
    document.getElementById('food-grid')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="pt-24 pb-20 px-6">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto flex flex-col items-center text-center py-16 md:py-32 overflow-hidden">
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, type: 'spring' }}
          className="bg-orange-100 dark:bg-slate-800 p-6 rounded-[2.5rem] mb-8"
        >
          <motion.span 
            className="text-6xl md:text-8xl block"
            animate={{
              rotate: [0, 10, -10, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            🥘🍢🌶️
          </motion.span>
        </motion.div>

        <motion.h1 
          className="text-5xl md:text-7xl lg:text-8xl font-black text-gray-900 dark:text-white mb-6 tracking-tight leading-tight"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          Naija Food is the <br />
          <span className="text-orange-500 italic">Best Way!</span>
        </motion.h1>

        <motion.p 
          className="text-lg md:text-2xl text-gray-600 dark:text-gray-400 max-w-2xl mb-10"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          Explore the flavors of Nigeria! From smoky Jollof to spicy Suya, discover the secrets behind West Africa's most iconic dishes.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <motion.button 
            onClick={scrollToGrid}
            className="px-10 py-5 bg-orange-500 hover:bg-orange-600 text-white font-bold text-xl rounded-full shadow-2xl shadow-orange-500/30 transition-all flex items-center justify-center gap-2"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            See the Menu <ChevronDown />
          </motion.button>
          
          <motion.button 
            className="px-10 py-5 bg-white dark:bg-slate-800 text-gray-900 dark:text-white font-bold text-xl rounded-full border-2 border-gray-100 dark:border-slate-700 hover:bg-gray-50 dark:hover:bg-slate-700 transition-all"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Watch Cooking
          </motion.button>
        </motion.div>
      </section>

      {/* Food Explorer Section */}
      <section id="food-grid" className="max-w-7xl mx-auto py-20 scroll-mt-24">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-12">
          <div>
            <h2 className="text-4xl font-black text-gray-900 dark:text-white mb-2">Taste of Nigeria</h2>
            <p className="text-gray-600 dark:text-gray-400">Discover authentic meals and fun Naija food facts!</p>
          </div>

          <div className="relative group max-w-md w-full">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-orange-500 transition-colors" size={20} />
            <input 
              type="text" 
              placeholder="Find Jollof, Suya, Egusi..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-6 py-4 rounded-2xl bg-white dark:bg-slate-800 border-2 border-gray-100 dark:border-slate-700 focus:border-orange-500 dark:focus:border-orange-500 outline-none transition-all dark:text-white"
            />
          </div>
        </div>

        {/* Categories Bar */}
        <div className="flex gap-3 overflow-x-auto pb-6 mb-10 custom-scrollbar whitespace-nowrap">
          {CATEGORIES.map((category) => (
            <motion.button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-8 py-3 rounded-2xl font-bold transition-all ${
                selectedCategory === category 
                ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/30' 
                : 'bg-white dark:bg-slate-800 text-gray-600 dark:text-gray-400 border-2 border-gray-100 dark:border-slate-700 hover:border-orange-200'
              }`}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              {category}
            </motion.button>
          ))}
        </div>

        {/* Food Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
        >
          {filteredFoods.length > 0 ? (
            filteredFoods.map((food) => (
              <FoodCard 
                key={food.id} 
                food={food} 
                onClick={() => setSelectedFood(food)} 
              />
            ))
          ) : (
            <div className="col-span-full py-20 text-center">
              <span className="text-8xl mb-6 block">🥣</span>
              <h3 className="text-2xl font-bold text-gray-800 dark:text-white">Oya search again!</h3>
              <p className="text-gray-600 dark:text-gray-400">We couldn't find that dish. Try "Jollof" or "Suya".</p>
            </div>
          )}
        </motion.div>
      </section>

      {/* Detail Modal */}
      <FoodModal 
        food={selectedFood} 
        onClose={() => setSelectedFood(null)} 
      />
    </div>
  );
};

export default Home;
