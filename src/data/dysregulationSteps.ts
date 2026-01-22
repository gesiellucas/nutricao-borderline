import { Utensils, Zap, TrendingDown, Flame, BrainCircuit, AlertTriangle } from 'lucide-react';
import { LucideIcon } from 'lucide-react';

export interface DysregulationStep {
  title: string;
  subtitle: string;
  desc: string;
  icon: LucideIcon;
  color: string;
}

export const dysregulationSteps: DysregulationStep[] = [
  {
    title: "1. O Gatilho",
    subtitle: "Alimentos Hiperpalatáveis",
    desc: "Ingestão de ultraprocessados ricos em açúcar refinado e gorduras. O sabor intenso ativa imediatamente os receptores de prazer.",
    icon: Utensils,
    color: "bg-orange-100 text-orange-600 border-orange-200"
  },
  {
    title: "2. O Pico",
    subtitle: "Sequestro Dopaminérgico",
    desc: "Liberação suprafisiológica de dopamina no Nucleus Accumbens. Sensação momentânea de alívio, euforia ou 'anestesia' emocional.",
    icon: Zap,
    color: "bg-yellow-100 text-yellow-600 border-yellow-200"
  },
  {
    title: "3. A Queda",
    subtitle: "Crash Neuroquímico",
    desc: "Queda abrupta da dopamina e glicose (hipoglicemia reativa). O cérebro entra em estado de abstinência e alerta.",
    icon: TrendingDown,
    color: "bg-red-50 text-red-500 border-red-200"
  },
  {
    title: "4. Inflamação",
    subtitle: "Tempestade Sistêmica",
    desc: "Aumento da permeabilidade intestinal (Leaky Gut). Citocinas inflamatórias (IL-6) atravessam a barreira hematoencefálica.",
    icon: Flame,
    color: "bg-red-100 text-red-600 border-red-300"
  },
  {
    title: "5. O Bloqueio",
    subtitle: "Falha do 'Freio' Cerebral",
    desc: "A neuroinflamação inibe o Córtex Pré-Frontal (razão) e hiperativa a Amígdala (emoção/medo). Perda do controle inibitório.",
    icon: BrainCircuit,
    color: "bg-purple-100 text-purple-600 border-purple-200"
  },
  {
    title: "6. A Crise",
    subtitle: "Sintomas Borderline Agudos",
    desc: "Irritabilidade extrema, disforia, sensação de vazio, impulsividade agressiva e comportamentos de risco/autolesão.",
    icon: AlertTriangle,
    color: "bg-purple-200 text-purple-800 border-purple-300"
  }
];
