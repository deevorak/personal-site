import { IconName } from '../../shared/components/icon/icon-paths';

export type SolutionTopicKey =
  | 'geral'
  | 'agentes-ia'
  | 'sites-corporativos'
  | 'automacao-processos'
  | 'sistemas-sob-medida'
  | 'case-synapse';

export type CopyFeedbackState = 'idle' | 'copied' | 'failed';

export interface SolutionTopicOption {
  key: SolutionTopicKey;
  label: string;
  shortLabel: string;
  defaultMessage: string;
}

export interface SolutionItem {
  key: SolutionTopicKey;
  title: string;
  icon: IconName;
  summary: string;
  practicalResults: string[];
  segmentExamples: string;
  ctaLabel: string;
}

export interface ImpactScenario {
  key: SolutionTopicKey;
  tabLabel: string;
  headline: string;
  imageUrl: string;
  imageAlt: string;
  beforeTitle: string;
  beforeText: string;
  afterTitle: string;
  afterText: string;
  outcome: string;
  ctaLabel: string;
}

export interface DifferentiatorItem {
  icon: IconName;
  title: string;
  description: string;
}

export interface ProcessStep {
  stepNumber: string;
  title: string;
  description: string;
  outcome: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface TechItem {
  name: string;
  role: string;
  iconUrl: string;
  secondaryIconUrls?: string[];
  highlight?: boolean;
}

export interface TechCategory {
  title: string;
  subtitle: string;
  icon: IconName;
  items: TechItem[];
}

export interface SynapseMetric {
  value: string;
  label: string;
}

export interface SynapseScreenItem {
  key: string;
  tabLabel: string;
  screenTitle: string;
  headline: string;
  description: string;
  highlights: string[];
  impact: string;
  imageUrl: string;
  imageAlt: string;
}

export interface SynapsePilotStep {
  stepNumber: string;
  phase: string;
  title: string;
  description: string;
}

export interface TechBusinessBenefit {
  icon: IconName;
  title: string;
  description: string;
}

export interface ProcessEntryFormat {
  badge: string;
  title: string;
  description: string;
  highlight: string;
}
