// src/app/cookies/page.tsx
import type { Metadata } from 'next';
import LegalShell, { legalStyles as S } from '../components/LegalShell';

export const metadata: Metadata = {
  title: 'Política de Cookies — ENDRA',
  description:
    'Información sobre el uso de cookies en el sitio web de la Asociación Junior Empresa ENDRA.',
};

export const dynamic = 'force-static';

export default function CookiesPage() {
  return (
    <LegalShell eyebrow="Información Legal · 02" title="Política de Cookies">
      <section style={S.section}>
        <p style={S.paragraph}>
          Esta política se refiere al uso de cookies en el sitio web de la preventa solidaria de
          gafas para el Eclipse Total del 12 de agosto, operado por la Asociación Junior Empresa
          ENDRA en colaboración con ASPANION. La primera vez que accedes verás un banner inferior
          desde el que puedes <strong style={S.strong}>aceptar</strong> o{' '}
          <strong style={S.strong}>rechazar</strong> el uso de cookies no necesarias; tu decisión
          se guarda localmente en tu navegador y puedes revocarla en cualquier momento borrando
          el almacenamiento del sitio.
        </p>

        <h3 style={S.h3}>1. ¿Qué son las cookies?</h3>
        <p style={S.paragraph}>
          Las cookies son pequeños archivos de texto que se almacenan en tu dispositivo
          (ordenador, tablet, smartphone) cuando visitas un sitio web. Ayudan a que los sitios
          funcionen correctamente y pueden guardar información limitada como preferencias y
          ajustes. Algunas cookies las establece el propio sitio web que visitas (cookies
          propias). Otras pueden ser establecidas por servicios integrados en el sitio (cookies
          de terceros).
        </p>

        <h3 style={S.h3}>2. Cómo usamos las cookies</h3>
        <p style={S.paragraph}>
          Usamos cookies principalmente para garantizar la funcionalidad del sitio y para
          entender, a nivel general, cómo los visitantes utilizan la web. No usamos cookies para
          publicidad comportamental y no vendemos datos derivados de cookies a terceros.
        </p>
        <ul style={S.list}>
          <li>Recordar preferencias del usuario (p. ej., el idioma seleccionado).</li>
          <li>Seguridad básica y gestión del tráfico.</li>
          <li>
            Analítica agregada para comprender fuentes de tráfico y mejorar contenido y
            rendimiento.
          </li>
        </ul>

        <h3 style={S.h3}>3. Tipos de cookies que utilizamos</h3>
        <p style={S.paragraph}>
          Los tipos de cookies utilizados en este sitio web pueden incluir las siguientes
          categorías:
        </p>
        <ul style={S.list}>
          <li>
            <strong style={S.strong}>Cookies estrictamente necesarias:</strong> requeridas para
            la funcionalidad básica del sitio, la seguridad y la gestión de red.
          </li>
          <li>
            <strong style={S.strong}>Cookies de rendimiento/analítica:</strong> nos ayudan a
            medir y mejorar el sitio (normalmente mediante información agregada y/o anonimizada).
          </li>
        </ul>

        <h3 style={S.h3}>4. Gestión de cookies</h3>
        <p style={S.paragraph}>
          Puedes gestionar o eliminar cookies en cualquier momento desde la configuración de tu
          navegador. La mayoría de los navegadores permiten bloquear cookies, eliminar cookies
          existentes o recibir un aviso antes de almacenar una cookie. Ten en cuenta que
          deshabilitar determinadas cookies puede afectar a la funcionalidad del sitio (por
          ejemplo, funciones de preferencias como la selección de idioma).
        </p>

        <h3 style={S.h3}>5. Contacto</h3>
        <p style={S.paragraph}>
          Si tienes preguntas sobre esta Política de Cookies o sobre nuestro uso de cookies,
          escríbenos a{' '}
          <a href="mailto:info@endracompany.com" style={S.mailto}>
            info@endracompany.com
          </a>
          .
        </p>
      </section>
    </LegalShell>
  );
}
