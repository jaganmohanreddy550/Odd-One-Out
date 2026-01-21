import { useNavigate } from 'react-router-dom'

function GameIntroPage() {
  const navigate = useNavigate()

  return (
    <div className="landing-center">
      <h1 className="landing-title">Odd One Out</h1>

      <p className="landing-subtitle" style={{ maxWidth: 700 }}>
        In each round, you will see four words. Three belong to the same
        category, and one does not. Identify the odd one out as quickly
        as possible.
      </p>

      {/* Instruction Card */}
      <div
        style={{
          marginTop: '32px',
          background: 'var(--white)',
          borderRadius: '16px',
          padding: '28px',
          maxWidth: '700px',
          boxShadow: '0 10px 30px rgba(0,0,0,0.08)',
          textAlign: 'left',
        }}
      >
        <h3 style={{ marginBottom: '16px', color: 'var(--dark-1)' }}>
          How to Play
        </h3>

        <ul
          style={{
            paddingLeft: '18px',
            color: 'var(--dark-2)',
            lineHeight: 1.8,
            fontSize: '16px',
          }}
        >
          <li>Four words will appear in a blue box</li>
          <li>Drag the odd one out into the red box</li>
          <li>You can change your answer before submitting</li>
          <li>Each correct answer gives +1 point</li>
          <li>The game runs for 30 seconds</li>
        </ul>
      </div>

      {/* Action Buttons */}
      <div style={{ marginTop: '36px', display: 'flex', gap: '16px' }}>
        <button className="cta-btn" onClick={() => navigate('/game')}>
          Start Game
        </button>

        <button
          className="cta-btn"
          style={{
            background: 'transparent',
            color: 'var(--primary)',
            border: '2px solid var(--primary)',
          }}
          onClick={() => navigate('/landing')}
        >
          Back
        </button>
      </div>
    </div>
  )
}

export default GameIntroPage
