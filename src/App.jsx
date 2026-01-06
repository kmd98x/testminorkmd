import { useState } from 'react'
import { GameProvider } from './contexts/GameContext'
import GameSetup from './components/GameSetup'
import SafetyRules from './components/SafetyRules'
import Board from './components/Board'
import ReflectionScreen from './components/ReflectionScreen'
import ResultsScreen from './components/ResultsScreen'

function App() {
  const [gamePhase, setGamePhase] = useState('setup') // setup, rules, playing, reflecting, complete
  const [showSafetyRules, setShowSafetyRules] = useState(false)

  const handleStartGame = () => {
    setShowSafetyRules(true)
  }

  const handleAcceptRules = () => {
    setShowSafetyRules(false)
    setGamePhase('playing')
  }

  const handleGameEnd = () => {
    setGamePhase('reflecting')
  }

  const handleReflectionComplete = () => {
    setGamePhase('complete')
  }

  const handlePlayAgain = () => {
    setGamePhase('setup')
  }

  return (
    <GameProvider>
      <div className="min-h-screen">
        {gamePhase === 'setup' && (
          <GameSetup onStart={handleStartGame} />
        )}
        
        {showSafetyRules && (
          <SafetyRules onAccept={handleAcceptRules} />
        )}

        {gamePhase === 'playing' && (
          <Board onGameEnd={handleGameEnd} />
        )}

        {gamePhase === 'reflecting' && (
          <ReflectionScreen onComplete={handleReflectionComplete} />
        )}

        {gamePhase === 'complete' && (
          <ResultsScreen onPlayAgain={handlePlayAgain} />
        )}
      </div>
    </GameProvider>
  )
}

export default App

