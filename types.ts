export enum StigmaId {
  DESEJO = 1,
  REPRESSAO = 2,
  PRAZER = 3,
  OBSESSAO = 4,
  CULPA = 5,
  ORGULHO = 6,
}

export interface Stigma {
  id: StigmaId;
  name: string;
  keywords: string[];
  quote: string;
  description: string; // Additional context if needed
  imageUrl: string;
}

export interface Question {
  id: number;
  text: string;
  targetStigma: StigmaId;
}

export type QuizState = 'INTRO' | 'QUIZ' | 'RESULT';

export interface Answer {
  questionId: number;
  value: number; // 1 to 5
}