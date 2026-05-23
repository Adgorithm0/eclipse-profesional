// src/app/page.tsx
import Countdown from './components/Countdown';
import DossierRequestForm from './components/DossierRequestForm';
import DiscountModal from './components/DiscountModal';

export const dynamic = 'force-static';

const sectionEyebrow: React.CSSProperties = {
  fontFamily: 'sans-serif',
  textTransform: 'uppercase',
  letterSpacing: '0.22em',
  fontSize: '0.72rem',
  color: '#f59e0b',
  marginBottom: '0.85rem',
};

export default function Home() {
  return (
    <>
      <DiscountModal />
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
            maxWidth: '900px',
            margin: '0 auto 4rem auto',
            textAlign: 'center',
            borderBottom: '1px solid #262626',
            paddingBottom: '3rem',
          }}
        >
          <p
            style={{
              fontFamily: 'sans-serif',
              textTransform: 'uppercase',
              letterSpacing: '0.2em',
              fontSize: '0.8rem',
              color: '#a3a3a3',
              marginBottom: '1rem',
            }}
          >
            Fenómeno Astronómico 12 de Agosto
          </p>
          <h1
            className="h1-hero"
            style={{
              fontWeight: 400,
              color: '#ffffff',
              letterSpacing: '-0.02em',
              margin: '0 0 1.5rem 0',
            }}
          >
            El Gran Eclipse Total de Sol
          </h1>
          <p
            style={{
              fontSize: '1.2rem',
              color: '#d4d4d8',
              maxWidth: '650px',
              margin: '0 auto 2rem auto',
              fontStyle: 'italic',
            }}
          >
            Cronología, datos científicos y preventa de gafas certificadas ISO 12312-2:
            asegura tus unidades antes del 12 de agosto.
          </p>
          <a
            href="#pedido"
            style={{
              display: 'inline-block',
              background: '#f59e0b',
              color: '#0a0a0a',
              padding: '0.95rem 2.2rem',
              fontFamily: 'sans-serif',
              fontSize: '0.78rem',
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              fontWeight: 600,
              textDecoration: 'none',
              borderRadius: '4px',
            }}
          >
            Reservar gafas · 3,50 € / ud.
          </a>
        </header>

        {/* QUIÉNES SOMOS · BLOQUE INDEPENDIENTE */}
        <section
          style={{
            maxWidth: '900px',
            margin: '0 auto 5rem auto',
            padding: '0 2rem',
            textAlign: 'center',
          }}
        >
          <p
            style={{
              fontFamily: 'sans-serif',
              textTransform: 'uppercase',
              letterSpacing: '0.22em',
              fontSize: '0.7rem',
              color: '#737373',
              margin: '0 0 1rem 0',
            }}
          >
            Quiénes Somos
          </p>
          <p
            style={{
              color: '#a3a3a3',
              fontSize: '0.98rem',
              margin: '0 auto',
              maxWidth: '640px',
              lineHeight: 1.75,
            }}
          >
            Como Asociación Junior Empresa sin ánimo de lucro, en ENDRA desarrollamos proyectos
            de alto rigor técnico con el propósito de generar un impacto positivo real. Elevamos
            la experiencia del eclipse mediante óptica premium, transformando un evento
            astronómico único en un apoyo directo a causas sociales.
          </p>
        </section>

        <section
          style={{ maxWidth: '900px', margin: '0 auto 5rem auto', textAlign: 'center' }}
        >
          <Countdown />
        </section>

        {/* DATOS TÉCNICOS · MAGNITUD + DURACIÓN */}
        <section
          style={{
            maxWidth: '900px',
            margin: '0 auto',
            padding: '0 2rem',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '1.5rem',
          }}
        >
          <div
            style={{
              border: '1px solid #262626',
              padding: '2rem',
              borderRadius: '4px',
              backgroundColor: '#0a0a0a',
            }}
          >
            <h2
              style={{
                fontSize: '1.4rem',
                color: '#f59e0b',
                fontWeight: 400,
                marginTop: 0,
                fontFamily: 'sans-serif',
              }}
            >
              01 / Magnitud
            </h2>
            <p style={{ fontSize: '1rem', color: '#a3a3a3' }}>
              La luna cubrirá por completo el disco solar, sumergiendo en una oscuridad diurna
              transitoria a las regiones ubicadas en la franja de totalidad.
            </p>
          </div>
          <div
            style={{
              border: '1px solid #262626',
              padding: '2rem',
              borderRadius: '4px',
              backgroundColor: '#0a0a0a',
            }}
          >
            <h2
              style={{
                fontSize: '1.4rem',
                color: '#f59e0b',
                fontWeight: 400,
                marginTop: 0,
                fontFamily: 'sans-serif',
              }}
            >
              02 / Duración de la Observación
            </h2>
            <p style={{ fontSize: '1rem', color: '#a3a3a3' }}>
              La fase de totalidad se prolongará hasta 1m 46s en el norte peninsular, con
              duraciones decrecientes hacia el sureste antes de la puesta de sol.
            </p>
          </div>
        </section>

        {/* CRONOLOGÍA Y COBERTURA */}
        <section
          style={{
            maxWidth: '900px',
            margin: '5rem auto 0 auto',
            borderTop: '1px solid #262626',
            paddingTop: '3.5rem',
          }}
        >
          <h2
            className="h2-section"
            style={{
              fontWeight: 400,
              color: '#ffffff',
              margin: '0 0 2rem 0',
              letterSpacing: '-0.01em',
              lineHeight: 1.2,
            }}
          >
            Cronología y Cobertura Geográfica
          </h2>

          <p style={{ color: '#a3a3a3', fontSize: '1.05rem', marginBottom: '2.5rem' }}>
            La banda de totalidad (donde el día se volverá completamente de noche) entrará por el
            noroeste peninsular a última hora de la tarde, cruzando comunidades como Galicia,
            Asturias, Cantabria, Castilla y León, el País Vasco, La Rioja, Navarra, Aragón,
            Cataluña, la Comunidad Valenciana y las Islas Baleares.
          </p>

          <div style={{ overflowX: 'auto' }}>
            <table
              className="eclipse-table"
              style={{
                width: '100%',
                borderCollapse: 'collapse',
                fontFamily: 'sans-serif',
                textAlign: 'left',
              }}
            >
              <thead>
                <tr style={{ borderBottom: '2px solid #262626' }}>
                  <th style={{ padding: '1rem 0', color: '#ffffff', fontWeight: 500 }}>
                    Localidad
                  </th>
                  <th style={{ padding: '1rem 0', color: '#ffffff', fontWeight: 500 }}>
                    Inicio Totalidad
                  </th>
                  <th style={{ padding: '1rem 0', color: '#ffffff', fontWeight: 500 }}>
                    Duración Máxima
                  </th>
                  <th
                    className="hide-on-mobile"
                    style={{ padding: '1rem 0', color: '#ffffff', fontWeight: 500 }}
                  >
                    Altitud del Sol
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr style={{ borderBottom: '1px solid #171717' }}>
                  <td style={{ padding: '1rem 0', color: '#e5e7eb' }}>Gijón</td>
                  <td style={{ padding: '1rem 0', color: '#a3a3a3' }}>20:27 CEST</td>
                  <td style={{ padding: '1rem 0', color: '#f59e0b' }}>1m 46s</td>
                  <td className="hide-on-mobile" style={{ padding: '1rem 0', color: '#a3a3a3' }}>
                    10.2° (Muy bajo)
                  </td>
                </tr>
                <tr style={{ borderBottom: '1px solid #171717' }}>
                  <td style={{ padding: '1rem 0', color: '#e5e7eb' }}>Burgos</td>
                  <td style={{ padding: '1rem 0', color: '#a3a3a3' }}>20:28 CEST</td>
                  <td style={{ padding: '1rem 0', color: '#f59e0b' }}>1m 44s</td>
                  <td className="hide-on-mobile" style={{ padding: '1rem 0', color: '#a3a3a3' }}>
                    8.7°
                  </td>
                </tr>
                <tr style={{ borderBottom: '1px solid #171717' }}>
                  <td style={{ padding: '1rem 0', color: '#e5e7eb' }}>Zaragoza</td>
                  <td style={{ padding: '1rem 0', color: '#a3a3a3' }}>20:29 CEST</td>
                  <td style={{ padding: '1rem 0', color: '#f59e0b' }}>1m 24s</td>
                  <td className="hide-on-mobile" style={{ padding: '1rem 0', color: '#a3a3a3' }}>
                    6.1°
                  </td>
                </tr>
                <tr style={{ borderBottom: '1px solid #171717' }}>
                  <td style={{ padding: '1rem 0', color: '#e5e7eb' }}>Palma de Mallorca</td>
                  <td style={{ padding: '1rem 0', color: '#a3a3a3' }}>20:31 CEST</td>
                  <td style={{ padding: '1rem 0', color: '#f59e0b' }}>1m 36s</td>
                  <td className="hide-on-mobile" style={{ padding: '1rem 0', color: '#a3a3a3' }}>
                    2.3° (Línea del horizonte)
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <p
            style={{
              color: '#737373',
              fontSize: '0.82rem',
              marginTop: '1.5rem',
              fontFamily: 'sans-serif',
              fontStyle: 'italic',
            }}
          >
            *Nota científica: Debido a que el eclipse ocurrirá pocos minutos antes de la puesta de
            sol, es crucial buscar puntos de observación elevados y con el horizonte oeste
            completamente despejado de obstáculos (edificios o montañas).
          </p>
        </section>

        {/* MAPA · BLOQUE INDEPENDIENTE */}
        <section
          style={{
            maxWidth: '900px',
            margin: '5rem auto 0 auto',
            borderTop: '1px solid #262626',
            paddingTop: '3.5rem',
          }}
        >
          <h2
            className="h2-section"
            style={{
              fontWeight: 400,
              color: '#ffffff',
              margin: 0,
              letterSpacing: '-0.01em',
              lineHeight: 1.2,
              textAlign: 'center',
            }}
          >
            Mapa de la Trayectoria del Eclipse
          </h2>
          <div style={{ maxWidth: '600px', margin: '2rem auto', padding: '0 2rem', textAlign: 'center' }}>
            <img
              src="/eclipse-peninsula.webp?v=2"
              alt="Mapa de la Trayectoria del Eclipse"
              style={{ width: '100%', height: 'auto', display: 'block', borderRadius: '4px', border: '1px solid #262626' }}
            />
          </div>
        </section>

        {/* PRODUCTO · GAFAS */}
        <section
          style={{
            maxWidth: '900px',
            margin: '5rem auto 0 auto',
            borderTop: '1px solid #262626',
            paddingTop: '3.5rem',
          }}
        >
          <div style={{ marginBottom: '2.5rem' }}>
            <p style={sectionEyebrow}>Fase de Preventa · Gafas Eclipse Solidarias</p>
            <h2
              className="h2-section"
              style={{
                fontWeight: 400,
                color: '#ffffff',
                margin: 0,
                letterSpacing: '-0.01em',
                lineHeight: 1.2,
              }}
            >
              Asegura tus unidades en preventa solidaria
            </h2>
            <p
              style={{
                color: '#a3a3a3',
                fontSize: '1rem',
                marginTop: '0.75rem',
                marginBottom: 0,
              }}
            >
              Diseñadas por ENDRA en colaboración con ASPANION, las unidades aún están en
              producción. Reservar ahora te asegura un par con el doble sello de la asociación,
              fabricado bajo control de transmitancia trazable conforme a la norma europea
              ISO 12312-2:2015.
            </p>
          </div>

          <div className="grid-product">
            <div
              style={{
                border: '1px solid #262626',
                backgroundColor: '#0a0a0a',
                padding: '2rem 1.5rem',
                borderRadius: '4px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem',
              }}
            >
              <img
                src="/gafas.jpeg"
                alt="Gafas Eclipse Solidarias"
                style={{
                  width: '100%',
                  maxHeight: '300px',
                  objectFit: 'contain',
                  marginBottom: '2rem',
                }}
              />
              <p
                style={{
                  fontFamily: 'sans-serif',
                  fontSize: '0.7rem',
                  letterSpacing: '0.18em',
                  textTransform: 'uppercase',
                  color: '#737373',
                  margin: 0,
                  textAlign: 'center',
                }}
              >
                Prototipo dual-brand · ENDRA × ASPANION
              </p>
            </div>

            <div
              style={{
                border: '1px solid #262626',
                backgroundColor: '#0a0a0a',
                padding: '2rem 1.75rem',
                borderRadius: '4px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '1.5rem',
              }}
            >
              <div>
                <p
                  style={{
                    fontFamily: 'sans-serif',
                    fontSize: '0.7rem',
                    letterSpacing: '0.22em',
                    textTransform: 'uppercase',
                    color: '#737373',
                    margin: '0 0 0.5rem 0',
                  }}
                >
                  Precio por gafa (sin IVA)
                </p>
                <p
                  style={{
                    fontFamily: 'serif',
                    fontSize: '3rem',
                    fontWeight: 300,
                    color: '#ffffff',
                    margin: 0,
                    lineHeight: 1,
                    letterSpacing: '-0.02em',
                  }}
                >
                  3,50 €
                </p>
                <p
                  style={{
                    fontFamily: 'sans-serif',
                    fontSize: '0.82rem',
                    color: '#a3a3a3',
                    marginTop: '0.6rem',
                    marginBottom: 0,
                  }}
                >
                  Envío y aportación a ASPANION incluidos. El IVA del 21 % se suma al finalizar.
                </p>
              </div>

              <ul
                style={{
                  listStyle: 'none',
                  padding: 0,
                  margin: 0,
                  display: 'grid',
                  gap: '0.7rem',
                  fontFamily: 'sans-serif',
                }}
              >
                {[
                  'Reserva mínima: 5 unidades',
                  'Certificado ISO 12312-2:2015',
                  '15 % de los beneficios para ASPANION',
                  'Envío 24-72 h una vez finalizada la producción',
                ].map((line) => (
                  <li
                    key={line}
                    style={{
                      display: 'flex',
                      gap: '0.75rem',
                      alignItems: 'baseline',
                      color: '#d4d4d8',
                      fontSize: '0.92rem',
                    }}
                  >
                    <span style={{ color: '#f59e0b', fontSize: '0.7rem' }}>●</span>
                    <span>{line}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#pedido"
                style={{
                  background: '#f59e0b',
                  border: '1px solid #f59e0b',
                  color: '#0a0a0a',
                  padding: '0.95rem 1.5rem',
                  fontFamily: 'sans-serif',
                  fontSize: '0.78rem',
                  letterSpacing: '0.18em',
                  textTransform: 'uppercase',
                  cursor: 'pointer',
                  fontWeight: 600,
                  borderRadius: '4px',
                  textAlign: 'center',
                  textDecoration: 'none',
                }}
              >
                Reservar mi pack
              </a>
            </div>
          </div>
        </section>

        {/* GARANTÍA DE SEGURIDAD RETINIANA */}
        <section
          style={{
            maxWidth: '900px',
            margin: '5rem auto 0 auto',
            borderTop: '1px solid #262626',
            paddingTop: '3.5rem',
          }}
        >
          <div style={{ marginBottom: '2rem' }}>
            <p style={sectionEyebrow}>Compromiso con la retina</p>
            <h2
              className="h2-section"
              style={{
                fontWeight: 400,
                color: '#ffffff',
                margin: 0,
                letterSpacing: '-0.01em',
                lineHeight: 1.2,
              }}
            >
              Garantía de seguridad retiniana
            </h2>
            <p
              style={{
                color: '#a3a3a3',
                fontSize: '1rem',
                marginTop: '0.75rem',
                marginBottom: 0,
                maxWidth: '640px',
              }}
            >
              El mercado se ha llenado de filtros falsificados. Estas son las tres validaciones que
              cada par de gafas pasa antes de llegar a tu casa.
            </p>
          </div>

          <div
            className="grid-seal"
            style={{
              border: '1px solid #262626',
              backgroundColor: '#0a0a0a',
              padding: '2.5rem 1.75rem',
            }}
          >
            <div
              aria-label="Sello de validación óptica ISO 12312-2"
              className="seal-circle"
              style={{
                borderRadius: '50%',
                border: '1px solid #262626',
                position: 'relative',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto',
                backgroundColor: '#050505',
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  inset: '12px',
                  borderRadius: '50%',
                  border: '1px dashed #262626',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  inset: '28px',
                  borderRadius: '50%',
                  border: '1px solid #f59e0b',
                  opacity: 0.55,
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  inset: '44px',
                  borderRadius: '50%',
                  border: '1px solid #262626',
                }}
              />
              <div
                style={{
                  textAlign: 'center',
                  fontFamily: 'sans-serif',
                  color: '#e5e7eb',
                  zIndex: 1,
                  padding: '0 1rem',
                }}
              >
                <p
                  style={{
                    margin: 0,
                    fontSize: '0.58rem',
                    letterSpacing: '0.3em',
                    textTransform: 'uppercase',
                    color: '#737373',
                  }}
                >
                  Validado por
                </p>
                <p
                  style={{
                    margin: '0.4rem 0 0.25rem 0',
                    fontFamily: 'serif',
                    fontSize: '1.3rem',
                    color: '#f59e0b',
                    letterSpacing: '-0.01em',
                    lineHeight: 1,
                  }}
                >
                  ENDRA
                </p>
                <div
                  style={{
                    width: '32px',
                    height: '1px',
                    background: '#262626',
                    margin: '0.4rem auto',
                  }}
                />
                <p
                  style={{
                    margin: 0,
                    fontSize: '0.6rem',
                    letterSpacing: '0.22em',
                    textTransform: 'uppercase',
                    color: '#a3a3a3',
                  }}
                >
                  ISO 12312-2
                </p>
                <p
                  style={{
                    margin: '0.25rem 0 0 0',
                    fontSize: '0.56rem',
                    letterSpacing: '0.2em',
                    textTransform: 'uppercase',
                    color: '#737373',
                  }}
                >
                  Lote · 12·08·2026
                </p>
              </div>
            </div>

            <div>
              <h3
                style={{
                  fontFamily: 'serif',
                  fontSize: '1.4rem',
                  fontWeight: 400,
                  color: '#ffffff',
                  margin: '0 0 1.25rem 0',
                  letterSpacing: '-0.01em',
                  lineHeight: 1.25,
                }}
              >
                Cada unidad supera tres controles antes de salir de fábrica.
              </h3>
              <ul
                style={{
                  listStyle: 'none',
                  padding: 0,
                  margin: 0,
                  display: 'grid',
                  gap: '1rem',
                }}
              >
                {[
                  {
                    label: 'Control 01',
                    text: 'Verificación documental de la certificación ISO 12312-2:2015 del fabricante.',
                  },
                  {
                    label: 'Control 02',
                    text: 'Inspección óptica del polímero negro de doble cara y de la curva de transmitancia.',
                  },
                  {
                    label: 'Control 03',
                    text: 'Validación de lote con número de trazabilidad asociado al evento del 12·08·2026.',
                  },
                ].map((item) => (
                  <li
                    key={item.label}
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '100px 1fr',
                      gap: '1rem',
                      alignItems: 'baseline',
                      paddingBottom: '1rem',
                      borderBottom: '1px solid #171717',
                    }}
                  >
                    <span
                      style={{
                        fontFamily: 'sans-serif',
                        fontSize: '0.68rem',
                        letterSpacing: '0.2em',
                        textTransform: 'uppercase',
                        color: '#f59e0b',
                      }}
                    >
                      {item.label}
                    </span>
                    <span style={{ color: '#d4d4d8', fontSize: '0.95rem', lineHeight: 1.6 }}>
                      {item.text}
                    </span>
                  </li>
                ))}
              </ul>
              <p
                style={{
                  color: '#737373',
                  fontFamily: 'sans-serif',
                  fontStyle: 'italic',
                  fontSize: '0.78rem',
                  marginTop: '1.5rem',
                  marginBottom: 0,
                }}
              >
                Cualquier filtro que no muestre la marca CE acompañada de la referencia
                ISO 12312-2:2015 debe descartarse de forma inmediata.
              </p>
            </div>
          </div>
        </section>

        {/* FORMULARIO DE RESERVA · PREVENTA */}
        <section
          id="pedido"
          style={{
            maxWidth: '900px',
            margin: '5rem auto 0 auto',
            borderTop: '1px solid #262626',
            paddingTop: '3.5rem',
            paddingBottom: '2rem',
            scrollMarginTop: '2rem',
          }}
        >
          <div style={{ marginBottom: '2rem' }}>
            <p style={sectionEyebrow}>Formulario de Reserva · Fase de Preventa</p>
            <h2
              className="h2-section"
              style={{
                fontWeight: 400,
                color: '#ffffff',
                margin: 0,
                letterSpacing: '-0.01em',
                lineHeight: 1.2,
              }}
            >
              Reserva tus gafas para el eclipse
            </h2>
            <p
              style={{
                color: '#a3a3a3',
                fontSize: '1rem',
                marginTop: '0.75rem',
                marginBottom: 0,
                maxWidth: '640px',
              }}
            >
              Rellena tus datos para asegurar tus unidades en preventa. Te enviaremos las gafas en
              cuanto finalice la producción, con la documentación de certificación incluida. El IVA
              del 21 % se aplica automáticamente al subtotal.
            </p>
          </div>
          <DossierRequestForm />
        </section>
      </main>

      {/* FOOTER · Contacto + enlaces legales */}
      <footer
        style={{
          backgroundColor: '#050505',
          borderTop: '1px solid #262626',
          color: '#a3a3a3',
          fontFamily: 'sans-serif',
          padding: '3rem 2rem 2.5rem',
        }}
      >
        <div
          style={{
            maxWidth: '900px',
            margin: '0 auto',
            display: 'flex',
            flexDirection: 'column',
            gap: '1.75rem',
            alignItems: 'center',
            textAlign: 'center',
          }}
        >
          <p
            style={{
              fontSize: '0.85rem',
              color: '#a3a3a3',
              margin: 0,
              letterSpacing: '0.02em',
            }}
          >
            Si tienes alguna duda, puedes consultar con nuestro correo:{' '}
            <a
              href="mailto:info@endracompany.com"
              style={{ color: '#ffffff', textDecoration: 'underline', fontWeight: 500 }}
            >
              info@endracompany.com
            </a>
          </p>
          <nav
            aria-label="Enlaces legales"
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '2rem',
              justifyContent: 'center',
              fontSize: '0.78rem',
              letterSpacing: '0.08em',
            }}
          >
            <a
              href="/aviso-legal"
              style={{ color: '#a3a3a3', textDecoration: 'none', borderBottom: '1px solid #262626', paddingBottom: '2px' }}
            >
              Aviso Legal
            </a>
            <a
              href="/cookies"
              style={{ color: '#a3a3a3', textDecoration: 'none', borderBottom: '1px solid #262626', paddingBottom: '2px' }}
            >
              Cookies
            </a>
            <a
              href="/privacidad"
              style={{ color: '#a3a3a3', textDecoration: 'none', borderBottom: '1px solid #262626', paddingBottom: '2px' }}
            >
              Política de Privacidad
            </a>
          </nav>
          <p
            style={{
              fontSize: '0.72rem',
              color: '#525252',
              margin: 0,
              letterSpacing: '0.04em',
            }}
          >
            © {new Date().getFullYear()} Asociación Junior Empresa ENDRA · Todos los derechos reservados.
          </p>
        </div>
      </footer>
    </>
  );
}
