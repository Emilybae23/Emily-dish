
import React from 'react';
import { motion } from 'framer-motion';
import { Sun, Moon, Utensils } from 'lucide-react';

interface NavbarProps {
  darkMode: boolean;
  toggleDarkMode: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ darkMode, toggleDarkMode }) => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4 flex items-center justify-between bg-white/70 dark:bg-slate-900/70 backdrop-blur-md border-b border-orange-100 dark:border-slate-800 transition-colors duration-300">
      <motion.div 
        className="flex items-center gap-2 cursor-pointer"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <div className="bg-orange-500 p-2 rounded-xl">
          <Utensils className="text-white" size={24} />
        </div>
        <span className="text-2xl font-bold bg-gradient-to-r from-orange-500 to-pink-500 bg-clip-text text-transparent">
          EmilyDish
        </span>
      </motion.div>

      <div className="flex items-center gap-4">
        <motion.button
          onClick={toggleDarkMode}
          className="p-2 rounded-full bg-orange-100 dark:bg-slate-800 text-orange-600 dark:text-orange-400 hover:bg-orange-200 dark:hover:bg-slate-700 transition-colors"
          whileHover={{ rotate: 15 }}
          whileTap={{ scale: 0.9 }}
        >
          {darkMode ? <Sun size={20} /> : <Moon size={20} />}
        </motion.button>
        
        <motion.button 
          className="hidden md:block px-6 py-2 bg-orange-500 hover:bg-orange-600 text-white font-bold rounded-full shadow-lg shadow-orange-500/30 transition-shadow"
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.95 }}
        >
          Join Club
        </motion.button>
      </div>
    </nav>
  );
};

export default Navbar;
