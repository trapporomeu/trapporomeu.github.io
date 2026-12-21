// Todo o conteúdo do portfólio mora aqui, nos três idiomas (en, pt, es).
import type { Texto } from './idiomas';

export type Projeto = {
  nome: string;
  linha: Texto;
  /** Site no ar; o cartão inteiro leva para cá. */
  site?: string;
  /** Repositório público; aparece como botão "Código". Repositórios privados ficam sem. */
  codigo?: string;
  /** Captura de tela em public/capturas/. */
  capa?: string;
  /** Ainda não pronto: cartão cinza, sem clique, com o selo "Em breve". */
  breve?: boolean;
};

export type Contato = { rotulo: Texto; endereco: string; icone: string };

export const pessoa = {
  nome: 'Romeu Carvalho',
  papel: { en: 'Web developer', pt: 'Desenvolvedor web', es: 'Desarrollador web' } as Texto,
  sobre: {
    en: "I'm a web developer and I build sites and apps for everyday life: from 3D projects for the classroom to timers, a voice studio and study apps. I make sure everything looks good, is simple to use and works well on computers and phones. If you have a project in mind, let's talk.",
    pt: 'Sou desenvolvedor web e crio sites e apps para o dia a dia: de projetos 3D para a sala de aula a timers, estúdio de voz e apps de estudo. Cuido para que tudo seja bonito, simples de usar e funcione bem no computador e no celular. Se você tem um projeto em mente, vamos conversar.',
    es: 'Soy desarrollador web y creo sitios y apps para el día a día: desde proyectos 3D para el aula hasta temporizadores, un estudio de voz y apps de estudio. Me ocupo de que todo sea bonito, fácil de usar y funcione bien en la computadora y en el celular. Si tienes un proyecto en mente, hablemos.',
  } as Texto,
};

const gh = (repo: string) => `https://github.com/trapporomeu/${repo}`;

