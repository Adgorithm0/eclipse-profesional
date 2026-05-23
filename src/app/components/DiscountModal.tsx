'use client';

import { useEffect, useState } from 'react';

const STORAGE_KEY = 'endra-discount-dismissed';

export default function DiscountModal() {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const dismissed = window.sessionStorage.getItem(STORAGE_KEY);
    if (dismissed === '1') return;
    const t = window.setTimeout(() => setOpen(true), 1800);
    return () => window.clearTimeout(t);
  }, []);

  const close = () => {
    setOpen(false);
    if (typeof window !== 'undefined') {
      window.sessionStorage.setItem(STORAGE_KEY, '1');
    }
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
    };
    document.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText('ECLIPSE5');
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  if (!open) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="discount-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <div className="modal-card">
        <button
          type="button"
          onClick={close}
          aria-label="Cerrar"
          style={{
            position: 'absolute',
            top: '0.85rem',
            right: '0.85rem',
            width: '36px',
            height: '36px',
            borderRadius: '50%',
            border: '1px solid #262626',
            background: 'transparent',
            color: '#e5e7eb',
            fontSize: '1.1rem',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            lineHeight: 1,
            fontFamily: 'sans-serif',
          }}
        >
          ✕
        </button>

        <p
          style={{
            fontFamily: 'sans-serif',
            fontSize: '0.7rem',
            letterSpacing: '0.22em',
            textTransform: 'uppercase',
            color: '#f59e0b',
            margin: '0 0 1rem 0',
          }}
        >
          Oferta de bienvenida
        </p>

        <h2
          id="discount-title"
          style={{
            fontFamily: 'serif',
            fontSize: '2.4rem',
            fontWeight: 400,
            color: '#ffffff',
            margin: '0 0 0.5rem 0',
            letterSpacing: '-0.02em',
            lineHeight: 1.05,
          }}
        >
          5 % de descuento
        </h2>

        <p
          style={{
            color: '#a3a3a3',
            fontSize: '1rem',
            margin: '0 0 1.75rem 0',
            lineHeight: 1.55,
          }}
        >
          Solo por hoy. Aplica este código en tu primer pedido de gafas certificadas para el
          eclipse del 12 de agosto.
        </p>

        <div
          style={{
            border: '1px dashed #404040',
            borderRadius: '4px',
            padding: '1rem 1.25rem',
            margin: '0 0 1.5rem 0',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem',
            background: '#050505',
          }}
        >
          <span
            style={{
              fontFamily: 'serif',
              fontSize: '1.5rem',
              color: '#f59e0b',
              letterSpacing: '0.18em',
            }}
          >
            ECLIPSE5
          </span>
          <button
            type="button"
            onClick={copyCode}
            style={{
              background: 'transparent',
              border: '1px solid #262626',
              color: '#e5e7eb',
              padding: '0.55rem 1rem',
              fontFamily: 'sans-serif',
              fontSize: '0.7rem',
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              cursor: 'pointer',
              borderRadius: '4px',
            }}
          >
            {copied ? 'Copiado ✓' : 'Copiar'}
          </button>
        </div>

        <a
          href="#pedido"
          onClick={close}
          style={{
            display: 'block',
            background: '#f59e0b',
            color: '#0a0a0a',
            padding: '0.95rem 1rem',
            fontFamily: 'sans-serif',
            fontSize: '0.78rem',
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            fontWeight: 600,
            textDecoration: 'none',
            borderRadius: '4px',
          }}
        >
          Aprovechar el descuento
        </a>

        <button
          type="button"
          onClick={close}
          style={{
            background: 'transparent',
            border: 'none',
            color: '#737373',
            marginTop: '1rem',
            fontFamily: 'sans-serif',
            fontSize: '0.78rem',
            cursor: 'pointer',
            textDecoration: 'underline',
          }}
        >
          No, gracias
        </button>
      </div>
    </div>
  );
}
