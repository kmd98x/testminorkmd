// Canvas-based board with 39 tiles at specific coordinates

export const TILE_POSITIONS = [
  { x: 479.267, y: 599.146, position: 0, special: 'start' },    // 1 met tekst er onder: start
  { x: 1285.78, y: 552.61, position: 1 },     // 2
  { x: 563.088, y: 1273.98, position: 2 },    // 3
  { x: 542.622, y: 300.55, position: 3 },     // 4
  { x: 1514.16, y: 852.778, position: 4, special: 'compliment' },    // 5: Heart image
  { x: 156.313, y: 172.814, position: 5 },    // 6
  { x: 862.026, y: 1400.51, position: 6 },    // 7
  { x: 1693.69, y: 505.48, position: 7 },     // 8
  { x: 814.893, y: 1668.44, position: 8 },    // 9
  { x: 674.091, y: 1715.44, position: 9 },    // 10
  { x: 515.954, y: 1682.48, position: 10 },    // 11
  { x: 440.731, y: 1548.15, position: 11, special: 'go_forward' },    // 12: Text: +2
  { x: 468.82, y: 1388.2, position: 12 },      // 13
  { x: 657.355, y: 1179.71, position: 13 },    // 14
  { x: 788.562, y: 1132.58, position: 14, special: 'go_back' },    // 15: Rewind icon
  { x: 882.829, y: 966.788, position: 15 },    // 16
  { x: 987.248, y: 852.778, position: 16 },    // 17
  { x: 1067.12, y: 746.171, position: 17, special: 'bonding' },    // 18: Handshake Icon
  { x: 1180.41, y: 651.905, position: 18 },    // 19
  { x: 1407.41, y: 447.495, position: 19 },    // 20
  { x: 1561.29, y: 422.823, position: 20 },    // 21
  { x: 1740.82, y: 658.454, position: 21 },    // 22
  { x: 1668.03, y: 792.925, position: 22 },    // 23
  { x: 1360.28, y: 833.89, position: 23, special: 'go_back' },     // 24: Text: -1
  { x: 1206.4, y: 792.925, position: 24 },     // 25
  { x: 918.018, y: 706.948, position: 25 },    // 26
  { x: 788.562, y: 664.374, position: 26 },    // 27
  { x: 325.236, y: 554.063, position: 27, special: 'bonding' },    // 28: Handshake Icon
  { x: 182.285, y: 474.696, position: 28 },    // 29
  { x: 109.18, y: 324.886, position: 29 },     // 30
  { x: 304.021, y: 108.884, position: 30, special: 'compliment' },    // 31: Heart Icon
  { x: 471.15, y: 156.017, position: 31 },     // 32
  { x: 589.756, y: 449.849, position: 32 },    // 33
  { x: 674.502, y: 732.622, position: 33 },    // 34
  { x: 708.552, y: 872.386, position: 34 },    // 35
  { x: 750.413, y: 1012.29, position: 35 },    // 36
  { x: 823.75, y: 1252.87, position: 36, special: 'go_back' },     // 37: Rewind icon
  { x: 882.829, y: 1548.15, position: 37 },    // 38
  { x: 633.294, y: 599.146, position: 38, special: 'logo' }     // 39: Logo icon
];

// Generate board layout from coordinates
export const generateBoardLayout = () => {
  return TILE_POSITIONS.map((tile, index) => ({
    id: index,
    position: index,
    x: tile.x,
    y: tile.y,
    type: tile.special ? 'special' : 'normal',
    specialType: tile.special || null
  }));
};

// Get reminder strip text (not used in canvas version, but kept for compatibility)
export const getReminderText = (side) => {
  const reminders = [
    "Heb je ooit iets meegemaakt dat je zo heeft laten voelen?",
    "Tot welke categorie zou jij dit plaatsen?",
    "Heb je ooit iets meegemaakt dat je zo heeft laten voelen?",
    "Tot welke categorie zou jij dit plaatsen?"
  ];
  return reminders[side] || reminders[0];
};
