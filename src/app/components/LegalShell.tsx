// src/app/components/LegalShell.tsx
import Link from 'next/link';

export const legalStyles = {
  section: {
    maxWidth: '780px',
    margin: '0 auto 4rem auto',
  } as React.CSSProperties,
  eyebrow: {
    fontFamily: 'sans-serif',
    textTransform: 'uppercase',
    letterSpacing: '0.22em',
    fontSize: '0.7rem',
    color: '#f59e0b',
    margin: '0 0 0.75rem 0',
  } as React.CSSProperties,
  h2: {
    fontFamily: 'serif',
    fontWeight: 400,
    fontSize: '2rem',
    color: '#ffffff',
    margin: '0 0 1.5rem 0',
    letterSpacing: '-0.01em',
    lineHeight: 1.2,
  } as React.CSSProperties,
  h3: {
    fontFamily: 'sans-serif',
    fontWeight: 500,
    fontSize: '1.05rem',
    color: '#e5e7eb',
    margin: '1.75rem 0 0.6rem 0',
    letterSpacing: '0.02em',
  } as React.CSSProperties,
  paragraph: {
    color: '#a3a3a3',
    fontSize: '0.95rem',
    lineHeight: 1.75,
    margin: '0 0 1rem 0',
  } as React.CSSProperties,
  list: {
    color: '#a3a3a3',
    fontSize: '0.95rem',
    lineHeight: 1.75,
    margin: '0 0 1rem 1.25rem',
    paddingLeft: 0,
  } as React.CSSProperties,
  dl: {
    color: '#a3a3a3',
    fontSize: '0.95rem',
    lineHeight: 1.75,
    margin: '0 0 1rem 0',
  } as React.CSSProperties,
  dt: {
    color: '#e5e7eb',
    fontFamily: 'sans-serif',
    fontSize: '0.82rem',
    letterSpacing: '0.04em',
    textTransform: 'uppercase',
    marginTop: '0.6rem',
  } as React.CSSProperties,
  mailto: {
    color: '#ffffff',
    textDecoration: 'underline',
    fontWeight: 500,
  } as React.CSSProperties,
  strong: {
    color: '#e5e7eb',
    fontWeight: 500,
  } as React.CSSProperties,
};

export default function LegalShell({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <main
      className="page-shell"
      style={{
        backgroundColor: '#050505',
        color: '#e5e7eb',
        fontFamily: 'serif',
        minHeight: '100vh',
        lineHeight: 1.8,
      }}
    >
      <header
        style={{
          maxWidth: '780px',
          margin: '0 auto 3.5rem auto',
          textAlign: 'center',
          borderBottom: '1px solid #262626',
          paddingBottom: '2.5rem',
        }}
      >
        <p
          style={{
            fontFamily: 'sans-serif',
            textTransform: 'uppercase',
            letterSpacing: '0.22em',
            fontSize: '0.72rem',
            color: '#737373',
            margin: '0 0 0.85rem 0',
          }}
        >
          {eyebrow}
        </p>
        <h1
          style={{
            fontFamily: 'serif',
            fontWeight: 400,
            fontSize: '2.4rem',
            color: '#ffffff',
            margin: 0,
            letterSpacing: '-0.02em',
            lineHeight: 1.15,
          }}
        >
          {title}
        </h1>
      </header>

      {children}

      <div
        style={{
          maxWidth: '780px',
          margin: '0 auto',
          paddingBottom: '3rem',
          textAlign: 'center',
        }}
      >
        <Link
          href="/"
          style={{
            display: 'inline-block',
            fontFamily: 'sans-serif',
            fontSize: '0.78rem',
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            color: '#e5e7eb',
            border: '1px solid #262626',
            padding: '0.85rem 1.6rem',
            borderRadius: '4px',
            textDecoration: 'none',
          }}
        >
          ← Volver al inicio
        </Link>
      </div>
    </main>
  );
}
