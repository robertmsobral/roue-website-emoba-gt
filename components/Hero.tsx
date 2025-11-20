import React, { useState, useEffect } from 'react';
import { ChevronRight, Instagram } from 'lucide-react';
import { WHATSAPP_NUMBER, HERO_IMAGES } from '../constants';

const Hero: React.FC = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=Hola,%20vi%20la%20página%20de%20ROUE%20Guatemala%20y%20quiero%20más%20información.`;

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % HERO_IMAGES.length);
    }, 4000); // Change every 4 seconds

    return () => clearInterval(interval);
  }, []);

  const scrollToModels = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const element = document.getElementById('modelos');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="inicio" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background with Gradient Overlay */}
      <div className="absolute inset-0 z-0">
        {/* LCP Optimization: eager loading and high priority for the main hero background */}
        <img 
          src="https://images.unsplash.com/photo-1612056966693-723c36637839?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80&fmt=webp"
          alt="Background City Night"
          className="w-full h-full object-cover opacity-30"
          loading="eager"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-emoba-navy/60"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        {/* Text Content */}
        <div className="text-center lg:text-left space-y-8">
          <div>
             <h2 className="text-emoba-yellow font-bold tracking-widest uppercase text-sm mb-4 animate-pulse">
              Operado por Grupo EMOBA
            </h2>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-black leading-tight mb-2">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emoba-yellow to-yellow-500">
                ROUE GUATEMALA
              </span>
            </h1>
            <h2 className="text-2xl md:text-4xl font-display font-bold text-white uppercase tracking-wide">
              MOTOS ELÉCTRICAS
            </h2>
          </div>
          
          <p className="text-lg md:text-xl text-emoba-text leading-relaxed max-w-2xl mx-auto lg:mx-0">
            Movilidad eficiente, moderna y accesible. Traemos a Guatemala motos diseñadas para el día a día: ciudad, trabajo y seguridad, con bajo costo operativo y cero gasolina.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
            <a 
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="w-full sm:w-auto px-8 py-4 bg-emoba-yellow text-black font-bold rounded-full hover:bg-yellow-400 hover:scale-105 transition-all duration-300 flex items-center justify-center shadow-[0_0_20px_rgba(252,202,49,0.4)]"
            >
              Cotizar por WhatsApp
              <ChevronRight className="ml-2 w-5 h-5" />
            </a>
            <a 
              href="#modelos"
              onClick={scrollToModels}
              className="w-full sm:w-auto px-8 py-4 bg-transparent border-2 border-white/20 text-white font-semibold rounded-full hover:bg-white/10 hover:border-white transition-all duration-300 flex items-center justify-center"
            >
              Ver Modelos
            </a>
          </div>

          <div className="pt-8 flex items-center justify-center lg:justify-start text-sm text-slate-500">
             <Instagram className="w-4 h-4 mr-2" />
             <span>Síguenos en Instagram: @rouemotosgt</span>
          </div>
        </div>

        {/* Hero Image Carousel (Desktop Only) */}
        <div className="hidden lg:block relative h-[500px] xl:h-[600px] w-full flex items-center justify-center perspective-1000">
             {/* Decorative Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-emoba-navy rounded-full blur-[100px] opacity-50 z-0"></div>
            
            {HERO_IMAGES.map((img, index) => (
              <div
                key={index}
                className={`absolute inset-0 flex items-center justify-center transition-all duration-1000 ease-in-out transform ${
                  index === currentImageIndex 
                    ? 'opacity-100 translate-x-0 rotate-2 z-10 scale-100' 
                    : 'opacity-0 translate-x-8 rotate-6 z-0 scale-95'
                }`}
              >
                {/* Lazy load carousel images as they are not the LCP */}
                <img 
                  src={img} 
                  alt={`Roue Electric Motorcycle Showcase ${index + 1}`} 
                  className="max-w-full max-h-full object-contain rounded-2xl drop-shadow-2xl border border-slate-800/30"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            ))}

            {/* Carousel Indicators */}
             <div className="absolute bottom-0 left-1/2 -translate-x-1/2 flex gap-2 z-20">
              {HERO_IMAGES.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentImageIndex(index)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    index === currentImageIndex ? 'w-8 bg-emoba-yellow' : 'w-2 bg-slate-600 hover:bg-slate-500'
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;