type CareerLink = { label: string; href: string };

type CareerSection = {
  id: string;
  title: string;
  paragraphs: readonly string[];
};

export type CareerPhoto = {
  src: string;
  width: number;
  height: number;
  variants: readonly { src: string; width: number }[];
  alt: string;
  caption: string;
  credit?: string;
};

export type CareerExperience = {
  slug: string;
  title: string;
  role: string;
  summary: string;
  competencies: readonly string[];
  sections: readonly CareerSection[];
  sources: readonly CareerLink[];
  photo?: CareerPhoto;
};

const photoWidths = [360, 720, 1200] as const;

function careerPhoto(id: string, height: number, alt: string, caption: string, credit?: string): CareerPhoto {
  const base = `media/carreira/${id}`;
  return {
    src: `${base}-1200.webp`,
    width: 1200,
    height,
    variants: photoWidths.map(width => ({ src: `${base}-${width}.webp`, width })),
    alt,
    caption,
    credit,
  };
}

// A coluna de meta diária da aba de Everton usa o mesmo parâmetro nas 21 linhas.
export const ejaDailyGoalCents = 5000;

// Datas e valores registrados na aba de Everton, em centavos.
export const ejaLaunchRecords: readonly { date: string; amountCents: number | null }[] = [
  { date: '2026-11-10', amountCents: 5000 },
  { date: '2026-11-11', amountCents: 2400 },
  { date: '2026-11-12', amountCents: 8000 },
  { date: '2026-11-13', amountCents: 7750 },
  { date: '2026-11-14', amountCents: 2000 },
  { date: '2026-11-15', amountCents: 0 },
  { date: '2026-11-16', amountCents: 4515 },
  { date: '2026-11-17', amountCents: 10250 },
  { date: '2026-11-18', amountCents: 8573 },
  { date: '2026-11-19', amountCents: 6250 },
  { date: '2026-11-20', amountCents: 2250 },
  { date: '2026-11-21', amountCents: 0 },
  { date: '2026-11-22', amountCents: 5250 },
  { date: '2026-11-23', amountCents: 13300 },
  { date: '2026-11-24', amountCents: 2000 },
  { date: '2026-11-25', amountCents: 5436 },
  { date: '2026-11-26', amountCents: 5550 },
  { date: '2026-11-27', amountCents: 9500 },
  { date: '2026-11-28', amountCents: 1500 },
  { date: '2026-11-29', amountCents: 0 },
  { date: '2026-12-01', amountCents: 12900 },
];

