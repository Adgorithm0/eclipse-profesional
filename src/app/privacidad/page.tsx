// src/app/privacidad/page.tsx
import type { Metadata } from 'next';
import LegalShell, { legalStyles as S } from '../components/LegalShell';

export const metadata: Metadata = {
  title: 'Política de Privacidad — ENDRA',
  description:
    'Política de privacidad y tratamiento de datos personales de la Asociación Junior Empresa ENDRA.',
};

export const dynamic = 'force-static';

export default function PrivacidadPage() {
  return (
    <LegalShell eyebrow="Información Legal · 03" title="Política de Privacidad">
      <section style={S.section}>
        <p style={S.paragraph}>
          Esta Política de Privacidad regula el tratamiento de los datos personales recogidos a
          través del sitio web de preventa solidaria de gafas para el Eclipse Total del 12 de
          agosto, operado por la Asociación Junior Empresa ENDRA en colaboración con ASPANION.
        </p>

        <h3 style={S.h3}>Datos recogidos a través del formulario de reserva</h3>
        <p style={S.paragraph}>
          Cuando completas el formulario de reserva en este sitio, tratamos los siguientes datos:
        </p>
        <ul style={S.list}>
          <li>Nombre y apellidos.</li>
          <li>Correo electrónico y, opcionalmente, teléfono de contacto.</li>
          <li>
            Dirección postal completa de envío (calle, ciudad, código postal y provincia).
          </li>
          <li>Número de unidades reservadas y, en su caso, código de cupón aplicado.</li>
          <li>Comentarios adicionales que decidas incluir.</li>
        </ul>
        <p style={S.paragraph}>
          La finalidad exclusiva de estos datos es{' '}
          <strong style={S.strong}>gestionar tu reserva en preventa</strong>, emitir la
          documentación de pago, y enviarte las gafas certificadas una vez finalizada la
          producción. No se utilizan para perfilado, ni se ceden a terceros más allá del
          transportista logístico necesario para el envío.
        </p>

        <h3 style={S.h3}>Identificación del responsable</h3>
        <p style={S.paragraph}>
          ASOCIACIÓN ESTUDIANTIL JUNIOR EMPRESA ENDRA (en adelante, ENDRA) con NIF G23967680 y
          domicilio en C. del Convent dels Carmelites, 1, La Saïdia, 46010 València, Valencia.
        </p>
        <p style={S.paragraph}>
          Contacto sobre la reserva o el sitio del eclipse:{' '}
          <a href="mailto:info@endracompany.com" style={S.mailto}>
            info@endracompany.com
          </a>
          . Contacto para el ejercicio de derechos en protección de datos:{' '}
          <a href="mailto:equipo.endra@gmail.com" style={S.mailto}>
            equipo.endra@gmail.com
          </a>
          .
        </p>

        <h3 style={S.h3}>¿Quién es el Responsable del tratamiento de sus datos?</h3>
        <p style={S.paragraph}>
          La presente política de privacidad aplica a todos los datos de carácter personal que el
          interesado aporte a ENDRA, así como a toda persona física interesada en las actividades
          y servicios que ENDRA ofrece a través de sus páginas web y a través de cualquier otro
          medio de comunicación. El objetivo de la Política de Privacidad de ENDRA es dar
          transparencia a la información de cómo tratamos sus datos personales en cumplimiento de
          la normativa vigente en protección de datos.
        </p>
        <p style={S.paragraph}>
          El interesado podrá ponerse en contacto con ENDRA a través de la información detallada
          en la identificación del responsable.
        </p>

        <h3 style={S.h3}>
          ¿Con qué finalidad tratamos sus datos personales y con qué legitimación?
        </h3>
        <p style={S.paragraph}>
          ENDRA dispone de un Registro de Actividades de Tratamiento donde se detallan cada uno
          de los siguientes tratamientos realizados como responsable de tratamiento:
        </p>
        <ul style={S.list}>
          <li>
            <strong style={S.strong}>Gestión de clientes:</strong> Tratamos sus datos para la
            prestación de servicios y facturación, bajo la base legítima de la ejecución de
            contrato.
          </li>
          <li>
            <strong style={S.strong}>Gestión de proveedores:</strong> Tratamos sus datos para la
            relación comercial y pagos, bajo la base legítima de la ejecución de contrato.
          </li>
          <li>
            <strong style={S.strong}>Atención de citas web:</strong> Tratamos sus datos para
            responder solicitudes de información, bajo la base legítima del consentimiento del
            interesado.
          </li>
          <li>
            <strong style={S.strong}>Envío de comunicaciones comerciales:</strong> Tratamos sus
            datos para publicidad y promociones, bajo la base legítima del consentimiento del
            interesado.
          </li>
        </ul>
        <p style={S.paragraph}>
          En el caso, debidamente justificado, que requiera conocer mayor detalle en cuanto al
          Registro de Actividades de Tratamiento puede dirigirse a ENDRA mediante cualquiera de
          los canales identificados.
        </p>

        <h3 style={S.h3}>¿Por cuánto tiempo conservamos sus datos personales?</h3>
        <p style={S.paragraph}>
          ENDRA conservará los datos de los afectados mientras dure su relación con la
          organización y posteriormente a la misma, se conservarán los datos acorde a lo
          dispuesto en la normativa de archivo y documentación que cada legislación aplicable
          establezca. En caso de que solicite un derecho se procederá a la supresión de sus datos
          en función al derecho que haya solicitado.
        </p>

        <h3 style={S.h3}>¿Quién tiene acceso a sus datos personales?</h3>
        <p style={S.paragraph}>
          ENDRA podrá realizar cesiones o comunicaciones de datos personales para atender sus
          obligaciones con las Administraciones Públicas en los casos que así se requiera de
          acuerdo con la legislación vigente en cada momento. En el resto de casos se solicitará
          la autorización correspondiente.
        </p>

        <h3 style={S.h3}>¿Cuáles son los derechos de los afectados?</h3>
        <p style={S.paragraph}>Le informamos de que podrá ejercer los siguientes derechos:</p>
        <ul style={S.list}>
          <li>
            Derecho de <strong style={S.strong}>acceso</strong> a sus datos personales para saber
            cuáles están siendo objeto de tratamiento.
          </li>
          <li>
            Derecho de <strong style={S.strong}>rectificación</strong> de cualquier dato personal
            inexacto.
          </li>
          <li>
            Derecho de <strong style={S.strong}>supresión</strong> de sus datos personales,
            cuando esto sea posible.
          </li>
          <li>
            Derecho a solicitar la <strong style={S.strong}>limitación del tratamiento</strong>{' '}
            de sus datos personales cuando la exactitud, la legalidad o la necesidad del
            tratamiento de los datos resulte dudosa, en cuyo caso, podremos conservar los datos
            para el ejercicio o la defensa de reclamaciones.
          </li>
          <li>
            Derecho de <strong style={S.strong}>oposición</strong> al tratamiento de sus datos
            personales, cuando la base legal que nos habilite para su tratamiento sea el interés
            legítimo. ENDRA dejará de tratar sus datos salvo que tenga un interés legítimo
            imperioso o para la formulación, el ejercicio o la defensa de reclamaciones.
          </li>
          <li>
            Derecho a la <strong style={S.strong}>portabilidad</strong> de sus datos, cuando la
            base legal que nos habilite para su tratamiento de las indicadas sea su
            consentimiento.
          </li>
        </ul>
        <p style={S.paragraph}>
          Dichos derechos podrán ser ejercitados gratuitamente por el interesado, y en su caso
          quien lo represente, mediante solicitud escrita dirigida a{' '}
          <a href="mailto:equipo.endra@gmail.com" style={S.mailto}>
            equipo.endra@gmail.com
          </a>
          .
        </p>
        <p style={S.paragraph}>
          Además de los anteriores derechos, el interesado tendrá derecho a retirar el
          consentimiento otorgado en cualquier momento sin que dicha retirada de consentimiento
          afecte a la licitud del tratamiento anterior a la retirada del mismo. ENDRA podrá
          continuar tratando los datos del interesado en la medida en que la ley aplicable lo
          permita.
        </p>
        <p style={S.paragraph}>
          ENDRA recuerda al interesado que tiene derecho a presentar una reclamación ante la
          Autoridad de Control competente del país en el que se encuentra.
        </p>

        <h3 style={S.h3}>Baja en el servicio del envío de comunicaciones comerciales</h3>
        <p style={S.paragraph}>
          El interesado tiene derecho a revocar en cualquier momento el consentimiento prestado
          para el envío de comunicaciones comerciales con la simple notificación a ENDRA por la
          cual informa que no desea seguir recibiendo comunicaciones comerciales. Para ello, el
          interesado podrá pinchar en el enlace incluido en cada comunicación cancelando el envío
          de comunicaciones comerciales electrónicas o bien revocar su consentimiento mediante
          comunicado a{' '}
          <a href="mailto:equipo.endra@gmail.com" style={S.mailto}>
            equipo.endra@gmail.com
          </a>
          .
        </p>

        <h3 style={S.h3}>¿Qué medidas de seguridad tenemos implementadas?</h3>
        <p style={S.paragraph}>
          ENDRA se compromete al cumplimiento de su obligación de secreto de los datos de
          carácter personal y de su deber de guardarlos, y adoptará las medidas necesarias para
          evitar su alteración, pérdida, tratamiento o acceso no autorizado, de acuerdo con lo
          establecido por normativa aplicable.
        </p>
        <p style={S.paragraph}>
          ENDRA tiene implantadas las medidas de seguridad de índole técnica y organizativas
          necesarias para garantizar la seguridad de sus datos de carácter personal y evitar su
          alteración, pérdida y tratamiento y/o acceso no autorizado, habida cuenta del estado de
          la tecnología, la naturaleza de los datos almacenados y los riesgos a que están
          expuestos, ya provengan de la acción humana o del medio físico o natural, de acuerdo a
          lo establecido por la normativa aplicable.
        </p>

        <h3 style={S.h3}>Links</h3>
        <p style={S.paragraph}>
          La página web de ENDRA puede incluir hipervínculos a otros sitios que no son operados o
          controlados por ENDRA. Por ello, ENDRA no garantiza, ni se hace responsable de la
          licitud, fiabilidad, utilidad, veracidad y actualidad de los contenidos de tales sitios
          web o de sus prácticas de privacidad. Por favor antes de proporcionar su información
          personal a estos sitios web ajenos a ENDRA tenga en cuenta que su cumplimiento en
          materia de protección de datos puede diferir del nuestro.
        </p>

        <h3 style={S.h3}>Modificación de la Política de Privacidad</h3>
        <p style={S.paragraph}>
          ENDRA podrá modificar su Política de Privacidad de acuerdo con la legislación aplicable
          en cada momento. En todo caso, cualquier modificación de la Política de Privacidad le
          será debidamente notificada al Afectado para que quede informado de los cambios
          realizados en el tratamiento de sus datos personales y, en caso de que la normativa
          aplicable así lo exija, el Afectado pueda otorgar su consentimiento.
        </p>
        <p style={{ ...S.paragraph, color: '#737373', fontStyle: 'italic', fontSize: '0.85rem' }}>
          Última actualización de la Política de Privacidad de ENDRA: 27/03/2026.
        </p>
      </section>
    </LegalShell>
  );
}
