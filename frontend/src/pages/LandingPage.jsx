import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext.jsx';
import Typewriter from 'typewriter-effect';
import '../styles/styleguide.css';

function LandingPage() {
  const navigate = useNavigate();
  const { user, member, signOut } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    function onDocMouseDown(e) {
      if (!menuRef.current) return;
      if (!menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    }
    document.addEventListener('mousedown', onDocMouseDown);
    return () => document.removeEventListener('mousedown', onDocMouseDown);
  }, []);

  async function onLogout() {
    await signOut();
    navigate('/login');
  }

  return (
    <div className="landing-shell" style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      /* Matches the blue radial gradient in your screenshot */
      background: 'radial-gradient(circle at center, #ffffff 0%, #d1e3ff 50%, #99c2ff 100%)',
      position: 'relative',
      overflow: 'hidden'
    }}>
      <div className="landing-topbar d-flex justify-content-between align-items-start p-4">
        <div className="landing-team shadow-sm px-3 py-2 rounded-4 bg-white" style={{ fontSize: '0.9rem' }}>
          TEAM NO <span className="text-primary fw-bold">{user?.team_no ?? '4'}</span>
        </div>

        <div className="dropdown" ref={menuRef}>
          <button
            className="landing-userbtn border-0 bg-white rounded-circle shadow-sm d-flex align-items-center justify-content-center"
            onClick={() => setMenuOpen((v) => !v)}
            style={{ width: '45px', height: '45px' }}
          >
            <i className="bi bi-person-circle fs-3" />
          </button>

          <ul className={`dropdown-menu dropdown-menu-end landing-dropdown shadow-lg border-0 p-0 ${menuOpen ? ' show' : ''}`} style={{ borderRadius: '15px', overflow: 'hidden' }}>
            <div className="p-3" style={{ minWidth: '280px' }}>
              <div className="d-flex align-items-start gap-3 mb-3">
                <i className="bi bi-person-circle fs-1 text-secondary" />
                <div>
                  <div className="fw-bold text-dark" style={{ fontSize: '1.1rem' }}>{member?.name || 'Jammala Jagan Mohan Reddy'}</div>
                  <div className="text-muted small">{member?.email || 'jammalajaganmohan@gmail.com'}</div>
                  <div className="text-muted small">{member?.phone || '7013490166'}</div>
                  <div className="text-muted small">{member?.member_id || '1781125'}</div>
                </div>
              </div>
              <button className="btn btn-danger w-100 fw-bold py-2 shadow-sm" onClick={onLogout} style={{ borderRadius: '10px' }}>
                Logout
              </button>
            </div>
          </ul>
        </div>
      </div>

      <main className="landing-center text-center flex-grow-1 d-flex flex-column justify-content-center align-items-center">
        <div className="mb-4">
          <span className="badge rounded-pill px-4 py-2 text-uppercase"
            style={{ backgroundColor: 'rgba(224, 231, 255, 0.8)', color: '#4338CA', fontSize: '0.7rem', letterSpacing: '2px', fontWeight: '600' }}>
            Hackathon 2026 Challenge
          </span>
        </div>

        <h1 className="landing-title" style={{
          fontWeight: '900',
          color: '#333',
          letterSpacing: '-3px',
          fontSize: '6.5rem',
          lineHeight: '1',
          marginBottom: '20px'
        }}>
          Odd One Out
        </h1>

        <div className="landing-subtitle fs-5 text-muted mb-2" style={{ minHeight: '1.5em', maxWidth: '600px' }}>
          <Typewriter
            options={{
              delay: 40,
              cursor: "|"
            }}
            onInit={(typewriter) => {
              typewriter
                .typeString('Test your cognitive speed. Spot the outlier among the many.')
                .start();
            }}
          />
        </div>

        <div className="ready-text text-primary fw-semibold mb-5 mt-3">
          Are you ready to top the charts?
        </div>

        <button
          className="landing-start-btn shadow-lg"
          onClick={() => navigate('/game')}
          style={{
            padding: '16px 48px',
            borderRadius: '16px',
            border: 'none',
            background: '#3377FF',
            color: 'white',
            fontWeight: 'bold',
            fontSize: '1.2rem'
          }}
        >
          Start Challenge 🚀
        </button>
      </main>

      <footer className="footer-copyright text-center py-4 text-muted small">
        © 2026 Sri City Hackathon. All Rights Reserved.
      </footer>
    </div>
  );
}

export default LandingPage;