import React from 'react';
import { ABOUT_IMAGE } from '../constants';

const AboutSection: React.FC = () => {
  return (
    <section id="nosotros" className="py-24 bg-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
           
          {/* Image Side */}
          <div className="order-2 lg:order-1">
            <div className="relative rounded-2xl overflow-hidden border border-slate-800">
              <img 
                src={ABOUT_IMAGE} 
                alt="City Future" 
                loading="lazy"
                decoding="async"
                className="w-full h-auto object-cover grayscale hover:grayscale-0 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
              <div className="absolute bottom-6 left-6">
                <p className="font-display font-bold text-2xl">Grupo EMOBA</p>
                <p className="text-emoba-yellow text-sm">Innovación desde Guatemala</p>
              </div>
            </div>
          </div>

          {/* Text Side */}
          <div className="order-1 lg:order-2 space-y-8">
            <div>
              <p className="text-emoba-yellow font-bold tracking-widest text-sm mb-2">NOSOTROS</p>
              <h2 className="text-3xl md:text-5xl font-display font-bold leading-tight mb-6 uppercase">
                EL FUTURO DE LA MOVILIDAD YA ESTÁ AQUÍ
              </h2>
              <p className="text-emoba-text text-lg leading-relaxed">
                Grupo EMOBA es un equipo joven y emprendedor enfocado en soluciones de movilidad sostenible. A través de ROUE Guatemala, introducimos tecnología accesible y confiable para transformar cómo se mueve nuestra ciudad.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
              <div className="bg-slate-900/50 p-6 rounded-xl border-l-4 border-emoba-yellow">
                <h3 className="font-display font-bold text-xl mb-2 text-white">Nuestra Misión</h3>
                <p className="text-sm text-slate-400">
                  Hacer accesible la movilidad eléctrica en Guatemala a través de productos confiables, financiamiento flexible y un servicio cercano y humano.
                </p>
              </div>
              <div className="bg-slate-900/50 p-6 rounded-xl border-l-4 border-blue-500">
                <h3 className="font-display font-bold text-xl mb-2 text-white">Nuestra Visión</h3>
                <p className="text-sm text-slate-400">
                  Construir el ecosistema líder de motos eléctricas y energía limpia en Centroamérica, reduciendo la huella de carbono urbana.
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default AboutSection;