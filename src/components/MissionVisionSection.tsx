import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Target, Eye, Mail as MailIcon, User, MessageSquare } from 'lucide-react';

const MissionVisionSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const sendMail = () => {
    const { name, email, message } = formData;
    if (!email) {
      alert('Por favor ingresa un correo válido.');
      return;
    }

    const subject = `Mensaje de ${name || 'Contacto'}`;
    const body = `Nombre: ${name}\nEmail: ${email}\n\nMensaje:\n${message}`;
    const mailtoLink = `mailto:logisticaraneka2.adm@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    window.location.href = mailtoLink;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMail();
  };

  return (
    <section id="contacto" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Nuestra Misión y Visión
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Conoce más sobre nosotros
          </p>
          <div className="w-24 h-1 bg-orange-600 mx-auto" />
        </motion.div>

        {/* Grid con 2 cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-2xl shadow-xl p-8 flex flex-col items-center text-center"
          >
            <Target className="h-12 w-12 text-orange-600 mb-4" />
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Misión</h3>
            <p className="text-gray-600">
              Transportar los bienes confiados de forma segura y oportuna, superando las expectativas de nuestros clientes.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="bg-white rounded-2xl shadow-xl p-8 flex flex-col items-center text-center"
          >
            <Eye className="h-12 w-12 text-orange-600 mb-4" />
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Visión</h3>
            <p className="text-gray-600">
              Ser reconocidos como una de las principales empresas operadoras logísticas en México, aportando soluciones profesionales y personalizadas.
            </p>
          </motion.div>
        </div>

        {/* Formulario (ocupa todo el ancho, centrado) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="bg-white rounded-2xl shadow-xl p-8 max-w-7xl mx-auto"
        >
          <div className="text-center mb-6">
            <MailIcon className="h-12 w-12 text-orange-600 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-gray-900">Contáctanos</h3>
            <p className="text-gray-600">Envíanos un mensaje y te responderemos pronto</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <label className="block">
              <span className="text-sm font-medium text-gray-700">Nombre</span>
              <div className="mt-1 relative">
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Tu nombre"
                  className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-600 focus:border-transparent"
                />
              </div>
            </label>

            <label className="block">
              <span className="text-sm font-medium text-gray-700">Email <span className="text-xs text-gray-400">(requerido)</span></span>
              <div className="mt-1 relative">
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="ejemplo@correo.com"
                  required
                  className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-600 focus:border-transparent"
                />
              </div>
            </label>

            <label className="block">
              <span className="text-sm font-medium text-gray-700">Mensaje</span>
              <div className="mt-1 relative">
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Déjanos tu mensaje..."
                  rows={5}
                  className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-600 focus:border-transparent resize-none"
                />
              </div>
            </label>

            <button
              type="submit"
              className="w-full bg-orange-600 text-white py-3 rounded-lg font-semibold hover:bg-orange-700 transition-colors duration-200"
            >
              Enviar Mensaje
            </button>
          </form>

          <p className="text-sm text-gray-400 text-center mt-4">Al enviar se abrirá tu cliente de correo para completar el envío.</p>
        </motion.div>
      </div>
    </section>
  );
};

export default MissionVisionSection;
