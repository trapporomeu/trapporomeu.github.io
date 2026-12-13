import { Mascot } from 'page-mascot';
import { Icone } from './Icone';

const base = import.meta.env.BASE_URL;

/**
 * A marca do site. No cabeçalho (titulo) é o mascote Kamran, que segue o cursor e reage ao clique;
 * no rodapé, o ícone. O mascote é um botão, então fica fora do link do nome.
 */
export function Marca({ nome, titulo = false }: { nome: string; titulo?: boolean }) {
  if (titulo) {
    return (
      <div className="marca marca-mascote">
        <Mascot
          className="mascote"
          size={60}
          label="Kamran"
          directions={`${base}mascots/kamran-directions.webp`}
          reactions={`${base}mascots/kamran-reactions.webp`}
        />
        <a className="marca-link" href="#sobre">
          <h1 className="marca-nome">{nome}</h1>
        </a>
      </div>
    );
  }
  return (
    <a className="marca" href="#sobre">
      <Icone nome="laptop-coding" />
      <span className="marca-nome">{nome}</span>
    </a>
  );
}
