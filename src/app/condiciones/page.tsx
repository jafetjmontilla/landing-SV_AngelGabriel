import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import Link from "next/link";

export default function Condiciones() {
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
            <span className="text-gray-700">Condiciones Generales</span>
          </div>

          {/* Título */}
          <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
            <h1 className="text-4xl font-bold text-gray-800 mb-4">
              Condiciones Generales de Servicio
            </h1>
            <p className="text-gray-600">
              Última actualización: Diciembre 2025
            </p>
          </div>

          {/* Contenido */}
          <div className="bg-white rounded-lg shadow-lg p-8 space-y-8">
            <section>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">
                1. Alcance de los Servicios
              </h2>
              <p className="text-gray-700 leading-relaxed mb-3">
                Servicios Generales Angel Gabriel se compromete a prestar servicios de mantenimiento 
                doméstico con la máxima calidad y profesionalismo. Nuestros servicios incluyen, pero no 
                se limitan a: plomería, electricidad, pintura, carpintería, albañilería, aire acondicionado, 
                jardinería y limpieza profunda.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">
                2. Presupuestos y Cotizaciones
              </h2>
              <ul className="list-disc list-inside text-gray-700 space-y-2">
                <li>Todos los presupuestos son gratuitos y sin compromiso</li>
                <li>Los precios indicados pueden variar según la evaluación técnica del trabajo</li>
                <li>Los presupuestos tienen validez de 15 días desde su emisión</li>
                <li>Los materiales no están incluidos salvo especificación contraria</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">
                3. Formas de Pago
              </h2>
              <ul className="list-disc list-inside text-gray-700 space-y-2">
                <li>Aceptamos efectivo, transferencias bancarias y pago móvil</li>
                <li>Para trabajos mayores a $200, se requiere anticipo del 50%</li>
                <li>El saldo restante debe pagarse al finalizar el trabajo</li>
                <li>Emitimos factura o recibo por cada servicio prestado</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">
                4. Garantías
              </h2>
              <p className="text-gray-700 leading-relaxed mb-3">
                Ofrecemos garantía de 30 días en la mano de obra de todos nuestros servicios. 
                La garantía no cubre:
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-2">
                <li>Daños causados por uso inadecuado o negligencia</li>
                <li>Modificaciones realizadas por terceros después de nuestro servicio</li>
                <li>Desgaste natural de materiales</li>
                <li>Daños por eventos fuera de nuestro control (desastres naturales, etc.)</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">
                5. Programación y Cancelaciones
              </h2>
              <ul className="list-disc list-inside text-gray-700 space-y-2">
                <li>Las citas deben programarse con al menos 24 horas de anticipación</li>
                <li>Cancelaciones deben notificarse con 12 horas de anticipación</li>
                <li>Nos comprometemos a respetar los horarios acordados</li>
                <li>En caso de retraso, notificaremos al cliente de inmediato</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">
                6. Responsabilidades del Cliente
              </h2>
              <ul className="list-disc list-inside text-gray-700 space-y-2">
                <li>Proporcionar acceso seguro al área de trabajo</li>
                <li>Informar sobre problemas estructurales o de seguridad existentes</li>
                <li>Mantener mascotas alejadas del área de trabajo</li>
                <li>Proporcionar conexiones eléctricas y de agua si son necesarias</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">
                7. Limitación de Responsabilidad
              </h2>
              <p className="text-gray-700 leading-relaxed">
                Servicios Generales Angel Gabriel no se hace responsable por:
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-2 mt-3">
                <li>Objetos de valor no declarados en el área de trabajo</li>
                <li>Problemas preexistentes no detectados durante la evaluación inicial</li>
                <li>Daños causados por materiales proporcionados por el cliente</li>
                <li>Trabajos realizados sin previa autorización por escrito</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">
                8. Modificación de Términos
              </h2>
              <p className="text-gray-700 leading-relaxed">
                Nos reservamos el derecho de modificar estas condiciones generales en cualquier momento. 
                Los cambios serán efectivos inmediatamente después de su publicación en nuestro sitio web. 
                Es responsabilidad del cliente revisar periódicamente estas condiciones.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">
                9. Contacto
              </h2>
              <p className="text-gray-700 leading-relaxed mb-3">
                Para cualquier consulta sobre estas condiciones, puede contactarnos:
              </p>
              <div className="bg-blue-50 p-4 rounded-lg">
                <p className="text-gray-700"><strong>Dirección:</strong> Barrio Sur America, Calle 148 con Nº 52-10, Maracaibo, Estado Zulia</p>
                <p className="text-gray-700"><strong>Teléfono:</strong> +58 424 615 8537</p>
                <p className="text-gray-700"><strong>WhatsApp:</strong> +58 424 615 8537</p>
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


