import { Stigma, Question, StigmaId } from './types';

export const ASSETS = {
  FULL_SYMBOL: "https://files.catbox.moe/imo5oi.png",
  EMPTY_SYMBOL: "https://files.catbox.moe/629e48.png",
};

export const STIGMAS: Stigma[] = [
  {
    id: StigmaId.DESEJO,
    name: "Desejo, Ambição, Inveja e Fome",
    keywords: ["Ambição", "Inveja", "Fome"],
    quote: "Encare o limiar e retorne à tua forma pristina.",
    description: "",
    imageUrl: "https://files.catbox.moe/czczgi.png",
  },
  {
    id: StigmaId.REPRESSAO,
    name: "Repressão, Ira, Rancor, Frustração e Rebeldia",
    keywords: ["Ira", "Rancor", "Rebeldia"],
    quote: "Liberta tua cólera primordial e aniquila a díade.",
    description: "",
    imageUrl: "https://files.catbox.moe/f7uuol.png",
  },
  {
    id: StigmaId.PRAZER,
    name: "Prazer, Euforia, Luxúria e Gula",
    keywords: ["Prazer", "Euforia", "Gula"],
    quote: "Farta-te em um banquete superior à tua fome e sorva insaciável além da tua sede.",
    description: "",
    imageUrl: "https://files.catbox.moe/xdvmg8.png",
  },
  {
    id: StigmaId.OBSESSAO,
    name: "Obsessão, Lealdade, Paixão e Servidão",
    keywords: ["Obsessão", "Lealdade", "Servidão"],
    quote: "Testifica tua lealdade e sangra sob as mãos de teu vínculo.",
    description: "",
    imageUrl: "https://files.catbox.moe/pl8vj4.png",
  },
  {
    id: StigmaId.CULPA,
    name: "Culpa, Arrependimento, Vergonha e Sofrimento",
    keywords: ["Culpa", "Arrependimento", "Sofrimento"],
    quote: "Carrega o fardo daquele sucumbido em teu amparo.",
    description: "",
    imageUrl: "https://files.catbox.moe/xdvmg8.png", // Note: Provided URL same as Prazer
  },
  {
    id: StigmaId.ORGULHO,
    name: "Orgulho, Desprezo e Arrogância",
    keywords: ["Orgulho", "Desprezo", "Arrogância"],
    quote: "Abata incólume o indigno que ousaria te flagelar.",
    description: "",
    imageUrl: "https://files.catbox.moe/96bu5f.png",
  },
];

export const QUESTIONS: Question[] = [
  // Stigma 1: Desejo
  { id: 1, text: "Sinto que nunca estou satisfeito com o que conquistei; sempre preciso de mais.", targetStigma: StigmaId.DESEJO },
  { id: 2, text: "Frequentemente me pego desejando a vida ou as posses de outros.", targetStigma: StigmaId.DESEJO },
  { id: 3, text: "A ambição é o combustível que move todas as minhas ações.", targetStigma: StigmaId.DESEJO },
  
  // Stigma 2: Repressão
  { id: 4, text: "Guardo rancor por muito tempo, esperando o momento certo de agir.", targetStigma: StigmaId.REPRESSAO },
  { id: 5, text: "Sinto uma raiva latente que preciso me esforçar para controlar.", targetStigma: StigmaId.REPRESSAO },
  { id: 6, text: "Tenho vontade de destruir as estruturas que me limitam.", targetStigma: StigmaId.REPRESSAO },

  // Stigma 3: Prazer
  { id: 7, text: "Prefiro viver um momento de êxtase intenso, mesmo que traga consequências ruins depois.", targetStigma: StigmaId.PRAZER },
  { id: 8, text: "Tenho dificuldade em negar meus impulsos e desejos físicos.", targetStigma: StigmaId.PRAZER },
  { id: 9, text: "A busca pelo prazer é o sentido final da existência.", targetStigma: StigmaId.PRAZER },

  // Stigma 4: Obsessão
  { id: 10, text: "Quando amo ou me dedico a algo, faço isso de forma total e absoluta.", targetStigma: StigmaId.OBSESSAO },
  { id: 11, text: "Me sinto perdido sem alguém ou algo a quem servir ou proteger.", targetStigma: StigmaId.OBSESSAO },
  { id: 12, text: "A lealdade é mais importante do que a própria vida.", targetStigma: StigmaId.OBSESSAO },

  // Stigma 5: Culpa
  { id: 13, text: "Frequentemente revivo meus erros do passado e me puno por eles.", targetStigma: StigmaId.CULPA },
  { id: 14, text: "Sinto que sou responsável pelo sofrimento das pessoas ao meu redor.", targetStigma: StigmaId.CULPA },
  { id: 15, text: "Carrego um peso no peito que parece nunca aliviar.", targetStigma: StigmaId.CULPA },

  // Stigma 6: Orgulho
  { id: 16, text: "Sinto que a maioria das pessoas não está no meu nível intelectual ou moral.", targetStigma: StigmaId.ORGULHO },
  { id: 17, text: "Não tolero desrespeito; quem me afronta deve pagar.", targetStigma: StigmaId.ORGULHO },
  { id: 18, text: "Confio apenas no meu próprio julgamento, acima de qualquer outro.", targetStigma: StigmaId.ORGULHO },
];

export const SHUFFLED_QUESTIONS = [...QUESTIONS].sort(() => Math.random() - 0.5);