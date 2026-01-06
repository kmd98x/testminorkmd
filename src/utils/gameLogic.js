import { STATEMENTS } from '../data/statements';

// Shuffle array using Fisher-Yates algorithm
export const shuffleArray = (array) => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

// Initialize card deck
export const initializeDeck = () => {
  return shuffleArray(STATEMENTS);
};

// Draw a card from the deck
export const drawCard = (deck, usedCards) => {
  if (deck.length === 0) {
    // Reshuffle if deck is empty
    const reshuffled = shuffleArray(STATEMENTS.filter((_, index) => !usedCards.includes(index)));
    return {
      card: reshuffled[0],
      newDeck: reshuffled.slice(1),
      cardIndex: STATEMENTS.indexOf(reshuffled[0])
    };
  }
  
  const card = deck[0];
  const cardIndex = STATEMENTS.indexOf(card);
  return {
    card,
    newDeck: deck.slice(1),
    cardIndex
  };
};

// Calculate new position after dice roll
export const calculateNewPosition = (currentPosition, diceRoll, totalTiles = 39) => {
  let newPosition = currentPosition + diceRoll;
  
  // Handle wrap-around (if past tile 38, continue from 0)
  if (newPosition >= totalTiles) {
    newPosition = newPosition % totalTiles;
  }
  
  return newPosition;
};

// Handle special tile actions
export const handleSpecialTile = (tileType, currentPosition, totalTiles = 39) => {
  switch (tileType) {
    case 'go_back':
      return Math.max(0, currentPosition - 1);
    case 'go_forward':
      return Math.min(totalTiles - 1, currentPosition + 2);
    default:
      return currentPosition;
  }
};

// Calculate category scores for a player
export const calculateCategoryScores = (playerCards) => {
  const scores = {
    hurry_up: 0,
    please: 0,
    be_perfect: 0,
    be_strong: 0,
    try_hard: 0
  };

  playerCards.forEach(card => {
    if (card.category && scores.hasOwnProperty(card.category)) {
      scores[card.category]++;
    }
  });

  return scores;
};

// Get dominant pattern (category with highest score)
export const getDominantPattern = (scores) => {
  let maxScore = 0;
  let dominantCategory = null;

  Object.entries(scores).forEach(([category, score]) => {
    if (score > maxScore) {
      maxScore = score;
      dominantCategory = category;
    }
  });

  return dominantCategory;
};

// Check if game should end
export const shouldEndGame = (turnCount, minRounds = 15) => {
  return turnCount >= minRounds;
};

// Roll dice (1-6)
export const rollDice = () => {
  return Math.floor(Math.random() * 6) + 1;
};

