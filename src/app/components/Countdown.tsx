// src/app/components/Countdown.tsx
'use client';

import { useState, useEffect } from 'react';

export default function Countdown() {
  const targetDate = new Date('2026-08-12T00:00:00').getTime();
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    const interval = setInterval(() => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference < 0) {
        clearInterval(interval);
      } else {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000),
        });
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [targetDate]);

  if (!isMounted) return <p style={{ color: '#737373', fontFamily: 'sans-serif' }}>Sincronizando reloj...</p>;

  return (
    <div style={{ display: 'inline-block', borderTop: '1px solid #262626', borderBottom: '1px solid #262626', padding: '2rem 0', width: '100%' }}>
      <div style={{ display: 'flex', justifyContent: 'space-around', maxWidth: '600px', margin: '0 auto', fontFamily: 'sans-serif' }}>
        {[
          { label: 'Días', value: timeLeft.days },
          { label: 'Horas', value: timeLeft.hours },
          { label: 'Minutos', value: timeLeft.minutes },
          { label: 'Segundos', value: timeLeft.seconds },
        ].map((block, i) => (
          <div key={i} style={{ textAlign: 'center' }}>
            <span style={{ fontSize: '3rem', fontWeight: '300', color: '#ffffff', display: 'block', lineHeight: '1', marginBottom: '0.5rem' }}>
              {String(block.value).padStart(2, '0')}
            </span>
            <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.15em', color: '#737373' }}>
              {block.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}