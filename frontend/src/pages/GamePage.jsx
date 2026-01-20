import { useState } from 'react'
import '../styles/game.css'

const WORDS = ['Apple', 'Banana', 'Orange', 'Car']

function GamePage() {
  const [selected, setSelected] = useState(null)

  function onDragStart(e, word) {
    e.dataTransfer.setData('word', word)
  }

  function onDrop(e) {
    const word = e.dataTransfer.getData('word')
    setSelected(word)
  }

  function allowDrop(e) {
    e.preventDefault()
  }

  function removeSelection() {
    setSelected(null)
  }

  return (
    <div className="game-shell">
      <h1 className="game-title">Odd One Out</h1>
      <p className="game-subtitle">
        Drag the odd word from the blue box and drop it into the red box
      </p>

      <div className="game-board">
        {/* Blue Box */}
        <div className="word-box blue">
          {WORDS.filter(w => w !== selected).map(word => (
            <div
              key={word}
              className="word-tile"
              draggable
              onDragStart={(e) => onDragStart(e, word)}
            >
              {word}
            </div>
          ))}
        </div>

        {/* Red Box */}
        <div
          className="word-box red"
          onDrop={onDrop}
          onDragOver={allowDrop}
        >
          {selected ? (
            <div className="word-tile selected" onClick={removeSelection}>
              {selected}
            </div>
          ) : (
            <span className="drop-text">Drop here</span>
          )}
        </div>
      </div>

      <button className="cta-btn game-submit" disabled={!selected}>
        Submit
      </button>
    </div>
  )
}

export default GamePage
