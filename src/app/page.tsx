// src/app/page.tsx
import Countdown from './components/Countdown';

export const dynamic = 'force-static';

export default function Home() {
  return (
    <main style={{
      backgroundColor: '#050505',
      color: '#e5e7eb',
      fontFamily: 'serif',
      minHeight: '100vh',
      padding: '4rem 2rem',
      lineHeight: '1.8'
    }}>
      <header style={{ 
        maxWidth: '900px', 
        margin: '0 auto 5rem auto', 
        textAlign: 'center',
        borderBottom: '1px solid #262626',
        paddingBottom: '4rem'
      }}>
        <p style={{ fontFamily: 'sans-serif', textTransform: 'uppercase', letterSpacing: '0.2em', fontSize: '0.85rem', color: '#a3a3a3', marginBottom: '1rem' }}>
          Fenómeno Astronómico 12 de Agosto
        </p>
        <h1 style={{ fontSize: '3.5rem', fontWeight: '400', color: '#ffffff', letterSpacing: '-0.02em', margin: '0 0 1.5rem 0', lineHeight: '1.1' }}>
          El Gran Eclipse Total de Sol
        </h1>
        <p style={{ fontSize: '1.4rem', color: '#d4d4d8', maxWidth: '650px', margin: '0 auto', fontStyle: 'italic' }}>
          Cronología, datos científicos y guías de observación.
        </p>
      </header>

      <section style={{ maxWidth: '900px', margin: '0 auto 6rem auto', textAlign: 'center' }}>
        <Countdown />
      </section>

      <section style={{ maxWidth: '900px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
        <div style={{ border: '1px solid #262626', padding: '2.5rem', borderRadius: '4px', backgroundColor: '#0a0a0a' }}>
          <h2 style={{ fontSize: '1.5rem', color: '#f59e0b', fontWeight: '400', marginTop: 0, fontFamily: 'sans-serif' }}>01 / Magnitud</h2>
          <p style={{ fontSize: '1.05rem', color: '#a3a3a3' }}>La luna cubrirá por completo el disco solar, sumergiendo en una oscuridad diurna transitoria a las regiones ubicadas en la franja de totalidad.</p>
        </div>
        <div style={{ border: '1px solid #262626', padding: '2.5rem', borderRadius: '4px', backgroundColor: '#0a0a0a' }}>
          <h2 style={{ fontSize: '1.5rem', color: '#f59e0b', fontWeight: '400', marginTop: 0, fontFamily: 'sans-serif' }}>02 / Observación</h2>
          <p style={{ fontSize: '1.05rem', color: '#a3a3a3' }}>El uso de filtros certificados ISO 12312-2 es obligatorio. La observación directa causa daños retinianos irreversibles.</p>
        </div>
      </section>
    </main>
  );
}