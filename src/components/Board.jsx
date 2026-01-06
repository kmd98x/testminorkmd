import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGame } from '../contexts/GameContext';
import BoardCanvas from './BoardCanvas';
import Dice from './Dice';
import CardStack from './CardStack';
import Card from './Card';
import PlayerBoard from './PlayerBoard';
import { getReminderText } from '../utils/boardLayout';
import { getSpecialTileAction } from '../utils/tileTypes';

function Board({ onGameEnd }) {
  const {
    players,
    currentPlayerIndex,
    boardTiles,
    handleRollDice,
    movePlayer,
    handleDrawCard,
    handleSpecialTileAction,
    handleDrawComplimentCard,
    handleDrawBondingCard,
    handleNextTurn,
    handleDropCard,
    clearCard,
    turnCount,
    currentCard,
    currentCardIndex,
    selectedCategory
  } = useGame();

  const [diceResult, setDiceResult] = useState(null);
  const [isRolling, setIsRolling] = useState(false);
  const [canRoll, setCanRoll] = useState(true);
  const [currentTile, setCurrentTile] = useState(null);
  const [showSpecialAction, setShowSpecialAction] = useState(false);
  const [specialActionType, setSpecialActionType] = useState(null);

  // Guard: don't render if game not initialized
  if (!players || players.length === 0 || !boardTiles || boardTiles.length === 0 || currentPlayerIndex === undefined) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-xl text-gray-600">Spel wordt geladen...</p>
        </div>
      </div>
    );
  }

  const currentPlayer = players[currentPlayerIndex];
  
  if (!currentPlayer) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-xl text-gray-600">Speler niet gevonden...</p>
        </div>
      </div>
    );
  }

  useEffect(() => {
    // Check if game should end
    if (turnCount >= 15 && players.length > 0) {
      onGameEnd();
    }
  }, [turnCount, onGameEnd, players.length]);

  // Handle card completion after drop - when card disappears, advance turn
  const prevCardRef = useRef(currentCard);
  useEffect(() => {
    // If we had a card and now we don't, and we're not rolling, card was completed
    if (prevCardRef.current && !currentCard && !canRoll && !showSpecialAction && !isRolling) {
      handleNextTurn();
      setCanRoll(true);
    }
    prevCardRef.current = currentCard;
  }, [currentCard, canRoll, showSpecialAction, isRolling, handleNextTurn]);

  const handleDiceRoll = async () => {
    if (!canRoll || isRolling) return;
    
    setIsRolling(true);
    setCanRoll(false);
    
    // Animate dice roll
    const roll = handleRollDice();
    setDiceResult(roll);
    
    // Wait for animation
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Move player
    const specialTile = movePlayer(currentPlayer.id, roll);
    
    if (specialTile) {
      setCurrentTile(specialTile);
      setSpecialActionType(specialTile.specialType);
      setShowSpecialAction(true);
    } else {
      // Normal tile - can draw card
      setCanRoll(false);
    }
    
    setIsRolling(false);
  };

  const handleSpecialAction = (actionType) => {
    switch (actionType) {
      case 'compliment':
        handleDrawComplimentCard();
        break;
      case 'bonding':
        handleDrawBondingCard();
        break;
      case 'go_back':
      case 'go_forward':
        handleSpecialTileAction(currentPlayer.id, actionType);
        break;
      case 'switch':
        // This will be handled by a modal to select player
        // For now, just skip
        break;
      default:
        break;
    }
    setShowSpecialAction(false);
    setCurrentTile(null);
    handleNextTurn();
    setCanRoll(true);
  };

  const handleCardDrawn = () => {
    // Card is now available to be displayed via currentCard from context
    // The Card component will handle the interaction
  };

  const handleCardComplete = () => {
    // Card interaction is complete (either skipped or dropped)
    if (selectedCategory) {
      // Card was categorized, should be dropped already
      // Just clear and move to next turn
    }
    clearCard();
    handleNextTurn();
    setCanRoll(true);
  };

  const handleSkipSpecial = () => {
    setShowSpecialAction(false);
    setCurrentTile(null);
    handleNextTurn();
    setCanRoll(true);
  };

  const handleTileClick = (tilePosition) => {
    // Handle tile click if needed
    console.log('Tile clicked:', tilePosition);
  };

  return (
    <div className="min-h-screen p-4 bg-gradient-to-br from-blue-50 to-purple-50">
      <div className="max-w-7xl mx-auto">
        {/* Current Player Indicator */}
        <div className="mb-4 text-center">
          <div className="flex items-center justify-between mb-2">
            <button
              onClick={onGameEnd}
              className="px-4 py-2 bg-red-500 text-white rounded-lg font-semibold hover:bg-red-600 transition-colors text-sm"
            >
              Spel Beëindigen
            </button>
            <div className="flex-1">
              <h2 className="text-4xl font-bold text-gray-800">
                Beurt van: <span style={{ color: currentPlayer?.color }}>{currentPlayer?.name}</span>
              </h2>
              <p className="text-xl text-gray-600">Ronde: {players.length > 0 ? Math.floor(turnCount / players.length) + 1 : 1}</p>
            </div>
            <div className="w-24"></div>
          </div>
        </div>

        {/* Top Player Board */}
        {players[0] && (
          <div className="mb-4">
            <PlayerBoard player={players[0]} side="top" />
          </div>
        )}

        <div className="flex gap-4 items-start">
          {/* Left Player Board */}
          {players[2] && (
            <div className="flex-shrink-0 w-80">
              <PlayerBoard player={players[2]} side="left" />
            </div>
          )}

          {/* Board Container */}
          <div className="bg-white rounded-lg shadow-2xl p-6 flex-1">
            {/* Top reminder strip */}
            <div className="mb-4 text-center text-lg text-gray-600 italic">
              {getReminderText(0)}
            </div>

            {/* Canvas Board */}
            <div className="relative">
              <BoardCanvas 
                players={players} 
                currentPlayer={currentPlayer}
                onTileClick={handleTileClick}
              />
              
              {/* Card stack and dice overlay */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="pointer-events-auto flex flex-col items-center gap-4">
                  <CardStack onCardDrawn={handleCardDrawn} canDraw={!canRoll && !showSpecialAction && !currentCard} />
                  <Dice 
                    onRoll={handleDiceRoll} 
                    result={diceResult}
                    isRolling={isRolling}
                    disabled={!canRoll}
                  />
                </div>
              </div>

              {/* Draggable Card positioned on board - appears above card stack */}
              {currentCard && currentCardIndex !== null && currentCardIndex >= 0 && (
                <div className="absolute inset-0 flex items-start justify-center pointer-events-none" style={{ paddingTop: '120px' }}>
                  <div className="pointer-events-auto">
                    <Card
                      cardText={currentCard}
                      cardIndex={currentCardIndex}
                      onComplete={handleCardComplete}
                      position={{ x: 0, y: 0 }}
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Bottom reminder strip */}
            <div className="mt-4 text-center text-lg text-gray-600 italic">
              {getReminderText(2)}
            </div>
          </div>

          {/* Right Player Board */}
          {players[3] && (
            <div className="flex-shrink-0 w-80">
              <PlayerBoard player={players[3]} side="right" />
            </div>
          )}
        </div>

        {/* Special Cards (Compliment/Bonding) - Still as modal */}
        <AnimatePresence>
          {currentCard && currentCardIndex === -1 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
            >
              <motion.div
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                className="bg-white rounded-xl shadow-2xl p-8 max-w-lg w-full"
              >
                <h3 className="text-2xl font-bold mb-4">{currentCard}</h3>
                <p className="text-gray-600 mb-6">
                  {selectedCategory === 'compliment' 
                    ? 'Deel dit met de groep!' 
                    : selectedCategory === 'bonding'
                    ? 'Deel dit moment met elkaar.'
                    : 'Lees deze kaart en bespreek met de groep.'}
                </p>
                <button
                  onClick={handleCardComplete}
                  className="w-full py-4 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors"
                >
                  Klaar
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Special Action Modal */}
        {showSpecialAction && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white rounded-lg shadow-2xl p-8 max-w-md"
            >
              <h3 className="text-2xl font-bold mb-4">Speciale Tegel!</h3>
              <p className="text-lg mb-6">{getSpecialTileAction(specialActionType)}</p>
              <div className="flex gap-4">
                <button
                  onClick={() => handleSpecialAction(specialActionType)}
                  className="flex-1 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700"
                >
                  Doorgaan
                </button>
                <button
                  onClick={handleSkipSpecial}
                  className="flex-1 py-3 bg-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-400"
                >
                  Overslaan
                </button>
              </div>
            </motion.div>
          </div>
        )}

        {/* Bottom Player Board */}
        {players[1] && (
          <div className="mt-4">
            <PlayerBoard player={players[1]} side="bottom" />
          </div>
        )}
      </div>
    </div>
  );
}

export default Board;

