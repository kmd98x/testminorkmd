import { useState } from 'react';
import { useGame } from '../contexts/GameContext';
import { TOKEN_TYPES, TOKEN_LABELS, TokenIcon } from '../utils/tokens';
import player1Image from '../images/1.svg';
import player2Image from '../images/2.svg';
import player3Image from '../images/3.svg';
import player4Image from '../images/4.svg';

const PLAYER_COLORS = ['#3b82f6', '#ef4444', '#10b981', '#f59e0b'];
const PLAYER_IMAGES = [player1Image, player2Image, player3Image, player4Image];

function GameSetup({ onStart }) {
  const [playerCount, setPlayerCount] = useState(2);
  const [playerNames, setPlayerNames] = useState(['', '', '', '']);
  const [playerTokens, setPlayerTokens] = useState([
    TOKEN_TYPES.CAT,
    TOKEN_TYPES.CAR,
    TOKEN_TYPES.HAT,
    TOKEN_TYPES.DOG
  ]);
  const { initializeGame } = useGame();

  const handlePlayerCountChange = (count) => {
    setPlayerCount(count);
    // Reset names for players beyond the new count
    const newNames = [...playerNames];
    for (let i = count; i < 4; i++) {
      newNames[i] = '';
    }
    setPlayerNames(newNames);
  };

  const handleNameChange = (index, name) => {
    const newNames = [...playerNames];
    newNames[index] = name;
    setPlayerNames(newNames);
  };

  const handleTokenChange = (index, tokenType) => {
    const newTokens = [...playerTokens];
    newTokens[index] = tokenType;
    setPlayerTokens(newTokens);
  };

  const handleStart = () => {
    const names = playerNames.slice(0, playerCount);
    const tokens = playerTokens.slice(0, playerCount);
    initializeGame(playerCount, names, tokens);
    onStart();
  };

  const availableTokens = Object.values(TOKEN_TYPES);

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl p-10 max-w-5xl w-full">
        <h1 className="text-5xl font-bold text-center mb-10 text-gray-800">
          OMNIENT Bordspel
        </h1>
        
        <div className="space-y-6">
          <div>
            <label className="block text-2xl font-semibold mb-6 text-gray-700">
              Aantal spelers (1-4)
            </label>
            <div className="flex gap-6">
              {[1, 2, 3, 4].map((count) => (
                <button
                  key={count}
                  onClick={() => handlePlayerCountChange(count)}
                  className={`
                    flex-1 rounded-lg transition-all overflow-hidden
                    ${playerCount === count
                      ? 'ring-4 ring-blue-500 shadow-lg scale-105'
                      : 'opacity-60 hover:opacity-100 hover:scale-102'
                    }
                  `}
                >
                  <img
                    src={PLAYER_IMAGES[count - 1]}
                    alt={`${count} speler${count > 1 ? 's' : ''}`}
                    className="w-full h-auto"
                  />
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <label className="block text-2xl font-semibold text-gray-700">
              Spelersinstellingen
            </label>
            {Array.from({ length: playerCount }).map((_, index) => (
              <div key={index} className="border-3 border-gray-200 rounded-lg p-6 space-y-4">
                <div className="flex items-center gap-4">
                  <div
                    className="w-16 h-16 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: PLAYER_COLORS[index] }}
                  >
                    <TokenIcon type={playerTokens[index]} color="#fff" size={32} />
                  </div>
                  <input
                    type="text"
                    placeholder={`Speler ${index + 1}`}
                    value={playerNames[index] || ''}
                    onChange={(e) => handleNameChange(index, e.target.value)}
                    className="flex-1 px-6 py-4 border-3 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none text-lg"
                  />
                </div>
                <div>
                  <label className="block text-lg font-medium text-gray-600 mb-3">
                    Kies je pion:
                  </label>
                  <div className="flex gap-3">
                    {availableTokens.map((tokenType) => (
                      <button
                        key={tokenType}
                        onClick={() => handleTokenChange(index, tokenType)}
                        className={`
                          flex-1 py-4 px-4 rounded-lg border-3 transition-all flex items-center justify-center gap-3
                          ${playerTokens[index] === tokenType
                            ? 'border-blue-600 bg-blue-50 scale-105'
                            : 'border-gray-300 hover:border-gray-400'
                          }
                        `}
                      >
                        <TokenIcon type={tokenType} color={PLAYER_COLORS[index]} size={32} />
                        <span className="text-base font-medium">{TOKEN_LABELS[tokenType]}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={handleStart}
            className="w-full py-6 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-2xl font-bold rounded-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all"
          >
            Start Spel
          </button>
        </div>
      </div>
    </div>
  );
}

export default GameSetup;
