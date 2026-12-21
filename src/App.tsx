import { useEffect, useRef, useState, type RefObject } from 'react';
import { Icone } from './Icone';
import { Marca } from './Marca';
import { contatos, ferramentas, pessoa, projetos, type Projeto } from './dados';
import { ehIdioma, idiomaPadrao, idiomas, ui, type Idioma } from './idiomas';

const secoes = [
  { id: 'sobre', icone: 'about' },
  { id: 'projetos', icone: 'programming' },
  { id: 'ferramentas', icone: 'toolbox' },
  { id: 'contato', icone: 'email' },
] as const;

type IdSecao = (typeof secoes)[number]['id'];

/** Idioma escolhido (guardado no aparelho); sem escolha, inglês. Atualiza lang, título e descrição da página. */
function useIdioma() {
  const [idioma, setIdioma] = useState<Idioma>(() => {
    const salvo = localStorage.getItem('idioma');
    return ehIdioma(salvo) ? salvo : idiomaPadrao;
  });
  useEffect(() => {
    document.documentElement.lang = idiomas.find((i) => i.id === idioma)!.lang;
    document.title = ui.titulo[idioma];
    document.querySelector('meta[name="description"]')?.setAttribute('content', ui.descricao[idioma]);
  }, [idioma]);
  const mudar = (novo: Idioma) => {
    localStorage.setItem('idioma', novo);
    setIdioma(novo);
  };
  return [idioma, mudar] as const;
}

