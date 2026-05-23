// src/app/aviso-legal/page.tsx
import type { Metadata } from 'next';
import LegalShell, { legalStyles as S } from '../components/LegalShell';

export const metadata: Metadata = {
  title: 'Aviso Legal — ENDRA',
  description:
    'Datos identificativos del titular del sitio en cumplimiento del artículo 10 de la Ley 34/2002.',
};

export const dynamic = 'force-static';

export default function AvisoLegalPage() {
  return (
    <LegalShell eyebrow="Información Legal · 01" title="Aviso Legal">
      <section style={S.section}>
        <p style={S.eyebrow}>Aviso Legal</p>
        <h2 style={S.h2}>Datos del titular</h2>
        <p style={S.paragraph}>
          Este sitio web es la plataforma de <strong style={S.strong}>preventa solidaria de gafas
          certificadas ISO 12312-2:2015</strong> con motivo del Eclipse Total de Sol del 12 de
          agosto, operada por la Asociación Junior Empresa ENDRA en colaboración oficial con
          ASPANION (Asociación de lucha contra el cáncer infantil). Su finalidad es canalizar las
          reservas de las gafas y destinar el 15 % de los beneficios netos a ASPANION.
        </p>
        <p style={S.paragraph}>
          En cumplimiento del artículo 10 de la Ley 34 de 2002 (11 de junio), de servicios de la
          sociedad de la información y Comercio Electrónico, el titular expone sus datos
          identificativos.
        </p>
        <dl style={S.dl}>
          <dt style={S.dt}>Titular</dt>
          <dd style={{ margin: 0 }}>Asociación Junior Empresa Endra</dd>
          <dt style={S.dt}>NIF</dt>
          <dd style={{ margin: 0 }}>G23967680</dd>
          <dt style={S.dt}>Domicilio</dt>
          <dd style={{ margin: 0 }}>Calle Convento Carmelitas 1, 46020 (Valencia)</dd>
          <dt style={S.dt}>Correo electrónico</dt>
          <dd style={{ margin: 0 }}>
            <a href="mailto:equipo.endra@gmail.com" style={S.mailto}>
              equipo.endra@gmail.com
            </a>
          </dd>
          <dt style={S.dt}>Web institucional</dt>
          <dd style={{ margin: 0 }}>
            <a
              href="https://endracompany.com"
              target="_blank"
              rel="noopener noreferrer"
              style={S.mailto}
            >
              https://endracompany.com
            </a>
          </dd>
        </dl>

        <h3 style={S.h3}>Contacto para dudas sobre el sitio del eclipse</h3>
        <p style={S.paragraph}>
          Para cuestiones relativas a la reserva de gafas, envíos o cualquier duda sobre la
          plataforma puedes escribirnos a{' '}
          <a href="mailto:info@endracompany.com" style={S.mailto}>
            info@endracompany.com
          </a>
          . Para el ejercicio de derechos en materia de protección de datos se mantiene la
          dirección{' '}
          <a href="mailto:equipo.endra@gmail.com" style={S.mailto}>
            equipo.endra@gmail.com
          </a>{' '}
          conforme a la Política de Privacidad.
        </p>

        <h3 style={S.h3}>Condiciones de uso del sitio</h3>
        <p style={S.paragraph}>
          El usuario se compromete a utilizar el sitio y sus contenidos conforme a la ley, a la
          buena fe, a las presentes condiciones y a las instrucciones que pudieran ser dadas por
          el titular. Queda expresamente prohibido el uso del sitio con fines fraudulentos, así
          como la realización de actividades que pudieran dañar la imagen, intereses o derechos
          del titular o de terceros, perjudicar el funcionamiento del sitio, o introducir virus
          o cualquier otro elemento informático susceptible de causar daño.
        </p>
        <p style={S.paragraph}>
          Todos los textos, imágenes y demás contenidos del sitio son titularidad de ENDRA o se
          publican con autorización de sus respectivos titulares; queda prohibida su reproducción
          total o parcial sin consentimiento expreso.
        </p>
      </section>
    </LegalShell>
  );
}
