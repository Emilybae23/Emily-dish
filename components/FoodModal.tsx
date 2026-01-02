
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Lightbulb } from 'lucide-react';
import { FoodItem } from '../types';
import { modalVariants } from '../constants.tsx';

interface FoodModalProps {
  food: FoodItem | null;
  onClose: () => void;
}

const FoodModal: React.FC<FoodModalProps> = ({ food, onClose }) => {
  return (
    <AnimatePresence>
      {food && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm"
          />
          <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 pointer-events-none">
            <motion.div
              variants={modalVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="bg-white dark:bg-slate-900 w-full max-w-lg rounded-[2.5rem] overflow-hidden shadow-2xl pointer-events-auto"
            >
              <div className={`relative h-56 ${food.color} dark:bg-slate-800 flex items-center justify-center`}>
                <button 
                  onClick={onClose}
                  className="absolute top-6 right-6 p-2 rounded-full bg-white/30 hover:bg-white/50 dark:bg-slate-700/50 dark:hover:bg-slate-600/50 transition-colors"
                >
                  <X size={24} className="text-gray-800 dark:text-white" />
                </button>
                <motion.div 
                  className="text-9xl filter drop-shadow-2xl"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: 'spring' }}
                >
                  {food.emoji}
                </motion.div>
              </div>

              <div className="p-8">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-1">
                      {food.name}
                    </h2>
                    <span className="text-orange-500 font-semibold">{food.category}</span>
                  </div>
                </div>

                <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-8 text-lg">
                  {food.description}
                </p>

                <div className="bg-orange-50 dark:bg-slate-800 rounded-3xl p-6 border-2 border-dashed border-orange-200 dark:border-slate-700">
                  <div className="flex items-center gap-3 mb-3 text-orange-600 dark:text-orange-400 font-bold">
                    <Lightbulb size={20} />
                    <span>Fun Fact!</span>
                  </div>
                  <p className="text-gray-700 dark:text-gray-400">
                    {food.funFact}
                  </p>
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={onClose}
                  className="w-full mt-8 py-4 bg-orange-500 hover:bg-orange-600 text-white font-bold rounded-2xl shadow-lg transition-colors"
                >
                  Got it, Thanks!
                </motion.button>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
};

export default FoodModal;