/** Botão com a sigla do idioma; abre uma lista com os três. Fecha ao escolher, ao clicar fora ou com Esc. */
function SeletorIdioma({ idioma, mudar }: { idioma: Idioma; mudar: (i: Idioma) => void }) {
  const [aberto, setAberto] = useState(false);
  const raiz = useRef<HTMLDivElement>(null);
  const botao = useRef<HTMLButtonElement>(null);
  const atual = idiomas.find((i) => i.id === idioma)!;
  const rotulo = `${ui.idioma[idioma]}: ${atual.nome}`;

  useEffect(() => {
    if (!aberto) return;
    const fora = (e: PointerEvent) => {
      if (!raiz.current?.contains(e.target as Node)) setAberto(false);
    };
    const tecla = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setAberto(false);
        botao.current?.focus();
      }
    };
    document.addEventListener('pointerdown', fora);
    document.addEventListener('keydown', tecla);
    raiz.current?.querySelector<HTMLButtonElement>('[aria-current="true"]')?.focus();
    return () => {
      document.removeEventListener('pointerdown', fora);
      document.removeEventListener('keydown', tecla);
    };
  }, [aberto]);

  return (
    <div
      className="idioma"
      ref={raiz}
      onBlur={(e) => {
        if (!raiz.current?.contains(e.relatedTarget as Node | null)) setAberto(false);
      }}
    >
      <button
        ref={botao}
        className="botao-idioma"
        type="button"
        aria-expanded={aberto}
        aria-controls="lista-idiomas"
        aria-label={rotulo}
        title={rotulo}
        onClick={() => setAberto((a) => !a)}
      >
        <Icone nome="language" />
        <span>{atual.sigla}</span>
      </button>
      {aberto && (
        <ul className="lista-idiomas" id="lista-idiomas">
          {idiomas.map((i) => (
            <li key={i.id}>
              <button
                type="button"
                lang={i.lang}
                aria-current={i.id === idioma ? 'true' : undefined}
                onClick={() => {
                  mudar(i.id);
                  setAberto(false);
                  botao.current?.focus();
                }}
              >
                {i.nome}
                {i.id === idioma && <Icone nome="checkmark" />}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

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

function CartaoProjeto({ p, idioma }: { p: Projeto; idioma: Idioma }) {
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
            <span className="item-selo">{ui.emBreve[idioma]}</span>
            <span className="item-nome">{p.nome}</span>
            <span className="item-linha">{p.linha[idioma]}</span>
          </div>
        </div>
      </li>
    );
  }

  return (
    <li>
      <div className="item">
        {destino && <a className="item-link" href={destino} aria-label={`${ui.abrir[idioma]} ${p.nome}`} />}
        {capa}
        <div className="item-texto">
          <span className="item-nome">{p.nome}</span>
          <span className="item-linha">{p.linha[idioma]}</span>
        </div>
        {p.codigo && p.site && (
          <a className="item-codigo" href={p.codigo} title={ui.verCodigo[idioma]} aria-label={`${ui.codigoDe[idioma]} ${p.nome}`}>
            <Icone nome="source-code" />
          </a>
        )}
      </div>
    </li>
  );
}

export function App() {
  const [tema, trocarTema] = useTema();
  const [idioma, mudarIdioma] = useIdioma();
  const cabecalho = useRef<HTMLElement>(null);
  const faixa = useRef<HTMLUListElement>(null);
  const atual = useSecaoAtual(cabecalho, faixa);
  const rotuloTema = (tema === 'escuro' ? ui.temaClaro : ui.temaEscuro)[idioma];
  const nomeSecao = (id: IdSecao) => ui.secoes[id][idioma];

  return (
    <div className="pagina">
      <header className="cabecalho" ref={cabecalho}>
        <div className="limite topo">
          <Marca nome="Romeu Carvalho" titulo />
          <nav className="faixa" aria-label={ui.navegacao[idioma]}>
          <ul ref={faixa}>
            {secoes.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} aria-current={atual === s.id ? 'true' : undefined}>
                  {nomeSecao(s.id)}
                </a>
              </li>
            ))}
          </ul>
          </nav>
          <div className="acoes">
            <SeletorIdioma idioma={idioma} mudar={mudarIdioma} />
            <button className="botao-icone tema" type="button" onClick={trocarTema} title={rotuloTema} aria-label={rotuloTema}>
              <Icone nome={tema === 'escuro' ? 'sun' : 'crescent-moon'} />
            </button>
          </div>
        </div>
      </header>

      <main className="limite secoes">
        <section className="secao" id="sobre" aria-labelledby="t-sobre">
          <h2 className="secao-titulo" id="t-sobre"><Icone nome="about" />{nomeSecao('sobre')}</h2>
          <div className="sobre">
            <div>
              <p className="sobre-nome">{pessoa.nome}</p>
              <p className="sobre-papel">{pessoa.papel[idioma]}</p>
            </div>
            <p>{pessoa.sobre[idioma]}</p>
          </div>
        </section>

        <section className="secao" id="projetos" aria-labelledby="t-projetos">
          <h2 className="secao-titulo" id="t-projetos"><Icone nome="programming" />{nomeSecao('projetos')}</h2>
          <ul className="itens">
            {projetos.map((p) => <CartaoProjeto key={p.nome} p={p} idioma={idioma} />)}
          </ul>
        </section>

        <section className="secao" id="ferramentas" aria-labelledby="t-ferramentas">
          <h2 className="secao-titulo" id="t-ferramentas"><Icone nome="toolbox" />{nomeSecao('ferramentas')}</h2>
          <ul className="etiquetas">
            {ferramentas.map((f) => {
              const nome = typeof f === 'string' ? f : f[idioma];
              return <li key={typeof f === 'string' ? f : f.en}>{nome}</li>;
            })}
          </ul>
        </section>

        <section className="secao" id="contato" aria-labelledby="t-contato">
          <h2 className="secao-titulo" id="t-contato"><Icone nome="email" />{nomeSecao('contato')}</h2>
          <ul className="contatos">
            {contatos.map((c) => (
              <li key={c.endereco}>
                <a className="botao" href={c.endereco}>
                  <Icone nome={c.icone} />
                  {c.rotulo[idioma]}
                </a>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer className="limite rodape">
        <Marca nome="Romeu Carvalho" />
        <p className="rodape-credito">© 2026 Romeu Carvalho</p>
      </footer>
    </div>
  );
}
