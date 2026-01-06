import { createContext, useContext, useReducer, useCallback } from 'react';
import { initializeDeck, drawCard, calculateNewPosition, handleSpecialTile, calculateCategoryScores, getDominantPattern, rollDice } from '../utils/gameLogic';
import { generateBoardLayout } from '../utils/boardLayout';
import { assignSpecialTiles } from '../utils/tileTypes';
import { COMPLIMENT_CARDS } from '../data/compliments';
import { BONDING_CARDS } from '../data/bonding';
import { TOKEN_TYPES } from '../utils/tokens';

const GameContext = createContext(null);

const PLAYER_COLORS = ['#3b82f6', '#ef4444', '#10b981', '#f59e0b']; // blue, red, green, orange
const AVAILABLE_TOKENS = [TOKEN_TYPES.CAT, TOKEN_TYPES.CAR, TOKEN_TYPES.HAT, TOKEN_TYPES.DOG];

const initialState = {
  players: [],
  currentPlayerIndex: 0,
  cardDeck: [],
  usedCardIndices: [],
  boardTiles: [],
  turnCount: 0,
  currentCard: null,
  currentCardIndex: null,
  selectedCategory: null,
  draggedCard: null,
  gameEnded: false,
  playerReflections: {}
};

function gameReducer(state, action) {
  switch (action.type) {
    case 'INITIALIZE_GAME':
      const { playerCount, playerNames, playerTokens } = action.payload;
      const players = Array.from({ length: playerCount }, (_, i) => ({
        id: i,
        name: playerNames[i] || `Speler ${i + 1}`,
        color: PLAYER_COLORS[i],
        token: playerTokens[i] || AVAILABLE_TOKENS[i],
        position: 0,
        cards: [],
        categoryScores: {
          hurry_up: 0,
          please: 0,
          be_perfect: 0,
          be_strong: 0,
          try_hard: 0
        }
      }));

      // Board tiles are now generated with special tiles already assigned from coordinates
      const boardTiles = generateBoardLayout();
      const cardDeck = initializeDeck();

      return {
        ...state,
        players,
        boardTiles,
        cardDeck,
        currentPlayerIndex: 0,
        turnCount: 0,
        gameEnded: false
      };

    case 'ROLL_DICE':
      const diceResult = rollDice();
      return {
        ...state,
        diceResult
      };

    case 'MOVE_PLAYER':
      const { playerId, newPosition } = action.payload;
      const updatedPlayers = state.players.map(player =>
        player.id === playerId
          ? { ...player, position: newPosition }
          : player
      );
      return {
        ...state,
        players: updatedPlayers
      };

    case 'DRAW_CARD':
      const { card, newDeck, cardIndex } = drawCard(state.cardDeck, state.usedCardIndices);
      return {
        ...state,
        currentCard: card,
        currentCardIndex: cardIndex,
        cardDeck: newDeck,
        usedCardIndices: [...state.usedCardIndices, cardIndex]
      };

    case 'SELECT_CATEGORY':
      return {
        ...state,
        selectedCategory: action.payload
      };

    case 'CLEAR_CARD':
      return {
        ...state,
        currentCard: null,
        currentCardIndex: null,
        selectedCategory: null
      };

    case 'SET_DRAGGED_CARD':
      return {
        ...state,
        draggedCard: action.payload
      };

    case 'DROP_CARD':
      const { playerId: dropPlayerId, category } = action.payload;
      const cardToDrop = {
        text: state.currentCard,
        category,
        index: state.currentCardIndex
      };

      const playersWithCard = state.players.map(player => {
        if (player.id === dropPlayerId) {
          const newCards = [...player.cards, cardToDrop];
          const categoryScores = calculateCategoryScores(newCards);
          return {
            ...player,
            cards: newCards,
            categoryScores
          };
        }
        return player;
      });

      return {
        ...state,
        players: playersWithCard,
        currentCard: null,
        currentCardIndex: null,
        selectedCategory: null,
        draggedCard: null
      };

    case 'NEXT_TURN':
      const nextPlayerIndex = (state.currentPlayerIndex + 1) % state.players.length;
      const newTurnCount = state.turnCount + 1;
      return {
        ...state,
        currentPlayerIndex: nextPlayerIndex,
        turnCount: newTurnCount,
        currentCard: null,
        selectedCategory: null
      };

    case 'HANDLE_SPECIAL_TILE':
      const { playerId: specialPlayerId, tileType } = action.payload;
      const specialPlayer = state.players.find(p => p.id === specialPlayerId);
      const newPos = handleSpecialTile(tileType, specialPlayer.position);
      return {
        ...state,
        players: state.players.map(p =>
          p.id === specialPlayerId ? { ...p, position: newPos } : p
        )
      };

    case 'SWITCH_POSITIONS':
      const { playerId1, playerId2 } = action.payload;
      return {
        ...state,
        players: state.players.map(p => {
          if (p.id === playerId1) {
            const player2 = state.players.find(p2 => p2.id === playerId2);
            return { ...p, position: player2.position };
          }
          if (p.id === playerId2) {
            const player1 = state.players.find(p1 => p1.id === playerId1);
            return { ...p, position: player1.position };
          }
          return p;
        })
      };

    case 'DRAW_COMPLIMENT_CARD':
      const complimentCard = COMPLIMENT_CARDS[Math.floor(Math.random() * COMPLIMENT_CARDS.length)];
      return {
        ...state,
        currentCard: complimentCard,
        currentCardIndex: -1, // Special card, not from statements
        selectedCategory: 'compliment'
      };

    case 'DRAW_BONDING_CARD':
      const bondingCard = BONDING_CARDS[Math.floor(Math.random() * BONDING_CARDS.length)];
      return {
        ...state,
        currentCard: bondingCard,
        currentCardIndex: -1,
        selectedCategory: 'bonding'
      };

    case 'END_GAME':
      return {
        ...state,
        gameEnded: true
      };

    case 'SAVE_REFLECTION':
      const { playerId: reflectionPlayerId, reflection } = action.payload;
      return {
        ...state,
        playerReflections: {
          ...state.playerReflections,
          [reflectionPlayerId]: reflection
        }
      };

    default:
      return state;
  }
}

