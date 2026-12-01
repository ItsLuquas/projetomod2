import fotoCatalogo from "./assets/LG34_3.webp";
import { CardProduto, DetalhesProduto } from "./Produto";
import { useState, useEffect, useRef } from "react";
import "./Equipamentos.css";

const urlApi = import.meta.env.VITE_EQUIPAMENTOS_URL?.trim();
const urlCatalogo = urlApi || `${import.meta.env.BASE_URL}equipamentos.json`;

const categorias = ["Todos", "Periféricos", "Monitores", "Ergonomia", "Hardware"];

function normalizar(termo) {
  return termo.trim().normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}

export default function Produtos({ aoSelecionarProduto }) {
  const [todosProdutos, setProdutos] = useState([]);
  const [estado, setEstado] = useState("carregando");
  const [tentativa, setTentativa] = useState(0);

  useEffect(() => {
    const controle = new AbortController();

    async function carregarEquipamentos() {
      try {
        const resposta = await fetch(urlCatalogo, {
          headers: { Accept: "application/json" },
          signal: controle.signal,
        });
        if (!resposta.ok) throw new Error(`HTTP ${resposta.status}`);

        const dados = await resposta.json();
        if (!Array.isArray(dados)) throw new Error("A rota deve retornar uma lista de equipamentos.");
        const produtos = dados.map(produto => ({
          ...produto,
          specs: produto.specs ?? [],
          imagens: (produto.imagens ?? []).map(nome => {
            if (urlApi) return new URL(nome, resposta.url).href;
            return new URL(`./assets/${nome}`, import.meta.url).href;
          }),
        }));

        if (!controle.signal.aborted) {
          setProdutos(produtos);
          setEstado("pronto");
        }
      } catch {
        if (!controle.signal.aborted) setEstado("erro");
      }
    }

    carregarEquipamentos();
    return () => controle.abort();
  }, [tentativa]);

  const [categoria, setCategoria] = useState("Todos");
  const [busca, setBusca] = useState("");
  const [selecionado, setSelecionado] = useState(null);
  const ultimoBotao = useRef(null);
  const botoes = useRef(new Map());

  useEffect(() => {
    aoSelecionarProduto?.(selecionado?.categoria ?? null);
    if (!selecionado && ultimoBotao.current !== null) {
      botoes.current.get(ultimoBotao.current)?.focus();
      ultimoBotao.current = null;
    }
  }, [selecionado, aoSelecionarProduto]);

  if (selecionado) {
    return <DetalhesProduto produto={selecionado} aoVoltar={() => setSelecionado(null)} />;
  }

  const termo = normalizar(busca);
  const resultados = todosProdutos.filter(produto =>
    (categoria === "Todos" || categoria === produto.filtro) &&
    normalizar(produto.titulo + " " + (produto.nomeBusca ?? "")).includes(termo)
  );

  return (
    <main className="equip-page">
      <header className="banner-home eq-banner">
        <div className="card-conteudo">
          <h1 className="primario">Equipamentos</h1>
          <p className="secundario">Explore monitores, periféricos e hardware para montar seu setup.</p>
          <label className="eq-busca">
            <span aria-hidden="true" className="eq-lupa" />
            <input type="search" aria-label="Buscar equipamento" placeholder="Buscar equipamento" value={busca} onChange={e => setBusca(e.target.value)} />
          </label>
        </div>
        <div className="card-imagem">
          <img src={fotoCatalogo} alt="" />
        </div>
      </header>
      <h2 className="titulo-secao">Categorias</h2>
      <div className="eq-filtros" role="group" aria-label="Filtrar por categoria">
        {categorias.map(item => (
          <button className="card-categoria" key={item} aria-pressed={categoria === item} onClick={() => setCategoria(item)}>
            <span className="linha-detalhe" aria-hidden="true" />
            {item}
          </button>
        ))}
      </div>
      <div className="eq-lista-titulo">
        <h2 className="titulo-secao">Catálogo</h2>
        <span role="status">
          {estado === "carregando" && "Carregando equipamentos…"}
          {estado === "pronto" && `${resultados.length} ${resultados.length === 1 ? "equipamento" : "equipamentos"}`}
        </span>
      </div>
      <div className="grid-recomendacoes eq-grade">
        {resultados.map(produto => (
          <CardProduto key={produto.id} item={produto}
            botaoRef={el => {
              if (el) botoes.current.set(produto.id, el);
              else botoes.current.delete(produto.id);
            }}
            aoVerDetalhes={() => {
              ultimoBotao.current = produto.id;
              setSelecionado(produto);
              window.scrollTo(0, 0);
            }}
          />
        ))}
      </div>
      {estado === "erro" && (
        <div className="eq-vazio" role="alert">
          <h2>Não foi possível carregar os equipamentos.</h2>
          <button className="btn" onClick={() => {
            setEstado("carregando");
            setTentativa(valor => valor + 1);
          }}>Tentar novamente</button>
        </div>
      )}
      {estado === "pronto" && resultados.length === 0 && (
        <div className="eq-vazio">
          <h2>Nenhum equipamento encontrado</h2>
          <button className="btn" onClick={() => { setCategoria("Todos"); setBusca(""); }}>Limpar busca e filtros</button>
        </div>
      )}
    </main>
  );
}