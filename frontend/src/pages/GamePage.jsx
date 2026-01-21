import { useNavigate } from 'react-router-dom'
import './GamePage.css'

function GamePage() {
  const navigate = useNavigate()

  return (
    <div className="game-shell">
      <div className="game-container">
        {/* Animated Badge */}
        <div className="game-badge">
          <span className="badge-pulse"></span>
          <span className="badge-dot"></span>
          Hackathon 2026
        </div>

        {/* Hero Title */}
        <h1 className="game-title">
          <span className="game-icon">🎯</span>
          <div>
            Odd One Out
            <div className="game-subtitle">Pattern Recognition Challenge</div>
          </div>
        </h1>

        {/* Features Grid */}
        <div className="game-features">
          <div className="feature-card">
            <div className="feature-icon">🧠</div>
            <div className="feature-title">Logical Thinking</div>
            <div className="feature-desc">Find patterns and identify the odd word</div>
          </div>
          <div className="feature-card">
            <div className="feature-icon">⏱️</div>
            <div className="feature-title">Speed Bonus</div>
            <div className="feature-desc">10 seconds per round + time bonus points</div>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🏆</div>
            <div className="feature-title">Compete</div>
            <div className="feature-desc">Climb the leaderboard rankings</div>
          </div>
        </div>

        {/* Instructions */}
        <div className="game-instructions">
          <h2>How to Play</h2>
          <ul>
            <li>You will see 4 words displayed in the blue box</li>
            <li>3 words belong to the same category or are synonyms</li>
            <li>1 word is the <strong>"Odd One Out"</strong></li>
            <li>Drag the odd word to the red answer box</li>
            <li>Submit before time runs out to earn points!</li>
          </ul>

          <div className="scoring-info">
            <div className="scoring-title">⭐ Scoring System</div>
            <div className="scoring-details">
              <span>Correct Answer: <strong>+1 point</strong></span>
              <span>Time Bonus: <strong>+0.1 per second saved</strong></span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="game-actions">
          <button
            className="game-start-btn"
            onClick={() => navigate('/gameplay')}
          >
            🚀 Start Game
          </button>
          <button
            className="game-back-btn"
            onClick={() => navigate('/landing')}
          >
            ← Back to Home
          </button>
        </div>
      </div>
    </div>
  )
}

export default GamePage
