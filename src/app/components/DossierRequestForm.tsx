'use client';

import { useState } from 'react';

const UNIT_PRICE = 3.5;
const MIN_ORDER = 5;
const VAT_RATE = 0.21;

const currencyFormatter = new Intl.NumberFormat('es-ES', {
  style: 'currency',
  currency: 'EUR',
  maximumFractionDigits: 2,
});

type FormState = {
  units: number;
  coupon: string;
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  postalCode: string;
  province: string;
  notes: string;
};

const initialState: FormState = {
  units: MIN_ORDER,
  coupon: '',
  fullName: '',
  email: '',
  phone: '',
  address: '',
  city: '',
  postalCode: '',
  province: '',
  notes: '',
};

const labelStyle: React.CSSProperties = {
  display: 'block',
  fontFamily: 'sans-serif',
  fontSize: '0.7rem',
  letterSpacing: '0.18em',
  textTransform: 'uppercase',
  color: '#a3a3a3',
  marginBottom: '0.6rem',
};

const fieldStyle: React.CSSProperties = {
  width: '100%',
  background: 'transparent',
  border: 'none',
  borderBottom: '1px solid #262626',
  color: '#ffffff',
  fontFamily: 'serif',
  fontSize: '1.05rem',
  padding: '0.55rem 0',
  outline: 'none',
  borderRadius: 0,
};

const textareaStyle: React.CSSProperties = {
  ...fieldStyle,
  resize: 'vertical',
  minHeight: '5.5rem',
  fontFamily: 'serif',
  lineHeight: 1.6,
};

