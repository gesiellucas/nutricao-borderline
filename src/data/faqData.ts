export interface FAQItem {
  q: string;
  a: string;
}

export const faqData: FAQItem[] = [
  {
    q: "A alimentação pode substituir a medicação ou terapia?",
    a: "Não. A estratégia nutricional é complementar (add-on). O tratamento padrão-ouro para TPB inclui psicoterapia (como DBT) e acompanhamento psiquiátrico. A nutrição entra para dar suporte biológico, reduzindo a neuroinflamação e melhorando a resposta ao tratamento."
  },
  {
    q: "O que são alimentos hiperpalatáveis?",
    a: "São alimentos ultraprocessados industrialmente, projetados com combinações específicas de gordura, açúcar, sódio e aditivos para maximizar o prazer. Eles podem 'sequestrar' o sistema de recompensa do cérebro (dopamina), levando a ciclos de compulsão e instabilidade de humor."
  },
  {
    q: "Como a microbiota afeta o humor no TPB?",
    a: "Existe uma comunicação direta entre o intestino e o cérebro (Eixo Intestino-Cérebro). A disbiose (desequilíbrio das bactérias) pode aumentar a produção de citocinas inflamatórias que afetam o cérebro, piorando sintomas de ansiedade, irritabilidade e depressão."
  },
  {
    q: "O jejum ou dietas restritivas são recomendados?",
    a: "Geralmente não. A restrição severa pode ser um gatilho para episódios de compulsão alimentar e aumento da irritabilidade devido à hipoglicemia. O foco é na estabilidade glicêmica e na qualidade nutricional, não na privação."
  }
];
