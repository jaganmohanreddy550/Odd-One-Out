import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

function GamePage() {
  const navigate = useNavigate()

  const [timeLeft, setTimeLeft] = useState(30)
  const [question, setQuestion] = useState(null)
  const [selected, setSelected] = useState(null)
  const [score, setScore] = useState(0)
  const [gameOver, setGameOver] = useState(false)

  /* ⏱ Timer */
  useEffect(() => {
    if (timeLeft === 0) {
      setGameOver(true)
      return
    }
    const timer = setInterval(() => setTimeLeft(t => t - 1), 1000)
    return () => clearInterval(timer)
  }, [timeLeft])

  /* 🎯 Fetch Question (mock for now) */
  useEffect(() => {
    loadQuestion()
  }, [])

  function loadQuestion() {
    setQuestion({
      id: 1,
      words: ['Apple', 'Banana', 'Mango', 'Car'],
      correct: 'Car',
    })
    setSelected(null)
  }

  function onDragStart(e, word) {
    e.dataTransfer.setData('word', word)
  }

  function onDrop(e) {
    e.preventDefault()
    const word = e.dataTransfer.getData('word')
    setSelected(word) // auto replace
  }

  function submitAnswer() {
    if (selected === question.correct) {
      setScore(s => s + 1)
    }
    loadQuestion()
  }

  if (gameOver) {
    return (
      <div className="landing-center">
        <h1 className="landing-title">⏰ Time is Up</h1>
        <p className="landing-subtitle">Final Score: {score}</p>
        <button className="cta-btn" onClick={() => navigate('/landing')}>
          Go to Results
        </button>
      </div>
    )
  }

  if (!question) return null

  return (
    <div className="landing-center">
      <h1 className="landing-title">Odd One Out</h1>
      <p className="landing-subtitle">
        Time Left: {timeLeft}s · Score: {score}
      </p>

      {/* MAIN GAME AREA */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '32px',
          marginTop: '40px',
          width: '100%',
          maxWidth: '900px',
        }}
      >
        {/* 🔵 BLUE BOX */}
        <div
          style={{
            background: 'var(--primary-subtle)',
            borderRadius: '16px',
            padding: '24px',
            minHeight: '180px',
          }}
        >
          <h3 style={{ marginBottom: '16px', color: 'var(--dark-1)' }}>
            Options
          </h3>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '12px',
            }}
          >
            {question.words.map(word => (
              <div
                key={word}
                draggable
                onDragStart={(e) => onDragStart(e, word)}
                style={{
                  padding: '12px 18px',
                  background: 'var(--primary)',
                  color: 'var(--white)',
                  borderRadius: '10px',
                  fontWeight: 600,
                  cursor: 'grab',
                  userSelect: 'none',
                  opacity: selected === word ? 0.5 : 1,
                }}
              >
                {word}
              </div>
            ))}
          </div>
        </div>

        {/* 🔴 RED BOX */}
        <div
          onDragOver={(e) => e.preventDefault()}
          onDrop={onDrop}
          style={{
            background: 'var(--light-4)',
            border: '2px dashed var(--error)',
            borderRadius: '16px',
            padding: '24px',
            minHeight: '180px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '18px',
            fontWeight: 600,
            color: 'var(--dark-2)',
          }}
        >
          {selected ? selected : 'Drag the odd one here'}
        </div>
      </div>

      <button
        className="cta-btn"
        style={{ marginTop: '32px' }}
        disabled={!selected}
        onClick={submitAnswer}
      >
        Submit Answer
      </button>
    </div>
  )
}

export default GamePage
