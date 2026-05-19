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
      {/* SECCIÓN DE DATOS DE LA TRAYECTORIA */}
      <section style={{ 
        maxWidth: '900px', 
        margin: '6rem auto 0 auto',
        borderTop: '1px solid #262626',
        paddingTop: '4rem'
      }}>
        <h2 style={{ 
          fontSize: '2rem', 
          fontWeight: '400', 
          color: '#ffffff', 
          marginBottom: '2rem',
          letterSpacing: '-0.01em' 
        }}>
          Cronología y Cobertura Geográfica
        </h2>
        
        <p style={{ color: '#a3a3a3', fontSize: '1.1rem', marginBottom: '3rem' }}>
          La banda de totalidad (donde el día se volverá completamente de noche) entrará por el noroeste peninsular a última hora de la tarde, cruzando comunidades como Galicia, Asturias, Cantabria, Castilla y León, el País Vasco, La Rioja, Navarra, Aragón, Cataluña, la Comunidad Valenciana y las Islas Baleares.
        </p>

        {/* TABLA EDITORIAL DE HORARIOS */}
        <div style={{ overflowX: 'auto' }}>
          <table style={{ 
            width: '100%', 
            borderCollapse: 'collapse', 
            fontFamily: 'sans-serif', 
            fontSize: '0.95rem',
            textAlign: 'left'
          }}>
            <thead>
              <tr style={{ borderBottom: '2px solid #262626' }}>
                <th style={{ padding: '1rem 0', color: '#ffffff', fontWeight: '500' }}>Localidad</th>
                <th style={{ padding: '1rem 0', color: '#ffffff', fontWeight: '500' }}>Inicio Totalidad</th>
                <th style={{ padding: '1rem 0', color: '#ffffff', fontWeight: '500' }}>Duración Máxima</th>
                <th style={{ padding: '1rem 0', color: '#ffffff', fontWeight: '500' }}>Altitud del Sol</th>
              </tr>
            </thead>
            <tbody>
              <tr style={{ borderBottom: '1px solid #171717' }}>
                <td style={{ padding: '1rem 0', color: '#e5e7eb' }}>Gijón</td>
                <td style={{ padding: '1rem 0', color: '#a3a3a3' }}>20:27 CEST</td>
                <td style={{ padding: '1rem 0', color: '#f59e0b' }}>1m 46s</td>
                <td style={{ padding: '1rem 0', color: '#a3a3a3' }}>10.2° (Muy bajo)</td>
              </tr>
              <tr style={{ borderBottom: '1px solid #171717' }}>
                <td style={{ padding: '1rem 0', color: '#e5e7eb' }}>Burgos</td>
                <td style={{ padding: '1rem 0', color: '#a3a3a3' }}>20:28 CEST</td>
                <td style={{ padding: '1rem 0', color: '#f59e0b' }}>1m 44s</td>
                <td style={{ padding: '1rem 0', color: '#a3a3a3' }}>8.7°</td>
              </tr>
              <tr style={{ borderBottom: '1px solid #171717' }}>
                <td style={{ padding: '1rem 0', color: '#e5e7eb' }}>Zaragoza</td>
                <td style={{ padding: '1rem 0', color: '#a3a3a3' }}>20:29 CEST</td>
                <td style={{ padding: '1rem 0', color: '#f59e0b' }}>1m 24s</td>
                <td style={{ padding: '1rem 0', color: '#a3a3a3' }}>6.1°</td>
              </tr>
              <tr style={{ borderBottom: '1px solid #171717' }}>
                <td style={{ padding: '1rem 0', color: '#e5e7eb' }}>Palma de Mallorca</td>
                <td style={{ padding: '1rem 0', color: '#a3a3a3' }}>20:31 CEST</td>
                <td style={{ padding: '1rem 0', color: '#f59e0b' }}>1m 36s</td>
                <td style={{ padding: '1rem 0', color: '#a3a3a3' }}>2.3° (Línea del horizonte)</td>
              </tr>
            </tbody>
          </table>
        </div>

        <p style={{ color: '#737373', fontSize: '0.85rem', marginTop: '1.5rem', fontFamily: 'sans-serif', fontStyle: 'italic' }}>
          *Nota científica: Debido a que el eclipse ocurrirá pocos minutos antes de la puesta de sol, es crucial buscar puntos de observación elevados y con el horizonte oeste completamente despejado de obstáculos (edificios o montañas).
        </p>
      </section>
      {/* CONTENEDOR DEL MAPA DE TRAYECTORIA */}
      <section style={{ 
        maxWidth: '900px', 
        margin: '6rem auto 0 auto',
        borderTop: '1px solid #262626',
        paddingTop: '4rem'
      }}>
        <div style={{ display: 'flex', justifyContent: 'between', alignItems: 'center', marginBottom: '2rem' }}>
          <div>
            <h2 style={{ fontSize: '2rem', fontWeight: '400', color: '#ffffff', margin: 0, letterSpacing: '-0.01em' }}>
              Simulador de Visibilidad
            </h2>
            <p style={{ color: '#a3a3a3', fontSize: '1.05rem', marginTop: '0.5rem' }}>
              Explora la proyección de la umbra sobre el territorio.
            </p>
          </div>
        </div>

        {/* CARTA DEL MAPA (PROVISIONAL) */}
        <div style={{ 
          width: '100%', 
          height: '450px', 
          backgroundColor: '#0a0a0a', 
          border: '1px solid #262626', 
          borderRadius: '4px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          position: 'relative',
          overflow: 'hidden'
        }}>
          {/* Efecto de rejilla de fondo estilo radar científico */}
          <div style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: 'linear-gradient(to right, #171717 1px, transparent 1px), linear-gradient(to bottom, #171717 1px, transparent 1px)',
            backgroundSize: '40px 40px',
            opacity: 0.5
          }}></div>

          {/* Elementos visuales flotantes simulando el gráfico */}
          <div style={{ 
            position: 'relative', 
            zIndex: 1, 
            textAlign: 'center',
            padding: '2rem'
          }}>
            <div style={{ 
              width: '80px', 
              height: '80px', 
              borderRadius: '50%', 
              border: '2px dashed #f59e0b', 
              margin: '0 auto 1.5rem auto',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              backgroundColor: '#050505'
            }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: '#ffffff' }}></div>
            </div>
            
            <p style={{ 
              fontFamily: 'sans-serif', 
              fontSize: '0.9rem', 
              textTransform: 'uppercase', 
              letterSpacing: '0.1em', 
              color: '#f59e0b',
              margin: '0 0 0.5rem 0' 
            }}>
              Módulo de Cartografía Astronómica
            </p>
            <p style={{ 
              color: '#737373', 
              maxWidth: '400px', 
              margin: '0 auto',
              fontSize: '0.95rem' 
            }}>
              En el siguiente paso integraremos las capas geográficas interactivas basadas en coordenadas reales para calcular el porcentaje de ocultación exacto en tu ubicación.
            </p>
          </div>

          {/* Coordenadas de adorno en las esquinas estilo técnico */}
          <span style={{ position: 'absolute', top: '15px', left: '15px', fontFamily: 'sans-serif', fontSize: '0.75rem', color: '#404040' }}>LAT: 40.4167° N</span>
          <span style={{ position: 'absolute', bottom: '15px', right: '15px', fontFamily: 'sans-serif', fontSize: '0.75rem', color: '#404040' }}>LON: 3.7037° W</span>
        </div>
      </section>
    </main>
  );
}