export const careerExperiences: readonly CareerExperience[] = [
  {
    slug: 'eja-consultoria',
    title: 'EJA Consultoria',
    role: 'Trainee em consultoria e empreendedorismo',
    summary: 'Formação em gestão e um desafio de negócios para testar o que era possível fazer com capital inicial limitado.',
    competencies: ['Planejamento estratégico', 'Comercial', 'Modelagem de processos', 'Marketing', 'Análise de registros'],
    sections: [
      {
        id: 'formacao-trainee',
        title: 'Formação trainee',
        paragraphs: [
          'Ingressei como trainee na EJA Consultoria, empresa júnior de Administração da UFPB que atua em gestão e projetos organizacionais. O processo teve dois meses de formação com pós-juniores em planejamento estratégico, comercial, modelagem de processos e marketing.',
          'Usei essa formação para conectar decisões comerciais, acompanhamento de registros e organização de processos em uma experiência empreendedora.',
        ],
      },
      {
        id: 'desafio-dos-5-reais',
        title: 'Desafio dos R$ 5',
        paragraphs: [
          'O desafio começou com R$ 5 de capital para seis pessoas. Minha parte era R$ 5 ÷ 6, aproximadamente R$ 0,83. Esse valor era o capital de partida. O desafio durou cerca de três semanas.',
          'A regra permitia vender produtos e vedava a prestação de serviços. Trabalhei com doces gourmet, rifas e brindes ligados aos doces.',
          'O gráfico usa as datas e os valores registrados na minha aba da planilha, de 10 de novembro a 1º de dezembro de 2026. A soma usa apenas a coluna de lançamentos. Promessas mencionadas nas observações ficam fora dos valores exibidos.',
          'A confirmação do que foi recebido, da parcela individual dos valores compartilhados e dos custos é necessária para apurar receita recebida e lucro.',
        ],
      },
      {
        id: 'reconhecimento-aurora',
        title: 'Reconhecimento no trainee e Prêmio PB',
        paragraphs: [
          'Fiquei entre os três melhores desempenhos do trainee e recebi um ingresso para o Aurora, promovido pela PB Júnior.',
          'No Prêmio PB 2026, a EJA Consultoria recebeu o reconhecimento coletivo Postura de Bando.',
        ],
      },
    ],
    sources: [
      { label: 'Empresas juniores da UFPB', href: 'https://www.proex.ufpb.br/empresas-juniores/' },
      { label: 'Reconhecimento coletivo da EJA no Prêmio PB 2026', href: 'https://www.ufpb.br/noticias/empresas-juniores-da-ufpb-recebem-reconhecimento-no-premio-pb-2026/' },
    ],
    photo: careerPhoto(
      'eja-premiacao', 800,
      'Integrantes da EJA Consultoria reunidos no palco do Prêmio PB.',
      'A EJA Consultoria no Prêmio PB 2026, onde recebeu o reconhecimento coletivo Postura de Bando.',
      'Foto de Luiz Monteiro. Identificação do evento por Everton Gabriel.',
    ),
  },
  {
    slug: 'dce-ufpb',
    title: 'DCE da UFPB',
    role: 'Coordenador Geral de Finanças',
    summary: 'Em 2026, a UFPB reunia mais de 39 mil estudantes, com quatro campi e presença em seis cidades. O DCE representa estudantes dos quatro campi.',
    competencies: ['Gestão financeira', 'Modelagem de processos', 'Governança', 'Planejamento', 'Transparência'],
    sections: [
      {
        id: 'representacao-estudantil',
        title: 'Representação e finanças',
        paragraphs: [
          'Assumi a Coordenação Geral de Finanças do Diretório Central dos Estudantes da UFPB. Na divulgação de 9 de novembro de 2026, a UFPB informou 25.582 estudantes matriculados na graduação. O balanço institucional de 2 de dezembro informou mais de 39 mil estudantes no conjunto da graduação, pós-graduação e cursos técnicos.',
          'A estrutura multicampi abrange João Pessoa, Santa Rita, Areia, Bananeiras, Rio Tinto e Mamanguape. A unidade de Santa Rita é vinculada ao Campus I. Esses números dão contexto à representação institucional do DCE. Minha atuação está concentrada na coordenação financeira e patrimonial.',
        ],
      },
      {
        id: 'carteiras-estudantis',
        title: 'Fluxo de carteiras estudantis',
        paragraphs: [
          'Organizei o fluxo de trabalho para a produção de carteiras estudantis com o objetivo de ampliar a arrecadação da entidade. Essa experiência reuniu planejamento financeiro e modelagem de processos em uma rotina de atendimento aos estudantes.',
        ],
      },
      {
        id: 'portal-da-transparencia',
        title: 'Portal da Transparência',
        paragraphs: [
          'Desenvolvo um Portal da Transparência com o objetivo de facilitar a consulta às informações financeiras e à prestação de contas do DCE.',
        ],
      },
    ],
    sources: [
      { label: 'Posse e representação nos campi · DCE/UFPB', href: 'https://www.dceufpb.org/not%C3%ADcias/toma-posse-a-nova-gest%C3%A3o-dce-o-amanh%C3%A3-%C3%A9-coletivo-na-ufpb' },
      { label: 'Matrículas na graduação · UFPB, 9 de novembro de 2026', href: 'https://www.ufpb.br/noticias/ufpb-que-transforma-evento-marca-dois-anos-da-gestao-e-apresenta-resultados-da-universidade/' },
      { label: 'Estudantes em todos os níveis e campi · UFPB, dezembro de 2026', href: 'https://www.ufpb.br/painel-de-destaques/ufpb-completa-71-anos-como-espaco-de-formacao-conhecimento-e-transformacao-de-vidas/' },
      { label: 'Quatro campi e seis municípios · Calendário acadêmico da UFPB', href: 'https://www.ufpb.br/noticias/ufpb-define-calendarios-academicos-dos-cursos-presenciais-para-o-ano-de-2027/' },
    ],
    photo: careerPhoto(
      'dce-posse', 675,
      'Registro de grupo no evento de posse da gestão do DCE da UFPB.',
      'Posse de Everton na coordenação de finanças do DCE/UFPB.',
    ),
  },
  {
    slug: 'sondagem-pb',
    title: 'Sondagem PB',
    role: 'Bolsista de extensão',
    summary: 'Pesquisa aplicada aos diagnósticos socioeconômicos dos municípios da Região Metropolitana de João Pessoa.',
    competencies: ['Análise socioeconômica', 'Pesquisa aplicada', 'Leitura de indicadores', 'Comunicação de evidências'],
    sections: [
      {
        id: 'pesquisa-e-territorio',
        title: 'Pesquisa e território',
        paragraphs: [
          'Atuo como bolsista no Sondagem PB, projeto de extensão vinculado a Ciências Econômicas da UFPB. O projeto produz diagnósticos socioeconômicos para compreender os municípios paraibanos, com atenção à Região Metropolitana de João Pessoa.',
          'Essa experiência aproxima minha formação em Ciência de Dados da leitura de indicadores e dos desafios de transformar evidências sobre o território em informação para decisões públicas.',
        ],
      },
      {
        id: 'encontros-e-ods',
        title: 'Encontros e desenvolvimento municipal',
        paragraphs: [
          'Participei de atividades com ex-integrantes do Sondagem PB e do encontro da Trilha dos Objetivos de Desenvolvimento Sustentável promovido pela Associação Brasileira de Municípios. O projeto apoiou a etapa realizada na UFPB.',
        ],
      },
    ],
    sources: [
      { label: 'UFPB · Trilha dos ODS e participação institucional do Sondagem PB', href: 'https://www.proex.ufpb.br/eventos/ufpb-recebe-trilha-dos-ods-para-discutir-o-desenvolvimento-sustentavel-dos-municipios/' },
    ],
    photo: careerPhoto(
      'sondagem-encontro', 1600,
      'Grupo do Sondagem PB reunido diante de uma parede laranja.',
      'Encontro do projeto de extensão Sondagem PB.',
    ),
  },
  {
    slug: 'centro-academico',
    title: 'Centro Acadêmico de Ciência de Dados para Negócios',
    role: 'Cofundação, representação estudantil e organização de eventos',
    summary: 'Articulação de pessoas e instituições para acolher ingressantes e aproximar estudantes de pesquisa, ensino e mercado.',
    competencies: ['Gestão de projetos', 'Liderança', 'Comunicação institucional', 'Articulação de parceiros', 'Organização de eventos'],
    sections: [
      {
        id: 'fundacao-e-representacao',
        title: 'Fundação e representação',
        paragraphs: [
          'Cofundei o Centro Acadêmico de Ciência de Dados para Negócios e organizei a assembleia de fundação. Atuo nas diretorias de Relações Institucionais e de Cultura, Esporte e Eventos.',
        ],
      },
      {
        id: 'recepcao-dos-ingressantes',
        title: 'Recepção dos ingressantes de 2026.2',
        paragraphs: [
          'Organizei a recepção pelo Centro Acadêmico, articulando os laboratórios LEMA e LAGID e uma aluna embaixadora da Google. A programação também contou com a atlética, monitores, um intercambista e a coordenação do curso.',
        ],
      },
      {
        id: 'mercado-e-vestibular',
        title: 'Diálogo com o mercado e orientação aos vestibulandos',
        paragraphs: [
          'Organizei uma palestra com uma gestora de Gente e Gestão da Ambev e desenvolvi uma coletânea informativa sobre o curso para vestibulandos.',
        ],
      },
    ],
    sources: [
      { label: 'Perfil do Centro Acadêmico', href: 'https://www.instagram.com/cacdn.ufpb/' },
    ],
    photo: careerPhoto(
      'cacdn-recepcao', 1600,
      'Grupo da recepção reunido ao lado da placa do Centro de Ciências Sociais Aplicadas da UFPB.',
      'Recepção dos ingressantes de Ciência de Dados para Negócios pelo Centro Acadêmico.',
    ),
  },
  {
    slug: 'comissao-integridade-academica',
    title: 'Comissão de Integridade Acadêmica do CCSA',
    role: 'Membro titular discente da CIAC/CCSA',
    summary: 'Discussões sobre plágio e uso de inteligência artificial no Centro de Ciências Sociais Aplicadas da UFPB.',
    competencies: ['Integridade acadêmica', 'Uso responsável de inteligência artificial'],
    sections: [
      {
        id: 'plagio-e-inteligencia-artificial',
        title: 'Plágio e inteligência artificial',
        paragraphs: [
          'Fui designado membro titular discente da Comissão de Integridade Acadêmica do Centro (CIAC), no Centro de Ciências Sociais Aplicadas da UFPB, pela Portaria nº 32/2026 do CCSA, de 28 de setembro de 2026.',
          'Participei de discussões sobre a prevenção do plágio acadêmico e o uso de ferramentas de inteligência artificial em atividades acadêmicas.',
        ],
      },
    ],
    sources: [
      { label: 'Portaria nº 32/2026 do CCSA · Boletim de Serviço nº 43, p. 48', href: 'https://sig-arq.ufpb.br/arquivos/2026037122452b95803693bd41e41b5d7/BS_43-2026.pdf#page=48' },
      { label: 'Política de Integridade Acadêmica e Científica da UFPB', href: 'https://www.ufpb.br/noticias/ufpb-publica-nova-politica-de-integridade-academica-e-cientifica-e-define-regras-para-uso-de-ia-em-trabalhos-academicos/' },
    ],
  },
];
