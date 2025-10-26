import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface LoadingScreenProps {
  onEnter: () => void;
}

export function LoadingScreen({ onEnter }: LoadingScreenProps) {
  const [clicked, setClicked] = useState(false);

  const handleClick = () => {
    setClicked(true);
    setTimeout(() => {
      onEnter();
    }, 1500);
  };

  return (
    <AnimatePresence>
      {!clicked && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, delay: 1 }}
          className="fixed inset-0 z-50 flex items-center justify-center cursor-pointer"
          style={{
            background: 'radial-gradient(circle at center, rgba(20, 20, 30, 0.95) 0%, rgba(0, 0, 0, 1) 100%)',
            backdropFilter: 'blur(20px)',
          }}
          onClick={handleClick}
        >
          <div className="text-center space-y-8">
            <motion.div
              initial={{ scale: 0.8, y: -20 }}
              animate={{ 
                scale: [0.8, 1.05, 1],
                y: [-20, 0, 0],
              }}
              transition={{ 
                duration: 2,
                repeat: Infinity,
                repeatType: 'reverse',
                ease: "easeInOut"
              }}
              className="text-white"
            >
              <motion.h1
                className="text-6xl font-bold mb-4"
                initial={{ opacity: 0, rotateX: -90 }}
                animate={{ opacity: 1, rotateX: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                style={{
                  textShadow: '0 0 30px rgba(255, 255, 255, 1), 0 0 60px rgba(255, 255, 255, 0.8), 0 0 90px rgba(255, 255, 255, 0.6)',
                }}
              >
                justwhite_
              </motion.h1>
              <motion.p 
                className="text-xl text-white/80"
                initial={{ opacity: 0 }}
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ 
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                Click anywhere to enter
              </motion.p>
            </motion.div>

            {/* Círculos animados alrededor */}
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                className="absolute w-32 h-32 border-2 border-white/20 rounded-full"
                style={{
                  left: '50%',
                  top: '50%',
                  marginLeft: '-64px',
                  marginTop: '-64px',
                }}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ 
                  scale: [1, 2.5, 2.5],
                  opacity: [0.6, 0.3, 0],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  delay: i * 1,
                  ease: "easeOut"
                }}
              />
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