export function GameProvider({ children }) {
  const [state, dispatch] = useReducer(gameReducer, initialState);

  const initializeGame = useCallback((playerCount, playerNames, playerTokens) => {
    dispatch({ type: 'INITIALIZE_GAME', payload: { playerCount, playerNames, playerTokens } });
  }, []);

  const handleRollDice = useCallback(() => {
    dispatch({ type: 'ROLL_DICE' });
    return rollDice();
  }, []);

  const movePlayer = useCallback((playerId, diceRoll) => {
    const player = state.players.find(p => p.id === playerId);
    if (!player) return;

    const newPosition = calculateNewPosition(player.position, diceRoll);
    dispatch({ type: 'MOVE_PLAYER', payload: { playerId, newPosition } });

    // Check if landed on special tile
    const tile = state.boardTiles.find(t => t.position === newPosition);
    if (tile && tile.type === 'special') {
      return tile;
    }
    return null;
  }, [state.players, state.boardTiles]);

  const handleDrawCard = useCallback(() => {
    dispatch({ type: 'DRAW_CARD' });
  }, []);

  const handleSelectCategory = useCallback((category) => {
    dispatch({ type: 'SELECT_CATEGORY', payload: category });
  }, []);

  const handleDropCard = useCallback((playerId, category) => {
    dispatch({ type: 'DROP_CARD', payload: { playerId, category } });
  }, []);

  const handleNextTurn = useCallback(() => {
    dispatch({ type: 'NEXT_TURN' });
  }, []);

  const handleSpecialTileAction = useCallback((playerId, tileType) => {
    if (tileType === 'switch') {
      // This will be handled by UI to select which player to switch with
      return;
    }
    dispatch({ type: 'HANDLE_SPECIAL_TILE', payload: { playerId, tileType } });
  }, []);

  const handleSwitchPositions = useCallback((playerId1, playerId2) => {
    dispatch({ type: 'SWITCH_POSITIONS', payload: { playerId1, playerId2 } });
  }, []);

  const handleDrawComplimentCard = useCallback(() => {
    dispatch({ type: 'DRAW_COMPLIMENT_CARD' });
  }, []);

  const handleDrawBondingCard = useCallback(() => {
    dispatch({ type: 'DRAW_BONDING_CARD' });
  }, []);

  const handleEndGame = useCallback(() => {
    dispatch({ type: 'END_GAME' });
  }, []);

  const saveReflection = useCallback((playerId, reflection) => {
    dispatch({ type: 'SAVE_REFLECTION', payload: { playerId, reflection } });
  }, []);

  const clearCard = useCallback(() => {
    dispatch({ type: 'CLEAR_CARD' });
  }, []);

  const value = {
    ...state,
    initializeGame,
    handleRollDice,
    movePlayer,
    handleDrawCard,
    handleSelectCategory,
    handleDropCard,
    handleNextTurn,
    handleSpecialTileAction,
    handleSwitchPositions,
    handleDrawComplimentCard,
    handleDrawBondingCard,
    handleEndGame,
    saveReflection,
    clearCard
  };

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
}

export function useGame() {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error('useGame must be used within a GameProvider');
  }
  return context;
}

