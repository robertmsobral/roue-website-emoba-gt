import React, { useState } from 'react';
import { TrendingUp, Calculator, CalendarDays } from 'lucide-react';
import { WHATSAPP_NUMBER } from '../constants';

const SavingsSection: React.FC = () => {
  const [dailyKm, setDailyKm] = useState<number>(45);
  
  // MÉTRICAS BASADAS EN DATOS REALES (XFX Sport / Promedio):
  // Ahorro Anual con 45km/día = ~Q3,188 - Q3,200
  // KM Anuales (45 * 30 días * 12 meses) = 16,200 km
  // Factor de Ahorro = 3190 / 16200 ≈ 0.197 Q/km
  const SAVINGS_PER_KM = 0.197;
  
  const monthlyKm = dailyKm * 30;
  const estimatedMonthlySavings = Math.floor(monthlyKm * SAVINGS_PER_KM);
  const estimatedYearlySavings = estimatedMonthlySavings * 12;
  const estimated3YearSavings = estimatedYearlySavings * 3;

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setDailyKm(Number(e.target.value));
  };

  return (
    <section id="ahorro" className="py-24 bg-black relative overflow-hidden">
      {/* Abstract background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-emoba-navy rounded-full blur-[120px] opacity-30"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-emoba-yellow rounded-full blur-[150px] opacity-10"></div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center p-3 bg-slate-900 rounded-2xl mb-6 border border-slate-800">
            <TrendingUp className="text-emoba-yellow w-8 h-8" />
          </div>
          <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-4">
            Calcula tu Ahorro Real
          </h2>
          <p className="text-emoba-text max-w-2xl mx-auto">
            Basado en el rendimiento promedio de modelos ROUE (XFX Sport, ZL2, E5) comparado con el gasto de combustible y mantenimiento de una moto convencional.
          </p>
        </div>

        <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-3xl p-8 md:p-10 shadow-2xl">
          
          {/* Slider Section */}
          <div className="mb-12 max-w-3xl mx-auto">
            <label htmlFor="km-slider" className="block text-xl font-medium text-white mb-6 text-center">
              ¿Cuántos kilómetros recorres al <span className="text-emoba-yellow">día</span> aprox?
            </label>
            
            <div className="flex items-center justify-center text-5xl font-display font-bold text-white mb-8">
              {dailyKm} <span className="text-lg text-slate-400 font-sans font-normal ml-2 self-end mb-2">km/día</span>
            </div>
            
            <div className="relative w-full h-12 flex items-center">
              <input
                id="km-slider"
                type="range"
                min="5"
                max="200"
                step="5"
                value={dailyKm}
                onChange={handleSliderChange}
                className="w-full h-3 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-emoba-yellow z-20 relative"
              />
              {/* Ticks decoration */}
              <div className="absolute w-full flex justify-between px-1 top-1/2 -translate-y-1/2 z-10 pointer-events-none">
                 {[...Array(11)].map((_, i) => (
                   <div key={i} className={`w-0.5 h-4 ${i % 2 === 0 ? 'bg-slate-600 h-6' : 'bg-slate-700'}`}></div>
                 ))}
              </div>
            </div>
             <div className="flex justify-between text-xs text-slate-500 mt-2 font-mono uppercase tracking-wider">
              <span>5 km</span>
              <span>Uso Promedio (45km)</span>
              <span>200 km</span>
            </div>
          </div>

          {/* Results Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            
            {/* Monthly */}
            <div className="bg-black/40 p-6 rounded-2xl border border-slate-800 text-center hover:border-slate-600 transition-colors">
              <p className="text-slate-400 text-xs uppercase tracking-widest mb-3 font-bold">Mensual</p>
              <p className="text-3xl font-bold text-white flex items-center justify-center">
                <span className="text-base text-slate-500 mr-1 font-normal">Q.</span>
                {estimatedMonthlySavings.toLocaleString()}
              </p>
            </div>

            {/* Annual (Highlighted) */}
            <div className="bg-emoba-yellow p-6 rounded-2xl border border-yellow-500 text-center transform md:scale-110 shadow-[0_0_30px_rgba(252,202,49,0.15)] relative z-10">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-black text-emoba-yellow text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest border border-emoba-yellow">
                Proyección Anual
              </div>
              <p className="text-black/70 text-xs uppercase tracking-widest mb-3 font-bold pt-2">Ahorro Estimado</p>
              <p className="text-4xl font-black text-black flex items-center justify-center">
                 <span className="text-lg mr-1 font-bold">Q.</span>
                 {estimatedYearlySavings.toLocaleString()}
              </p>
            </div>

            {/* 3 Years */}
            <div className="bg-gradient-to-b from-slate-800 to-black p-6 rounded-2xl border border-slate-700 text-center group hover:border-emoba-yellow/30 transition-colors">
              <div className="flex items-center justify-center gap-2 text-slate-400 text-xs uppercase tracking-widest mb-3 font-bold">
                <CalendarDays size={14} />
                <span>En 3 Años</span>
              </div>
              <p className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-400 flex items-center justify-center">
                <span className="text-base text-slate-500 mr-1 font-normal">Q.</span>
                {estimated3YearSavings.toLocaleString()}
              </p>
            </div>

          </div>

          {/* CTA */}
          <div className="text-center border-t border-slate-800 pt-8">
            <p className="text-xs text-slate-500 mb-6 max-w-2xl mx-auto italic">
              *Cálculo estimado basado en métricas de rendimiento promedio de modelos ROUE (XFX Sport, ZL2, E5) frente a gastos operativos estándar de combustión. Tu ahorro real puede variar según hábitos de manejo.
            </p>
            <a 
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hola,%20hice%20el%20cálculo%20en%20su%20web%20y%20recorro%20${dailyKm}km%20al%20día%20(Ahorro%20estIMADO%20Q${estimatedYearlySavings}/año).%20Quiero%20más%20info.`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center px-8 py-4 bg-white text-black font-bold rounded-full hover:bg-gray-200 hover:scale-105 transition-all duration-300 shadow-lg"
            >
              <Calculator className="w-5 h-5 mr-2" />
              Solicitar estudio de ahorro personalizado
            </a>
          </div>

        </div>
      </div>
    </section>
  );
};

export default SavingsSection;