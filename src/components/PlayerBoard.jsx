import { motion } from 'framer-motion';
import { useGame } from '../contexts/GameContext';
import { CATEGORIES_ARRAY } from '../data/categories';
import CategorySection from './CategorySection';
import { TokenIcon } from '../utils/tokens';

function PlayerBoard({ player, side = 'top' }) {
  const { currentPlayerIndex } = useGame();
  const isCurrentPlayer = currentPlayerIndex === player.id;

  // Horizontal layout for top/bottom, vertical for left/right
  const isVertical = side === 'left' || side === 'right';

  if (isVertical) {
    return (
      <motion.div
        className={`
          bg-black text-white p-6 rounded-lg h-full
          ${isCurrentPlayer ? 'ring-4 ring-blue-400' : ''}
        `}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        <div className="flex flex-col items-center gap-6 h-full">
          <div className="flex flex-col items-center gap-3">
            <TokenIcon type={player.token} color={player.color} size={48} />
            <h3 className="font-bold text-2xl text-center">{player.name}</h3>
            {isCurrentPlayer && (
              <span className="text-sm bg-blue-500 text-white px-3 py-1.5 rounded-full font-semibold">
                Jouw beurt
              </span>
            )}
          </div>
          
          <div className="flex-1 grid grid-rows-5 gap-3 w-full">
            {CATEGORIES_ARRAY.map(category => (
              <CategorySection
                key={category.id}
                category={category}
                score={player.categoryScores[category.id] || 0}
                playerId={player.id}
              />
            ))}
          </div>
        </div>
      </motion.div>
    );
  }

  // Horizontal layout for top/bottom
  return (
    <motion.div
        className={`
          bg-black text-white p-6 rounded-lg
          ${isCurrentPlayer ? 'ring-4 ring-blue-400' : ''}
        `}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-3 min-w-[180px]">
          <TokenIcon type={player.token} color={player.color} size={40} />
          <h3 className="font-bold text-2xl">{player.name}</h3>
          {isCurrentPlayer && (
            <span className="text-sm bg-blue-500 text-white px-3 py-1.5 rounded-full font-semibold">
              Jouw beurt
            </span>
          )}
        </div>
        
        <div className="flex-1 grid grid-cols-5 gap-3">
          {CATEGORIES_ARRAY.map(category => (
            <CategorySection
              key={category.id}
              category={category}
              score={player.categoryScores[category.id] || 0}
              playerId={player.id}
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default PlayerBoard;
