import React from "react";
import { motion } from "framer-motion";
import { FoodItem } from "../types";
import { itemVariants } from "../constants.tsx";

interface FoodCardProps {
  food: FoodItem;
  onClick: () => void;
}

const FoodCard: React.FC<FoodCardProps> = ({ food, onClick }) => {
  const playClick = () => {
    const audio = new Audio(
      "https://www.soundjay.com/buttons/sounds/button-16.mp3"
    );
    audio.play().catch(() => {});
  };

  const handleInteraction = () => {
    playClick();
    onClick();
  };

  return (
    <motion.div
      variants={itemVariants}
      whileHover={{ y: -10, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={handleInteraction}
      className={`cursor-pointer group overflow-hidden rounded-3xl p-6 ${food.color} dark:bg-slate-800 border-4 border-transparent hover:border-orange-300 dark:hover:border-orange-500 transition-all duration-300 shadow-xl relative`}
    >
      <div className="flex flex-col items-center text-center">
        <motion.div
          className="text-7xl mb-4 filter drop-shadow-lg"
          animate={{
            y: [0, -10, 0],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          {food.emoji}
        </motion.div>

        <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-2 group-hover:text-orange-600 dark:group-hover:text-orange-400">
          {food.name}
        </h3>

        <span className="px-3 py-1 bg-white/50 dark:bg-slate-700/50 rounded-full text-sm font-medium text-gray-600 dark:text-gray-300">
          {food.category}
        </span>
      </div>

      <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
        <div className="w-8 h-8 rounded-full bg-orange-500 flex items-center justify-center text-white">
          +
        </div>
      </div>
    </motion.div>
  );
};

export default FoodCard;
