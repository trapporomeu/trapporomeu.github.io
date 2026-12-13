// Todo o conteúdo do portfólio mora aqui.

export type Projeto = {
  nome: string;
  linha: string;
  /** Site no ar; o cartão inteiro leva para cá. */
  site?: string;
  /** Repositório público; aparece como botão "Código". Repositórios privados ficam sem. */
  codigo?: string;
  /** Captura de tela em public/capturas/. */
  capa?: string;
  /** Ainda não pronto: cartão cinza, sem clique, com o selo "Em breve". */
  breve?: boolean;
};

export type Contato = { rotulo: string; endereco: string; icone: string };

export const pessoa = {
  nome: 'Romeu Carvalho',
  papel: 'Desenvolvedor web',
  sobre:
    'Sou desenvolvedor web e crio sites e apps para o dia a dia: de projetos 3D para a sala de aula a timers, estúdio de voz e apps de estudo. Cuido para que tudo seja bonito, simples de usar e funcione bem no computador e no celular. Se você tem um projeto em mente, vamos conversar.',
};

const gh = (repo: string) => `https://github.com/trapporomeu/${repo}`;

// Ordem: maiores primeiro.
export const projetos: Projeto[] = [
  {
    nome: 'Geografia 3D',
    linha: 'Para alunos e professores: globo com fusos horários, biomas, relevo e clima em 3D para girar e explorar.',
    site: 'https://trapporomeu.github.io/geografia-3d/',
    codigo: gh('geografia-3d'),
    capa: 'capturas/geografia-3d.png',
  },
  {
    nome: 'História 3D',
    linha: 'Para alunos e professores: aldeias do Xingu e Yanomami, fazenda de café e outras épocas em 3D para visitar.',
    site: 'https://trapporomeu.github.io/historia-3d/',
    codigo: gh('historia-3d'),
    capa: 'capturas/historia-3d.png',
  },
  {
    nome: 'Ciências 3D',
    linha: 'Para alunos e professores: célula animal e vegetal, física e química em modelos 3D que se abrem por partes.',
    site: 'https://trapporomeu.github.io/ciencias-3d/',
    codigo: gh('ciencias-3d'),
    capa: 'capturas/ciencias-3d.png',
  },
  {
    nome: 'Matemática 3D',
    linha: 'Para alunos e professores: material dourado, frações com objetos e sólidos que se montam e se abrem em 3D.',
    site: 'https://trapporomeu.github.io/matematica-3d/',
    codigo: gh('matematica-3d'),
    capa: 'capturas/matematica-3d.png',
  },
  {
    nome: 'Tunebox',
    linha: 'Estúdio de voz com IA no seu computador: clonar vozes, gerar fala e ditar.',
    site: 'https://tunebox-site.vercel.app/',
    codigo: gh('tunebox'),
    capa: 'capturas/tunebox.png',
  },
  {
    nome: 'Hub de Estudos',
    linha: 'Web e Android: foco, lousa, agenda, kanban e uma IA para tirar dúvidas, num lugar só.',
    site: 'https://hubestudosleaf.vercel.app/',
    capa: 'capturas/hub-de-estudos.png',
  },
  {
    nome: 'Revisio',
    linha: 'Plataforma online de cursos de idiomas: inglês, espanhol e português, com vitrine de cursos e certificados.',
    site: 'https://revisio-site.onrender.com/',
    capa: 'capturas/revisio.png',
  },
  {
    nome: 'PenNote',
    linha: 'Cadernos digitais para anotar à mão no tablet ou digitar no computador.',
    capa: 'capturas/pennote.png',
  },
  {
    nome: 'Blocário',
    linha: 'Mais de 150 versões de Minecraft para jogar no navegador, sem instalar.',
    site: 'https://blocario.vercel.app/',
    codigo: gh('blocario'),
    capa: 'capturas/blocario.png',
  },
  {
    nome: 'Faith',
    linha: 'App católico: Bíblia, liturgia diária e orações, com um calendário para marcar as orações feitas, como as de Santa Brígida.',
    site: 'https://faith-lux.vercel.app/',
    capa: 'capturas/faith.png',
  },
  {
    nome: 'Paper Generator',
    linha: 'Mais de 50 modelos de folha para imprimir (pautada, quadriculada, partitura, caligrafia) em PDF, PNG, SVG ou Word.',
    site: 'https://papercreator.vercel.app/',
    capa: 'capturas/paper-generator.png',
  },
  {
    nome: 'Sintonia',
    linha: 'Grupos com canais de texto e salas de voz.',
    site: 'https://sintonia-meet.vercel.app/',
    codigo: gh('sintonia'),
    capa: 'capturas/sintonia.png',
  },
  {
    nome: 'Flip Clock',
    linha: 'Relógio de mesa em tela cheia, com placas que viram e vários temas.',
    site: 'https://trapporomeu.github.io/flip-clock/',
    codigo: gh('flip-clock'),
    capa: 'capturas/flip-clock.png',
  },
  {
    nome: 'Flip Pomodoro',
    linha: 'Ciclos de foco e pausa com placas que viram, música lo-fi e a conta do dia.',
    site: 'https://trapporomeu.github.io/flip-pomodoro/',
    codigo: gh('flip-pomodoro'),
    capa: 'capturas/flip-pomodoro.png',
  },
  {
    nome: 'Timer Flip',
    linha: 'Contagem regressiva em horas, minutos e segundos, com música lo-fi.',
    site: 'https://trapporomeu.github.io/timer-flip/',
    codigo: gh('timer-flip'),
    capa: 'capturas/timer-flip.png',
  },
  {
    nome: 'Table Tennis',
    linha: 'Placar de pingue-pongue com o celular deitado: pontos, saque e partidas de 1 a 7 sets.',
    site: 'https://tabletenniscounter.vercel.app/',
    codigo: gh('table-tennis'),
    capa: 'capturas/table-tennis.png',
  },
  {
    nome: 'Lançador de Dados',
    linha: 'De 1 a 40 dados com pontos, números, emojis, textos ou fotos. Funciona sem internet.',
    site: 'https://trapporomeu.github.io/lancador-de-dados/',
    codigo: gh('lancador-de-dados'),
    capa: 'capturas/lancador-de-dados.png',
  },
  // Projeto ainda não pronto: { nome: '…', linha: '…', breve: true },
];

export const ferramentas = [
  'React',
  'Next.js',
  'TypeScript',
  'Node.js',
  'Vite',
  'Three.js',
  'HTML, CSS e JavaScript',
  'Kotlin + Jetpack Compose',
  'Tauri + Python',
  'Rust',
  'SQL',
  'Vercel + Neon (Postgres)',
  'Render',
  'GitHub Pages',
  'Git',
  'Docker',
];

export const contatos: Contato[] = [
  { rotulo: 'E-mail', endereco: 'mailto:trapporomeu@gmail.com', icone: 'email' },
  { rotulo: 'Instagram', endereco: 'https://www.instagram.com/trapporomeu/', icone: 'instagram-new' },
  { rotulo: 'GitHub', endereco: 'https://github.com/trapporomeu', icone: 'source-code' },
];
