// src/app/components/Countdown.tsx
'use client';

import { useState, useEffect } from 'react';

const TARGET_DATE = new Date('2026-08-12T00:00:00').getTime();

const computeTimeLeft = () => {
  const difference = TARGET_DATE - Date.now();
  if (difference < 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, finished: true };
  }
  return {
    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
    hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
    minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
    seconds: Math.floor((difference % (1000 * 60)) / 1000),
    finished: false,
  };
};

export default function Countdown() {
  const [timeLeft, setTimeLeft] = useState<{
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
    finished: boolean;
  } | null>(null);

  useEffect(() => {
    const tick = () => setTimeLeft(computeTimeLeft());
    tick();
    const interval = setInterval(tick, 1000);
    return () => clearInterval(interval);
  }, []);

  if (!timeLeft)
    return (
      <p style={{ color: '#737373', fontFamily: 'sans-serif' }}>Sincronizando reloj...</p>
    );

  return (
    <div
      style={{
        display: 'block',
        borderTop: '1px solid #262626',
        borderBottom: '1px solid #262626',
        padding: '2rem 0',
        width: '100%',
      }}
    >
      <div
        className="countdown-grid"
        style={{
          maxWidth: '600px',
          margin: '0 auto',
          fontFamily: 'sans-serif',
        }}
      >
        {[
          { label: 'Días', value: timeLeft.days },
          { label: 'Horas', value: timeLeft.hours },
          { label: 'Minutos', value: timeLeft.minutes },
          { label: 'Segundos', value: timeLeft.seconds },
        ].map((block, i) => (
          <div key={i} style={{ textAlign: 'center', minWidth: 0 }}>
            <span
              className="countdown-number"
              style={{
                fontWeight: 300,
                color: '#ffffff',
                display: 'block',
                lineHeight: 1,
                marginBottom: '0.5rem',
                fontFamily: 'serif',
                letterSpacing: '-0.02em',
              }}
            >
              {String(block.value).padStart(2, '0')}
            </span>
            <span
              style={{
                fontSize: '0.7rem',
                textTransform: 'uppercase',
                letterSpacing: '0.15em',
                color: '#737373',
              }}
            >
              {block.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
