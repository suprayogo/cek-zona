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
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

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

  return (
    <div className="app">
      <div className="window">

        {/* Title Bar */}
        <div className="titlebar">
          <div className="titlebar-left">
            <div className="app-icon">
              <svg viewBox="0 0 12 12"><path d="M6 1a5 5 0 100 10A5 5 0 006 1zm0 1.5a1.5 1.5 0 110 3 1.5 1.5 0 010-3zm0 7a3.5 3.5 0 01-2.83-1.44A3.49 3.49 0 016 7.25c1.03 0 1.95.45 2.58 1.15A3.49 3.49 0 016 9.5z"/></svg>
            </div>
            <span className="titlebar-title">Timezone Detector</span>
          </div>
          <div className="win-controls">
            <button className="win-btn" aria-label="minimize">&#8722;</button>
            <button className="win-btn" aria-label="maximize">&#9633;</button>
            <button className="win-btn close" aria-label="close">&#10005;</button>
          </div>
        </div>

        {/* Body */}
        <div className="window-body">

          {/* Hero */}
          <div className="hero">
            <div className="hero-icon-wrap">
              <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10"/>
                <polyline points="12 6 12 12 16 14"/>
              </svg>
            </div>
            <div className="hero-text">
              <h1>Zona Waktu Kamu</h1>
              <p>Deteksi otomatis dari perangkat</p>
            </div>
          </div>

          {/* Button */}
          <button
            className="btn-cek"
            onClick={handleCek}
            disabled={loading}
          >
            {loading ? (
              <>
                <svg className="spin" viewBox="0 0 24 24"><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" strokeLinecap="round"/></svg>
                Mendeteksi...
              </>
            ) : (
              <>
                <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
                {result ? 'Cek Ulang' : 'Cek Zona Waktu'}
              </>
            )}
          </button>

          {/* Result */}
          {result && (
            <div className="result-wrap" key={result.time}>
              <div
                className={`result-card ${!info ? 'unknown' : ''}`}
                style={info ? { '--zona-color': info.color, '--zona-bg': info.bg } : {}}
              >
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
                      <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 010 20M12 2a15.3 15.3 0 000 20"/></svg>
                      Timezone ID
                    </span>
                    <code className="row-value">{result.tz}</code>
                  </div>
                  <div className="row">
                    <span className="row-label">
                      <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                      Waktu sekarang
                    </span>
                    <code className="row-value">{result.time}</code>
                  </div>
                  <div className="row">
                    <span className="row-label">
                      <svg viewBox="0 0 24 24"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/></svg>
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
                        <div
                          key={z.name}
                          className={`zona-pill ${result.zona === z.name ? 'active' : ''}`}
                          style={{ '--pill-color': z.color }}
                        >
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

        {/* Status Bar */}
        <div className="statusbar">
          <p>
            <svg viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
            Deteksi dari timezone perangkat kamu
          </p>
        </div>

      </div>
    </div>
  );
}