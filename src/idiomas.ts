// Idiomas do site e os textos da interface. O conteúdo (projetos, sobre) fica em dados.ts.

export type Idioma = 'en' | 'pt' | 'es';

/** Um texto nos três idiomas. */
export type Texto = Record<Idioma, string>;

/** Inglês é o padrão: vale quando a pessoa ainda não escolheu. */
export const idiomaPadrao: Idioma = 'en';

export const idiomas: { id: Idioma; sigla: string; nome: string; lang: string }[] = [
  { id: 'en', sigla: 'EN', nome: 'English', lang: 'en' },
  { id: 'pt', sigla: 'PT', nome: 'Português', lang: 'pt-BR' },
  { id: 'es', sigla: 'ES', nome: 'Español', lang: 'es' },
];

export const ehIdioma = (v: unknown): v is Idioma => v === 'en' || v === 'pt' || v === 'es';

export const ui = {
  titulo: { en: 'Romeu · Portfolio', pt: 'Romeu · Portfólio', es: 'Romeu · Portafolio' },
  descricao: {
    en: 'Code projects by Romeu Carvalho.',
    pt: 'Projetos de código de Romeu Carvalho.',
    es: 'Proyectos de código de Romeu Carvalho.',
  },
  secoes: {
    sobre: { en: 'About', pt: 'Sobre', es: 'Sobre mí' },
    projetos: { en: 'Projects', pt: 'Projetos', es: 'Proyectos' },
    ferramentas: { en: 'Tools', pt: 'Ferramentas', es: 'Herramientas' },
    contato: { en: 'Contact', pt: 'Contato', es: 'Contacto' },
  },
  navegacao: { en: 'Sections', pt: 'Seções', es: 'Secciones' },
  temaEscuro: { en: 'Use dark theme', pt: 'Usar tema escuro', es: 'Usar tema oscuro' },
  temaClaro: { en: 'Use light theme', pt: 'Usar tema claro', es: 'Usar tema claro' },
  idioma: { en: 'Language', pt: 'Idioma', es: 'Idioma' },
  emBreve: { en: 'Coming soon', pt: 'Em breve', es: 'Próximamente' },
  abrir: { en: 'Open', pt: 'Abrir', es: 'Abrir' },
  verCodigo: { en: 'View the code', pt: 'Ver o código', es: 'Ver el código' },
  codigoDe: { en: 'Code for', pt: 'Código de', es: 'Código de' },
} satisfies Record<string, Texto | Record<string, Texto>>;
