export const Services = () => {
  const services = [
    {
      title: "Plomería",
      description: "Reparación e instalación de tuberías, grifos, sanitarios y sistemas de agua. Solución de fugas y mantenimiento preventivo.",
      icon: "🔧",
      image: "https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?w=400&h=300&fit=crop"
    },
    {
      title: "Electricidad",
      description: "Instalaciones eléctricas, reparación de fallas, cambio de tomacorrientes, interruptores y mantenimiento de sistemas eléctricos.",
      icon: "⚡",
      image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=400&h=300&fit=crop"
    },
    {
      title: "Pintura",
      description: "Pintura interior y exterior, impermeabilización, acabados profesionales y renovación de espacios.",
      icon: "🎨",
      image: "https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=400&h=300&fit=crop"
    },
    {
      title: "Carpintería",
      description: "Reparación y fabricación de muebles, puertas, ventanas y estructuras de madera. Instalación de closets y estanterías.",
      icon: "🪚",
      image: "https://images.unsplash.com/photo-1504148455328-c376907d081c?w=400&h=300&fit=crop"
    },
    {
      title: "Albañilería",
      description: "Construcción y reparación de paredes, pisos, techos. Colocación de cerámica, porcelanato y acabados.",
      icon: "🧱",
      image: "https://images.unsplash.com/photo-1581094271901-8022df4466f9?w=400&h=300&fit=crop"
    },
    {
      title: "Aire Acondicionado",
      description: "Instalación, reparación y mantenimiento de sistemas de aire acondicionado. Limpieza y recarga de gas.",
      icon: "❄️",
      image: "https://images.unsplash.com/photo-1631545805344-d0e5a4487d1c?w=400&h=300&fit=crop"
    },
    {
      title: "Jardinería",
      description: "Mantenimiento de jardines, poda de árboles, diseño de espacios verdes y cuidado de plantas.",
      icon: "🌿",
      image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&h=300&fit=crop"
    },
    {
      title: "Limpieza Profunda",
      description: "Servicios de limpieza profunda, desinfección, mantenimiento general y limpieza post-construcción.",
      icon: "✨",
      image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=400&h=300&fit=crop"
    }
  ];

  return (
    <section id="servicios" className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">
            Nuestros Servicios
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Ofrecemos una amplia gama de servicios profesionales para el mantenimiento
            y mejora de tu hogar
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition duration-300 transform hover:-translate-y-1"
            >
              <div className="relative h-48 bg-gray-200 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 right-4 bg-white rounded-full w-12 h-12 flex items-center justify-center text-2xl shadow-lg">
                  {service.icon}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};


