import { useEffect, useState } from 'react'
import { getCurrentTheme, subscribeTheme, toggleTheme } from '../theme'

export default function Header({ onAddClick }) {
  const [theme, setTheme] = useState(getCurrentTheme)

  useEffect(() => subscribeTheme(setTheme), [])

  const nextThemeLabel = theme === 'dark' ? 'terang' : 'gelap'

  return (
    <header className="site-header">
      <div className="header-inner container">
        <a className="brand" href="#tentang" aria-label="Katalog Game, kembali ke bagian tentang">
          <span className="brand-mark" aria-hidden="true">KG</span>
          <span className="brand-copy">
            <span className="brand-name">Katalog Game</span>
            <span className="brand-meta">Tugas 7 · React</span>
          </span>
        </a>

        <nav className="site-nav" aria-label="Navigasi utama">
          <a href="#katalog">
            <span className="nav-index" aria-hidden="true">01</span>
            Katalog
          </a>
          <a href="#implementasi-react">
            <span className="nav-index" aria-hidden="true">02</span>
            React
          </a>
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="theme-toggle"
            data-theme-toggle
            aria-label={`Aktifkan tema ${nextThemeLabel}`}
            title={`Aktifkan tema ${nextThemeLabel}`}
            onClick={() => setTheme(toggleTheme())}
          >
            <svg
              className="theme-toggle__icon theme-toggle__icon--sun"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              focusable="false"
            >
              <circle cx="12" cy="12" r="3.5" />
              <path d="M12 2.5v2.2M12 19.3v2.2M4.7 4.7l1.6 1.6M17.7 17.7l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.7 19.3l1.6-1.6M17.7 6.3l1.6-1.6" />
            </svg>
            <svg
              className="theme-toggle__icon theme-toggle__icon--moon"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              focusable="false"
            >
              <path d="M20.2 14.1A8.3 8.3 0 0 1 9.9 3.8 8.3 8.3 0 1 0 20.2 14.1Z" />
            </svg>
          </button>
          <button type="button" className="nav-button" onClick={onAddClick}>
            + Tambah Game
          </button>
        </div>
      </div>
    </header>
  )
}
