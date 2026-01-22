import { Brain, CircuitBoard, Waves, Activity, Zap, Leaf } from 'lucide-react';
import { LucideIcon } from 'lucide-react';

export interface PhysiologyItem {
  organ: string;
  icon: LucideIcon;
  function: string;
  impact: string;
}

export interface PhysiologyGroup {
  system: string;
  color: string;
  items: PhysiologyItem[];
}

export const physiologyData: PhysiologyGroup[] = [
  {
    system: "Sistema Neurológico",
    color: "bg-purple-100 text-purple-700",
    items: [
      {
        organ: "Amígdala",
        icon: Brain,
        function: "Processamento emocional e detecção de ameaças.",
        impact: "Hiperatividade e hipersensibilidade metabólica. Dispara respostas desproporcionais a frustrações ou medo de abandono."
      },
      {
        organ: "Córtex Cingulado Anterior",
        icon: CircuitBoard,
        function: "Regulação afetiva e controle executivo.",
        impact: "Volume reduzido e anormalidades na ativação. Dificuldade em inibir comportamentos impulsivos e autolesivos."
      },
      {
        organ: "Hipocampo",
        icon: Waves,
        function: "Memória contextual e aprendizado.",
        impact: "Volumes reduzidos associados a traumas. Dietas hipercalóricas prejudicam tarefas dependentes desta área."
      }
    ]
  },
  {
    system: "Sistema Neuroendócrino",
    color: "bg-orange-100 text-orange-700",
    items: [
      {
        organ: "Eixo HPA",
        icon: Activity,
        function: "Resposta central ao estresse (Cortisol).",
        impact: "Desregulação crônica mantém o corpo em 'alerta biológico' constante, exacerbando a instabilidade afetiva."
      },
      {
        organ: "Circuito de Recompensa",
        icon: Zap,
        function: "Processamento de prazer (Dopamina).",
        impact: "Hipofunção dopaminérgica leva à busca por 'alívio rápido' em alimentos hiperpalatáveis (açúcar/gordura)."
      }
    ]
  },
  {
    system: "Sistema Digestório",
    color: "bg-emerald-100 text-emerald-700",
    items: [
      {
        organ: "Microbiota Intestinal",
        icon: Leaf,
        function: "Imunorregulação e produção de neurotransmissores.",
        impact: "Disbiose (desequilíbrio bacteriano) aumenta a neuroinflamação, piorando a irritabilidade e agressividade."
      }
    ]
  }
];
