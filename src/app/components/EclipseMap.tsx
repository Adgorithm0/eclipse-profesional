// src/app/components/EclipseMap.tsx
'use client';

import { useState } from 'react';

// Datos de ejemplo de provincias con su estado respecto al eclipse
const provincesData = [
  { id: 'galicia', name: 'Galicia (A Coruña/Lugo)', total: true, duration: '1m 40s', obs: 'Entrada de la umbra en la península. Visibilidad excelente en costa.' },
  { id: 'asturias', name: 'Asturias (Oviedo/Gijón)', total: true, duration: '1m 46s', obs: 'Máxima duración en suelo peninsular. Sol muy bajo.' },
  { id: 'cantabria', name: 'Cantabria (Santander)', total: true, duration: '1m 35s', obs: 'Franja norte completamente cubierta.' },
  { id: 'cyl', name: 'Castilla y León (Burgos/Valladolid)', total: true, duration: '1m 44s', obs: 'Gran zona de observación en la meseta norte.' },
  { id: 'aragon', name: 'Aragón (Zaragoza)', total: true, duration: '1m 24s', obs: 'Totalidad garantizada. Horizonte oeste libre de obstáculos crítico.' },
  { id: 'catalunya', name: 'Cataluña (Lleida/Tarragona sur)', total: true, duration: '1m 10s', obs: 'La umbra roza el sur de la comunidad antes de salir al mar.' },
  { id: 'valencia', name: 'Comunidad Valenciana (Castellón)', total: true, duration: '0m 55s', obs: 'Zona de salida de la sombra continental.' },
  { id: 'baleares', name: 'Islas Baleares (Mallorca/Menorca)', total: true, duration: '1m 36s', obs: 'Fase de totalidad coincidiendo exactamente con el ocaso.' },
  { id: 'madrid', name: 'Madrid', total: false, duration: '0m 0s (99.2% parcial)', obs: 'Fuera de la umbra por escasos kilómetros. Gran parcialidad.' },
  { id: 'sur', name: 'Zona Sur (Andalucía/Extremadura/Murcia)', total: false, duration: '0m 0s (Parcial)', obs: 'Espectacular eclipse parcial, pero el disco solar no se cubrirá del todo.' },
];

