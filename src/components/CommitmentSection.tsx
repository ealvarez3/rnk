import React from 'react';
import { motion } from 'framer-motion';
import { Scale, Shield, Heart } from 'lucide-react';

const CommitmentSection: React.FC = () => {
  const commitments = [
    {
      icon: Scale,
      title: 'Leyes Mexicanas',
      description: 'Cumplimiento estricto de todas las normativas impuestas por la SCT',
      color: 'bg-orange-100 text-orange-600'
    },
    {
      icon: Shield,
      title: 'Seguridad',
      description: 'Servicio de monitoreo 24/7 con opción de cuentas espejo para rastreo en tiempo real',
      color: 'bg-orange-100 text-orange-600'
    },
    {
      icon: Heart,
      title: 'Salud y Seguridad',
      description: 'Antidoping y pruebas constantes a los operadores para garantizar la seguridad',
      color: 'bg-orange-100 text-orange-600'
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Compromiso y Cumplimiento
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Nuestro compromiso va más allá del transporte. Cumplimos con todas las 
            regulaciones y mantenemos los más altos estándares de seguridad
          </p>
          <div className="w-24 h-1 bg-orange-600 mx-auto mt-6"></div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            {commitments.map((commitment, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="flex items-start space-x-4 p-6 bg-white rounded-xl shadow-lg"
              >
                <div className={`p-3 rounded-lg ${commitment.color}`}>
                  <commitment.icon className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {commitment.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {commitment.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <img
              src="https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
              alt="Camión con contenedores"
              className="rounded-2xl shadow-2xl w-full h-96 object-cover"
            />
            <div className="absolute inset-0 bg-orange-600 bg-opacity-20 rounded-2xl"></div>
            <div className="absolute bottom-6 left-6 bg-white p-6 rounded-xl shadow-lg">
              <h4 className="text-lg font-semibold text-gray-900">Certificaciones</h4>
              <p className="text-gray-600">SCT • ISO • NOM</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default CommitmentSection;
