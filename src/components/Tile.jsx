import { motion } from 'framer-motion';
import { SPECIAL_TILE_EMOJIS } from '../utils/tileTypes';
import { TokenIcon } from '../utils/tokens';

function Tile({ tile, players, isHighlighted, onClick }) {
  const playersOnTile = players.filter(p => p.position === tile.position);
  const isSpecial = tile.type === 'special';

  return (
    <motion.div
      onClick={onClick}
      className={`
        relative w-12 h-12 sm:w-14 sm:h-14 border-2 rounded-lg flex items-center justify-center text-xs font-semibold flex-shrink-0
        ${isSpecial 
          ? 'bg-yellow-100 border-yellow-400' 
          : 'bg-gray-100 border-gray-300'
        }
        ${isHighlighted ? 'ring-2 sm:ring-4 ring-blue-400 ring-offset-1 sm:ring-offset-2' : ''}
        cursor-pointer hover:scale-110 transition-transform
      `}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
    >
      {isSpecial && (
        <span className="text-xl">{SPECIAL_TILE_EMOJIS[tile.specialType]}</span>
      )}
      {!isSpecial && playersOnTile.length === 0 && (
        <span className="text-gray-500 text-[10px]">{tile.position + 1}</span>
      )}
      
      {/* Player tokens */}
      {playersOnTile.length > 0 && (
        <div className="absolute inset-0 flex items-center justify-center flex-wrap gap-0.5 p-0.5">
          {playersOnTile.map((player, idx) => (
            <div
              key={player.id}
              className="flex items-center justify-center"
              title={player.name}
            >
              <TokenIcon type={player.token} color={player.color} size={playersOnTile.length > 1 ? 14 : 20} />
            </div>
          ))}
        </div>
      )}
    </motion.div>
  );
}

export default Tile;
