import React from 'react';
import { motion } from 'framer-motion';
import { Truck, Shield, Container, Package } from 'lucide-react';

const ServicesSection: React.FC = () => {
  const services = [
    {
      icon: Truck,
      title: 'Tractocamiones',
      description: 'Unidades en modalidad SENCILLO (1 plataforma) y FULL (doble articulados)',
      features: ['Modalidad Sencillo', 'Modalidad Full', 'Mantenimiento Preventivo']
    },
    {
      icon: Shield,
      title: 'Equipos Especializados',
      description: 'Carga de rollo de lámina con cadenas, matracas y estacas',
      features: ['Cadenas y Matracas', 'Estacas Especiales', 'Protección de Carga']
    },
    {
      icon: Container,
      title: 'Contenedores',
      description: 'Transporte seguro con seguros portacontenedor especializados',
      features: ['Seguros Portacontenedor', 'Carga Segura', 'Transporte Especializado']
    },
    {
      icon: Package,
      title: 'Protección Completa',
      description: 'Protección contra lluvia con lonas, lazos, bandas y hules',
      features: ['Lonas Impermeables', 'Sistemas de Amarre', 'Protección Total']
    }
  ];

  return (
    <section id="servicios" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Nuestros Servicios
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Ofrecemos soluciones integrales de transporte terrestre de carga general 
            con equipos especializados para cada tipo de mercancía
          </p>
          <div className="w-24 h-1 bg-orange-600 mx-auto mt-6"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-orange-100 rounded-full mb-6">
                  <service.icon className="h-8 w-8 text-orange-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  {service.title}
                </h3>
                <p className="text-gray-600 mb-6">
                  {service.description}
                </p>
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="text-sm text-gray-500 flex items-center">
                      <div className="w-2 h-2 bg-orange-400 rounded-full mr-2"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-16 bg-orange-600 rounded-2xl p-8 text-center text-white"
        >
          <h3 className="text-2xl font-bold mb-4">
            Transporte de Cualquier Material
          </h3>
          <p className="text-lg mb-6">
            Manejamos todo tipo de materiales: piso, maíz, sal, productos siderúrgicos, 
            agroindustriales y de construcción
          </p>
          <button
            onClick={() => document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-white text-orange-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-300"
          >
            Solicitar Cotización
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesSection;
