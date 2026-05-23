import { useState } from 'react';
import './App.css';

const ZONA_INFO = {
  WIB:  { offset: 'UTC+7', desc: 'Waktu Indonesia Barat',  color: '#0067C0', bg: '#EBF3FB' },
  WITA: { offset: 'UTC+8', desc: 'Waktu Indonesia Tengah', color: '#C45900', bg: '#FEF0E6' },
  WIT:  { offset: 'UTC+9', desc: 'Waktu Indonesia Timur',  color: '#107C10', bg: '#EBF6EB' },
};

function getZona() {
  const offsetHours = -(new Date().getTimezoneOffset() / 60);
  if (offsetHours === 7) return 'WIB';
  if (offsetHours === 8) return 'WITA';
  if (offsetHours === 9) return 'WIT';
  return null;
}

export default function App() {
  const [result, setResult]     = useState(null);
  const [loading, setLoading]   = useState(false);
  const [winState, setWinState] = useState('normal'); // normal | minimized | maximized | closed

  const handleCek = () => {
    setLoading(true);
    setResult(null);
    setTimeout(() => {
      const tz     = Intl.DateTimeFormat().resolvedOptions().timeZone;
      const zona   = getZona();
      const offset = -(new Date().getTimezoneOffset() / 60);
      const now    = new Date().toLocaleTimeString('id-ID', {
        hour: '2-digit', minute: '2-digit', second: '2-digit',
      });
      setResult({ tz, zona, offset, time: now });
      setLoading(false);
    }, 700);
  };

  const info = result?.zona ? ZONA_INFO[result.zona] : null;

  // CLOSED STATE — ikon di tengah
  if (winState === 'closed') {
    return (
      <div className="desktop">
        <div className="desktop-icon" onClick={() => setWinState('normal')}>
          <div className="desktop-icon-img">
            <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10"/>
              <polyline points="12 6 12 12 16 14"/>
            </svg>
          </div>
          <span className="desktop-icon-label">Timezone</span>
        </div>
      </div>
    );
  }

  // MINIMIZED STATE — taskbar di bawah
  if (winState === 'minimized') {
    return (
      <div className="desktop">
        <div className="taskbar">
          <div className="taskbar-item" onClick={() => setWinState('normal')}>
            <div className="taskbar-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"/>
                <polyline points="12 6 12 12 16 14"/>
              </svg>
            </div>
            <span>Timezone Detector</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`desktop ${winState === 'maximized' ? 'maximized-desktop' : ''}`}>
      <div className={`window window--${winState}`}>

        {/* Title Bar */}
        <div className="titlebar" onDoubleClick={() => setWinState(s => s === 'maximized' ? 'normal' : 'maximized')}>
          <div className="titlebar-left">
            <div className="app-icon">
              <svg viewBox="0 0 12 12" fill="white">
                <path d="M6 1a5 5 0 100 10A5 5 0 006 1zm0 1.5a1.5 1.5 0 110 3 1.5 1.5 0 010-3zm0 7a3.5 3.5 0 01-2.83-1.44A3.49 3.49 0 016 7.25c1.03 0 1.95.45 2.58 1.15A3.49 3.49 0 016 9.5z"/>
              </svg>
            </div>
            <span className="titlebar-title">Timezone Detector</span>
          </div>
          <div className="win-controls">
            <button className="win-btn minimize" title="Minimize" onClick={() => setWinState('minimized')}>
              <svg viewBox="0 0 10 1"><rect width="10" height="1" fill="currentColor"/></svg>
            </button>
            <button className="win-btn maximize" title={winState === 'maximized' ? 'Restore' : 'Maximize'} onClick={() => setWinState(s => s === 'maximized' ? 'normal' : 'maximized')}>
              {winState === 'maximized' ? (
                <svg viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1">
                  <rect x="2" y="0" width="8" height="8"/>
                  <rect x="0" y="2" width="8" height="8" fill="white" stroke="currentColor" strokeWidth="1"/>
                </svg>
              ) : (
                <svg viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1">
                  <rect x="0.5" y="0.5" width="9" height="9"/>
                </svg>
              )}
            </button>
            <button className="win-btn close" title="Close" onClick={() => setWinState('closed')}>
              <svg viewBox="0 0 10 10" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round">
                <line x1="1" y1="1" x2="9" y2="9"/>
                <line x1="9" y1="1" x2="1" y2="9"/>
              </svg>
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="window-body">
          <div className="hero">
            <div className="hero-icon-wrap">
              <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"/>
                <polyline points="12 6 12 12 16 14"/>
              </svg>
            </div>
            <div className="hero-text">
              <h1>Zona Waktu Kamu</h1>
              <p>Deteksi otomatis dari perangkat</p>
            </div>
          </div>

          <button className="btn-cek" onClick={handleCek} disabled={loading}>
            {loading ? (
              <>
                <svg className="spin" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round">
                  <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/>
                </svg>
                Mendeteksi...
              </>
            ) : (
              <>
                <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
                </svg>
                {result ? 'Cek Ulang' : 'Cek Zona Waktu'}
              </>
            )}
          </button>

          {result && (
            <div className="result-wrap" key={result.time}>
              <div className={`result-card ${!info ? 'unknown' : ''}`}
                style={info ? { '--zona-color': info.color, '--zona-bg': info.bg } : {}}>
                <div className="result-header">
                  <span className="zona-big">{result.zona ?? '?'}</span>
                  <div className="zona-right">
                    {info && <span className="offset-pill">{info.offset}</span>}
                    <span className="zona-desc-text">{info?.desc ?? 'Tidak dikenali'}</span>
                  </div>
                </div>
                <div className="result-rows">
                  <div className="row">
                    <span className="row-label">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 010 20M12 2a15.3 15.3 0 000 20"/></svg>
                      Timezone ID
                    </span>
                    <code className="row-value">{result.tz}</code>
                  </div>
                  <div className="row">
                    <span className="row-label">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                      Waktu sekarang
                    </span>
                    <code className="row-value">{result.time}</code>
                  </div>
                  <div className="row">
                    <span className="row-label">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/></svg>
                      Offset
                    </span>
                    <code className="row-value">UTC+{result.offset}</code>
                  </div>
                </div>
                {info && (
                  <div className="zona-bar-wrap">
                    <p className="zona-bar-label">Zona Indonesia</p>
                    <div className="zona-bar">
                      {[
                        { name: 'WIB',  color: '#0067C0' },
                        { name: 'WITA', color: '#C45900' },
                        { name: 'WIT',  color: '#107C10' },
                      ].map(z => (
                        <div key={z.name}
                          className={`zona-pill ${result.zona === z.name ? 'active' : ''}`}
                          style={{ '--pill-color': z.color }}>
                          {z.name}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        <div className="statusbar">
          <p>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
            Deteksi dari timezone perangkat kamu
          </p>
        </div>

      </div>
    </div>
  );
}