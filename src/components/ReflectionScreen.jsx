import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useGame } from '../contexts/GameContext';
import { getDominantPattern } from '../utils/gameLogic';
import { CATEGORIES } from '../data/categories';

function ReflectionScreen({ onComplete }) {
  const { players, saveReflection } = useGame();
  const [currentPlayerIndex, setCurrentPlayerIndex] = useState(0);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState({});

  const currentPlayer = players[currentPlayerIndex];
  const dominantPattern = currentPlayer ? getDominantPattern(currentPlayer.categoryScores) : null;
  const category = dominantPattern ? CATEGORIES[dominantPattern.toUpperCase()] : null;

  const questions = [
    "Waarom herken ik dit patroon zo vaak?",
    "In welke situaties komt dit naar boven?",
    "Wat triggert dit gedrag bij mij?"
  ];

  const currentQuestion = questions[currentQuestionIndex];
  const answerKey = `${currentPlayerIndex}-${currentQuestionIndex}`;
  const currentAnswer = answers[answerKey] || '';

  const handleAnswerChange = (value) => {
    setAnswers({
      ...answers,
      [answerKey]: value
    });
  };

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      // Move to next player or complete
      if (currentPlayerIndex < players.length - 1) {
        setCurrentPlayerIndex(currentPlayerIndex + 1);
        setCurrentQuestionIndex(0);
      } else {
        // Save all reflections
        players.forEach((player, idx) => {
          const playerAnswers = questions.map((q, qIdx) => 
            answers[`${idx}-${qIdx}`] || ''
          );
          saveReflection(player.id, {
            dominantPattern: getDominantPattern(player.categoryScores),
            answers: playerAnswers
          });
        });
        onComplete();
      }
    }
  };

  const handleBack = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    } else if (currentPlayerIndex > 0) {
      setCurrentPlayerIndex(currentPlayerIndex - 1);
      setCurrentQuestionIndex(questions.length - 1);
    }
  };

  if (!currentPlayer || !category) {
    return <div>Loading...</div>;
  }

  return (
    <div className="min-h-screen p-4 flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-lg shadow-2xl p-8 max-w-3xl w-full"
      >
        {/* Player Progress */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-2xl font-bold text-gray-800">
              Reflectie: {currentPlayer.name}
            </h2>
            <span className="text-sm text-gray-600">
              Speler {currentPlayerIndex + 1} van {players.length}
            </span>
          </div>
          <div className="h-2 bg-gray-200 rounded-full">
            <motion.div
              className="h-full bg-blue-600 rounded-full"
              initial={{ width: 0 }}
              animate={{ 
                width: `${((currentPlayerIndex * questions.length + currentQuestionIndex + 1) / (players.length * questions.length)) * 100}%` 
              }}
            />
          </div>
        </div>

        {/* Dominant Pattern Display */}
        <div className="mb-8 p-6 rounded-lg border-4" style={{ 
          borderColor: category.color,
          backgroundColor: `${category.color}10`
        }}>
          <div className="flex items-center gap-4 mb-4">
            <span className="text-4xl">{category.emoji}</span>
            <div>
              <h3 className="text-2xl font-bold" style={{ color: category.color }}>
                {category.name}
              </h3>
              <p className="text-gray-600">{category.description}</p>
            </div>
          </div>
          
          {/* Category Scores Bar Chart */}
          <div className="space-y-2">
            {Object.entries(currentPlayer.categoryScores).map(([catId, score]) => {
              const cat = Object.values(CATEGORIES).find(c => c.id === catId);
              if (!cat) return null;
              const maxScore = Math.max(...Object.values(currentPlayer.categoryScores));
              return (
                <div key={catId} className="flex items-center gap-3">
                  <span className="text-sm font-semibold w-24">{cat.name}:</span>
                  <div className="flex-1 h-4 bg-gray-200 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full rounded-full"
                      style={{ backgroundColor: cat.color }}
                      initial={{ width: 0 }}
                      animate={{ width: `${(score / maxScore) * 100}%` }}
                      transition={{ duration: 0.5 }}
                    />
                  </div>
                  <span className="text-sm font-bold w-8" style={{ color: cat.color }}>
                    {score}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Question */}
        <div className="mb-6">
          <h3 className="text-xl font-semibold mb-4 text-gray-800">
            {currentQuestion}
          </h3>
          <textarea
            value={currentAnswer}
            onChange={(e) => handleAnswerChange(e.target.value)}
            placeholder="Typ je antwoord hier..."
            className="w-full h-32 px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none resize-none text-lg"
          />
        </div>

        {/* Navigation */}
        <div className="flex gap-4">
          <button
            onClick={handleBack}
            disabled={currentPlayerIndex === 0 && currentQuestionIndex === 0}
            className="flex-1 py-3 bg-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-400 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Vorige
          </button>
          <button
            onClick={handleNext}
            className="flex-1 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors"
          >
            {currentPlayerIndex === players.length - 1 && currentQuestionIndex === questions.length - 1
              ? 'Voltooien'
              : 'Volgende'
            }
          </button>
        </div>
      </motion.div>
    </div>
  );
}

export default ReflectionScreen;

