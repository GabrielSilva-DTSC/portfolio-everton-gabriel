import { projects, type Project } from './portfolio';

const olistRepository = 'https://github.com/GabrielSilva-DTSC/sistema-de-venda-olist-projeto-de-banco-de-dados';
const mdneRepository = 'https://github.com/GabrielSilva-DTSC/MDNE---IDEs';

export const technicalProjects: Project[] = [
  {
    slug: 'olist', number: '04', title: 'Olist',
    subtitle: 'Consulta e operação sobre um banco de vendas.',
    category: 'Dados · Banco de dados relacional', theme: 'data',
    role: 'Implementação da aplicação Streamlit',
    highlight: {
      problem: 'Explorar pedidos e seus vínculos em uma base de comércio eletrônico.',
    },
    technologies: [
      { name: 'PostgreSQL', icon: 'postgresql' },
      { name: 'DBeaver', icon: 'dbeaver' },
      { name: 'Supabase', icon: 'supabase' },
    ],
    context: 'Projeto acadêmico de banco de dados',
    presentation: 'Aplicação Streamlit com PostgreSQL',
    summary: 'Uma aplicação para consultar pedidos, itens e relacionamentos do comércio eletrônico e executar operações de cadastro com validação.',
    evidenceNote: 'O commit referenciado registra a implementação do aplicativo e da camada de banco. Os resultados de teste são da base local sintética descrita no guia do projeto.',
    links: [
      { label: 'Demonstração no Streamlit', url: 'https://projeto-olist-sgbd.streamlit.app/' },
      { label: 'Repositório do Olist', url: olistRepository },
      { label: 'Guia e validação local', url: `${olistRepository}/blob/d9e518507280680c98b43740014c2c60a5969a50/docs/guia.md` },
      { label: 'Registro da contribuição', url: `${olistRepository}/commit/d6a2addf9667f408f9f3d8aa808684a992dc05e2` },
    ],
    sections: [
      {
        title: 'Problema de negócio',
        text: 'Como consultar pedidos e relacioná-los a clientes, itens, produtos e vendedores a partir de um banco restaurado? O objetivo foi tornar as cinco tabelas operáveis pelo navegador e facilitar a conferência dos resultados e da estrutura relacional.',
      },
      {
        title: 'Arquitetura e método',
        text: 'O Streamlit apresenta indicadores de pedidos, itens, valores de produtos e frete, além de filtros e consulta paginada. A camada Python com Psycopg acessa o PostgreSQL, compara o esquema encontrado ao de referência e mantém operações de leitura e escrita em transações separadas.',
      },
      {
        title: 'Minha contribuição',
        text: 'Implementei a interface em Streamlit e a integração com as consultas e operações de cadastro. O projeto começa em modo consulta. A edição local, quando habilitada, valida as relações do banco e trata criação de pedidos e itens em uma única transação.',
      },
      {
        title: 'Resultados e limites',
        text: 'O guia documenta seis testes aprovados em um PostgreSQL local descartável, incluindo busca, agregações, reversão de transação, chaves e proteção contra alterações concorrentes. A entrega demonstra SQL, modelagem relacional e desenho de interfaces para dados. O guia descreve o uso local da edição e os requisitos adicionais para habilitar escrita em ambiente compartilhado.',
      },
    ],
  },
  {
    slug: 'mdne', number: '05', title: 'Processamento de linguagem natural na Web',
    subtitle: 'Análise exploratória de comentários e transcrições sobre IDEs.',
    category: 'Dados · Processamento de linguagem natural', theme: 'data',
    role: 'Mapas de agrupamentos de comentários e segmentos transcritos',
    highlight: {
      problem: 'Identificar opiniões e dificuldades em comentários e vídeos sobre ferramentas de desenvolvimento.',
      scope: '1.958 comentários na validação dos agrupamentos',
    },
    technologies: [
      { name: 'YouTube Data API', icon: 'youtube' },
      { name: 'Pandas', icon: 'pandas' },
      { name: 'spaCy', icon: 'spacy' },
      { name: 'pysentimiento', icon: 'pysentimiento' },
      { name: 'Sentence Transformers', icon: 'sentence-transformers' },
      { name: 'scikit-learn', icon: 'scikitlearn' },
      { name: 'Whisper', icon: 'whisper' },
      { name: 'Plotly', icon: 'plotly' },
      { name: 'Streamlit', icon: 'streamlit' },
      { name: 'Codex', icon: 'codex' },
    ],
    context: 'Demonstração acadêmica em equipe',
    presentation: 'Painel Streamlit com três etapas',
    summary: 'O projeto explora menções a IDEs, sentimentos e padrões de conteúdo em comentários e trechos transcritos de vídeos. Minha contribuição foi tornar os agrupamentos exploráveis por meio de mapas.',
    evidenceNote: 'O pull request atribui a Everton os mapas e alterações documentadas nele. As métricas e o processamento das outras etapas descrevem entregas da equipe.',
    links: [
      { label: 'Demonstração no Streamlit', url: 'https://qual-melhor-ide-para-os-devs.streamlit.app/' },
      { label: 'Repositório do projeto de PLN', url: mdneRepository },
      { label: 'Como executar o painel localmente', url: `${mdneRepository}#abrir-o-painel` },
      { label: 'Registro da contribuição nos mapas', url: `${mdneRepository}/pull/3` },
      { label: 'Método e limites da projeção de segmentos', url: `${mdneRepository}/blob/ffbe1dd69603b1c674c8411d98f70953a09fa936/docs/EMBEDDINGS_AUDIO.md` },
    ],
    sections: [
      {
        title: 'Problema de pesquisa',
        text: 'Que menções, opiniões e dificuldades sobre ferramentas de desenvolvimento aparecem em comentários e vídeos? A análise descreve a amostra disponível e explicita a cobertura de cada comparação.',
      },
      {
        title: 'Arquitetura e método',
        text: 'Os pipelines Python salvam saídas que o Streamlit lê. A primeira etapa trabalha menções e sentimento. A segunda usa embeddings de conteúdo, K-means e projeção PCA. A terceira apresenta transcrições temporizadas e resultados audiovisuais. O mapa de segmentos usa o texto transcrito com Sentence Transformers.',
      },
      {
        title: 'Minha contribuição',
        text: 'Contribuí com a visualização dos clusters de comentários na Etapa 2 e com a geração e visualização do mapa de agrupamentos dos segmentos transcritos do vídeo completo na Etapa 3. Os mapas facilitam explorar semelhanças de conteúdo e consultar a distribuição dos exemplos.',
      },
      {
        title: 'Resultados e limites',
        text: 'O projeto documenta oito agrupamentos exploratórios sobre 1.958 comentários. O mapa do vídeo completo reúne 109 segmentos em quatro grupos, um parâmetro escolhido para a análise. As projeções descrevem a amostra e ajudam a explorar seus padrões. Os resultados não constituem ranking representativo de IDEs nem medição validada de precisão dos modelos.',
      },
    ],
  },
];

export const projectCatalog = [
  ...projects.filter(project => project.highlight),
  ...technicalProjects,
  ...projects.filter(project => !project.highlight),
];
