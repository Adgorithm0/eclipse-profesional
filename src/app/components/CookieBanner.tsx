// src/app/components/CookieBanner.tsx
'use client';

import { useEffect, useState } from 'react';

const STORAGE_KEY = 'endra-eclipse-cookie-consent';

type Consent = {
  choice: 'accepted' | 'rejected';
  timestamp: string;
};

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (!stored) setVisible(true);
    } catch {
      setVisible(true);
    }
  }, []);

  const record = (choice: Consent['choice']) => {
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ choice, timestamp: new Date().toISOString() }),
      );
    } catch {
      // localStorage bloqueado (modo privado) — la elección se aplica solo a la pestaña.
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label="Aviso de cookies"
      style={{
        position: 'fixed',
        bottom: '1.25rem',
        left: '1.25rem',
        right: '1.25rem',
        zIndex: 10000,
        margin: '0 auto',
        maxWidth: '880px',
        backgroundColor: '#0a0a0a',
        border: '1px solid #262626',
        borderRadius: '6px',
        padding: '1.5rem 1.75rem',
        fontFamily: 'sans-serif',
        color: '#d4d4d8',
        display: 'flex',
        flexWrap: 'wrap',
        gap: '1.25rem',
        alignItems: 'center',
        justifyContent: 'space-between',
        boxShadow: '0 12px 40px rgba(0, 0, 0, 0.6)',
      }}
    >
      <p
        style={{
          margin: 0,
          fontSize: '0.86rem',
          lineHeight: 1.65,
          flex: '1 1 320px',
          color: '#d4d4d8',
        }}
      >
        Usamos cookies estrictamente necesarias y de analítica agregada para mejorar el sitio. No
        las usamos para publicidad ni las cedemos a terceros. Puedes consultar la{' '}
        <a
          href="/cookies"
          style={{ color: '#ffffff', textDecoration: 'underline', fontWeight: 500 }}
        >
          Política de Cookies
        </a>
        .
      </p>
      <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
        <button
          type="button"
          onClick={() => record('rejected')}
          style={{
            background: 'transparent',
            border: '1px solid #262626',
            color: '#e5e7eb',
            padding: '0.7rem 1.25rem',
            fontFamily: 'sans-serif',
            fontSize: '0.78rem',
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            cursor: 'pointer',
            borderRadius: '4px',
          }}
        >
          Rechazar
        </button>
        <button
          type="button"
          onClick={() => record('accepted')}
          style={{
            background: '#f59e0b',
            border: '1px solid #f59e0b',
            color: '#0a0a0a',
            padding: '0.7rem 1.25rem',
            fontFamily: 'sans-serif',
            fontSize: '0.78rem',
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            cursor: 'pointer',
            fontWeight: 600,
            borderRadius: '4px',
          }}
        >
          Aceptar
        </button>
      </div>
    </div>
  );
}
