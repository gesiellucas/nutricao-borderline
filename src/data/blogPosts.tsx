import React from 'react';

export interface BlogPost {
  id: number;
  title: string;
  subtitle: string;
  date: string;
  author: string;
  image: string;
  summary: string;
  content: React.ReactNode;
}

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 1,
    title: "Repensando sua Dieta: 5 Fatos Contraintuitivos Sobre Comida e Suas Artérias",
    subtitle: "Navegando no Labirinto dos Conselhos Nutricionais",
    date: "22 Jan 2026",
    author: "Equipe NeuroNutri",
    image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=2053&auto=format&fit=crop",
    summary: "Descubra por que a vitamina D pode não salvar suas artérias, a verdade complexa sobre vegetais e café, e por que 'superalimentos' podem não ser tão super assim.",
    content: (
      <>
        <p className="mb-6 font-medium text-lg leading-relaxed text-slate-700">
          Se você já se sentiu perdido com a quantidade de conselhos conflitantes sobre dieta, você não está sozinho. A cada dia, somos bombardeados com informações sobre o mais novo "superalimento", o suplemento milagroso ou a dieta revolucionária que promete proteger nosso coração e reverter o envelhecimento. A confusão é compreensível, e separar o marketing da ciência real pode parecer uma tarefa impossível.
        </p>
        <p className="mb-6 leading-relaxed text-slate-600">
          É por isso que as descobertas de uma recente e abrangente revisão da literatura científica são tão importantes. Pesquisadores analisaram centenas de estudos para entender o que realmente funciona — e o que não funciona — quando se trata de alimentos, suplementos e a saúde dos nossos vasos sanguíneos. Os resultados revelaram verdades surpreendentes que desafiam muitas crenças populares, expondo temas recorrentes na ciência da nutrição: a enorme lacuna entre a teoria de um nutriente no laboratório e sua real disponibilidade no corpo humano; a complexidade de alimentos que não são simplesmente "bons" ou "maus"; e o fracasso de suplementos populares em demonstrar efeitos concretos em marcadores vasculares específicos.
        </p>
        <p className="mb-8 leading-relaxed text-slate-600">
          Este artigo destila essa pesquisa complexa em cinco dos pontos mais impactantes. O objetivo é simples: fornecer clareza e ajudá-lo a tomar decisões mais informadas sobre sua saúde, com base nas melhores evidências disponíveis, em vez de seguir a última moda.
        </p>

        <h3 className="text-2xl font-bold text-slate-800 mb-4 mt-8">1. Seu suplemento de Vitamina D pode não estar ajudando suas artérias.</h3>
        <p className="mb-4 leading-relaxed text-slate-600">
          A Vitamina D é, sem dúvida, um dos suplementos mais populares do mercado. Essencial para a saúde óssea e a função imunológica, muitos a tomam na esperança de obter amplos benefícios cardiovasculares. No entanto, quando se trata especificamente da saúde vascular, as evidências científicas contam uma história diferente e surpreendente.
        </p>
        <p className="mb-4 leading-relaxed text-slate-600">
          Uma revisão sistemática e meta-análise liderada por Rodriguez e colegas investigou os efeitos da suplementação de Vitamina D na rigidez arterial. A conclusão foi clara: a suplementação não demonstrou efeito em marcadores-chave como a Velocidade da Onda de Pulso (VOP) ou o Índice de Aumento (AIx). Para entender o que isso significa, pense na VOP como a velocidade com que uma vibração viaja por uma mangueira de jardim. Em uma mangueira nova e flexível, a onda é lenta; em uma mangueira velha e rígida, ela viaja muito mais rápido. Nossas artérias funcionam de forma semelhante, e a suplementação de Vitamina D não parece torná-las mais flexíveis. Outros estudos individuais, como o estudo ViDA, também não encontraram diferença entre a Vitamina D e um placebo nesses marcadores após um ano.
        </p>
        <p className="mb-6 leading-relaxed text-slate-600">
          Isso é surpreendente porque desafia a noção de que tomar um suplemento popular se traduz automaticamente em benefícios para todos os aspectos da saúde do coração. Isso destaca uma desconexão crítica entre o marketing de suplementos, que muitas vezes implica benefícios amplos, e as perguntas específicas e direcionadas que a ciência clínica realmente investiga. Embora a Vitamina D seja crucial para outras funções corporais, sua capacidade de melhorar diretamente a saúde arterial é, no mínimo, questionável com base nas evidências atuais.
        </p>

        <h3 className="text-2xl font-bold text-slate-800 mb-4 mt-8">2. A regra de "comer vegetais" é mais complicada do que parece.</h3>
        <p className="mb-4 leading-relaxed text-slate-600">
          A recomendação de comer mais frutas e vegetais é um pilar da nutrição saudável, e por boas razões. Eles são ricos em vitaminas, minerais e fibras. No entanto, quando os cientistas investigaram seu impacto direto na saúde vascular, os resultados foram mais complexos do que o esperado.
        </p>
        <p className="mb-4 leading-relaxed text-slate-600">
          Uma revisão sistemática de ensaios clínicos por Blanch e colegas chegou a uma conclusão inesperada: havia "evidência insuficiente" para associar diretamente o alto consumo de frutas e vegetais a melhores resultados vasculares. Da mesma forma, um ensaio clínico randomizado de 12 meses com pessoas com diabetes descobriu que aumentar a ingestão desses alimentos não teve efeito benéfico na pressão arterial central ou na rigidez arterial.
        </p>
        <p className="mb-6 leading-relaxed text-slate-600">
          Isso significa que você deve parar de comer brócolis? Claro que não. Os benefícios gerais de uma dieta rica em vegetais para a saúde geral são bem documentados. O que essa pesquisa destaca é a complexidade da ciência nutricional. O impacto de um alimento específico em um marcador de saúde específico, como a rigidez arterial, não é tão direto ou garantido quanto comumente se acredita.
        </p>

        <h3 className="text-2xl font-bold text-slate-800 mb-4 mt-8">3. O veredito sobre o café e a saúde vascular ainda está em aberto.</h3>
        <p className="mb-4 leading-relaxed text-slate-600">
          O café é um dos itens dietéticos mais consumidos e debatidos do mundo. É bom ou ruim para o coração? A ciência, de acordo com esta revisão, sugere que a resposta é: depende.
        </p>
        <p className="mb-6 leading-relaxed text-slate-600">
          As evidências são notavelmente conflitantes. Por um lado, uma meta-análise descobriu que o café oferece benefícios a curto prazo para a função endotelial, que é a saúde do revestimento interno dos nossos vasos sanguíneos, responsável por mantê-los relaxados e com bom fluxo. Por outro lado, um estudo transversal associou o consumo crônico e pesado de café (mais de 450 mL por dia) a um aumento da rigidez arterial. Para adicionar ainda mais nuances, um estudo observacional descobriu que o consumo leve a moderado estava associado a uma redução na rigidez arterial e na pressão sanguínea.
          Essa complexidade mostra que os efeitos do café e seu principal componente, a cafeína, não são simplesmente "bons" ou "ruins". Fatores como a quantidade, a frequência e a genética individual provavelmente desempenham um papel, tornando impossível dar uma recomendação única para todos.
        </p>

        <h3 className="text-2xl font-bold text-slate-800 mb-4 mt-8">4. Repensando aquela taça de vinho "saudável".</h3>
        <p className="mb-4 leading-relaxed text-slate-600">
          A crença de que um consumo moderado de álcool, especialmente vinho tinto, é bom para o coração está profundamente enraizada em nossa cultura. No entanto, evidências mais recentes e robustas estão desafiando seriamente essa ideia.
        </p>
        <p className="mb-6 leading-relaxed text-slate-600">
          Embora alguns estudos mais antigos tenham sugerido uma ligação protetora, a revisão destaca uma declaração da Organização Mundial da Saúde (OMS) que é difícil de ignorar: não existe um nível seguro de consumo de álcool. A ciência é clara em um ponto: o consumo excessivo de álcool está inequivocamente associado ao aumento da rigidez arterial, o que é prejudicial à saúde cardiovascular. Quanto aos supostos benefícios do consumo moderado, os pesquisadores observam que é extremamente difícil separar esses efeitos de outros fatores de confusão, como o status socioeconômico. A conclusão é que quaisquer benefícios potenciais são provavelmente superados pelos riscos conhecidos.
        </p>

        <h3 className="text-2xl font-bold text-slate-800 mb-4 mt-8">5. Por que alguns "supernutrientes" não correspondem às expectativas.</h3>
        <p className="mb-4 leading-relaxed text-slate-600">
          A indústria de suplementos é movida pela promessa de "supernutrientes" que podem operar maravilhas em nossa saúde. O resveratrol, um composto encontrado em uvas e frequentemente associado aos benefícios do vinho tinto, é um excelente exemplo. No entanto, a ciência revela uma falha crítica em sua promessa.
        </p>
        <p className="mb-6 leading-relaxed text-slate-600">
          O problema não está no composto em si, mas em nossa capacidade de usá-lo. A revisão destaca um fato crucial: o resveratrol tem uma biodisponibilidade oral de significativamente menos de 1%. Isso ocorre porque ele é extensivamente metabolizado no intestino e no fígado antes mesmo de chegar à corrente sanguínea. Isso significa que, para uma pessoa comum, obter quantidades significativas desse composto a partir de alimentos ou suplementos padrão é praticamente impossível.
        </p>

        <div className="bg-teal-50 p-8 rounded-3xl mt-12 border border-teal-100">
          <h3 className="text-2xl font-bold text-teal-800 mb-4">Além dos Superalimentos: Uma Abordagem Mais Realista</h3>
          <p className="mb-4 leading-relaxed text-slate-700">
            Se há um tema central que emerge desta análise científica abrangente, é que a ciência da nutrição é incrivelmente complexa. Muitas das nossas crenças mais populares sobre alimentos específicos, vitaminas e suplementos para a saúde do coração não são sustentadas por evidências robustas.
          </p>
          <p className="leading-relaxed text-slate-700 font-medium">
            Isso não é motivo para desânimo, mas sim um convite para uma abordagem mais sensata e realista. A chave para escapar do labirinto nutricional não é um mapa para um único superalimento, mas uma bússola que aponta para hábitos fundamentais e baseados em evidências, como uma dieta equilibrada e atividade física regular.
          </p>
        </div>
      </>
    )
  }
];
