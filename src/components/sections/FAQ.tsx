import React, { useState } from 'react';
import { Section, FadeIn } from '../common';
import { AccordionItem } from '../ui';
import { faqData } from '../../data';

export const FAQ: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  return (
    <Section id="faq" className="bg-gradient-to-b from-white to-teal-50">
      <div className="max-w-3xl mx-auto">
        <FadeIn>
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-4">Perguntas Frequentes</h2>
            <p className="text-slate-600">Esclarecendo a relação entre nutrição e saúde mental.</p>
          </div>
        </FadeIn>

        <div className="bg-white rounded-[2rem] p-6 md:p-10 shadow-xl shadow-teal-100/30 border border-teal-50">
          {faqData.map((item, index) => (
            <AccordionItem
              key={index}
              question={item.q}
              answer={item.a}
              isOpen={activeIndex === index}
              onClick={() => setActiveIndex(index === activeIndex ? null : index)}
            />
          ))}
        </div>
      </div>
    </Section>
  );
};
