'use client';

import { useState, useMemo } from 'react';

const UNIT_PRICE = 3.5;
const MIN_ORDER = 5;
const VAT_RATE = 0.21;

const numberFormatter = new Intl.NumberFormat('es-ES', { maximumFractionDigits: 0 });
const currencyFormatter = new Intl.NumberFormat('es-ES', {
  style: 'currency',
  currency: 'EUR',
  maximumFractionDigits: 2,
});

const fieldLabel: React.CSSProperties = {
  display: 'block',
  fontFamily: 'sans-serif',
  fontSize: '0.7rem',
  letterSpacing: '0.18em',
  textTransform: 'uppercase',
  color: '#737373',
  marginBottom: '0.75rem',
};

const resultLabel: React.CSSProperties = {
  fontFamily: 'sans-serif',
  fontSize: '0.7rem',
  letterSpacing: '0.18em',
  textTransform: 'uppercase',
  color: '#737373',
  margin: '0 0 0.65rem 0',
};

const resultValue: React.CSSProperties = {
  fontFamily: 'serif',
  fontSize: '1.85rem',
  fontWeight: 400,
  color: '#ffffff',
  margin: 0,
  lineHeight: 1.1,
  letterSpacing: '-0.01em',
};

const resultUnit: React.CSSProperties = {
  fontFamily: 'sans-serif',
  fontSize: '0.75rem',
  color: '#a3a3a3',
  marginTop: '0.4rem',
  display: 'block',
};

const stepperButton: React.CSSProperties = {
  width: '44px',
  height: '44px',
  background: 'transparent',
  border: '1px solid #262626',
  color: '#e5e7eb',
  fontFamily: 'serif',
  fontSize: '1.4rem',
  cursor: 'pointer',
  borderRadius: '4px',
  flexShrink: 0,
};

export default function RoiCalculator() {
  const [units, setUnits] = useState<number>(MIN_ORDER);

  const figures = useMemo(() => {
    const safe = Number.isFinite(units) && units >= MIN_ORDER ? Math.floor(units) : MIN_ORDER;
    const subtotal = safe * UNIT_PRICE;
    const vat = subtotal * VAT_RATE;
    const total = subtotal + vat;
    return { safe, subtotal, vat, total };
  }, [units]);

  const adjust = (delta: number) => {
    setUnits((u) => {
      const next = (Number.isFinite(u) ? u : MIN_ORDER) + delta;
      return Math.max(MIN_ORDER, next);
    });
  };

  return (
    <div
      style={{
        border: '1px solid #262626',
        backgroundColor: '#0a0a0a',
        padding: '2.5rem 1.75rem',
        borderRadius: '4px',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'baseline',
          justifyContent: 'space-between',
          gap: '1.25rem',
          flexWrap: 'wrap',
          marginBottom: '2rem',
        }}
      >
        <p
          style={{
            fontFamily: 'sans-serif',
            fontSize: '0.7rem',
            letterSpacing: '0.22em',
            textTransform: 'uppercase',
            color: '#f59e0b',
            margin: 0,
          }}
        >
          Configura tu pack · IVA 21 % incluido
        </p>
        <span
          style={{
            fontFamily: 'sans-serif',
            fontSize: '0.75rem',
            color: '#737373',
            letterSpacing: '0.08em',
          }}
        >
          Pedido mínimo {MIN_ORDER} uds.
        </span>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '2rem',
          alignItems: 'end',
          paddingBottom: '2rem',
          borderBottom: '1px solid #171717',
        }}
      >
        <div>
          <label htmlFor="units" style={fieldLabel}>
            Unidades a comprar
          </label>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <button
              type="button"
              aria-label="Quitar una unidad"
              onClick={() => adjust(-1)}
              style={stepperButton}
            >
              −
            </button>
            <input
              id="units"
              type="number"
              min={MIN_ORDER}
              step={1}
              value={Number.isFinite(units) ? units : MIN_ORDER}
              onChange={(e) => {
                const next = e.target.value === '' ? MIN_ORDER : Number(e.target.value);
                setUnits(Number.isFinite(next) ? next : MIN_ORDER);
              }}
              onBlur={() => {
                setUnits((u) => (u < MIN_ORDER ? MIN_ORDER : u));
              }}
              style={{
                width: '100%',
                minWidth: 0,
                background: 'transparent',
                border: 'none',
                borderBottom: '1px solid #262626',
                color: '#ffffff',
                fontFamily: 'serif',
                fontSize: '1.6rem',
                fontWeight: 400,
                padding: '0.5rem 0',
                outline: 'none',
                letterSpacing: '-0.01em',
                textAlign: 'center',
              }}
            />
            <button
              type="button"
              aria-label="Añadir una unidad"
              onClick={() => adjust(1)}
              style={stepperButton}
            >
              +
            </button>
          </div>
        </div>
        <div>
          <p style={fieldLabel}>Precio por unidad (sin IVA)</p>
          <p style={{ ...resultValue, fontSize: '1.4rem' }}>
            {currencyFormatter.format(UNIT_PRICE)}
            <span style={{ ...resultUnit, display: 'inline', marginLeft: '0.4rem' }}>/ gafa</span>
          </p>
          <span style={resultUnit}>Envío y aportación a ASPANION incluidos</span>
        </div>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))',
          gap: '1.75rem',
          paddingTop: '2rem',
        }}
      >
        <div>
          <p style={resultLabel}>Subtotal (sin IVA)</p>
          <p style={resultValue}>{currencyFormatter.format(figures.subtotal)}</p>
          <span style={resultUnit}>
            {numberFormatter.format(figures.safe)} × {currencyFormatter.format(UNIT_PRICE)}
          </span>
        </div>
        <div>
          <p style={resultLabel}>IVA 21 %</p>
          <p style={resultValue}>{currencyFormatter.format(figures.vat)}</p>
          <span style={resultUnit}>aplicado al subtotal</span>
        </div>
        <div style={{ borderLeft: '1px solid #262626', paddingLeft: '1.25rem' }}>
          <p style={{ ...resultLabel, color: '#f59e0b' }}>Total a pagar</p>
          <p style={resultValue}>{currencyFormatter.format(figures.total)}</p>
          <span style={resultUnit}>IVA incluido</span>
        </div>
      </div>

      <div
        style={{
          marginTop: '2.25rem',
          display: 'flex',
          flexWrap: 'wrap',
          gap: '1.25rem',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <p
          style={{
            fontFamily: 'sans-serif',
            fontSize: '0.78rem',
            color: '#737373',
            fontStyle: 'italic',
            margin: 0,
            maxWidth: '420px',
            lineHeight: 1.6,
          }}
        >
          El precio base ya incluye envío a península y la aportación del 15 % a ASPANION. Solo se
          suma el IVA del 21 % obligatorio.
        </p>
        <a
          href="#pedido"
          style={{
            background: '#f59e0b',
            border: '1px solid #f59e0b',
            color: '#0a0a0a',
            padding: '0.95rem 2rem',
            fontFamily: 'sans-serif',
            fontSize: '0.78rem',
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            cursor: 'pointer',
            fontWeight: 600,
            textDecoration: 'none',
            borderRadius: '4px',
          }}
        >
          Finalizar pedido
        </a>
      </div>
    </div>
  );
}
