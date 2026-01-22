import { Fish, CheckCircle2, Utensils, Wheat, TestTube, Grape, HeartPulse, Leaf, AlertOctagon } from 'lucide-react';
import { LucideIcon } from 'lucide-react';

export interface TableRow {
  item: string;
  examples: string;
  mechanism: string;
  benefit: string;
  action: 'Comer' | 'Evitar';
  icon: LucideIcon;
}

export const tableData: TableRow[] = [
  {
    item: "Peixes Gordurosos",
    examples: "Salmão, Sardinha, Cavala, Arenque",
    mechanism: "Ômega-3 (EPA/DHA) modula membranas neuronais e reduz citocinas inflamatórias.",
    benefit: "Redução de agressividade, impulsividade e depressão; maior estabilidade.",
    action: "Comer",
    icon: Fish
  },
  {
    item: "Fermentados e Probióticos",
    examples: "Iogurte, Kefir, Kimchi, Psicobióticos (Lactobacillus/Bifidobacterium)",
    mechanism: "Modulação do Eixo Intestino-Cérebro; síntese de GABA e Serotonina.",
    benefit: "Melhora da ansiedade, irritabilidade e controle de impulsos.",
    action: "Comer",
    icon: CheckCircle2
  },
  {
    item: "Fontes de Triptofano",
    examples: "Ovos, Peru, Frango, Queijo, Tofu, Banana",
    mechanism: "Síntese de Serotonina (5-HT) e Melatonina no SNC.",
    benefit: "Estabilização do humor e melhora da qualidade do sono.",
    action: "Comer",
    icon: Utensils
  },
  {
    item: "Fibras Prebióticas",
    examples: "Cereais integrais, Leguminosas, Inulina, Maçã",
    mechanism: "Produção de Ácidos Graxos de Cadeia Curta (SCFAs); redução da neuroinflamação.",
    benefit: "Redução de sintomas depressivos e reatividade ao estresse.",
    action: "Comer",
    icon: Wheat
  },
  {
    item: "N-acetilcisteína (NAC)",
    examples: "Suplementação (via indicação clínica)",
    mechanism: "Modulação de glutamato e reposição de glutationa (antioxidante).",
    benefit: "Redução de automutilação, impulsividade e irritabilidade.",
    action: "Comer",
    icon: TestTube
  },
  {
    item: "Lítio Nutricional",
    examples: "Baixa dosagem (Suplementação)",
    mechanism: "Aumento de BDNF e neuroproteção.",
    benefit: "Redução de surtos de raiva e agressividade.",
    action: "Comer",
    icon: TestTube
  },
  {
    item: "Polifenóis",
    examples: "Frutas Vermelhas (Berries), Vegetais coloridos",
    mechanism: "Redução de inflamação sistêmica e proteção neuronal.",
    benefit: "Melhora cognitiva e redução de sintomas depressivos.",
    action: "Comer",
    icon: Grape
  },
  {
    item: "Suco de Beterraba e Alho",
    examples: "In natura ou extrato",
    mechanism: "Aumento de Óxido Nítrico e vasodilatação.",
    benefit: "Redução da pressão arterial e melhora metabólica.",
    action: "Comer",
    icon: HeartPulse
  },
  {
    item: "Abacate",
    examples: "Fruta in natura",
    mechanism: "Gorduras monoinsaturadas para suporte estrutural neuronal.",
    benefit: "Controle de energia e redução de comportamentos impulsivos.",
    action: "Comer",
    icon: CheckCircle2
  },
  {
    item: "Dieta Plant-based",
    examples: "Foco em vegetais, grãos e sementes",
    mechanism: "Modulação anti-inflamatória sistêmica.",
    benefit: "Alívio geral dos sintomas via redução da inflamação.",
    action: "Comer",
    icon: Leaf
  },
  {
    item: "Dieta Estilo Ocidental",
    examples: "Ultraprocessados, Fast-food, Excesso de Açúcar/Gordura Saturada",
    mechanism: "Aumento da inflamação sistêmica e disbiose intestinal.",
    benefit: "PREJUÍZO: Piora depressão, ansiedade e riscos metabólicos.",
    action: "Evitar",
    icon: AlertOctagon
  }
];
