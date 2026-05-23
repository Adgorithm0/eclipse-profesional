// src/app/components/EclipseMap.tsx
'use client';

import { useState } from 'react';

/**
 * Cambia a `true` para mostrar la imagen estática `/public/mapa_eclipse.png`
 * en lugar del mapa interactivo. También puedes pasar la prop `useStaticFallback`
 * desde el padre para forzar el modo imagen en cualquier momento.
 */
const USE_STATIC_FALLBACK = false;
const STATIC_IMAGE_SRC = '/mapa_eclipse.png';

type Region = {
  id: string;
  name: string;
  total: boolean;
  duration: string;
  obs: string;
  d: string;
};

/**
 * Silueta estilizada de la península Ibérica + Baleares.
 * Coordenadas pensadas dentro de viewBox 0 0 460 340.
 */
const regions: Region[] = [
  {
    id: 'galicia',
    name: 'Galicia',
    total: true,
    duration: '1m 40s',
    obs: 'Entrada de la umbra en la península. Visibilidad excelente en costa.',
    d: 'M 38 80 L 78 76 L 90 96 L 92 122 L 76 142 L 50 142 L 36 122 L 32 100 Z',
  },
  {
    id: 'asturias',
    name: 'Asturias',
    total: true,
    duration: '1m 46s',
    obs: 'Máxima duración en suelo peninsular. Sol muy bajo en el horizonte.',
    d: 'M 94 78 L 144 76 L 146 100 L 96 104 Z',
  },
  {
    id: 'cantabria',
    name: 'Cantabria',
    total: true,
    duration: '1m 35s',
    obs: 'Franja norte completamente cubierta por la umbra.',
    d: 'M 148 76 L 184 76 L 186 100 L 148 100 Z',
  },
  {
    id: 'paisvasco',
    name: 'País Vasco',
    total: true,
    duration: '1m 30s',
    obs: 'Totalidad garantizada en toda la comunidad.',
    d: 'M 188 76 L 224 80 L 224 102 L 190 100 Z',
  },
  {
    id: 'navarra',
    name: 'Navarra · La Rioja',
    total: true,
    duration: '1m 28s',
    obs: 'Cruce de la umbra hacia el valle del Ebro.',
    d: 'M 190 104 L 238 106 L 238 134 L 188 132 Z',
  },
  {
    id: 'cyl',
    name: 'Castilla y León',
    total: true,
    duration: '1m 44s',
    obs: 'Gran zona de observación en la meseta norte.',
    d: 'M 96 108 L 184 108 L 184 196 L 92 198 L 90 150 Z',
  },
  {
    id: 'aragon',
    name: 'Aragón',
    total: true,
    duration: '1m 24s',
    obs: 'Totalidad garantizada. Horizonte oeste libre de obstáculos crítico.',
    d: 'M 240 110 L 302 122 L 298 198 L 236 196 Z',
  },
  {
    id: 'catalunya',
    name: 'Cataluña',
    total: true,
    duration: '1m 10s',
    obs: 'La umbra cruza el norte de la comunidad antes de salir al mar.',
    d: 'M 306 124 L 366 142 L 372 200 L 302 202 Z',
  },
  {
    id: 'madrid',
    name: 'Madrid',
    total: false,
    duration: '99,2 % parcial',
    obs: 'Fuera de la umbra por escasos kilómetros. Gran parcialidad.',
    d: 'M 178 174 L 204 172 L 206 196 L 178 196 Z',
  },
  {
    id: 'valencia',
    name: 'Comunidad Valenciana',
    total: false,
    duration: 'Parcial · alto',
    obs: 'Eclipse parcial muy elevado. Salida de la sombra continental al sur.',
    d: 'M 298 204 L 348 200 L 342 282 L 290 274 Z',
  },
  {
    id: 'baleares',
    name: 'Islas Baleares',
    total: true,
    duration: '1m 36s',
    obs: 'Fase de totalidad coincidiendo exactamente con el ocaso.',
    d: 'M 372 210 L 412 206 L 422 230 L 392 240 Z',
  },
  {
    id: 'sur',
    name: 'Andalucía · Extremadura · Murcia',
    total: false,
    duration: 'Parcial',
    obs: 'Espectacular eclipse parcial, pero el disco solar no se cubrirá del todo.',
    d: 'M 68 202 L 178 200 L 178 196 L 290 212 L 290 280 L 220 308 L 130 298 L 78 276 Z',
  },
];

