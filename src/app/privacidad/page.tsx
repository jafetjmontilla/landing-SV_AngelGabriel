import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import Link from "next/link";

export default function Privacidad() {
  return (
    <main className="min-h-screen bg-gray-50">
      <Header />
      
      <section className="py-16">
        <div className="container mx-auto px-4 max-w-4xl">
          {/* Breadcrumb */}
          <div className="mb-8">
            <Link href="/" className="text-blue-900 hover:underline">
              Inicio
            </Link>
            <span className="mx-2 text-gray-500">/</span>
            <span className="text-gray-700">Política de Privacidad</span>
          </div>

          {/* Título */}
          <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
            <h1 className="text-4xl font-bold text-gray-800 mb-4">
              Política de Privacidad
            </h1>
            <p className="text-gray-600">
              Última actualización: Diciembre 2025
            </p>
          </div>

          {/* Contenido */}
          <div className="bg-white rounded-lg shadow-lg p-8 space-y-8">
            <section>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">
                1. Introducción
              </h2>
              <p className="text-gray-700 leading-relaxed">
                En Servicios Generales Angel Gabriel, respetamos tu privacidad y nos comprometemos 
                a proteger tus datos personales. Esta política de privacidad explica cómo recopilamos, 
                usamos y protegemos tu información personal cuando utilizas nuestros servicios.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">
                2. Información que Recopilamos
              </h2>
              <p className="text-gray-700 leading-relaxed mb-3">
                Podemos recopilar la siguiente información personal:
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-2">
                <li>Nombre completo</li>
                <li>Dirección de correo electrónico</li>
                <li>Número de teléfono</li>
                <li>Dirección física del servicio a prestar</li>
                <li>Detalles del servicio solicitado</li>
                <li>Información de pago (solo para procesamiento de transacciones)</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">
                3. Cómo Utilizamos tu Información
              </h2>
              <p className="text-gray-700 leading-relaxed mb-3">
                Utilizamos tu información personal para:
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-2">
                <li>Proporcionar y gestionar los servicios solicitados</li>
                <li>Procesar pagos y mantener registros de transacciones</li>
                <li>Comunicarnos contigo sobre tu servicio</li>
                <li>Enviar presupuestos y confirmaciones de citas</li>
                <li>Mejorar la calidad de nuestros servicios</li>
                <li>Cumplir con obligaciones legales y fiscales</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">
                4. Compartir Información
              </h2>
              <p className="text-gray-700 leading-relaxed mb-3">
                No vendemos, alquilamos ni compartimos tu información personal con terceros, excepto en los siguientes casos:
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-2">
                <li>Cuando sea necesario para proporcionar el servicio solicitado</li>
                <li>Con proveedores de servicios de pago (procesamiento de transacciones)</li>
                <li>Cuando lo requiera la ley o autoridades competentes</li>
                <li>Con tu consentimiento explícito</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">
                5. Seguridad de los Datos
              </h2>
              <p className="text-gray-700 leading-relaxed">
                Implementamos medidas de seguridad apropiadas para proteger tu información personal 
                contra acceso no autorizado, alteración, divulgación o destrucción. Sin embargo, 
                ningún método de transmisión por Internet o almacenamiento electrónico es 100% seguro.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">
                6. Retención de Datos
              </h2>
              <p className="text-gray-700 leading-relaxed">
                Conservamos tu información personal solo durante el tiempo necesario para cumplir 
                con los propósitos descritos en esta política, a menos que la ley requiera o permita 
                un período de retención más largo (por ejemplo, para fines fiscales o legales).
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">
                7. Tus Derechos
              </h2>
              <p className="text-gray-700 leading-relaxed mb-3">
                Tienes derecho a:
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-2">
                <li>Acceder a tu información personal que mantenemos</li>
                <li>Solicitar la corrección de datos inexactos</li>
                <li>Solicitar la eliminación de tus datos personales</li>
                <li>Oponerte al procesamiento de tus datos</li>
                <li>Solicitar la restricción del procesamiento</li>
                <li>Retirar tu consentimiento en cualquier momento</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">
                8. Cookies y Tecnologías Similares
              </h2>
              <p className="text-gray-700 leading-relaxed">
                Nuestro sitio web puede utilizar cookies y tecnologías similares para mejorar tu 
                experiencia de navegación. Puedes configurar tu navegador para rechazar cookies, 
                aunque esto puede afectar la funcionalidad del sitio.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">
                9. Enlaces a Sitios de Terceros
              </h2>
              <p className="text-gray-700 leading-relaxed">
                Nuestro sitio web puede contener enlaces a sitios de terceros. No somos responsables 
                de las prácticas de privacidad de estos sitios. Te recomendamos leer sus políticas 
                de privacidad.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">
                10. Menores de Edad
              </h2>
              <p className="text-gray-700 leading-relaxed">
                Nuestros servicios no están dirigidos a menores de 18 años. No recopilamos 
                intencionalmente información de menores de edad.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">
                11. Cambios a esta Política
              </h2>
              <p className="text-gray-700 leading-relaxed">
                Podemos actualizar esta política de privacidad periódicamente. Te notificaremos 
                sobre cambios significativos publicando la nueva política en nuestro sitio web 
                con una fecha de actualización revisada.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">
                12. Contacto
              </h2>
              <p className="text-gray-700 leading-relaxed mb-3">
                Si tienes preguntas sobre esta política de privacidad o sobre cómo manejamos tus 
                datos personales, contáctanos:
              </p>
              <div className="bg-blue-50 p-4 rounded-lg">
                <p className="text-gray-700"><strong>Servicios Generales Angel Gabriel</strong></p>
                <p className="text-gray-700"><strong>Dirección:</strong> Barrio Sur America, Calle 148 con Nº 52-10, Maracaibo, Estado Zulia</p>
                <p className="text-gray-700"><strong>Teléfono:</strong> +58 424 615 8537</p>
                <p className="text-gray-700"><strong>WhatsApp:</strong> +58 424 615 8537</p>
              </div>
            </section>

            <section>
              <div className="bg-green-50 border-l-4 border-green-600 p-4 rounded-r-lg">
                <p className="text-green-800 font-semibold">
                  Al utilizar nuestros servicios, aceptas esta política de privacidad y el procesamiento 
                  de tu información personal como se describe aquí.
                </p>
              </div>
            </section>
          </div>

          {/* CTA */}
          <div className="mt-8 text-center">
            <Link
              href="/"
              className="inline-block bg-blue-900 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-800 transition"
            >
              Volver al Inicio
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}


