import type { CSSProperties } from 'react';

/** Ícone Puffy Filled (Icons8) usado como máscara: pega a cor do texto. */
export function Icone({ nome }: { nome: string }) {
  const estilo = { '--icone': `url('${import.meta.env.BASE_URL}icones/${nome}.png')` } as CSSProperties;
  return <span className="icone" aria-hidden="true" style={estilo} />;
}
