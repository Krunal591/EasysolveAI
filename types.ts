export enum Language {
  ENGLISH = 'English',
  HINDI = 'Hindi',
  GUJARATI = 'Gujarati'
}

export interface Step {
  id: number;
  title: string;
  description: string;
}

export interface SolutionData {
  summary: string;
  steps: Step[];
  tools: string[];
  template?: string;
  templateType?: string; // e.g., "Resume", "Email", "Code"
}

export interface HistoryItem {
  id: string;
  problem: string;
  solution: SolutionData;
  date: number;
  language: Language;
}

export type ViewMode = 'HOME' | 'SOLUTION' | 'DASHBOARD';
