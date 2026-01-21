import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { leaderboard } from '../api/gameApi'
import { useAuth } from '../auth/AuthContext.jsx'
import confetti from 'canvas-confetti'
import './GamePlayPage.css' // Reusing GamePlay styles for consistency

function LeaderboardPage() {
    const navigate = useNavigate()
    const { signOut } = useAuth()
    const [data, setData] = useState([])
    const [loading, setLoading] = useState(true)

    const handleHome = async () => {
        await signOut()
        navigate('/login')
    }

    useEffect(() => {
        // Confetti celebration when page opens!
        const duration = 3000 // 3 seconds
        const end = Date.now() + duration

        const colors = ['#3377FF', '#99BBFF', '#06C270', '#FFD700', '#FF3B3B', '#8b5cf6']

        const frame = () => {
            confetti({
                particleCount: 5,
                angle: 60,
                spread: 55,
                origin: { x: 0 },
                colors: colors
            })
            confetti({
                particleCount: 5,
                angle: 120,
                spread: 55,
                origin: { x: 1 },
                colors: colors
            })

            if (Date.now() < end) {
                requestAnimationFrame(frame)
            }
        }

        frame()

        // Load leaderboard data
        leaderboard.get()
            .then(res => {
                setData(res.leaderboard)
                setLoading(false)
            })
            .catch(err => {
                console.error(err)
                setLoading(false)
            })
    }, [])

    return (
        <div className="results-shell">
            <div className="results-container" style={{ maxWidth: '800px' }}>
                <h1 className="results-title">🏆 Leaderboard</h1>

                {loading ? (
                    <div className="loading-text">Loading...</div>
                ) : (
                    <div className="results-breakdown">
                        <table className="results-table">
                            <thead>
                                <tr>
                                    <th>Rank</th>
                                    <th>Player</th>
                                    <th>Team</th>
                                    <th>Score</th>
                                </tr>
                            </thead>
                            <tbody>
                                {data.map((entry, index) => (
                                    <tr key={index} className={index < 3 ? 'row-correct' : ''}>
                                        <td>
                                            {index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : index + 1}
                                        </td>
                                        <td>{entry.username}</td>
                                        <td>{entry.team_no || '-'}</td>
                                        <td className="round-points">{Number(entry.score).toFixed(1).replace(/\.0$/, '')}</td>
                                    </tr>
                                ))}
                                {data.length === 0 && (
                                    <tr>
                                        <td colSpan="4">No scores yet. Be the first!</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                )}

                <div className="results-actions" style={{ flexDirection: 'row', justifyContent: 'center' }}>
                    <button className="play-again-btn" onClick={() => navigate('/game')}>
                        🎮 Play Game
                    </button>
                    <button className="exit-btn" onClick={handleHome}>
                        🏠 Home
                    </button>
                </div>
            </div>
        </div>
    )
}

export default LeaderboardPage
