export const Hero = () => {
  return (
    <section className="bg-gradient-to-r from-blue-900 via-blue-800 to-blue-900 text-white py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Servicios Generales Angel Gabriel
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-blue-100">
            Tu solución profesional en mantenimiento doméstico
          </p>
          <p className="text-lg mb-10 text-blue-200">
            Ofrecemos servicios de calidad para el hogar con atención personalizada,
            experiencia y compromiso. Tu tranquilidad es nuestra prioridad.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#contacto"
              className="bg-white text-blue-900 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition shadow-lg"
            >
              Solicitar Servicio
            </a>
            <a
              href="#servicios"
              className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-900 transition"
            >
              Ver Servicios
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};