export default function EclipseMap() {
  const [hoveredZone, setHoveredZone] = useState<typeof provincesData[0] | null>(null);

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', width: '100%' }}>
      
      {/* CONTENEDOR DEL GRÁFICO SVG */}
      <div style={{ 
        position: 'relative', 
        backgroundColor: '#0a0a0a', 
        border: '1px solid #262626', 
        borderRadius: '4px', 
        padding: '2rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '400px'
      }}>
        {/* Rejilla técnica de fondo */}
        <div style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'linear-gradient(to right, #171717 1px, transparent 1px), linear-gradient(to bottom, #171717 1px, transparent 1px)',
          backgroundSize: '30px 30px',
          opacity: 0.4
        }}></div>

        {/* SVG Representativo e interactivo de la geografía del eclipse */}
        <svg viewBox="0 0 500 350" style={{ width: '100%', height: 'auto', zIndex: 1, position: 'relative' }}>
          {/* Línea de la trayectoria central de la umbra */}
          <line x1="30" y1="90" x2="470" y2="260" stroke="#f59e0b" strokeWidth="2" strokeDasharray="4 4" opacity="0.6" />
          
          {/* Bloques geométricos interactivos (Provincias/Zonas) */}
          {/* GALICIA */}
          <path d="M 40 70 L 90 70 L 90 120 L 40 120 Z" 
            fill={hoveredZone?.id === 'galicia' ? '#f59e0b' : '#171717'} stroke="#262626" strokeWidth="1.5" style={{ cursor: 'pointer', transition: '0.2s' }}
            onMouseEnter={() => setHoveredZone(provincesData[0])} />
            
          {/* ASTURIAS / CANTABRIA */}
          <path d="M 95 65 L 180 65 L 180 95 L 95 95 Z" 
            fill={hoveredZone?.id === 'asturias' ? '#f59e0b' : '#171717'} stroke="#262626" strokeWidth="1.5" style={{ cursor: 'pointer', transition: '0.2s' }}
            onMouseEnter={() => setHoveredZone(provincesData[1])} />

          {/* CASTILLA Y LEÓN */}
          <path d="M 95 100 L 240 100 L 220 180 L 100 160 Z" 
            fill={hoveredZone?.id === 'cyl' ? '#f59e0b' : '#171717'} stroke="#262626" strokeWidth="1.5" style={{ cursor: 'pointer', transition: '0.2s' }}
            onMouseEnter={() => setHoveredZone(provincesData[3])} />

          {/* ARAGÓN / CATALUÑA */}
          <path d="M 245 90 L 360 110 L 340 170 L 245 150 Z" 
            fill={hoveredZone?.id === 'aragon' ? '#f59e0b' : '#171717'} stroke="#262626" strokeWidth="1.5" style={{ cursor: 'pointer', transition: '0.2s' }}
            onMouseEnter={() => setHoveredZone(provincesData[4])} />

          {/* MADRID (Punto estratégico fuera) */}
          <circle cx="210" cy="195" r="10" 
            fill={hoveredZone?.id === 'madrid' ? '#ef4444' : '#262626'} stroke="#404040" style={{ cursor: 'pointer', transition: '0.2s' }}
            onMouseEnter={() => setHoveredZone(provincesData[8])} />

          {/* VALENCIA / BALEARES */}
          <path d="M 310 185 L 350 185 L 420 220 L 380 250 Z" 
            fill={hoveredZone?.id === 'baleares' ? '#f59e0b' : '#171717'} stroke="#262626" strokeWidth="1.5" style={{ cursor: 'pointer', transition: '0.2s' }}
            onMouseEnter={() => setHoveredZone(provincesData[7])} />

          {/* RESTO DEL SUR (No totalidad) */}
          <path d="M 60 180 L 300 210 L 280 320 L 50 290 Z" 
            fill={hoveredZone?.id === 'sur' ? '#1a1a1a' : '#0d0d0d'} stroke="#262626" strokeWidth="1.5" style={{ cursor: 'pointer', transition: '0.2s' }}
            onMouseEnter={() => setHoveredZone(provincesData[9])} />
        </svg>

        <span style={{ position: 'absolute', bottom: '10px', left: '15px', fontFamily: 'sans-serif', fontSize: '0.75rem', color: '#525252' }}>
          * Pasa el cursor sobre las regiones del mapa
        </span>
      </div>

      {/* PANEL DE DATOS DINÁMICOS AL PASAR EL RATÓN */}
      <div style={{ 
        border: '1px solid #262626', 
        padding: '2rem', 
        borderRadius: '4px', 
        backgroundColor: '#0a0a0a',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center'
      }}>
        {hoveredZone ? (
          <div style={{ fontFamily: 'sans-serif' }}>
            <span style={{ 
              fontSize: '0.75rem', 
              textTransform: 'uppercase', 
              letterSpacing: '0.15em', 
              color: hoveredZone.total ? '#f59e0b' : '#ef4444',
              fontWeight: 'bold'
            }}>
              {hoveredZone.total ? 'Franja de Oscuridad Total' : 'Zona de Eclipse Parcial'}
            </span>
            <h3 style={{ fontSize: '1.8rem', color: '#ffffff', margin: '0.5rem 0 1rem 0', fontWeight: '400', fontFamily: 'serif' }}>
              {hoveredZone.name}
            </h3>
            <div style={{ marginBottom: '1rem' }}>
              <span style={{ color: '#737373', fontSize: '0.9rem' }}>Duración de la totalidad:</span>
              <p style={{ fontSize: '1.4rem', color: '#ffffff', margin: 0, fontWeight: '300' }}>{hoveredZone.duration}</p>
            </div>
            <div>
              <span style={{ color: '#737373', fontSize: '0.9rem' }}>Análisis de situación:</span>
              <p style={{ color: '#d4d4d8', fontSize: '0.95rem', lineHeight: '1.6', marginTop: '0.25rem' }}>{hoveredZone.obs}</p>
            </div>
          </div>
        ) : (
          <div style={{ textAlign: 'center', color: '#737373', fontFamily: 'sans-serif' }}>
            <p style={{ fontStyle: 'italic' }}>Selecciona o pasa el cursor sobre una región geográfica para teletransportar los datos de cobertura astronómica.</p>
          </div>
        )}
      </div>

    </div>
  );
}