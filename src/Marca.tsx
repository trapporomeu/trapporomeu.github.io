import type { CSSProperties } from 'react';
import { Mascot } from 'page-mascot';

const base = import.meta.env.BASE_URL;
const direcoes = `${base}mascots/kamran-directions.webp`;
const reacoes = `${base}mascots/kamran-reactions.webp`;

/**
 * A marca do site, com o mascote Kamran.
 * No cabeçalho (titulo) ele segue o cursor e reage ao clique; é um botão, então fica fora do link do nome.
 * No rodapé ele fica parado, olhando para frente.
 */
export function Marca({ nome, titulo = false }: { nome: string; titulo?: boolean }) {
  if (titulo) {
    return (
      <div className="marca marca-mascote">
        <Mascot className="mascote" size={76} label="Kamran" directions={direcoes} reactions={reacoes} />
        <a className="marca-link" href="#sobre">
          <h1 className="marca-nome">{nome}</h1>
        </a>
      </div>
    );
  }
  const parado = { '--mascote': `url('${direcoes}')` } as CSSProperties;
  return (
    <a className="marca" href="#sobre">
      <span className="mascote-parado" aria-hidden="true" style={parado} />
      <span className="marca-nome">{nome}</span>
    </a>
  );
}
