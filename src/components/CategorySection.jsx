import { useState } from 'react';
import { motion } from 'framer-motion';
import { useGame } from '../contexts/GameContext';

function CategorySection({ category, score, playerId }) {
  const { handleDropCard, currentCard, selectedCategory } = useGame();
  const [isDragOver, setIsDragOver] = useState(false);

  const handleDragOver = (e) => {
    e.preventDefault();
    if (currentCard && selectedCategory === category.id) {
      setIsDragOver(true);
      e.dataTransfer.dropEffect = 'move';
    }
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    
    // Check if the dropped data matches
    try {
      const data = JSON.parse(e.dataTransfer.getData('text/plain'));
      if (data.category === category.id) {
        handleDropCard(playerId, category.id);
      }
    } catch (err) {
      // If drag data not available, check context
      if (currentCard && selectedCategory === category.id) {
        handleDropCard(playerId, category.id);
      }
    }
  };

  return (
    <motion.div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={`
        p-5 rounded-lg border-3 transition-all bg-gray-800
        ${isDragOver 
          ? 'border-4 scale-105 shadow-xl' 
          : 'border-gray-600'
        }
        ${currentCard && selectedCategory === category.id
          ? 'bg-gray-700 cursor-grab'
          : 'bg-gray-800'
        }
      `}
      style={{
        borderColor: isDragOver ? category.color : undefined,
        backgroundColor: isDragOver ? `${category.color}40` : undefined
      }}
      whileHover={currentCard && selectedCategory === category.id ? { scale: 1.05 } : {}}
    >
      <div className="text-center">
        <div className="font-semibold text-lg text-white mb-2">{category.name}</div>
        <div className="h-12 bg-gray-700 rounded flex items-center justify-center">
          <span className="text-3xl font-bold" style={{ color: category.color }}>
            {score}
          </span>
        </div>
        <div className="h-2 bg-gray-600 rounded-full overflow-hidden mt-2">
          <motion.div
            className="h-full rounded-full"
            style={{ backgroundColor: category.color }}
            initial={{ width: 0 }}
            animate={{ width: `${Math.min((score / 10) * 100, 100)}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>
      </div>
    </motion.div>
  );
}

export default CategorySection;

