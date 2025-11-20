import React from 'react';
import { Mail, Instagram, MapPin, ArrowUp } from 'lucide-react';
import { WHATSAPP_NUMBER } from '../constants';

// Official WhatsApp Icon Component
const WhatsAppIcon = ({ size = 18, className = "" }: { size?: number, className?: string }) => (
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

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const element = document.getElementById('inicio');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer id="contacto" className="bg-black pt-20 pb-10 border-t border-slate-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          
          {/* Column 1: About */}
          <div className="space-y-6">
            <h3 className="text-2xl font-display font-bold text-white">
              ROUE <span className="text-emoba-yellow">GT</span>
            </h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Grupo EMOBA impulsa ROUE Guatemala para ofrecer alternativas de movilidad eléctrica accesible, eficiente y silenciosa. Únete a la revolución eléctrica hoy.
            </p>
          </div>

          {/* Column 2: Contact Info */}
          <div className="space-y-6">
            <h4 className="text-lg font-bold text-white uppercase tracking-wide">Contacto Rápido</h4>
            <ul className="space-y-4">
              <li>
                <a 
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hola,%20vi%20la%20web%20de%20ROUE%20y%20quiero%20ponerme%20en%20contacto.`}
                  target="_blank" 
                  rel="noreferrer" 
                  className="flex items-center text-slate-300 hover:text-emoba-yellow transition-colors group"
                >
                  <div className="bg-slate-800 p-2 rounded-full mr-3 group-hover:bg-emoba-yellow group-hover:text-black transition-colors">
                    <WhatsAppIcon size={18} />
                  </div>
                  <span>+502 3510 2824</span>
                </a>
              </li>
              <li>
                <a 
                  href="mailto:roueguatemala@gmail.com" 
                  className="flex items-center text-slate-300 hover:text-emoba-yellow transition-colors group"
                >
                  <div className="bg-slate-800 p-2 rounded-full mr-3 group-hover:bg-emoba-yellow group-hover:text-black transition-colors">
                    <Mail size={18} />
                  </div>
                  <span>roueguatemala@gmail.com</span>
                </a>
              </li>
              <li>
                <a 
                  href="https://www.instagram.com/rouemotosgt" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="flex items-center text-slate-300 hover:text-emoba-yellow transition-colors group"
                >
                   <div className="bg-slate-800 p-2 rounded-full mr-3 group-hover:bg-emoba-yellow group-hover:text-black transition-colors">
                    <Instagram size={18} />
                  </div>
                  <span>@rouemotosgt</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Simple Form */}
          <div className="space-y-4">
            <h4 className="text-lg font-bold text-white uppercase tracking-wide">Escríbenos</h4>
            <form className="space-y-3" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Tu correo electrónico" 
                className="w-full bg-slate-900 border border-slate-800 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-emoba-yellow transition-colors"
              />
              <textarea 
                placeholder="Tu mensaje..." 
                rows={2}
                className="w-full bg-slate-900 border border-slate-800 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-emoba-yellow transition-colors"
              ></textarea>
              <button className="bg-white text-black font-bold text-sm px-6 py-2 rounded-full hover:bg-emoba-yellow transition-colors w-full">
                Enviar
              </button>
            </form>
          </div>

        </div>

        <div className="border-t border-slate-900 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-slate-500">
          <p>&copy; {currentYear} Grupo EMOBA | ROUE Guatemala. Todos los derechos reservados.</p>
          <div className="flex items-center mt-4 md:mt-0 space-x-6">
            <a 
              href="#inicio" 
              onClick={scrollToTop}
              className="flex items-center hover:text-white transition-colors cursor-pointer"
            >
              Volver arriba <ArrowUp size={14} className="ml-1" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;