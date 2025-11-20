import React, { useState } from 'react';
import { CheckCircle, Briefcase, Send, AlertCircle } from 'lucide-react';
import { WHATSAPP_NUMBER } from '../constants';

interface FormErrors {
  name?: string;
  business?: string;
  phone?: string;
  message?: string;
}

const DealersSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    business: '',
    phone: '',
    message: ''
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = (): boolean => {
    const newErrors: FormErrors = {};
    let isValid = true;

    if (!formData.name.trim()) {
      newErrors.name = 'El nombre completo es requerido';
      isValid = false;
    }

    if (!formData.business.trim()) {
      newErrors.business = 'El nombre del negocio es requerido';
      isValid = false;
    }

    // Validación básica de teléfono (mínimo 8 dígitos, permite +, -, espacios)
    const phoneRegex = /^[+]?[(]?[0-9]{3}[)]?[-\s.]?[0-9]{3}[-\s.]?[0-9]{2,6}$/im;
    if (!formData.phone.trim()) {
      newErrors.phone = 'El teléfono es requerido';
      isValid = false;
    } else if (formData.phone.replace(/[^0-9]/g, '').length < 8) {
      newErrors.phone = 'Ingrese un número válido (mín. 8 dígitos)';
      isValid = false;
    }

    if (!formData.message.trim()) {
      newErrors.message = 'La propuesta comercial es requerida';
      isValid = false;
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Por favor detalle un poco más su propuesta';
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });

    // Limpiar error del campo específico cuando el usuario escribe
    if (errors[name as keyof FormErrors]) {
      setErrors({
        ...errors,
        [name]: undefined
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    if (validate()) {
      // Construct email body
      const subject = `Solicitud de Distribuidor ROUE - ${formData.business}`;
      const body = `
Solicitud de Afiliación - Distribuidor ROUE

------------------------------------------------
DATOS DEL SOLICITANTE
------------------------------------------------
Nombre de contacto: ${formData.name}
Nombre del Negocio: ${formData.business}
Teléfono: ${formData.phone}

------------------------------------------------
PROPUESTA COMERCIAL
------------------------------------------------
${formData.message}
      `.trim();

      // Simular pequeño delay para UX
      setTimeout(() => {
        window.location.href = `mailto:roueguatemala@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        setIsSubmitting(false);
      }, 500);
    } else {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="distribuidores" className="py-24 bg-emoba-navy border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Content */}
          <div>
            <div className="inline-flex items-center text-emoba-yellow mb-4 space-x-2">
              <Briefcase size={20} />
              <span className="uppercase tracking-widest text-sm font-bold">B2B & Distribuidores</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-6">
              Conviértete en Distribuidor
            </h2>
            <p className="text-lg text-emoba-text mb-8 leading-relaxed">
              Únete a Grupo EMOBA. Buscamos socios comerciales, talleres o emprendedores que quieran llevar la movilidad eléctrica a más guatemaltecos. El futuro es eléctrico, sé parte del cambio.
            </p>
            
            <ul className="space-y-6 mb-10">
              {[
                "Precios especiales por volumen (Flotillas)",
                "Soporte técnico y acompañamiento post-venta",
                "Marca en crecimiento con respaldo regional",
                "Oportunidad en sector Delivery y Seguridad"
              ].map((item, idx) => (
                <li key={idx} className="flex items-start">
                  <CheckCircle className="text-emoba-yellow w-6 h-6 mr-4 flex-shrink-0" />
                  <span className="text-gray-300">{item}</span>
                </li>
              ))}
            </ul>

            <a 
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hola,%20estoy%20interesado%20en%20ser%20distribuidor%20de%20ROUE%20Guatemala.`}
              target="_blank"
              rel="noreferrer"
              className="inline-block bg-transparent border border-emoba-yellow text-emoba-yellow font-bold px-8 py-4 rounded-full hover:bg-emoba-yellow hover:text-black transition-all duration-300"
            >
              Contactar por WhatsApp
            </a>
          </div>

          {/* Right Visual Form */}
          <div className="bg-black p-8 rounded-3xl border border-slate-800 shadow-2xl relative">
            <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-emoba-yellow to-transparent opacity-20 rounded-tr-3xl"></div>
            <h3 className="text-2xl font-display text-white mb-6">Formulario de Afiliación</h3>
            
            <form className="space-y-4" onSubmit={handleSubmit} noValidate>
              {/* Nombre */}
              <div>
                <label className="block text-xs text-slate-400 mb-1 uppercase tracking-wider">Nombre Completo</label>
                <input 
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  type="text" 
                  className={`w-full bg-slate-900 border rounded-lg px-4 py-3 text-white focus:outline-none focus:border-emoba-yellow transition-colors placeholder-slate-600 ${errors.name ? 'border-red-500' : 'border-slate-700'}`}
                  placeholder="Ej. Juan Pérez" 
                />
                {errors.name && (
                  <p className="text-red-500 text-xs mt-1 flex items-center animate-pulse">
                    <AlertCircle size={12} className="mr-1" /> {errors.name}
                  </p>
                )}
              </div>

              {/* Negocio */}
              <div>
                <label className="block text-xs text-slate-400 mb-1 uppercase tracking-wider">Nombre Comercial / Empresa</label>
                <input 
                  name="business"
                  value={formData.business}
                  onChange={handleChange}
                  type="text" 
                  className={`w-full bg-slate-900 border rounded-lg px-4 py-3 text-white focus:outline-none focus:border-emoba-yellow transition-colors placeholder-slate-600 ${errors.business ? 'border-red-500' : 'border-slate-700'}`}
                  placeholder="Ej. Motores de Oriente S.A." 
                />
                {errors.business && (
                  <p className="text-red-500 text-xs mt-1 flex items-center animate-pulse">
                    <AlertCircle size={12} className="mr-1" /> {errors.business}
                  </p>
                )}
              </div>

              {/* Teléfono */}
              <div>
                <label className="block text-xs text-slate-400 mb-1 uppercase tracking-wider">Teléfono de Contacto</label>
                <input 
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  type="tel" 
                  className={`w-full bg-slate-900 border rounded-lg px-4 py-3 text-white focus:outline-none focus:border-emoba-yellow transition-colors placeholder-slate-600 ${errors.phone ? 'border-red-500' : 'border-slate-700'}`}
                  placeholder="+502 ..." 
                />
                {errors.phone && (
                  <p className="text-red-500 text-xs mt-1 flex items-center animate-pulse">
                    <AlertCircle size={12} className="mr-1" /> {errors.phone}
                  </p>
                )}
              </div>

              {/* Mensaje */}
              <div>
                <label className="block text-xs text-slate-400 mb-1 uppercase tracking-wider">Propuesta Comercial</label>
                <textarea 
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={3} 
                  className={`w-full bg-slate-900 border rounded-lg px-4 py-3 text-white focus:outline-none focus:border-emoba-yellow transition-colors placeholder-slate-600 ${errors.message ? 'border-red-500' : 'border-slate-700'}`}
                  placeholder="Describa brevemente su experiencia en el sector y zona de cobertura propuesta..." 
                />
                {errors.message && (
                  <p className="text-red-500 text-xs mt-1 flex items-center animate-pulse">
                    <AlertCircle size={12} className="mr-1" /> {errors.message}
                  </p>
                )}
              </div>
              
              <button 
                type="submit"
                disabled={isSubmitting}
                className={`w-full font-bold py-4 rounded-lg transition-all duration-300 mt-4 flex items-center justify-center gap-2 shadow-lg ${
                  isSubmitting 
                    ? 'bg-slate-700 text-slate-400 cursor-not-allowed' 
                    : 'bg-emoba-yellow text-black hover:bg-yellow-400'
                }`}
              >
                {isSubmitting ? 'Procesando...' : 'Enviar solicitud oficial'}
                {!isSubmitting && <Send size={18} />}
              </button>

              <p className="text-center text-slate-500 text-xs mt-4 italic">
                Un asesor corporativo analizará su perfil y le contactará a la brevedad.
              </p>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default DealersSection;