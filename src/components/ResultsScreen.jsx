import { useState } from 'react';
import { motion } from 'framer-motion';
import { useGame } from '../contexts/GameContext';
import { getDominantPattern } from '../utils/gameLogic';
import { CATEGORIES } from '../data/categories';

function ResultsScreen({ onPlayAgain }) {
  const { players, playerReflections } = useGame();
  const [coachingQuestions, setCoachingQuestions] = useState({});

  const handleQuestionChange = (playerId, question) => {
    setCoachingQuestions({
      ...coachingQuestions,
      [playerId]: question
    });
  };

  const getCoachingExamples = (patternId) => {
    const examples = {
      hurry_up: [
        "Hoe kan ik meer rust vinden in mijn dagelijkse routine?",
        "Wat helpt mij om te vertragen en bewuster te handelen?",
        "Hoe kan ik leren om geduld te hebben met mezelf en anderen?"
      ],
      please: [
        "Hoe kan ik leren om mijn eigen behoeften net zo belangrijk te vinden als die van anderen?",
        "Wat helpt mij om grenzen te stellen zonder me schuldig te voelen?",
        "Hoe kan ik 'nee' zeggen zonder bang te zijn om anderen teleur te stellen?"
      ],
      be_perfect: [
        "Hoe kan ik leren om 'goed genoeg' te accepteren?",
        "Wat helpt mij om fouten te zien als leermomenten?",
        "Hoe kan ik mijn innerlijke criticus zachter maken?"
      ],
      be_strong: [
        "Hoe kan ik leren om hulp te vragen zonder me zwak te voelen?",
        "Wat helpt mij om kwetsbaarheid te zien als kracht?",
        "Hoe kan ik anderen toestaan om voor mij te zorgen?"
      ],
      try_hard: [
        "Hoe kan ik leren om tevreden te zijn met wat ik al heb bereikt?",
        "Wat helpt mij om mijn eigenwaarde niet alleen uit prestaties te halen?",
        "Hoe kan ik rust nemen zonder me schuldig te voelen?"
      ]
    };
    return examples[patternId] || [];
  };

  const handleDownload = () => {
    const content = players.map(player => {
      const dominantPattern = getDominantPattern(player.categoryScores);
      const category = CATEGORIES[dominantPattern.toUpperCase()];
      const reflection = playerReflections[player.id] || {};
      const question = coachingQuestions[player.id] || '';

      return `
=== ${player.name} ===
Dominant Patroon: ${category.name} ${category.emoji}
${category.description}

Categorie Scores:
${Object.entries(player.categoryScores).map(([catId, score]) => {
  const cat = Object.values(CATEGORIES).find(c => c.id === catId);
  return `  ${cat.name}: ${score}`;
}).join('\n')}

Reflectie:
${reflection.answers ? reflection.answers.map((ans, idx) => `  ${idx + 1}. ${ans}`).join('\n') : 'Geen reflectie'}

Coaching Vraag:
${question || 'Geen vraag gesteld'}

`;
    }).join('\n---\n\n');

    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'omnient-resultaten.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen p-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-lg shadow-2xl p-8"
        >
          <h1 className="text-4xl font-bold text-center mb-8 text-gray-800">
            Spel Afgerond! 🎉
          </h1>

          <div className="space-y-8 mb-8">
            {players.map((player, index) => {
              const dominantPattern = getDominantPattern(player.categoryScores);
              const category = CATEGORIES[dominantPattern.toUpperCase()];
              const reflection = playerReflections[player.id] || {};
              const examples = getCoachingExamples(dominantPattern);

              return (
                <motion.div
                  key={player.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="border-2 border-gray-200 rounded-lg p-6"
                >
                  <div className="flex items-center gap-4 mb-4">
                    <div
                      className="w-12 h-12 rounded-full border-2 border-white shadow-md"
                      style={{ backgroundColor: player.color }}
                    />
                    <h2 className="text-2xl font-bold text-gray-800">{player.name}</h2>
                  </div>

                  {/* Dominant Pattern */}
                  <div className="mb-6 p-4 rounded-lg border-4" style={{
                    borderColor: category.color,
                    backgroundColor: `${category.color}10`
                  }}>
                    <div className="flex items-center gap-3">
                      <span className="text-3xl">{category.emoji}</span>
                      <div>
                        <h3 className="text-xl font-bold" style={{ color: category.color }}>
                          Dominant Patroon: {category.name}
                        </h3>
                        <p className="text-gray-600">{category.description}</p>
                      </div>
                    </div>
                  </div>

                  {/* Reflection Answers */}
                  {reflection.answers && (
                    <div className="mb-6">
                      <h3 className="text-lg font-semibold mb-3">Jouw Reflectie:</h3>
                      <div className="space-y-2">
                        {reflection.answers.map((answer, idx) => (
                          <div key={idx} className="p-3 bg-gray-50 rounded-lg">
                            <p className="text-sm text-gray-600 mb-1">Vraag {idx + 1}:</p>
                            <p className="text-gray-800">{answer || '(Geen antwoord)'}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Coaching Question */}
                  <div className="mb-4">
                    <h3 className="text-lg font-semibold mb-3">Jouw Coachingsvraag:</h3>
                    <textarea
                      value={coachingQuestions[player.id] || ''}
                      onChange={(e) => handleQuestionChange(player.id, e.target.value)}
                      placeholder="Maak een coachingsvraag over je patroon..."
                      className="w-full h-24 px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none resize-none"
                    />
                    {examples.length > 0 && (
                      <details className="mt-2">
                        <summary className="text-sm text-gray-600 cursor-pointer hover:text-gray-800">
                          Voorbeelden
                        </summary>
                        <ul className="mt-2 space-y-1 text-sm text-gray-600 pl-4">
                          {examples.map((example, idx) => (
                            <li key={idx} className="list-disc">{example}</li>
                          ))}
                        </ul>
                      </details>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Actions */}
          <div className="flex gap-4">
            <button
              onClick={handleDownload}
              className="flex-1 py-4 bg-green-600 text-white rounded-lg font-semibold text-lg hover:bg-green-700 transition-colors"
            >
              Download Resultaten
            </button>
            <button
              onClick={onPlayAgain}
              className="flex-1 py-4 bg-blue-600 text-white rounded-lg font-semibold text-lg hover:bg-blue-700 transition-colors"
            >
              Opnieuw Spelen
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default ResultsScreen;

