import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

function Dice({ onRoll, result, isRolling, disabled }) {
  const [displayValue, setDisplayValue] = useState(null);

  useEffect(() => {
    if (isRolling) {
      // Animate through numbers while rolling
      const interval = setInterval(() => {
        setDisplayValue(Math.floor(Math.random() * 6) + 1);
      }, 100);
      
      return () => clearInterval(interval);
    } else if (result) {
      setDisplayValue(result);
    }
  }, [isRolling, result]);

  const handleClick = () => {
    if (!disabled && !isRolling) {
      onRoll();
    }
  };

  return (
    <div className="flex flex-col items-center gap-2">
      <motion.button
        onClick={handleClick}
        disabled={disabled || isRolling}
        className={`
          w-32 h-32 rounded-xl shadow-lg font-bold text-5xl
          flex items-center justify-center
          ${disabled || isRolling
            ? 'bg-gray-400 cursor-not-allowed'
            : 'bg-gradient-to-br from-blue-500 to-purple-600 text-white hover:shadow-xl cursor-pointer'
          }
          transition-all
        `}
        whileHover={!disabled && !isRolling ? { scale: 1.1 } : {}}
        whileTap={!disabled && !isRolling ? { scale: 0.95 } : {}}
        animate={isRolling ? {
          rotate: [0, 360],
          scale: [1, 1.2, 1]
        } : {}}
        transition={{ duration: 0.5, repeat: isRolling ? Infinity : 0 }}
      >
        <AnimatePresence mode="wait">
          {displayValue && (
            <motion.span
              key={displayValue}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0 }}
            >
              {displayValue}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>
      <p className="text-lg text-gray-600 font-semibold">
        {isRolling ? 'Rolt...' : disabled ? 'Wacht op beurt' : 'Gooi dobbelsteen'}
      </p>
    </div>
  );
}

export default Dice;

