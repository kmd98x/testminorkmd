import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGame } from '../contexts/GameContext';
import { CATEGORIES_ARRAY } from '../data/categories';

function Card({ cardText, cardIndex, onComplete, position = { x: 0, y: 0 } }) {
  const { handleSelectCategory, selectedCategory, currentPlayerIndex, players, handleDropCard, clearCard } = useGame();
  const [hasRecognized, setHasRecognized] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [dragPosition, setDragPosition] = useState({ x: 0, y: 0 });

  const currentPlayer = players[currentPlayerIndex];

  if (!currentPlayer) {
    return null;
  }

  const handleYes = () => {
    setHasRecognized(true);
  };

  const handleNo = () => {
    // Skip this card
    clearCard();
    onComplete();
  };

  const handleCategorySelect = (categoryId) => {
    handleSelectCategory(categoryId);
  };

  const handleDragStart = (e) => {
    if (selectedCategory) {
      setIsDragging(true);
      e.dataTransfer.effectAllowed = 'move';
      e.dataTransfer.setData('text/plain', JSON.stringify({
        text: cardText,
        category: selectedCategory,
        index: cardIndex
      }));
    } else {
      e.preventDefault();
    }
  };

  const handleDrag = (e) => {
    if (isDragging && e.clientX && e.clientY) {
      setDragPosition({ x: e.clientX, y: e.clientY });
    }
  };

  const handleDragEnd = (e) => {
    setIsDragging(false);
    // Card will be cleared by CategorySection's handleDrop if dropped successfully
    // If not dropped, card stays visible for another attempt
  };

  const handleAutoAdd = () => {
    if (selectedCategory) {
      handleDropCard(currentPlayer.id, selectedCategory);
      clearCard();
      onComplete();
    }
  };

  // If dragging, show card at cursor position
  if (isDragging) {
    return (
      <motion.div
        className="fixed pointer-events-none z-50"
        style={{
          left: dragPosition.x - 150,
          top: dragPosition.y - 100,
          width: '300px'
        }}
        initial={{ scale: 1 }}
        animate={{ scale: 1.1, rotate: 5 }}
      >
        <div className="bg-white rounded-xl shadow-2xl p-6 border-4" style={{ borderColor: CATEGORIES_ARRAY.find(c => c.id === selectedCategory)?.color }}>
          <p className="text-lg font-semibold text-gray-800">{cardText}</p>
          <div className="mt-2 flex items-center gap-2">
            <span className="text-2xl">{CATEGORIES_ARRAY.find(c => c.id === selectedCategory)?.emoji}</span>
            <span className="font-semibold">{CATEGORIES_ARRAY.find(c => c.id === selectedCategory)?.name}</span>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      className="relative z-40"
      style={{
        width: '500px',
        maxWidth: '90vw'
      }}
      initial={{ opacity: 0, scale: 0.8, y: -20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.8, y: -20 }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
    >
      <motion.div
        draggable={!!selectedCategory}
        onDragStart={handleDragStart}
        onDrag={handleDrag}
        onDragEnd={handleDragEnd}
        className={`
          bg-white rounded-xl shadow-2xl p-8 border-4
          ${selectedCategory 
            ? 'border-4 cursor-grab active:cursor-grabbing' 
            : 'border-gray-300'
          }
          ${selectedCategory ? 'hover:shadow-3xl' : ''}
        `}
        style={{
          borderColor: selectedCategory ? CATEGORIES_ARRAY.find(c => c.id === selectedCategory)?.color : undefined,
          backgroundColor: selectedCategory ? `${CATEGORIES_ARRAY.find(c => c.id === selectedCategory)?.color}10` : 'white'
        }}
        whileHover={selectedCategory ? { scale: 1.05 } : {}}
      >
        <AnimatePresence mode="wait">
          {!hasRecognized ? (
            <motion.div
              key="question"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-center"
            >
              <h3 className="text-2xl font-bold mb-6 text-gray-800">
                {cardText}
              </h3>
              <p className="text-lg mb-6 text-gray-600">
                Heb je ooit iets meegemaakt dat je zo heeft laten voelen?
              </p>
              <div className="flex gap-4">
                <button
                  onClick={handleYes}
                  className="flex-1 py-4 bg-green-500 text-white rounded-lg font-bold text-lg hover:bg-green-600 transition-colors"
                >
                  JA
                </button>
                <button
                  onClick={handleNo}
                  className="flex-1 py-4 bg-red-500 text-white rounded-lg font-bold text-lg hover:bg-red-600 transition-colors"
                >
                  NEE
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="category"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              <h3 className="text-2xl font-bold mb-4 text-gray-800">
                {cardText}
              </h3>
              <p className="text-lg mb-6 text-gray-600">
                Tot welke categorie zou jij dit plaatsen?
              </p>
              <div className="grid grid-cols-1 gap-3 mb-6 max-h-96 overflow-y-auto">
                {CATEGORIES_ARRAY.map(category => (
                  <button
                    key={category.id}
                    onClick={() => handleCategorySelect(category.id)}
                    className={`
                      p-4 rounded-lg border-3 transition-all text-left text-base
                      ${selectedCategory === category.id
                        ? 'border-4 scale-105 shadow-lg'
                        : 'border-gray-300 hover:border-gray-400'
                      }
                    `}
                    style={{
                      borderColor: selectedCategory === category.id ? category.color : undefined,
                      backgroundColor: selectedCategory === category.id ? `${category.color}20` : 'white'
                    }}
                  >
                    <div className="flex items-center gap-3">
                      <div>
                        <div className="font-semibold text-lg">{category.name}</div>
                        <div className="text-sm text-gray-600">{category.description}</div>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
              {selectedCategory && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-2"
                >
                  <p className="text-base text-gray-600 text-center mb-3">
                    Sleep deze kaart naar je bord ↓
                  </p>
                  <div className="flex gap-3">
                    <button
                      onClick={handleAutoAdd}
                      className="flex-1 px-6 py-3 bg-green-600 text-white rounded-lg font-semibold text-base hover:bg-green-700 transition-colors"
                    >
                      Toevoegen
                    </button>
                    <button
                      onClick={handleNo}
                      className="px-6 py-3 bg-gray-300 text-gray-700 rounded-lg font-semibold text-base hover:bg-gray-400 transition-colors"
                    >
                      Overslaan
                    </button>
                  </div>
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}

export default Card;
