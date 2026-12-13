import { useEffect, useRef, useState, type RefObject } from 'react';
import { Icone } from './Icone';
import { Marca } from './Marca';
import { contatos, ferramentas, pessoa, projetos, type Projeto } from './dados';

const secoes = [
  { id: 'sobre', nome: 'Sobre', icone: 'about' },
  { id: 'projetos', nome: 'Projetos', icone: 'programming' },
  { id: 'ferramentas', nome: 'Ferramentas', icone: 'toolbox' },
  { id: 'contato', nome: 'Contato', icone: 'email' },
] as const;

type IdSecao = (typeof secoes)[number]['id'];

function useTema() {
  const [tema, setTema] = useState(() => document.documentElement.dataset.tema === 'escuro' ? 'escuro' : 'claro');
  useEffect(() => {
    document.documentElement.dataset.tema = tema;
  }, [tema]);
  const trocar = () => {
    const novo = tema === 'escuro' ? 'claro' : 'escuro';
    localStorage.setItem('tema', novo);
    setTema(novo);
  };
  return [tema, trocar] as const;
}

/** Mede o cabeçalho preso e marca a aba da seção que está na tela. */
function useSecaoAtual(cabecalho: RefObject<HTMLElement | null>, faixa: RefObject<HTMLUListElement | null>) {
  const [atual, setAtual] = useState<IdSecao>('sobre');

  useEffect(() => {
    const el = cabecalho.current;
    if (!el) return;
    const obs = new ResizeObserver(() => {
      document.documentElement.style.setProperty('--topo-fixo', `${el.offsetHeight}px`);
    });
    obs.observe(el);
    return () => obs.disconnect();
  }, [cabecalho]);

  useEffect(() => {
    // Aba clicada: vale no fim da página, onde a seção não chega ao topo. Some quando a pessoa rola.
    let clicada: IdSecao | null = null;
    const calcular = () => {
      const topo = (cabecalho.current?.offsetHeight ?? 0) + 24;
      const noFim = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      let escolhida: IdSecao = secoes[0].id;
      for (const s of secoes) {
        const el = document.getElementById(s.id);
        if (el && el.getBoundingClientRect().top <= topo) escolhida = s.id;
      }
      if (noFim) escolhida = clicada ?? secoes[secoes.length - 1].id;
      setAtual(escolhida);
    };
    const aoClicar = (e: MouseEvent) => {
      const href = (e.target as Element).closest?.('a[href^="#"]')?.getAttribute('href');
      const s = secoes.find((x) => `#${x.id}` === href);
      if (s) clicada = s.id;
    };
    const esquecer = () => { clicada = null; };
    calcular();
    window.addEventListener('scroll', calcular, { passive: true });
    window.addEventListener('resize', calcular);
    document.addEventListener('click', aoClicar);
    window.addEventListener('wheel', esquecer, { passive: true });
    window.addEventListener('touchstart', esquecer, { passive: true });
    window.addEventListener('keydown', esquecer);
    return () => {
      window.removeEventListener('scroll', calcular);
      window.removeEventListener('resize', calcular);
      document.removeEventListener('click', aoClicar);
      window.removeEventListener('wheel', esquecer);
      window.removeEventListener('touchstart', esquecer);
      window.removeEventListener('keydown', esquecer);
    };
  }, [cabecalho]);

  // No celular, rola a faixa para a aba marcada ficar à vista.
  useEffect(() => {
    const aba = faixa.current?.querySelector<HTMLElement>(`a[href="#${atual}"]`);
    const lista = faixa.current;
    if (!aba || !lista || lista.scrollWidth <= lista.clientWidth) return;
    lista.scrollTo({ left: aba.offsetLeft - (lista.clientWidth - aba.offsetWidth) / 2, behavior: 'smooth' });
  }, [atual, faixa]);

  return atual;
}

