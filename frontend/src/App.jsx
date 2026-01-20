import { Navigate, Route, Routes } from 'react-router-dom'
import LoginPage from './pages/LoginPage.jsx'
import LandingPage from './pages/LandingPage.jsx'
import GameIntroPage from './pages/GameIntroPage.jsx'
import GamePage from './pages/GamePage.jsx'
import RequireAuth from './auth/RequireAuth.jsx'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<LoginPage />} />

      <Route
        path="/landing"
        element={
          <RequireAuth>
            <LandingPage />
          </RequireAuth>
        }
      />

      {/* 🟢 NEW: Game Intro Page */}
      <Route
        path="/game-intro"
        element={
          <RequireAuth>
            <GameIntroPage />
          </RequireAuth>
        }
      />

      {/* 🟢 Actual Game Page */}
      <Route
        path="/game"
        element={
          <RequireAuth>
            <GamePage />
          </RequireAuth>
        }
      />

      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  )
}

export default App
