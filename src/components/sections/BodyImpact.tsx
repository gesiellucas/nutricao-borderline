import React from 'react';
import { Section, FadeIn } from '../common';
import { physiologyData } from '../../data';

export const BodyImpact: React.FC = () => {
  return (
    <Section id="fisiologia" className="bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <FadeIn>
            <span className="text-teal-600 font-semibold tracking-wide uppercase text-xs">Mapeamento Fisiológico</span>
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mt-3 mb-6">O Impacto Sistêmico do TPB</h2>
            <p className="text-slate-600 text-lg max-w-2xl mx-auto">
              Como a desregulação emocional altera a biologia de diferentes sistemas e órgãos, criando um ciclo que precisa ser tratado de forma integrada.
            </p>
          </FadeIn>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {physiologyData.map((group, idx) => (
            <div key={idx} className="space-y-6">
              <FadeIn delay={idx * 0.2}>
                <div className={`inline-block px-4 py-2 rounded-full font-bold text-sm mb-4 ${group.color}`}>
                  {group.system}
                </div>
                <div className="space-y-6">
                  {group.items.map((item, itemIdx) => (
                    <div key={itemIdx} className="bg-slate-50 rounded-[2rem] p-6 border border-slate-100 hover:shadow-lg hover:shadow-slate-200/50 transition-all duration-300 hover:-translate-y-1">
                      <div className="flex items-center gap-4 mb-4">
                        <div className="p-3 rounded-xl bg-white shadow-sm text-slate-700">
                          <item.icon size={24} />
                        </div>
                        <h3 className="text-xl font-bold text-slate-800">{item.organ}</h3>
                      </div>
                      <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Função Normal</p>
                      <p className="text-slate-600 text-sm mb-4 leading-relaxed">{item.function}</p>
                      <div className="bg-white rounded-xl p-4 border-l-4 border-red-200 shadow-sm">
                        <p className="text-xs font-semibold text-red-400 uppercase tracking-wider mb-1">Impacto no TPB</p>
                        <p className="text-slate-700 text-sm font-medium leading-relaxed">{item.impact}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </FadeIn>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
};
