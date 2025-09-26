import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Camera, Wrench, Building2 } from 'lucide-react';

const InfrastructureSection: React.FC = () => {
  const features = [
    {
      icon: Building2,
      title: '20,000 m²',
      description: 'Patio de maniobras completamente equipado'
    },
    {
      icon: Shield,
      title: 'Seguridad 24/7',
      description: 'Vigilancia continua las 24 horas del día'
    },
    {
      icon: Camera,
      title: 'Videovigilancia',
      description: 'Cámaras de seguridad en cada rincón'
    },
    {
      icon: Wrench,
      title: 'Taller Propio',
      description: 'Mantenimiento y reparaciones in-house'
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Infraestructura de Primera
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Contamos con instalaciones modernas y seguras para garantizar 
            el mejor servicio y cuidado de su mercancía
          </p>
          <div className="w-24 h-1 bg-orange-600 mx-auto mt-6"></div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              Instalaciones Modernas y Seguras
            </h3>
            <p className="text-lg text-gray-700 mb-8">
              Nuestras instalaciones están diseñadas para proporcionar la máxima 
              seguridad y eficiencia en el manejo de su carga. Con áreas especializadas 
              para logística y administración.
            </p>

            <div className="grid grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="text-center p-4 bg-gray-50 rounded-lg"
                >
                  <feature.icon className="h-8 w-8 text-orange-600 mx-auto mb-3" />
                  <h4 className="font-semibold text-gray-900 mb-2">{feature.title}</h4>
                  <p className="text-sm text-gray-600">{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-4"
          >
            <div className="space-y-4">
              <img
                src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
                alt="Patio de maniobras"
                className="rounded-lg shadow-lg w-full h-48 object-cover"
              />
              <img
                src="https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
                alt="Flota de camiones"
                className="rounded-lg shadow-lg w-full h-32 object-cover"
              />
            </div>
            <div className="space-y-4 pt-8">
              <img
                src="https://images.unsplash.com/photo-1543163521-1bf539c55dd2?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
                alt="Taller de mantenimiento"
                className="rounded-lg shadow-lg w-full h-32 object-cover"
              />
              <img
                src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
                alt="Área administrativa"
                className="rounded-lg shadow-lg w-full h-48 object-cover"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default InfrastructureSection;
