// Place special tiles at strategic positions on the board
// Special tiles: ❤️ (compliment), 🔄 (switch), 🤝 (bonding), ↩️ (go back), ⏩ (go forward)

export const SPECIAL_TILE_TYPES = {
  COMPLIMENT: 'compliment', // ❤️
  SWITCH: 'switch', // 🔄
  BONDING: 'bonding', // 🤝
  GO_BACK: 'go_back', // ↩️
  GO_FORWARD: 'go_forward' // ⏩
};

export const SPECIAL_TILE_EMOJIS = {
  [SPECIAL_TILE_TYPES.COMPLIMENT]: '❤️',
  [SPECIAL_TILE_TYPES.SWITCH]: '🔄',
  [SPECIAL_TILE_TYPES.BONDING]: '🤝',
  [SPECIAL_TILE_TYPES.GO_BACK]: '↩️',
  [SPECIAL_TILE_TYPES.GO_FORWARD]: '⏩'
};

// Place special tiles at strategic positions
// Distribute them evenly across the board - more special tiles for more interaction
export const assignSpecialTiles = (tiles) => {
  const specialPositions = [
    { position: 3, type: SPECIAL_TILE_TYPES.COMPLIMENT },
    { position: 7, type: SPECIAL_TILE_TYPES.GO_FORWARD },
    { position: 11, type: SPECIAL_TILE_TYPES.BONDING },
    { position: 15, type: SPECIAL_TILE_TYPES.COMPLIMENT },
    { position: 19, type: SPECIAL_TILE_TYPES.SWITCH },
    { position: 23, type: SPECIAL_TILE_TYPES.GO_BACK },
    { position: 27, type: SPECIAL_TILE_TYPES.BONDING },
    { position: 31, type: SPECIAL_TILE_TYPES.COMPLIMENT },
    { position: 35, type: SPECIAL_TILE_TYPES.GO_FORWARD },
    { position: 39, type: SPECIAL_TILE_TYPES.BONDING },
    { position: 43, type: SPECIAL_TILE_TYPES.SWITCH },
    { position: 47, type: SPECIAL_TILE_TYPES.COMPLIMENT },
    { position: 51, type: SPECIAL_TILE_TYPES.GO_BACK },
    { position: 55, type: SPECIAL_TILE_TYPES.BONDING },
    { position: 59, type: SPECIAL_TILE_TYPES.COMPLIMENT }
  ];

  const updatedTiles = tiles.map(tile => {
    const special = specialPositions.find(sp => sp.position === tile.position);
    if (special) {
      return {
        ...tile,
        type: 'special',
        specialType: special.type
      };
    }
    return tile;
  });

  return updatedTiles;
};

// Get action description for special tile
export const getSpecialTileAction = (specialType) => {
  const actions = {
    [SPECIAL_TILE_TYPES.COMPLIMENT]: 'Trek een complimentkaart',
    [SPECIAL_TILE_TYPES.SWITCH]: 'Wissel positie met een andere speler',
    [SPECIAL_TILE_TYPES.BONDING]: 'Trek een bondingkaart',
    [SPECIAL_TILE_TYPES.GO_BACK]: 'Ga 1 vakje terug',
    [SPECIAL_TILE_TYPES.GO_FORWARD]: 'Ga 2 vakjes vooruit'
  };
  return actions[specialType] || '';
};

