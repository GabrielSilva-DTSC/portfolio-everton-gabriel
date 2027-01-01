import { references } from './portfolio';
import type { MediaId } from './media';

export interface Experience {
  slug: string;
  title: string;
  role: string;
  summary: string;
  sections: readonly { title: string; text: string }[];
  sources: readonly { label: string; url: string }[];
  gallery?: MediaId[];
}

export const technicalExperiences: Experience[] = [
  {
    slug: 'gremio-etec', title: 'Grêmio estudantil da ETEC', role: 'Vice-presidente',
    summary: 'Organização de atividades culturais, competições e ações de mobilização na ETEC de Cubatão.',
    sections: [
      { title: 'Atividades da escola', text: 'Ajudei a organizar competições escolares e atividades culturais, com iniciativas ligadas a jogos, dança e grafite.' },
      { title: 'Arrecadação comunitária', text: 'A equipe organizou uma campanha coletiva de arrecadação de alimentos em apoio ao Lar Fraterno.' },
    ],
    sources: [{ label: 'Perfil do grêmio', url: references.gremio }],
    gallery: ['gremio-equipe', 'mural-etec', 'doacoes-gremio', 'pedagio-social', 'gremio-fifa', 'halloween-etec', 'curso-grafite'],
  },
  {
    slug: 'power-drinks', title: 'Power Drinks', role: 'Estratégia de pré-venda',
    summary: 'Atividade de empreendedorismo durante a formação técnica em Administração.',
    sections: [{ title: 'Da divulgação ao evento', text: 'Criei a estratégia de pré-venda da equipe. A divulgação antecedeu o evento da escola e integrou a atividade prática de organização de vendas.' }],
    sources: [{ label: 'Perfil do Power Drinks', url: references.powerDrinks }],
    gallery: ['power-drinks', 'power-prevenda'],
  },
  {
    slug: 'forum-sobre-racismo', title: 'Fórum sobre racismo', role: 'Comunicação e transmissão ao vivo',
    summary: 'Atividade de comunicação sobre o fórum organizado na ETEC.',
    sections: [{ title: 'Cobertura do fórum', text: 'Cuidei da transmissão ao vivo e da comunicação do fórum nas redes sociais, como parte do trabalho coletivo da atividade.' }],
    sources: [{ label: 'Perfil do fórum', url: references.forum }],
    gallery: ['forum-comunicacao'],
  },
  {
    slug: 'mtec-news', title: 'MTEC News: Cubatão', role: 'Repórter e apoio à produção',
    summary: 'Jornal escolar produzido em 2022 na ETEC de Cubatão.',
    sections: [{ title: 'Pauta e reportagem', text: 'Participei da pauta, da pesquisa e da produção do jornal. Também atuei como repórter.' }],
    sources: [{ label: 'Assistir ao jornal no YouTube', url: references.jornal }],
  },
];

export const receptionExperience: Experience = {
  slug: 'recepcoes-ufpb', title: 'Recepções unificadas da UFPB', role: 'Voluntariado e articulação',
  summary: 'Acolhimento estudantil nas recepções unificadas da Universidade Federal da Paraíba.',
  sections: [{ title: 'Organização e demandas estudantis', text: 'Atuei como voluntário nas recepções unificadas. Também participei da reunião em que estudantes levaram à Reitoria o pedido de refeições gratuitas para a recepção.' }],
  sources: [],
  gallery: ['recepcao-unificada', 'doacoes-ufpb', 'cracha-recepcao'],
};
