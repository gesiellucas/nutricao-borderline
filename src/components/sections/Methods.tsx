import React from 'react';
import { Zap, Brain, Leaf } from 'lucide-react';
import { Section, FadeIn } from '../common';
import { FeatureCard } from '../ui';

export const Methods: React.FC = () => {
  return (
    <Section id="metodo" className="bg-gradient-to-tr from-emerald-50/50 to-orange-50/50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <FadeIn>
            <span className="text-teal-600 font-semibold tracking-wide uppercase text-xs">Abordagem Integrativa</span>
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mt-3 mb-6">Quebrando o Ciclo da Desregulação</h2>
            <p className="text-slate-600 text-lg max-w-2xl mx-auto">
              O TPB não é apenas mental, é sistêmico. Nossas estratégias focam em reduzir a inflamação e estabilizar a neuroquímica.
            </p>
          </FadeIn>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <FadeIn delay={0.1}>
            <FeatureCard
              icon={Zap}
              title="Controle de Hiperpalatáveis"
              description="Alimentos ultraprocessados (ricos em açúcar/gordura) atuam como moduladores afetivos, gerando picos de dopamina seguidos de 'crashes' emocionais. Aprenda a identificar e substituir."
              color="bg-orange-100"
            />
          </FadeIn>
          <FadeIn delay={0.2}>
            <FeatureCard
              icon={Brain}
              title="Psicobióticos & Microbiota"
              description="Estudos indicam que probióticos podem auxiliar na redução da irritabilidade e impulsividade, modulando o eixo intestino-cérebro frequentemente alterado no TPB."
              color="bg-teal-100"
            />
          </FadeIn>
          <FadeIn delay={0.3}>
            <FeatureCard
              icon={Leaf}
              title="Mindful Eating & DBT"
              description="Comer com atenção plena para diferenciar fome física de fome emocional. Técnicas para tolerar o desconforto sem recorrer à compulsão alimentar."
              color="bg-emerald-100"
            />
          </FadeIn>
        </div>
      </div>
    </Section>
  );
};
