import React, { useRef } from 'react';
import { Check, ChevronLeft, ChevronRight } from 'lucide-react';
import { MOTO_MODELS } from '../constants';

// Official WhatsApp Icon Component
const WhatsAppIcon = ({ size = 16, className = "" }: { size?: number, className?: string }) => (
  <svg 
    viewBox="0 0 24 24" 
    width={size} 
    height={size} 
    fill="currentColor" 
    className={className}
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.008-.57-.008-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
);

const ModelsSection: React.FC = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { current } = scrollRef;
      const scrollAmount = direction === 'left' ? -400 : 400;
      current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <section id="modelos" className="py-24 bg-emoba-navy relative overflow-hidden">
      <div className="relative z-10 max-w-[1400px] mx-auto">
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 flex flex-col md:flex-row items-end justify-between gap-6">
          <div className="text-left">
            <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-4">
              Modelos Disponibles
            </h2>
            <p className="text-emoba-text max-w-2xl">
              Desliza para ver todos los modelos. Catálogo demo. Cotiza directo por WhatsApp para obtener el mejor plan.
            </p>
          </div>
          
          {/* Navigation Buttons */}
          <div className="hidden md:flex gap-3">
            <button 
              onClick={() => scroll('left')}
              className="p-4 rounded-full bg-black/50 border border-slate-700 text-white hover:bg-emoba-yellow hover:text-black hover:border-emoba-yellow transition-all duration-300 shadow-lg"
              aria-label="Scroll Left"
            >
              <ChevronLeft size={24} />
            </button>
            <button 
              onClick={() => scroll('right')}
              className="p-4 rounded-full bg-black/50 border border-slate-700 text-white hover:bg-emoba-yellow hover:text-black hover:border-emoba-yellow transition-all duration-300 shadow-lg"
              aria-label="Scroll Right"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>

        {/* Horizontal Scroll Container */}
        <div 
          ref={scrollRef}
          className="flex overflow-x-auto snap-x snap-mandatory gap-6 px-4 sm:px-6 lg:px-8 pb-12"
          style={{ 
            scrollbarWidth: 'none', 
            msOverflowStyle: 'none',
          }}
        >
          {MOTO_MODELS.map((model) => (
            <div 
              key={model.id} 
              className="flex-none w-[85vw] sm:w-[380px] md:w-[400px] snap-center group bg-black/40 border border-slate-800 rounded-3xl overflow-hidden hover:border-emoba-yellow/50 transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 relative"
            >
              {/* Image Area */}
              <div className="relative h-72 overflow-hidden">
                <div className="absolute top-4 right-4 bg-emoba-yellow text-black text-xs font-bold px-3 py-1 rounded-full z-10 shadow-lg uppercase tracking-wider">
                  {model.tag}
                </div>
                <img 
                  src={model.image} 
                  alt={model.name} 
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-90"></div>
              </div>

              {/* Content Area */}
              <div className="p-8 pt-2 relative">
                {/* Floating Title overlap */}
                <div className="-mt-12 mb-6 relative z-20">
                   <h3 className="text-3xl font-display font-bold text-white drop-shadow-[0_4px_4px_rgba(0,0,0,0.8)] tracking-wide">{model.name}</h3>
                </div>
                
                {/* Features List */}
                <div className="space-y-3 mb-8">
                  {model.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center text-sm text-gray-300">
                      <div className="bg-emoba-yellow/10 p-1 rounded-full mr-3 flex-shrink-0">
                        <Check size={12} className="text-emoba-yellow" />
                      </div>
                      {feature}
                    </div>
                  ))}
                </div>

                <a 
                  href={`https://wa.me/50235102824?text=${encodeURIComponent(model.whatsappMessage)}`}
                  target="_blank" 
                  rel="noreferrer"
                  className="w-full flex items-center justify-center bg-[#25D366] text-white font-bold py-4 px-6 rounded-full hover:bg-[#1da851] transition-all duration-300 shadow-lg group-hover:scale-[1.02]"
                >
                  <WhatsAppIcon className="mr-2" />
                  Cotizar
                </a>
              </div>
            </div>
          ))}
          
          {/* Right Spacer to ensure last item isn't cut off awkwardly */}
          <div className="flex-none w-8" />
        </div>
      </div>
      
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-slate-800/20 via-transparent to-transparent pointer-events-none"></div>
    </section>
  );
};

export default ModelsSection;