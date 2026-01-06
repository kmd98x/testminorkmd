import { motion } from 'framer-motion';
import { useGame } from '../contexts/GameContext';

function CardStack({ onCardDrawn, canDraw }) {
  const { handleDrawCard, cardDeck } = useGame();

  const handleClick = () => {
    if (canDraw && cardDeck.length > 0) {
      handleDrawCard();
      onCardDrawn();
    }
  };

  return (
    <motion.div
      onClick={handleClick}
      className={`
        relative w-48 h-72 rounded-lg shadow-2xl cursor-pointer
        ${canDraw 
          ? 'bg-gradient-to-br from-blue-500 to-purple-600 hover:scale-105' 
          : 'bg-gray-300 cursor-not-allowed'
        }
        transition-all
      `}
      animate={canDraw ? {
        boxShadow: [
          '0 20px 25px -5px rgba(0, 0, 0, 0.1)',
          '0 20px 25px -5px rgba(59, 130, 246, 0.5)',
          '0 20px 25px -5px rgba(0, 0, 0, 0.1)'
        ]
      } : {}}
      transition={{ duration: 2, repeat: canDraw ? Infinity : 0 }}
      whileHover={canDraw ? { scale: 1.05 } : {}}
      whileTap={canDraw ? { scale: 0.95 } : {}}
    >
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center text-white">
          <div className="text-6xl mb-3">🃏</div>
          <div className="text-base font-semibold">
            {canDraw ? 'Klik om kaart te trekken' : 'Wacht...'}
          </div>
          <div className="text-sm mt-2 opacity-75">
            {cardDeck.length} over
          </div>
        </div>
      </div>
      
      {/* Stack effect */}
      <div className="absolute top-1 left-1 w-full h-full bg-blue-400 rounded-lg -z-10 opacity-50"></div>
      <div className="absolute top-2 left-2 w-full h-full bg-blue-300 rounded-lg -z-20 opacity-30"></div>
    </motion.div>
  );
}

export default CardStack;

