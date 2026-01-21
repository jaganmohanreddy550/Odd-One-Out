import { useState, useEffect, useRef } from 'react'

import { useNavigate } from 'react-router-dom'

import { useAuth } from '../auth/AuthContext.jsx'

import './GamePlayPage.css'



import { leaderboard } from '../api/gameApi'

// 25 Word sets - words don't repeat during a game (oddOne is the correct answer)

const WORD_SETS = [

    { words: ['Happy', 'Joyful', 'Cheerful', 'Sad'], oddOne: 'Sad' },

    { words: ['Big', 'Large', 'Huge', 'Small'], oddOne: 'Small' },

    { words: ['Fast', 'Quick', 'Swift', 'Slow'], oddOne: 'Slow' },

    { words: ['Hot', 'Warm', 'Burning', 'Cold'], oddOne: 'Cold' },

    { words: ['Rich', 'Wealthy', 'Affluent', 'Poor'], oddOne: 'Poor' },

    { words: ['Brave', 'Courageous', 'Fearless', 'Coward'], oddOne: 'Coward' },

    { words: ['Beautiful', 'Pretty', 'Gorgeous', 'Ugly'], oddOne: 'Ugly' },

    { words: ['Smart', 'Intelligent', 'Clever', 'Dumb'], oddOne: 'Dumb' },

    { words: ['Bright', 'Shiny', 'Radiant', 'Dark'], oddOne: 'Dark' },

    { words: ['Strong', 'Powerful', 'Mighty', 'Weak'], oddOne: 'Weak' },

    { words: ['Calm', 'Peaceful', 'Serene', 'Angry'], oddOne: 'Angry' },

    { words: ['Clean', 'Tidy', 'Spotless', 'Dirty'], oddOne: 'Dirty' },

    { words: ['Easy', 'Simple', 'Effortless', 'Hard'], oddOne: 'Hard' },

    { words: ['Full', 'Packed', 'Stuffed', 'Empty'], oddOne: 'Empty' },

    { words: ['Good', 'Great', 'Excellent', 'Bad'], oddOne: 'Bad' },

    { words: ['High', 'Tall', 'Elevated', 'Low'], oddOne: 'Low' },

    { words: ['Light', 'Bright', 'Pale', 'Heavy'], oddOne: 'Heavy' },

    { words: ['Long', 'Extended', 'Lengthy', 'Short'], oddOne: 'Short' },

    { words: ['New', 'Fresh', 'Modern', 'Old'], oddOne: 'Old' },

    { words: ['Open', 'Unlocked', 'Ajar', 'Closed'], oddOne: 'Closed' },

    { words: ['Right', 'Correct', 'Accurate', 'Wrong'], oddOne: 'Wrong' },

    { words: ['Safe', 'Secure', 'Protected', 'Dangerous'], oddOne: 'Dangerous' },

    { words: ['Soft', 'Gentle', 'Tender', 'Hard'], oddOne: 'Hard' },

    { words: ['True', 'Real', 'Genuine', 'False'], oddOne: 'False' },

    { words: ['Wide', 'Broad', 'Spacious', 'Narrow'], oddOne: 'Narrow' },

]



function shuffleArray(array) {

    const shuffled = [...array]

    for (let i = shuffled.length - 1; i > 0; i--) {

        const j = Math.floor(Math.random() * (i + 1))

            ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]

    }

    return shuffled

}



