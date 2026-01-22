import React from 'react';
import { ArrowDown } from 'lucide-react';
import { Section, FadeIn } from '../common';
import { dysregulationSteps } from '../../data';

export const DysregulationFlow: React.FC = () => {
  return (
    <Section id="ciclo" className="bg-gradient-to-b from-white to-slate-50">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <FadeIn>
            <span className="text-red-500 font-semibold tracking-wide uppercase text-xs">Mecanismo Patológico</span>
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mt-3 mb-6">O Ciclo Invisível: Do Prato à Crise</h2>
            <p className="text-slate-600 text-lg max-w-2xl mx-auto">
              Compreenda como a biologia da alimentação influencia diretamente a arquitetura da crise emocional no TPB.
            </p>
          </FadeIn>
        </div>

        <div className="relative">
          {/* Linha conectora vertical (Centralizada) */}
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-orange-200 via-red-300 to-purple-300 rounded-full hidden md:block"></div>

          <div className="space-y-12 relative z-10">
            {dysregulationSteps.map((step, idx) => (
              <FadeIn key={idx} delay={idx * 0.1}>
                <div className={`flex flex-col md:flex-row items-center gap-8 ${idx % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>

                  {/* Lado do Conteúdo */}
                  <div className="flex-1 w-full">
                    <div className={`p-6 rounded-3xl border ${step.color} bg-white shadow-lg relative overflow-hidden group hover:scale-[1.02] transition-transform duration-300`}>
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-xs font-bold uppercase tracking-wider opacity-70">{step.title}</span>
                        <step.icon size={20} className="opacity-80" />
                      </div>
                      <h3 className="text-xl font-bold mb-2 text-slate-800">{step.subtitle}</h3>
                      <p className="text-slate-600 text-sm leading-relaxed">{step.desc}</p>
                    </div>
                  </div>

                  {/* Marcador Central (Bolinha na linha) */}
                  <div className="relative flex items-center justify-center w-12 h-12 flex-shrink-0 bg-white border-4 border-slate-100 rounded-full shadow-md z-20 hidden md:flex">
                    <ArrowDown size={16} className="text-slate-400" />
                  </div>

                  {/* Lado Vazio (para balancear o layout) */}
                  <div className="flex-1 w-full hidden md:block"></div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
};
