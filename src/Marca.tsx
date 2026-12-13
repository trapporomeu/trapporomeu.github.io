import { Icone } from './Icone';

// A marca do site. Depois vai virar o mascote (skill page-mascot): troque só o <Icone> daqui.
export function Marca({ nome, titulo = false }: { nome: string; titulo?: boolean }) {
  const Nome = titulo ? 'h1' : 'span';
  return (
    <a className="marca" href="#sobre">
      <Icone nome="laptop-coding" />
      <Nome className="marca-nome">{nome}</Nome>
    </a>
  );
}