// Ordem: maiores primeiro.
export const projetos: Projeto[] = [
  {
    nome: 'Geografia 3D',
    linha: {
      en: 'For students and teachers: a globe with time zones, biomes, terrain and climate in 3D to spin and explore.',
      pt: 'Para alunos e professores: globo com fusos horários, biomas, relevo e clima em 3D para girar e explorar.',
      es: 'Para alumnos y profesores: un globo con husos horarios, biomas, relieve y clima en 3D para girar y explorar.',
    },
    site: 'https://trapporomeu.github.io/geografia-3d/',
    codigo: gh('geografia-3d'),
    capa: 'capturas/geografia-3d.png',
  },
  {
    nome: 'História 3D',
    linha: {
      en: 'For students and teachers: Xingu and Yanomami villages, a coffee farm and other eras in 3D to visit.',
      pt: 'Para alunos e professores: aldeias do Xingu e Yanomami, fazenda de café e outras épocas em 3D para visitar.',
      es: 'Para alumnos y profesores: aldeas del Xingú y yanomami, una hacienda de café y otras épocas en 3D para visitar.',
    },
    site: 'https://trapporomeu.github.io/historia-3d/',
    codigo: gh('historia-3d'),
    capa: 'capturas/historia-3d.png',
  },
  {
    nome: 'Ciências 3D',
    linha: {
      en: 'For students and teachers: animal and plant cells, physics and chemistry in 3D models that open up piece by piece.',
      pt: 'Para alunos e professores: célula animal e vegetal, física e química em modelos 3D que se abrem por partes.',
      es: 'Para alumnos y profesores: célula animal y vegetal, física y química en modelos 3D que se abren por partes.',
    },
    site: 'https://trapporomeu.github.io/ciencias-3d/',
    codigo: gh('ciencias-3d'),
    capa: 'capturas/ciencias-3d.png',
  },
  {
    nome: 'Matemática 3D',
    linha: {
      en: 'For students and teachers: base-ten blocks, fractions with objects, and solids that build up and unfold in 3D.',
      pt: 'Para alunos e professores: material dourado, frações com objetos e sólidos que se montam e se abrem em 3D.',
      es: 'Para alumnos y profesores: bloques de base diez, fracciones con objetos y sólidos que se arman y se despliegan en 3D.',
    },
    site: 'https://trapporomeu.github.io/matematica-3d/',
    codigo: gh('matematica-3d'),
    capa: 'capturas/matematica-3d.png',
  },
  {
    nome: 'Tunebox',
    linha: {
      en: 'An AI voice studio on your computer: clone voices, generate speech and dictate.',
      pt: 'Estúdio de voz com IA no seu computador: clonar vozes, gerar fala e ditar.',
      es: 'Un estudio de voz con IA en tu computadora: clonar voces, generar habla y dictar.',
    },
    site: 'https://trapporomeu.github.io/tunebox-site/',
    codigo: gh('tunebox'),
    capa: 'capturas/tunebox.png',
  },
  {
    nome: 'Hub de Estudos',
    linha: {
      en: 'Web and Android: focus, whiteboard, planner, kanban and an AI to answer questions, all in one place.',
      pt: 'Web e Android: foco, lousa, agenda, kanban e uma IA para tirar dúvidas, num lugar só.',
      es: 'Web y Android: enfoque, pizarra, agenda, kanban y una IA para resolver dudas, todo en un solo lugar.',
    },
    site: 'https://hubestudosleaf.vercel.app/',
    capa: 'capturas/hub-de-estudos.png',
  },
  {
    nome: 'Revisio',
    linha: {
      en: 'An online language course platform: English, Spanish and Portuguese, with a course catalog and certificates.',
      pt: 'Plataforma online de cursos de idiomas: inglês, espanhol e português, com vitrine de cursos e certificados.',
      es: 'Plataforma online de cursos de idiomas: inglés, español y portugués, con catálogo de cursos y certificados.',
    },
    site: 'https://revisio-site.onrender.com/',
    capa: 'capturas/revisio.png',
  },
  {
    nome: 'PenNote',
    linha: {
      en: 'Digital notebooks for handwriting on a tablet or typing on a computer.',
      pt: 'Cadernos digitais para anotar à mão no tablet ou digitar no computador.',
      es: 'Cuadernos digitales para escribir a mano en la tableta o teclear en la computadora.',
    },
    capa: 'capturas/pennote.png',
  },
  {
    nome: 'SwordLauncher',
    linha: {
      en: 'Over 150 versions of Minecraft to play in the browser, with nothing to install.',
      pt: 'Mais de 150 versões de Minecraft para jogar no navegador, sem instalar.',
      es: 'Más de 150 versiones de Minecraft para jugar en el navegador, sin instalar nada.',
    },
    site: 'https://swordlauncher.vercel.app/',
    codigo: gh('sword-launcher'),
    capa: 'capturas/swordlauncher.png',
  },
  {
    nome: 'Faith',
    linha: {
      en: 'A Catholic app: the Bible, daily liturgy and prayers, with a calendar to check off the prayers you have said, like those of Saint Bridget.',
      pt: 'App católico: Bíblia, liturgia diária e orações, com um calendário para marcar as orações feitas, como as de Santa Brígida.',
      es: 'App católica: Biblia, liturgia diaria y oraciones, con un calendario para marcar las oraciones hechas, como las de Santa Brígida.',
    },
    site: 'https://faith-lux.vercel.app/',
    capa: 'capturas/faith.png',
  },
  {
    nome: 'Paper Generator',
    linha: {
      en: 'Over 50 printable paper templates (lined, grid, sheet music, handwriting) as PDF, PNG, SVG or Word.',
      pt: 'Mais de 50 modelos de folha para imprimir (pautada, quadriculada, partitura, caligrafia) em PDF, PNG, SVG ou Word.',
      es: 'Más de 50 modelos de hoja para imprimir (rayada, cuadriculada, pentagrama, caligrafía) en PDF, PNG, SVG o Word.',
    },
    site: 'https://papercreator.vercel.app/',
    capa: 'capturas/paper-generator.png',
  },
  {
    nome: 'Flip Clock',
    linha: {
      en: 'A full-screen desk clock with flipping cards and several themes.',
      pt: 'Relógio de mesa em tela cheia, com placas que viram e vários temas.',
      es: 'Reloj de mesa a pantalla completa, con placas que giran y varios temas.',
    },
    site: 'https://trapporomeu.github.io/flip-clock/',
    codigo: gh('flip-clock'),
    capa: 'capturas/flip-clock.png',
  },
  {
    nome: 'Flip Pomodoro',
    linha: {
      en: 'Focus and break cycles with flipping cards, lo-fi music and a daily count.',
      pt: 'Ciclos de foco e pausa com placas que viram, música lo-fi e a conta do dia.',
      es: 'Ciclos de enfoque y descanso con placas que giran, música lo-fi y la cuenta del día.',
    },
    site: 'https://trapporomeu.github.io/flip-pomodoro/',
    codigo: gh('flip-pomodoro'),
    capa: 'capturas/flip-pomodoro.png',
  },
  {
    nome: 'Timer Flip',
    linha: {
      en: 'A countdown in hours, minutes and seconds, with lo-fi music.',
      pt: 'Contagem regressiva em horas, minutos e segundos, com música lo-fi.',
      es: 'Cuenta regresiva en horas, minutos y segundos, con música lo-fi.',
    },
    site: 'https://trapporomeu.github.io/timer-flip/',
    codigo: gh('timer-flip'),
    capa: 'capturas/timer-flip.png',
  },
  {
    nome: 'Table Tennis',
    linha: {
      en: 'A ping-pong scoreboard for your phone in landscape: points, serve and matches of 1 to 7 sets.',
      pt: 'Placar de pingue-pongue com o celular deitado: pontos, saque e partidas de 1 a 7 sets.',
      es: 'Marcador de ping-pong con el celular en horizontal: puntos, saque y partidos de 1 a 7 sets.',
    },
    site: 'https://trapporomeu.github.io/table-tennis/',
    codigo: gh('table-tennis'),
    capa: 'capturas/table-tennis.png',
  },
  {
    nome: 'Lançador de Dados',
    linha: {
      en: 'From 1 to 40 dice with dots, numbers, emojis, text or photos. Works offline.',
      pt: 'De 1 a 40 dados com pontos, números, emojis, textos ou fotos. Funciona sem internet.',
      es: 'De 1 a 40 dados con puntos, números, emojis, textos o fotos. Funciona sin internet.',
    },
    site: 'https://trapporomeu.github.io/lancador-de-dados/',
    codigo: gh('lancador-de-dados'),
    capa: 'capturas/lancador-de-dados.png',
  },
  // Projeto ainda não pronto: { nome: '…', linha: { en: '…', pt: '…', es: '…' }, breve: true },
];

/** Ferramentas: nomes próprios valem nos três idiomas; só o que tem tradução vira Texto. */
export const ferramentas: (string | Texto)[] = [
  'React',
  'Next.js',
  'TypeScript',
  'Node.js',
  'Vite',
  'Three.js',
  { en: 'HTML, CSS and JavaScript', pt: 'HTML, CSS e JavaScript', es: 'HTML, CSS y JavaScript' },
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
  { rotulo: { en: 'Email', pt: 'E-mail', es: 'Correo' }, endereco: 'mailto:trapporomeu@gmail.com', icone: 'email' },
  { rotulo: { en: 'Instagram', pt: 'Instagram', es: 'Instagram' }, endereco: 'https://www.instagram.com/trapporomeu/', icone: 'instagram-new' },
  { rotulo: { en: 'GitHub', pt: 'GitHub', es: 'GitHub' }, endereco: 'https://github.com/trapporomeu', icone: 'source-code' },
];
