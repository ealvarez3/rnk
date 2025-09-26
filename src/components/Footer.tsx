import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, UsersRounds, ExternalLink } from 'lucide-react';
import Logo from '../assets/LogoRaneka.png';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-50 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Ubicación */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            id="ubicacion"
          >
            <h3 className="text-2xl font-bold mb-6 flex items-center text-orange-500">
              <MapPin className="h-6 w-6 mr-2 text-orange-400" />
              Ubicación
            </h3>
            
            <div className="mb-6 rounded-lg overflow-hidden">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3748.1278262088804!2d-102.2838797240186!3d20.045087920834607!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x842e8f00396494a9%3A0xa81066277dfe77d8!2sLOGISTICA%20RANEKA%20S%20DE%20RL%20DE%20CV!5e0!3m2!1ses-419!2smx!4v1719906110243!5m2!1ses-419!2smx"
                width="100%"
                height="200"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            
            <div className="space-y-2 text-orange-500">
              <p className="font-semibold">CARRETERA LIBRE ZAMORA-LA PIEDAD KM 00 550</p>
              <p>COL. LA RINCONADA, C.P. 59724</p>
              <p>ZAMORA, MICHOACÁN</p>
            </div>
          </motion.div>

          {/* Contacto */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold mb-6 flex items-center text-orange-500">
              <Phone className="h-6 w-6 mr-2 text-orange-400" />
              Contacto
            </h3>

            
            <div className="space-y-4">

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="bg-white rounded-2xl shadow-xl p-8 flex flex-col items-start text-start"
              >
                <div className="flex items-center space-x-3 my-2">
                <Phone className="h-5 w-5 text-orange-400" />
                <a href="tel:+523515147002" className="text-orange-400 hover:text-orange-400 transition-colors">
                  01 351 5147002
                </a>
              </div>
              
              <div className="flex items-center space-x-3 my-2">
                <Mail className="h-5 w-5 text-orange-400" />
                <a href="mailto:logisticaraneka2.adm@gmail.com" className="text-orange-400 hover:text-orange-400 transition-colors">
                  logisticaraneka2.adm@gmail.com
                </a>
              </div>
              
              <div className="flex items-center space-x-3 my-2">
                <Mail className="h-5 w-5 text-orange-400" />
                <a href="mailto:logisticaraneka.so@gmail.com" className="text-orange-400 hover:text-orange-400 transition-colors">
                  logisticaraneka.so@gmail.com
                </a>
              </div>
              </motion.div>

              
            </div>
          </motion.div>

          {/* Representantes Legales */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold mb-6 text-orange-500">Representantes Legales</h3>
            
            <div className="space-y-6">

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="bg-white rounded-2xl shadow-xl p-8 flex flex-col items-start text-start"
              >
                <h3 className="text-lg font-bold text-gray-900">
                  SR. RAFAEL LOPEZ MOJICA
                </h3>
                <p className="text-gray-600 my-2">
                  Tel: 01 351 5147002
                </p>
                <a href="mailto:rafa.lopez.mojica@hotmail.com" className="text-orange-400 hover:text-orange-400">
                  rafa.lopez.mojica@hotmail.com
                </a>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="bg-white rounded-2xl shadow-xl p-8 flex flex-col items-start text-start"
              >
                <h3 className="text-lg font-bold text-gray-900">
                  SR. RAFAEL LOPEZ VERDUZCO
                </h3>
                <p className="text-gray-600 my-2">
                  Tel: 351 157 5607
                </p>
                <a href="mailto:logisticaraneka.so@gmail.com" className="text-orange-400 hover:text-orange-400">
                  logisticaraneka.so@gmail.com
                </a>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="bg-white rounded-2xl shadow-xl p-8 flex flex-col items-start text-start"
              >
                <h3 className="text-lg font-bold text-gray-900">
                  ANTONIA JUAREZ PEREZ
                </h3>
                <p className="text-gray-600 my-2">
                  Tel: 351 115 6075
                </p>
                <a href="mailto:logisticaraneka2.adm@gmail.com" className="text-orange-400 hover:text-orange-400">
                  logisticaraneka2.adm@gmail.com
                </a>
              </motion.div>
              
            </div>
          </motion.div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="border-t border-orange-500 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center space-x-2 mb-4 md:mb-0">
            <img src={Logo} alt="Logo" className="h-8" />
            <span className="text-orange-400">© 2025 Logística Raneka. Todos los derechos reservados.</span>
          </div>
          
          <div className="flex items-center space-x-2">
            <span className="text-gray-400 text-sm">Desarrollado por</span>
            <a 
              href="https://noveexa.com/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-orange-400 hover:text-orange-300 transition-colors flex items-center space-x-1"
            >
              <span>Noveexa Technologies S.A. de C.V.</span>
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