const cityMarkers = [
  { cx: 118, cy: 90, label: 'Gijón' },
  { cx: 156, cy: 144, label: 'Burgos' },
  { cx: 268, cy: 162, label: 'Zaragoza' },
  { cx: 396, cy: 225, label: 'Palma' },
];

export default function EclipseMap({
  useStaticFallback = USE_STATIC_FALLBACK,
  staticSrc = STATIC_IMAGE_SRC,
}: {
  useStaticFallback?: boolean;
  staticSrc?: string;
} = {}) {
  const [hovered, setHovered] = useState<Region | null>(null);
  const [imageFailed, setImageFailed] = useState(false);

  const showStatic = useStaticFallback && !imageFailed;

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        maxWidth: '900px',
        margin: '0 auto',
      }}
    >
      {showStatic ? (
        <img
          src={staticSrc}
          alt="Mapa de la franja de totalidad del eclipse del 12 de agosto"
          onError={() => setImageFailed(true)}
          style={{
            position: 'relative',
            zIndex: 1,
            width: '100%',
            height: 'auto',
            display: 'block',
          }}
        />
      ) : (
        <svg
          viewBox="0 0 460 340"
          style={{
            width: '100%',
            height: 'auto',
            position: 'relative',
            zIndex: 1,
            display: 'block',
          }}
          role="img"
          aria-label="Mapa interactivo del eclipse sobre la península ibérica"
        >
            <defs>
              <linearGradient id="umbraBand" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.18" />
                <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.05" />
              </linearGradient>
            </defs>

            {/* Franja de totalidad */}
            <path
              d="M 16 60 L 230 70 L 422 200 L 422 248 L 230 130 L 16 100 Z"
              fill="url(#umbraBand)"
              stroke="none"
            />

            {/* Regiones */}
            {regions.map((r) => {
              const isHover = hovered?.id === r.id;
              const baseFill = r.total ? '#1a1a1a' : '#0d0d0d';
              const hoverFill = r.total ? '#f59e0b' : '#3f3f46';
              return (
                <path
                  key={r.id}
                  d={r.d}
                  fill={isHover ? hoverFill : baseFill}
                  stroke={r.total ? '#404040' : '#262626'}
                  strokeWidth="1"
                  style={{ cursor: 'pointer', transition: 'fill 0.18s ease' }}
                  onMouseEnter={() => setHovered(r)}
                  onMouseLeave={() => setHovered((curr) => (curr?.id === r.id ? null : curr))}
                  onClick={() => setHovered(r)}
                />
              );
            })}

            {/* Línea central de la trayectoria */}
            <line
              x1="20"
              y1="92"
              x2="420"
              y2="225"
              stroke="#f59e0b"
              strokeWidth="1.5"
              strokeDasharray="5 5"
              opacity="0.85"
            />

            {/* Ciudades */}
            {cityMarkers.map((p) => (
              <g key={p.label}>
                <circle cx={p.cx} cy={p.cy} r="2.8" fill="#f59e0b" />
                <text
                  x={p.cx + 6}
                  y={p.cy + 3}
                  fontSize="8"
                  fill="#a3a3a3"
                  fontFamily="sans-serif"
                  style={{ letterSpacing: '0.05em' }}
                >
                  {p.label}
                </text>
              </g>
            ))}

            {/* Etiquetas dirección */}
            <text
              x="20"
              y="54"
              fontSize="8"
              fill="#737373"
              fontFamily="sans-serif"
              style={{ letterSpacing: '0.2em' }}
            >
              NO ←
            </text>
          <text
            x="380"
            y="270"
            fontSize="8"
            fill="#737373"
            fontFamily="sans-serif"
            style={{ letterSpacing: '0.2em' }}
          >
            → SE
          </text>
        </svg>
      )}
    </div>
  );
}
