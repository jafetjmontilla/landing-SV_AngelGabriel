import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import Link from "next/link";

export default function Tarifas() {
  const servicios = [
    {
      categoria: "Plomería",
      items: [
        { servicio: "Reparación de grifos y llaves", precio: "Desde $15" },
        { servicio: "Destape de tuberías", precio: "Desde $25" },
        { servicio: "Instalación de sanitarios", precio: "Desde $40" },
        { servicio: "Reparación de fugas", precio: "Desde $20" },
        { servicio: "Instalación de lavamanos", precio: "Desde $35" }
      ]
    },
    {
      categoria: "Electricidad",
      items: [
        { servicio: "Cambio de tomacorrientes", precio: "Desde $10" },
        { servicio: "Instalación de lámparas", precio: "Desde $15" },
        { servicio: "Reparación de breakers", precio: "Desde $30" },
        { servicio: "Instalación eléctrica básica", precio: "Desde $50" },
        { servicio: "Revisión de sistema eléctrico", precio: "Desde $40" }
      ]
    },
    {
      categoria: "Pintura",
      items: [
        { servicio: "Pintura de habitación (hasta 15m²)", precio: "Desde $80" },
        { servicio: "Pintura exterior por m²", precio: "Desde $8/m²" },
        { servicio: "Resane y preparación", precio: "Desde $30" },
        { servicio: "Impermeabilización", precio: "Desde $60" }
      ]
    },
    {
      categoria: "Carpintería",
      items: [
        { servicio: "Reparación de puertas", precio: "Desde $25" },
        { servicio: "Instalación de closets", precio: "Desde $100" },
        { servicio: "Fabricación de estanterías", precio: "Desde $80" },
        { servicio: "Reparación de muebles", precio: "Desde $30" }
      ]
    },
    {
      categoria: "Aire Acondicionado",
      items: [
        { servicio: "Mantenimiento preventivo", precio: "Desde $35" },
        { servicio: "Instalación de split", precio: "Desde $120" },
        { servicio: "Recarga de gas", precio: "Desde $60" },
        { servicio: "Reparación general", precio: "Desde $45" }
      ]
    },
    {
      categoria: "Otros Servicios",
      items: [
        { servicio: "Limpieza profunda (hasta 100m²)", precio: "Desde $60" },
        { servicio: "Jardinería y poda", precio: "Desde $40" },
        { servicio: "Albañilería general", precio: "Consultar" },
        { servicio: "Colocación de cerámica por m²", precio: "Desde $12/m²" }
      ]
    }
  ];

  return (
    <main className="min-h-screen bg-gray-50">
      <Header />
      
      <section className="py-16">
        <div className="container mx-auto px-4">
          {/* Breadcrumb */}
          <div className="mb-8">
            <Link href="/" className="text-blue-900 hover:underline">
              Inicio
            </Link>
            <span className="mx-2 text-gray-500">/</span>
            <span className="text-gray-700">Tarifas</span>
          </div>

          {/* Título */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-800 mb-4">
              Tarifas de Servicios
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Precios transparentes y competitivos. Los costos finales pueden variar según 
              la complejidad del trabajo, materiales necesarios y ubicación.
            </p>
          </div>

          {/* Notas Importantes */}
          <div className="bg-blue-50 border-l-4 border-blue-900 p-6 mb-12 rounded-r-lg">
            <h3 className="font-bold text-lg text-blue-900 mb-3">
              ⚠️ Información Importante
            </h3>
            <ul className="space-y-2 text-gray-700">
              <li>• Los precios indicados son aproximados y están sujetos a evaluación previa</li>
              <li>• Los materiales no están incluidos en las tarifas de mano de obra</li>
              <li>• Para servicios complejos, realizamos una visita de evaluación gratuita</li>
              <li>• Ofrecemos garantía en todos nuestros trabajos</li>
              <li>• Descuentos disponibles para proyectos grandes o servicios múltiples</li>
            </ul>
          </div>

          {/* Tarifas por Categoría */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            {servicios.map((categoria, index) => (
              <div 
                key={index}
                className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition"
              >
                <div className="bg-blue-900 text-white p-4">
                  <h2 className="text-2xl font-bold">{categoria.categoria}</h2>
                </div>
                <div className="p-6">
                  <div className="space-y-4">
                    {categoria.items.map((item, idx) => (
                      <div 
                        key={idx}
                        className="flex justify-between items-center pb-4 border-b border-gray-200 last:border-0"
                      >
                        <span className="text-gray-700 font-medium">
                          {item.servicio}
                        </span>
                        <span className="text-blue-900 font-bold whitespace-nowrap ml-4">
                          {item.precio}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Llamada a la Acción */}
          <div className="bg-gradient-to-r from-blue-900 to-blue-800 text-white rounded-lg p-8 text-center">
            <h2 className="text-3xl font-bold mb-4">
              ¿Necesitas un presupuesto personalizado?
            </h2>
            <p className="text-xl mb-6 text-blue-100">
              Contáctanos para recibir una cotización detallada sin compromiso
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://wa.me/584246158537"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-green-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-700 transition inline-flex items-center justify-center"
              >
                <svg className="w-6 h-6 mr-2" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                WhatsApp
              </a>
              <Link
                href="/#contacto"
                className="bg-white text-blue-900 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition"
              >
                Formulario de Contacto
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}


