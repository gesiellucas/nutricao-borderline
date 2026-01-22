import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Utensils, Activity } from 'lucide-react';
import { Section, Button, FadeIn } from '../common';

export const Hero: React.FC = () => {
  return (
    <Section className="min-h-screen flex items-center justify-center pt-32 bg-gradient-to-b from-teal-50 via-white to-orange-50">
      {/* Organic Background Shapes */}
      <div className="absolute top-20 left-0 w-96 h-96 bg-teal-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob" />
      <div className="absolute top-40 right-0 w-96 h-96 bg-orange-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000" />
      <div className="absolute -bottom-32 left-1/2 w-96 h-96 bg-emerald-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000" />

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <FadeIn>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/60 border border-teal-100 mb-8 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse" />
            <span className="text-sm font-medium text-teal-900">Neurociência Nutricional & TPB</span>
          </div>
        </FadeIn>

        <FadeIn delay={0.1}>
          <h1 className="text-4xl md:text-6xl font-bold text-slate-900 leading-[1.1] mb-6 tracking-tight">
            Nutrindo a estabilidade <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-500 to-emerald-600">além das emoções.</span>
          </h1>
        </FadeIn>

        <FadeIn delay={0.2}>
          <p className="text-lg md:text-xl text-slate-600 mb-10 max-w-2xl mx-auto leading-relaxed">
            Entenda a sinergia entre o que você come e como você sente.
            Estratégias baseadas em evidências para modular a inflamação, o eixo intestino-cérebro e reduzir a impulsividade no Transtorno de Personalidade Borderline.
          </p>
        </FadeIn>

        <FadeIn delay={0.3} className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button variant="primary">
            Ver Tabela Completa <ArrowRight size={20} />
          </Button>
          <Button variant="secondary">
            Entenda a Neurobiologia
          </Button>
        </FadeIn>

        {/* Floating Icons Decoration */}
        <motion.div
          animate={{ y: [0, -15, 0] }}
          transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
          className="absolute hidden md:block top-10 right-20 p-4 bg-white rounded-3xl shadow-xl shadow-teal-100/50"
        >
          <Utensils className="text-orange-400" size={28} />
        </motion.div>

        <motion.div
          animate={{ y: [0, 15, 0] }}
          transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
          className="absolute hidden md:block bottom-20 left-10 p-4 bg-white rounded-3xl shadow-xl shadow-emerald-100/50"
        >
          <Activity className="text-teal-400" size={28} />
        </motion.div>
      </div>
    </Section>
  );
};
