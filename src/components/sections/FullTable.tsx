import React from 'react';
import { Section, FadeIn } from '../common';
import { tableData } from '../../data';

export const FullTable: React.FC = () => {
  return (
    <Section id="tabela-mestra" className="bg-slate-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <FadeIn>
            <span className="text-teal-600 font-semibold tracking-wide uppercase text-xs">Baseado em Evidências</span>
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mt-3 mb-6">Tabela Mestra de Intervenções</h2>
            <p className="text-slate-600 text-lg max-w-2xl mx-auto">
              Relação completa de alimentos e compostos bioativos extraída dos estudos sobre Saúde Mental e Metabólica no TPB.
            </p>
          </FadeIn>
        </div>

        <FadeIn delay={0.2}>
          <div className="bg-white rounded-[2rem] shadow-xl shadow-slate-200 border border-slate-100 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200">
                    <th className="p-6 text-sm font-bold text-slate-500 uppercase tracking-wider">Item / Nutriente</th>
                    <th className="p-6 text-sm font-bold text-slate-500 uppercase tracking-wider">Mecanismo Biológico</th>
                    <th className="p-6 text-sm font-bold text-slate-500 uppercase tracking-wider">Impacto Clínico</th>
                    <th className="p-6 text-sm font-bold text-slate-500 uppercase tracking-wider text-center">Ação</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {tableData.map((row, index) => (
                    <tr key={index} className="hover:bg-slate-50/50 transition-colors">
                      <td className="p-6 align-top">
                        <div className="flex items-center gap-3">
                          <div className={`p-2 rounded-lg ${row.action === 'Evitar' ? 'bg-red-100 text-red-600' : 'bg-teal-50 text-teal-600'}`}>
                            <row.icon size={20} />
                          </div>
                          <div>
                            <p className="font-bold text-slate-900">{row.item}</p>
                            <p className="text-sm text-slate-500 mt-1">{row.examples}</p>
                          </div>
                        </div>
                      </td>
                      <td className="p-6 align-top text-slate-600 text-sm leading-relaxed">
                        {row.mechanism}
                      </td>
                      <td className="p-6 align-top text-slate-600 text-sm leading-relaxed font-medium">
                        {row.benefit}
                      </td>
                      <td className="p-6 align-top text-center">
                        <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide ${
                          row.action === 'Evitar'
                            ? 'bg-red-100 text-red-700 border border-red-200'
                            : 'bg-green-100 text-green-700 border border-green-200'
                        }`}>
                          {row.action}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </FadeIn>
      </div>
    </Section>
  );
};
