import React from 'react';
import { ShieldCheck } from 'lucide-react';
import { Section, FadeIn } from '../common';

export const NeuroQuote: React.FC = () => {
  return (
    <Section className="bg-teal-900 rounded-[3rem] mx-4 md:mx-8 my-10 text-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-64 h-64 bg-teal-800 rounded-full blur-3xl opacity-50 -translate-y-1/2 translate-x-1/2"></div>
      <div className="max-w-4xl mx-auto text-center relative z-10 py-12">
        <FadeIn>
          <div className="mb-6">
            <ShieldCheck size={48} className="mx-auto text-teal-300" />
          </div>
          <h2 className="text-2xl md:text-4xl font-bold mb-8 leading-snug">
            "Para o indivíduo borderline, o alimento muitas vezes deixa de cumprir uma função homeostática para se tornar uma ferramenta de regulação afetiva."
          </h2>
          <p className="text-teal-200 text-lg italic">
            — Baseado em "Neurobiologia da Desregulação e TPB"
          </p>
        </FadeIn>
      </div>
    </Section>
  );
};
