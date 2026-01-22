import React from 'react';
import { Droplet } from 'lucide-react';
import { Button, FadeIn } from '../common';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-white py-20 px-6 rounded-t-[3rem] mt-10">
      <div className="max-w-4xl mx-auto text-center">
        <FadeIn>
          <div className="mb-8 inline-block p-4 rounded-full bg-slate-800">
            <Droplet className="text-teal-400" size={32} />
          </div>
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Estabilidade é um processo.</h2>
          <p className="text-slate-400 text-lg mb-10 max-w-xl mx-auto">
            Receba nosso material gratuito sobre "Nutrição Anti-inflamatória e Regulação Emocional".
          </p>

          <form className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto mb-16" onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              placeholder="Seu e-mail principal"
              className="flex-1 px-6 py-4 rounded-full bg-slate-800 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-teal-500"
            />
            <Button variant="primary" className="!bg-teal-500 hover:!bg-teal-400">
              Receber Guia
            </Button>
          </form>

          <div className="border-t border-slate-800 pt-10 flex flex-col md:flex-row justify-between items-center text-slate-500 text-sm">
            <p>&copy; 2026 NeuroNutri.BPD. Todos os direitos reservados.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-white transition-colors">Fontes Científicas</a>
              <a href="#" className="hover:text-white transition-colors">Aviso Legal</a>
              <a href="#" className="hover:text-white transition-colors">Contato</a>
            </div>
          </div>
          <p className="mt-8 text-xs text-slate-600 max-w-2xl mx-auto">
            Aviso: As informações contidas neste site têm caráter informativo e educacional, baseadas em evidências científicas (NotebookLM source materials), e não substituem o aconselhamento, diagnóstico ou tratamento médico/psicológico profissional.
          </p>
        </FadeIn>
      </div>
    </footer>
  );
};