export default function DossierRequestForm() {
  const [form, setForm] = useState<FormState>(initialState);
  const [submitted, setSubmitted] = useState(false);
  const [focused, setFocused] = useState<string | null>(null);

  const update = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (form.units < MIN_ORDER) return;
    setSubmitted(true);
  };

  const reset = () => {
    setForm(initialState);
    setSubmitted(false);
  };

  const subtotal = form.units * UNIT_PRICE;
  const vat = subtotal * VAT_RATE;
  const total = subtotal + vat;

  const renderField = (
    name: Exclude<keyof FormState, 'units'>,
    label: string,
    options?: {
      type?: string;
      required?: boolean;
      textarea?: boolean;
      inputMode?: 'numeric' | 'tel' | 'email' | 'text';
      autoComplete?: string;
    },
  ) => {
    const style: React.CSSProperties = {
      ...(options?.textarea ? textareaStyle : fieldStyle),
      borderBottomColor: focused === name ? '#f59e0b' : '#262626',
      transition: 'border-color 200ms ease',
    };
    return (
      <div>
        <label htmlFor={`order-${name}`} style={labelStyle}>
          {label}
          {options?.required && (
            <span style={{ color: '#f59e0b', marginLeft: '0.35rem' }}>*</span>
          )}
        </label>
        {options?.textarea ? (
          <textarea
            id={`order-${name}`}
            name={name}
            value={form[name] as string}
            onChange={(e) => update(name, e.target.value)}
            onFocus={() => setFocused(name)}
            onBlur={() => setFocused(null)}
            required={options?.required}
            style={style}
          />
        ) : (
          <input
            id={`order-${name}`}
            name={name}
            type={options?.type ?? 'text'}
            inputMode={options?.inputMode}
            value={form[name] as string}
            onChange={(e) => update(name, e.target.value)}
            onFocus={() => setFocused(name)}
            onBlur={() => setFocused(null)}
            required={options?.required}
            style={style}
            autoComplete={options?.autoComplete ?? 'off'}
          />
        )}
      </div>
    );
  };

  if (submitted) {
    return (
      <div
        style={{
          border: '1px solid #262626',
          backgroundColor: '#0a0a0a',
          padding: '2.5rem 1.75rem',
          borderRadius: '4px',
          textAlign: 'center',
        }}
      >
        <p
          style={{
            fontFamily: 'sans-serif',
            fontSize: '0.7rem',
            letterSpacing: '0.22em',
            textTransform: 'uppercase',
            color: '#f59e0b',
            margin: '0 0 1.25rem 0',
          }}
        >
          Pedido registrado
        </p>
        <h3
          style={{
            fontFamily: 'serif',
            fontSize: '1.55rem',
            fontWeight: 400,
            color: '#ffffff',
            margin: '0 0 1rem 0',
            letterSpacing: '-0.01em',
          }}
        >
          Gracias, {form.fullName || 'observador/a'}.
        </h3>
        <p
          style={{
            color: '#a3a3a3',
            fontSize: '1rem',
            maxWidth: '520px',
            margin: '0 auto 0.5rem auto',
            lineHeight: 1.7,
          }}
        >
          Hemos recibido tu solicitud de {form.units} unidades por un total de{' '}
          <strong style={{ color: '#ffffff', fontWeight: 500 }}>
            {currencyFormatter.format(total)}
          </strong>{' '}
          (IVA 21 % incluido). Te enviaremos un email a {form.email || 'tu correo'} con los datos
          de pago e instrucciones de envío.
        </p>
        <p
          style={{
            color: '#737373',
            fontSize: '0.85rem',
            maxWidth: '520px',
            margin: '0 auto 2rem auto',
            lineHeight: 1.6,
            fontStyle: 'italic',
          }}
        >
          Recuerda: el 15 % de los beneficios va destinado a ASPANION.
        </p>
        <button
          type="button"
          onClick={reset}
          style={{
            background: 'transparent',
            border: '1px solid #262626',
            color: '#e5e7eb',
            padding: '0.75rem 1.75rem',
            fontFamily: 'sans-serif',
            fontSize: '0.75rem',
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            cursor: 'pointer',
          }}
        >
          Hacer otro pedido
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        border: '1px solid #262626',
        backgroundColor: '#0a0a0a',
        padding: '2.5rem 1.75rem',
        borderRadius: '4px',
      }}
    >
      <div style={{ marginBottom: '2rem' }}>
        <p
          style={{
            fontFamily: 'sans-serif',
            fontSize: '0.7rem',
            letterSpacing: '0.22em',
            textTransform: 'uppercase',
            color: '#f59e0b',
            margin: '0 0 0.75rem 0',
          }}
        >
          Pedido · Envío directo a domicilio
        </p>
        <h3
          style={{
            fontFamily: 'serif',
            fontSize: '1.5rem',
            fontWeight: 400,
            color: '#ffffff',
            margin: 0,
            letterSpacing: '-0.01em',
            lineHeight: 1.2,
          }}
        >
          Reserva tus gafas para el 12 de agosto
        </h3>
        <p
          style={{
            color: '#a3a3a3',
            fontSize: '0.98rem',
            marginTop: '0.75rem',
            marginBottom: 0,
          }}
        >
          Pedido mínimo de {MIN_ORDER} unidades · {currencyFormatter.format(UNIT_PRICE)} por gafa
          (sin IVA) · envío y aportación a ASPANION incluidos en el precio base.
        </p>
      </div>

      <div
        style={{
          marginBottom: '2rem',
          paddingBottom: '1.75rem',
          borderBottom: '1px solid #171717',
        }}
      >
        <label htmlFor="order-units" style={labelStyle}>
          Unidades<span style={{ color: '#f59e0b', marginLeft: '0.35rem' }}>*</span>
        </label>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.6rem',
            maxWidth: '260px',
          }}
        >
          <button
            type="button"
            aria-label="Quitar una unidad"
            onClick={() => update('units', Math.max(MIN_ORDER, form.units - 1))}
            style={{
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
            }}
          >
            −
          </button>
          <input
            id="order-units"
            type="number"
            min={MIN_ORDER}
            step={1}
            value={form.units}
            onChange={(e) => {
              const next = Number(e.target.value);
              update('units', Number.isFinite(next) && next > 0 ? next : MIN_ORDER);
            }}
            onBlur={() => {
              if (form.units < MIN_ORDER) update('units', MIN_ORDER);
            }}
            className="[appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:m-0 [&::-webkit-inner-spin-button]:m-0"
            style={{
              ...fieldStyle,
              minWidth: 0,
              textAlign: 'center',
              fontSize: '1.4rem',
              borderBottomColor: focused === 'units' ? '#f59e0b' : '#262626',
            }}
            onFocus={() => setFocused('units')}
          />
          <button
            type="button"
            aria-label="Añadir una unidad"
            onClick={() => update('units', form.units + 1)}
            style={{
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
            }}
          >
            +
          </button>
        </div>

        {/* Cupón de descuento */}
        <div style={{ marginTop: '1.5rem', maxWidth: '420px' }}>
          <label htmlFor="order-coupon" style={labelStyle}>
            Cupón de descuento
          </label>
          <div
            style={{
              display: 'flex',
              alignItems: 'stretch',
              gap: '0.6rem',
              border: '1px solid #262626',
              borderRadius: '4px',
              backgroundColor: '#050505',
              padding: '0.15rem 0.15rem 0.15rem 0.85rem',
              transition: 'border-color 200ms ease',
              borderColor: focused === 'coupon' ? '#f59e0b' : '#262626',
            }}
          >
            <input
              id="order-coupon"
              name="coupon"
              type="text"
              value={form.coupon}
              onChange={(e) => update('coupon', e.target.value.toUpperCase())}
              onFocus={() => setFocused('coupon')}
              onBlur={() => setFocused(null)}
              placeholder="Introduce tu cupón (ej. BENDINAT5)"
              autoComplete="off"
              style={{
                flex: 1,
                minWidth: 0,
                background: 'transparent',
                border: 'none',
                color: '#ffffff',
                fontFamily: 'sans-serif',
                fontSize: '0.92rem',
                letterSpacing: '0.08em',
                padding: '0.7rem 0',
                outline: 'none',
              }}
            />
            <button
              type="button"
              onClick={() => {
                /* Validación de cupón pendiente de integración */
              }}
              style={{
                background: 'transparent',
                border: '1px solid #262626',
                color: '#e5e7eb',
                padding: '0 1.1rem',
                fontFamily: 'sans-serif',
                fontSize: '0.7rem',
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                cursor: 'pointer',
                borderRadius: '3px',
              }}
            >
              Aplicar
            </button>
          </div>
        </div>

        {/* Desglose de importe */}
        <div
          style={{
            marginTop: '1.5rem',
            display: 'grid',
            gap: '0.55rem',
            fontFamily: 'sans-serif',
            fontSize: '0.92rem',
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'baseline',
              gap: '1rem',
            }}
          >
            <span style={{ color: '#a3a3a3' }}>
              Subtotal ({form.units} × {currencyFormatter.format(UNIT_PRICE)})
            </span>
            <span style={{ color: '#e5e7eb' }}>{currencyFormatter.format(subtotal)}</span>
          </div>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'baseline',
              gap: '1rem',
            }}
          >
            <span style={{ color: '#a3a3a3' }}>IVA 21 %</span>
            <span style={{ color: '#e5e7eb' }}>{currencyFormatter.format(vat)}</span>
          </div>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'baseline',
              gap: '1rem',
              paddingTop: '0.6rem',
              marginTop: '0.35rem',
              borderTop: '1px solid #171717',
            }}
          >
            <span
              style={{
                color: '#ffffff',
                fontFamily: 'sans-serif',
                textTransform: 'uppercase',
                letterSpacing: '0.18em',
                fontSize: '0.72rem',
              }}
            >
              Total a pagar
            </span>
            <span
              style={{
                color: '#ffffff',
                fontFamily: 'serif',
                fontSize: '1.45rem',
                letterSpacing: '-0.01em',
              }}
            >
              {currencyFormatter.format(total)}
            </span>
          </div>
        </div>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '1.75rem',
          marginBottom: '1.75rem',
        }}
      >
        {renderField('fullName', 'Nombre y apellidos', {
          required: true,
          autoComplete: 'name',
        })}
        {renderField('email', 'Email', {
          type: 'email',
          required: true,
          inputMode: 'email',
          autoComplete: 'email',
        })}
        {renderField('phone', 'Teléfono', {
          type: 'tel',
          inputMode: 'tel',
          autoComplete: 'tel',
        })}
        {renderField('address', 'Dirección de envío', {
          required: true,
          autoComplete: 'street-address',
        })}
        {renderField('city', 'Ciudad', { required: true, autoComplete: 'address-level2' })}
        {renderField('postalCode', 'Código postal', {
          required: true,
          inputMode: 'numeric',
          autoComplete: 'postal-code',
        })}
        {renderField('province', 'Provincia', {
          required: true,
          autoComplete: 'address-level1',
        })}
      </div>

      <div style={{ marginBottom: '2rem' }}>
        {renderField('notes', 'Comentarios (opcional)', { textarea: true })}
      </div>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1.25rem',
          flexWrap: 'wrap',
          paddingTop: '1.5rem',
          borderTop: '1px solid #171717',
        }}
      >
        <p
          style={{
            fontFamily: 'sans-serif',
            fontSize: '0.75rem',
            color: '#737373',
            margin: 0,
            maxWidth: '420px',
            lineHeight: 1.6,
          }}
        >
          Tus datos se usan únicamente para procesar este pedido. Pago seguro y envío en 24-72 h.
        </p>
        <button
          type="submit"
          style={{
            background: '#f59e0b',
            border: '1px solid #f59e0b',
            color: '#0a0a0a',
            padding: '0.95rem 1.6rem',
            fontFamily: 'sans-serif',
            fontSize: '0.78rem',
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            cursor: 'pointer',
            fontWeight: 600,
            borderRadius: '4px',
          }}
        >
          Pagar {currencyFormatter.format(total)}
        </button>
      </div>
    </form>
  );
}
