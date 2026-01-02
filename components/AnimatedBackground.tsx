
import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { FOOD_EMOJIS } from '../constants';

const AnimatedBackground: React.FC = () => {
  const bubbles = useMemo(() => {
    return Array.from({ length: 15 }).map((_, i) => ({
      id: i,
      emoji: FOOD_EMOJIS[i % FOOD_EMOJIS.length],
      size: Math.random() * 40 + 20,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      delay: Math.random() * 5,
      duration: Math.random() * 10 + 10,
    }));
  }, []);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10 opacity-20">
      {bubbles.map((bubble) => (
        <motion.div
          key={bubble.id}
          className="absolute select-none"
          initial={{ y: '100vh', x: bubble.left, opacity: 0 }}
          animate={{ 
            y: '-10vh', 
            opacity: [0, 1, 1, 0],
            rotate: 360 
          }}
          transition={{
            duration: bubble.duration,
            repeat: Infinity,
            delay: bubble.delay,
            ease: 'linear',
          }}
          style={{
            fontSize: bubble.size,
            left: bubble.left,
          }}
        >
          {bubble.emoji}
        </motion.div>
      ))}
    </div>
  );
};

export default AnimatedBackground;