function CartaoProjeto({ p }: { p: Projeto }) {
  const base = import.meta.env.BASE_URL;
  const destino = p.site ?? p.codigo;
  const capa = (
    <div className="item-capa">
      {p.capa ? <img src={base + p.capa} alt="" loading="lazy" /> : <Icone nome="programming" />}
    </div>
  );

  if (p.breve) {
    return (
      <li>
        <div className="item breve" aria-disabled="true">
          {capa}
          <div className="item-texto">
            <span className="item-selo">Em breve</span>
            <span className="item-nome">{p.nome}</span>
            <span className="item-linha">{p.linha}</span>
          </div>
        </div>
      </li>
    );
  }

  return (
    <li>
      <div className="item">
        {destino && <a className="item-link" href={destino} aria-label={`Abrir ${p.nome}`} />}
        {capa}
        <div className="item-texto">
          <span className="item-nome">{p.nome}</span>
          <span className="item-linha">{p.linha}</span>
        </div>
        {p.codigo && p.site && (
          <a className="item-codigo" href={p.codigo} title="Ver o código" aria-label={`Código de ${p.nome}`}>
            <Icone nome="source-code" />
          </a>
        )}
      </div>
    </li>
  );
}

export function App() {
  const [tema, trocarTema] = useTema();
  const cabecalho = useRef<HTMLElement>(null);
  const faixa = useRef<HTMLUListElement>(null);
  const atual = useSecaoAtual(cabecalho, faixa);
  const rotuloTema = tema === 'escuro' ? 'Usar tema claro' : 'Usar tema escuro';

  return (
    <div className="pagina">
      <header className="cabecalho" ref={cabecalho}>
        <div className="limite topo">
          <Marca nome="Romeu Carvalho" titulo />
          <button className="botao-icone" type="button" onClick={trocarTema} title={rotuloTema} aria-label={rotuloTema}>
            <Icone nome={tema === 'escuro' ? 'sun' : 'crescent-moon'} />
          </button>
        </div>
        <nav className="limite faixa" aria-label="Seções">
          <ul ref={faixa}>
            {secoes.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} aria-current={atual === s.id ? 'true' : undefined}>
                  {s.nome}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main className="limite secoes">
        <section className="secao" id="sobre" aria-labelledby="t-sobre">
          <h2 className="secao-titulo" id="t-sobre"><Icone nome="about" />Sobre</h2>
          <div className="sobre">
            <div>
              <p className="sobre-nome">{pessoa.nome}</p>
              <p className="sobre-papel">{pessoa.papel}</p>
            </div>
            <p>{pessoa.sobre}</p>
          </div>
        </section>

        <section className="secao" id="projetos" aria-labelledby="t-projetos">
          <h2 className="secao-titulo" id="t-projetos"><Icone nome="programming" />Projetos</h2>
          <ul className="itens">
            {projetos.map((p) => <CartaoProjeto key={p.nome + p.linha} p={p} />)}
          </ul>
        </section>

        <section className="secao" id="ferramentas" aria-labelledby="t-ferramentas">
          <h2 className="secao-titulo" id="t-ferramentas"><Icone nome="toolbox" />Ferramentas</h2>
          <ul className="etiquetas">
            {ferramentas.map((f) => <li key={f}>{f}</li>)}
          </ul>
        </section>

        <section className="secao" id="contato" aria-labelledby="t-contato">
          <h2 className="secao-titulo" id="t-contato"><Icone nome="email" />Contato</h2>
          <ul className="contatos">
            {contatos.map((c) => (
              <li key={c.endereco}>
                <a className="botao" href={c.endereco}>
                  <Icone nome={c.icone} />
                  {c.rotulo}
                </a>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer className="limite rodape">
        <Marca nome="Romeu Carvalho" />
        <p className="rodape-credito">
          Ícones: Puffy Filled, por <a href="https://icons8.com">Icons8</a>
        </p>
      </footer>
    </div>
  );
}