function GamePlayPage() {

    const navigate = useNavigate()

    const { token, signOut } = useAuth()

    // Track used set indices to prevent repeats

    const [usedSetIndices, setUsedSetIndices] = useState(() => {

        // Pick a random first set

        const firstIndex = Math.floor(Math.random() * WORD_SETS.length)

        return [firstIndex]

    })

    const [words, setWords] = useState(() => {

        const firstIndex = Math.floor(Math.random() * WORD_SETS.length)

        return shuffleArray([...WORD_SETS[firstIndex].words])

    })

    const [currentOddOne, setCurrentOddOne] = useState(() => {

        const firstIndex = Math.floor(Math.random() * WORD_SETS.length)

        return WORD_SETS[firstIndex].oddOne

    })

    const [selectedWord, setSelectedWord] = useState(null)

    const [questionTimer, setQuestionTimer] = useState(10) // 10 seconds per question

    const [totalTime, setTotalTime] = useState(0) // Track total game time

    const [isRunning, setIsRunning] = useState(true)

    const [rounds, setRounds] = useState([])

    const [roundNumber, setRoundNumber] = useState(1)

    const [hasSubmitted, setHasSubmitted] = useState(false)

    const [showResults, setShowResults] = useState(false)

    const dragItem = useRef(null)



    // Get next unused set

    const getNextUnusedSet = (usedIndices) => {

        const availableIndices = []

        for (let i = 0; i < WORD_SETS.length; i++) {

            if (!usedIndices.includes(i)) {

                availableIndices.push(i)

            }

        }

        if (availableIndices.length === 0) {

            // All sets used, reset and pick random

            const randomIndex = Math.floor(Math.random() * WORD_SETS.length)

            return { index: randomIndex, reset: true }

        }

        const randomIndex = availableIndices[Math.floor(Math.random() * availableIndices.length)]

        return { index: randomIndex, reset: false }

    }



    // Move to next question

    const goToNextQuestion = (timeLeft, answered, answerCorrect) => {

        // Calculate points: 1 point for correct answer + (time remaining * 0.1)

        const points = answered && answerCorrect ? 1 + (Math.round(timeLeft * 0.1 * 10) / 10) : 0



        const roundResult = {

            round: roundNumber,

            word: selectedWord || 'Not answered',

            correct: answered && answerCorrect,

            points: points,

            timeLeft: timeLeft

        }

        setRounds((prev) => [...prev, roundResult])



        // Get next question

        const { index: nextIndex, reset } = getNextUnusedSet(usedSetIndices)

        const nextSet = WORD_SETS[nextIndex]

        setWords(shuffleArray([...nextSet.words]))

        setCurrentOddOne(nextSet.oddOne)

        if (reset) {

            setUsedSetIndices([nextIndex])

        } else {

            setUsedSetIndices((prev) => [...prev, nextIndex])

        }

        setSelectedWord(null)

        setRoundNumber((prev) => prev + 1)

        setQuestionTimer(10) // Reset to 10 seconds

        setHasSubmitted(false)

    }



    // Countdown timer per question - auto-skip when time runs out

    useEffect(() => {

        let interval = null

        if (isRunning && !showResults && !hasSubmitted) {

            interval = setInterval(() => {

                setTotalTime((prev) => prev + 1)

                setQuestionTimer((prev) => {

                    if (prev <= 1) {

                        // Time's up! Auto-skip to next question

                        goToNextQuestion(0, false, false)

                        return 10

                    }

                    return prev - 1

                })

            }, 1000)

        }

        return () => clearInterval(interval)

    }, [isRunning, showResults, hasSubmitted, usedSetIndices, roundNumber])



    // Format timer as seconds

    const formatTime = (seconds) => {

        const mins = Math.floor(seconds / 60)

        const secs = seconds % 60

        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`

    }



    // Drag handlers for mouse

    const handleDragStart = (e, word, fromRedBox = false) => {

        dragItem.current = { word, fromRedBox }

        e.dataTransfer.effectAllowed = 'move'

        e.dataTransfer.setData('text/plain', word)

    }



    const handleDragOverBlue = (e) => {

        e.preventDefault()

        e.dataTransfer.dropEffect = 'move'

    }



    const handleDropBlue = (e) => {

        e.preventDefault()

        if (dragItem.current && dragItem.current.fromRedBox) {

            const word = dragItem.current.word

            setWords((prev) => shuffleArray([...prev, word]))

            setSelectedWord(null)

        }

        dragItem.current = null

    }



    const handleDragOverRed = (e) => {

        e.preventDefault()

        e.dataTransfer.dropEffect = 'move'

    }



    const handleDropRed = (e) => {

        e.preventDefault()

        if (dragItem.current && !dragItem.current.fromRedBox) {

            const word = dragItem.current.word

            if (selectedWord) {

                setWords((prev) => shuffleArray([...prev, selectedWord]))

            }

            setSelectedWord(word)

            setWords((prev) => prev.filter((w) => w !== word))

        }

        dragItem.current = null

    }



    // Touch handlers

    const handleTouchStart = (e, word, fromRedBox = false) => {

        dragItem.current = { word, fromRedBox }

    }



    const handleTouchEnd = (e) => {

        const touch = e.changedTouches[0]

        const dropZoneRed = document.querySelector('.red-box')

        const dropZoneBlue = document.querySelector('.blue-box')



        if (dropZoneRed && dragItem.current && !dragItem.current.fromRedBox) {

            const rect = dropZoneRed.getBoundingClientRect()

            if (

                touch.clientX >= rect.left &&

                touch.clientX <= rect.right &&

                touch.clientY >= rect.top &&

                touch.clientY <= rect.bottom

            ) {

                const word = dragItem.current.word

                if (selectedWord) {

                    setWords((prev) => shuffleArray([...prev, selectedWord]))

                }

                setSelectedWord(word)

                setWords((prev) => prev.filter((w) => w !== word))

            }

        }



        if (dropZoneBlue && dragItem.current && dragItem.current.fromRedBox) {

            const rect = dropZoneBlue.getBoundingClientRect()

            if (

                touch.clientX >= rect.left &&

                touch.clientX <= rect.right &&

                touch.clientY >= rect.top &&

                touch.clientY <= rect.bottom

            ) {

                const word = dragItem.current.word

                setWords((prev) => shuffleArray([...prev, word]))

                setSelectedWord(null)

            }

        }



        dragItem.current = null

    }



    // Submit handler - works only once per round

    const handleSubmit = () => {

        if (hasSubmitted || !selectedWord) return



        setHasSubmitted(true)



        // Check if answer is correct

        const isCorrect = currentOddOne ? selectedWord === currentOddOne : true



        // Move directly to next question

        goToNextQuestion(questionTimer, true, isCorrect)

    }



    // Finish game and show results

    const handleFinish = () => {

        setIsRunning(false)

        setShowResults(true)

        // Calculate and submit score

        const finalScore = rounds.reduce((sum, r) => sum + r.points, 0)

        // Fix floating point issues (e.g. 1.1 + 1.2 = 2.3000000003)

        const roundedScore = Math.round(finalScore * 10) / 10

        leaderboard.post(roundedScore, token).catch(err => console.error('Failed to save score', err))

    }



    // Play again

    const handlePlayAgain = () => {

        navigate('/gameplay')

        window.location.reload()

    }



    // Go to Login (Logout)

    const handleHome = async () => {

        await signOut()

        navigate('/login')

    }



    // Share Results

    const handleShare = () => {

        const shareText = `🎯 Odd One Out Results!\n\n` +

            `📊 Total Points: ${totalPoints}\n` +

            `🎮 Rounds Played: ${rounds.length}\n` +

            `⏱️ Total Time: ${formatTime(totalTime)}\n` +

            `✅ Correct Answers: ${rounds.filter(r => r.correct).length}\n\n` +

            `Can you beat my score? Play now!`



        if (navigator.share) {

            navigator.share({

                title: 'My Odd One Out Score',

                text: shareText

            }).catch(err => console.log('Share cancelled'))

        } else {

            // Fallback: Copy to clipboard

            navigator.clipboard.writeText(shareText).then(() => {

                alert('✅ Results copied to clipboard!')

            }).catch(() => {

                alert('❌ Unable to share. Please try again.')

            })

        }

    }



    // Calculate total points

    const totalPoints = Math.round(rounds.reduce((sum, r) => sum + r.points, 0) * 10) / 10



    // Results page

    if (showResults) {

        return (

            <div className="results-shell">

                <div className="results-container">

                    <h1 className="results-title">📊 Your Result</h1>



                    <div className="results-summary">

                        <div className="summary-item">

                            <span className="summary-label">Total Time</span>

                            <span className="summary-value">{formatTime(totalTime)}</span>

                        </div>

                        <div className="summary-item">

                            <span className="summary-label">Total Points</span>

                            <span className="summary-value points">{totalPoints}</span>

                        </div>

                        <div className="summary-item">

                            <span className="summary-label">Rounds Played</span>

                            <span className="summary-value">{rounds.length}</span>

                        </div>

                    </div>



                    <div className="results-breakdown">

                        <h2>Round by Round</h2>

                        <table className="results-table">

                            <thead>

                                <tr>

                                    <th>Round</th>

                                    <th>Status</th>

                                    <th>Seconds Left</th>

                                    <th>Points</th>

                                </tr>

                            </thead>

                            <tbody>

                                {rounds.map((round, index) => (

                                    <tr key={index} className={round.correct ? 'row-correct' : 'row-wrong'}>

                                        <td>{round.round}</td>

                                        <td>

                                            {round.word === 'Not answered' ? (

                                                <span className="status-badge skipped">Not Answered</span>

                                            ) : (

                                                <span className="status-badge answered">Answered</span>

                                            )}

                                        </td>

                                        <td>{round.timeLeft}s</td>

                                        <td>{round.points}</td>

                                    </tr>

                                ))}

                            </tbody>

                        </table>

                    </div>



                    <div className="results-actions">

                        <button className="play-again-btn" onClick={handlePlayAgain}>

                            🔄 Play Again

                        </button>

                        <button className="play-again-btn" style={{ background: 'linear-gradient(135deg, #FFD700 0%, #FFA500 100%)' }} onClick={() => navigate('/leaderboard')}>

                            🏆 Leaderboard

                        </button>

                        <button className="play-again-btn" style={{ background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)' }} onClick={handleShare}>

                            📤 Share Results

                        </button>

                        <button className="exit-btn" onClick={handleHome}>

                            🏠 Home

                        </button>

                    </div>

                </div>

            </div >

        )

    }



    return (

        <div className="gameplay-shell">

            {/* Countdown Timer - 10 seconds per question */}

            <div className={`gameplay-timer ${questionTimer <= 3 ? 'timer-warning' : ''}`}>

                <span className="timer-icon">⏱️</span>

                <span className="timer-value">{questionTimer}s</span>

            </div>



            {/* Round indicator */}

            <div className="round-indicator">Round {roundNumber}</div>



            {/* Back button */}

            <button className="gameplay-back" onClick={() => navigate('/game')}>

                ← Back

            </button>







            <div className="gameplay-content">

                <>

                    {/* Boxes Container */}

                    <div className="boxes-row">

                        {/* Blue Box - Words */}

                        <div

                            className="blue-box"

                            onDragOver={handleDragOverBlue}

                            onDrop={handleDropBlue}

                        >

                            <h2 className="box-title">Word Bank</h2>

                            <div className="words-container">

                                {words.map((word, index) => (

                                    <div

                                        key={word}

                                        className="word-item"

                                        draggable

                                        onDragStart={(e) => handleDragStart(e, word, false)}

                                        onTouchStart={(e) => handleTouchStart(e, word, false)}

                                        onTouchEnd={handleTouchEnd}

                                        style={{

                                            transform: `rotate(${(index % 2 === 0 ? 1 : -1) * (Math.random() * 5)}deg)`

                                        }}

                                    >

                                        {word}

                                    </div>

                                ))}

                            </div>

                        </div>



                        {/* Red Box - Drop Zone */}

                        <div

                            className="red-box"

                            onDragOver={handleDragOverRed}

                            onDrop={handleDropRed}

                        >

                            <h2 className="box-title">Your Answer</h2>

                            <div className="drop-zone">

                                {selectedWord ? (

                                    <div

                                        className="selected-word"

                                        draggable

                                        onDragStart={(e) => handleDragStart(e, selectedWord, true)}

                                        onTouchStart={(e) => handleTouchStart(e, selectedWord, true)}

                                        onTouchEnd={handleTouchEnd}

                                    >

                                        {selectedWord}

                                        <span className="remove-hint">Drag back to blue box to change</span>

                                    </div>

                                ) : (

                                    <div className="drop-placeholder">

                                        Drag a word here

                                    </div>

                                )}

                            </div>

                        </div>

                    </div>



                    {/* Submit Section - Buttons side by side */}

                    <div className="submit-section">

                        <button

                            className={`submit-btn ${hasSubmitted ? 'submitted' : ''}`}

                            onClick={handleSubmit}

                            disabled={!selectedWord || hasSubmitted}

                        >

                            {hasSubmitted ? '✓ Submitted!' : '✓ Submit'}

                        </button>

                        <button className="gameplay-finish" onClick={handleFinish}>

                            Finish

                        </button>

                    </div>

                </>

            </div>

        </div>

    )

}



export default GamePlayPage