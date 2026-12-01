
import { Link } from "react-router-dom";

import "./Home.css";

import teclado from "./assets/Tk2.jpg";
import monitor from "./assets/LG34.jpg";
import cadeira from "./assets/Miller.webp";

function Home() {
  const produtos = [
    {
      id: 1,
      categoria: "PERIFÉRICOS",
      nome: "Teclado Keychron K2",
      descricao:
        "Wireless 75%, Switches Brown, RGB e layout compacto.",
      preco: "R$ 799,00",
      imagem: teclado,
    },
    {
      id: 2,
      categoria: "MONITORES",
      nome: "Monitor LG Ultrawide 34",
      descricao:
        "Resolução WQHD 144Hz, ideal para tarefas e código.",
      preco: "R$ 2.699,00",
      imagem: monitor,
    },
    {
      id: 3,
      categoria: "ERGONOMIA",
      nome: "Cadeira Herman Miller",
      descricao:
        "Ajuste lombar avançado e estrutura respirável.",
      preco: "R$ 4.200,00",
      imagem: cadeira,
    },
  ];

  return (
    <>
      <section className="home-hero">
        <div className="card-conteudo">
          <h2 className="ciano">
            ESTAÇÃO DE TRABALHO & SETUP
          </h2>

          <h1 className="primario">
            Hub de Setups, Periféricos & Profundidade Dev
          </h1>

          <p className="secundario">
            Descubra os melhores equipamentos, periféricos
            ergonômicos e recomendações de hardware para
            programadores e gamers elevarem seu desempenho.
          </p>

          <div className="botoes-container">
            <Link
              to="/equipamentos"
              className="btn-ciano"
            >
              Explorar equipamentos
            </Link>

            <Link
              to="/guia"
              className="btn"
            >
              Guia de ergonomia
            </Link>
          </div>
        </div>
      </section>

      <section className="secao-categorias">
        <h1 className="titulo-secao">
          Categorias em destaque
        </h1>

        <div className="grid-categorias">
          <div className="card-categoria">
            <div className="linha-detalhe"></div>
            <h3>Periféricos</h3>
            <span>Teclados & mouses</span>
          </div>

          <div className="card-categoria">
            <div className="linha-detalhe"></div>
            <h3>Monitores</h3>
            <span>Ultrawide & Suportes</span>
          </div>

          <div className="card-categoria">
            <div className="linha-detalhe"></div>
            <h3>Ergonomia</h3>
            <span>Cadeiras & Mesas</span>
          </div>

          <div className="card-categoria">
            <div className="linha-detalhe"></div>
            <h3>Hardware</h3>
            <span>GPUs & Processadores</span>
          </div>
        </div>

        <h1 className="titulo-secao secao-margin">
          Recomendações da semana
        </h1>

        <div className="grid-recomendacoes">
          {produtos.map((produto) => (
            <article
              className="caixa"
              key={produto.id}
            >
              <div className="foto">
                <img
                  src={produto.imagem}
                  alt={produto.nome}
                />
              </div>

              <div className="card-corpo">
                <span className="badge-categoria">
                  {produto.categoria}
                </span>

                <h2 className="titulo-produto">
                  {produto.nome}
                </h2>

                <p className="secundario-card">
                  {produto.descricao}
                </p>

                <div className="card-rodape">
                  <h2 className="valor">
                    {produto.preco}
                  </h2>

                  <Link
                    to="/equipamentos"
                    className="btn-ciano-sm"
                  >
                    Ver detalhes
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <footer className="footer-container">
        <span>
          DevDock © 2026 — Projeto Integrador React
        </span>

        <span className="footer-destaque">
          Desenvolvido para Devs & Gamers
        </span>
      </footer>
    </>
  );
}

export default Home;
