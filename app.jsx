import { CardProduto, DetalhesProduto } from "./Produto"
import heroImg from './assets/hero.png'
import './App.css'
import banner from './assets/banner.jpg'
import { useState } from 'react'
import Equipamentos from './Equipamentos'

// Teclado
import tecladoImg1 from './assets/Teclado Mecânico_img1.webp'
import tecladoImg2 from './assets/Teclado Mecânico_img2.webp'
import tecladoImg3 from './assets/Teclado Mecânico_img3.webp'
import tecladoImg4 from './assets/Teclado Mecânico_img4.webp'

// Monitor
import monitorImg1 from './assets/LG34_1.webp'
import monitorImg2 from './assets/LG34_2.webp'
import monitorImg3 from './assets/LG34_3.webp'
import monitorImg4 from './assets/LG34_4.webp'

// Cadeira
import cadeiraImg1 from './assets/Cadeira Herman Miller_img1.webp'
import cadeiraImg2 from './assets/Cadeira Herman Miller_img2.webp'
import cadeiraImg3 from './assets/Cadeira Herman Miller_img3.webp'
import cadeiraImg4 from './assets/Cadeira Herman Miller_img4.webp'

const produtos = [
  {
    id: 1,
    categoria: "HARDWARE",
    selo: "SELO ERGONÔMICO",
    titulo: "Teclado Mecânico Keychron K2 V2",
    subtitulo: "Wireless Custom | Switch Gateron Brown",
    rating: 4.9,
    ratingTexto: "5.0 (Recomendado para Devs)",
    avaliacoes: 156,
    descricaoCurta: "Teclado compacto 75% projetado para digitação prolongada. Conexão Bluetooth para até 3 dispositivos simultâneos com layout Mac/Windows.",
    valor: "R$ 650,00",
    imagens: [tecladoImg1, tecladoImg2, tecladoImg3, tecladoImg4],
    specs: [
      { label: "Switches", valor: "Gateron Brown (Tátil / Silencioso)" },
      { label: "Conexão", valor: "Bluetooth 5.1 & Cabo USB-C" },
      { label: "Bateria", valor: "4000 mAh (Até 240 horas)" }
    ],
    ergonomiaTitulo: "Análise Ergonômica DevDock",
    ergonomia: "O acionamento leve do Switch Brown reduz drasticamente a fadiga nos dedos durante sessões intensas de código. Recomendamos utilizar um apoio de pulso em madeira ou silicone devido ao perfil elevado.",
    pros: "Troca rápida entre PC/Mac | Teclas macias | Layout compacto",
    contras: "Exige descanso de pulso para máxima ergonomia"
  },
  {
    id: 2,
    categoria: "MONITORES",
    selo: "SELO ERGONÔMICO",
    titulo: "Monitor LG Ultrawide 34'",
    subtitulo: "Painel IPS | 160Hz",
    rating: 4.7,
    ratingTexto: "4.7 (Excelente custo-benefício)",
    avaliacoes: 89,
    descricaoCurta: "Resolução WQHD 160Hz, ideal para tarefas e código. Espaço de sobra para manter editor e terminal lado a lado.",
    valor: "R$ 2.499,00",
    imagens: [monitorImg1, monitorImg2, monitorImg3, monitorImg4],
    specs: [
      { label: "Resolução", valor: "WQHD (3440x1440)" },
      { label: "Painel", valor: "IPS 160Hz" },
      { label: "Ajuste", valor: "Altura e Inclinação" }
    ],
    ergonomiaTitulo: "Análise Ergonômica DevDock",
    ergonomia: "O formato ultrawide elimina a necessidade de girar o pescoço entre monitores, reduzindo tensão cervical durante longas sessões de trabalho.",
    pros: "Multitarefa sem monitor duplo | Cores fiéis | Ajuste de altura",
    contras: "Ocupa bastante espaço na mesa"
  },
  {
    id: 3,
    categoria: "ERGONOMIA",
    selo: "SELO ERGONÔMICO",
    titulo: "Cadeira Herman Miller Aeron",
    subtitulo: "Suporte Lombar Avançado",
    rating: 5.0,
    ratingTexto: "5.0 (Escolha dos especialistas)",
    avaliacoes: 342,
    descricaoCurta: "Ajuste lombar avançado e tela respirável para longas sessões de trabalho sem dores nas costas.",
    valor: "R$ 16.590,00",
    imagens: [cadeiraImg1, cadeiraImg2, cadeiraImg3, cadeiraImg4],
    specs: [
      { label: "Suporte Lombar", valor: "Ajustável" },
      { label: "Material", valor: "Malha Mesh 100% Respirável" },
      { label: "Apoio de Braços", valor: "Ajuste 3D" }
    ],
    ergonomiaTitulo: "Análise Ergonômica DevDock",
    ergonomia: "O ajuste anatômico distribui o peso do corpo de forma uniforme, evitando dores na coluna lombar em jornadas de 8h ou mais.",
    pros: "Distribuição de peso | Tela respirável | Ajuste completo",
    contras: "Investimento inicial alto"
  }
]

// Traduz a categoria dos produtos da página Equipamentos pras categorias do Rex
const categoriaParaRex = {
  "PERIFÉRICOS": "HARDWARE",
  "MONITORES": "MONITORES",
  "ERGONOMIA": "ERGONOMIA",
}

function Header({ pagina, aoNavegar }) {
  const itens = [
    { id: "home", texto: "Home" },
    { id: "equipamentos", texto: "Equipamentos" },
    { id: "guias", texto: "Guias & ergonomia" },
    { id: "setup", texto: "Monte seu setup" },
  ]

  return (
    <div className="topo">
      <h1 className="dev" style={{ cursor: 'pointer' }} onClick={() => aoNavegar("home")}>
        DevDock<span className="barras">///</span>
      </h1>
      <nav>
        {itens.map((item) => (
          <a
            key={item.id}
            href="#"
            className={pagina === item.id ? "ciano" : "branco"}
            onClick={(e) => {
              e.preventDefault()
              aoNavegar(item.id)
            }}
          >
            {item.texto}
          </a>
        ))}
      </nav>
    </div>
  )
}

function Rodape() {
  return (
    <footer className="footer-container">
      <span>DevDock © 2026 — Projeto Integrador React</span>
      <span className="footer-destaque">Desenvolvido para Devs &amp; Gamers</span>
    </footer>
  )
}

function PaginaEmBreve({ titulo, aoVoltarHome }) {
  return (
    <section className="secao-categorias">
      <div className="pagina-vazia">
        <h1 className="titulo-secao">{titulo}</h1>
        <p className="secundario">Essa página ainda está em construção. Volta em breve!</p>
        <button className="btn-ciano" onClick={aoVoltarHome}>Voltar para a Home</button>
      </div>
      <Rodape />
    </section>
  )
}

function PaginaHome({ aoVerDetalhes, aoNavegar }) {
  return (
    <>
      <div className="banner-home">
        <div className="card-conteudo">
          <h2 className="ciano">ESTAÇÃO DE TRABALHO & SETUP</h2>
          <h1 className="primario">Hub de Setups, Periféricos & Profundidade dev</h1>
          <p className="secundario">
            Descubra os melhores equipamentos, periféricos ergonômicos e recomendações de 
            hardware para programadores e gamers elevarem seu desempenho.
          </p>
          
          <div className="botoes-container">
            <button className="btn-ciano" onClick={() => aoNavegar("equipamentos")}>
              Explorar equipamentos
            </button>
            <button className="btn" onClick={() => aoNavegar("guias")}>
              Guia de ergonomia
            </button>
          </div>
        </div>

        <div className="card-imagem">
          <img src={banner} alt="imagem banner" />
        </div>
      </div>

      <section className="secao-categorias">
        <h1 className="titulo-secao">Categorias em destaque</h1>

        <div className="grid-categorias">
          <div className="card-categoria" onClick={() => aoNavegar("equipamentos")} style={{ cursor: 'pointer' }}>
            <div className="linha-detalhe"></div>
            <h3>Periféricos</h3>
            <span>Teclados & mouses</span>
          </div>

          <div className="card-categoria" onClick={() => aoNavegar("equipamentos")} style={{ cursor: 'pointer' }}>
            <div className="linha-detalhe"></div>
            <h3>Monitores</h3>
            <span>Ultrawide & Suportes</span>
          </div>

          <div className="card-categoria" onClick={() => aoNavegar("equipamentos")} style={{ cursor: 'pointer' }}>
            <div className="linha-detalhe"></div>
            <h3>Ergonomia</h3>
            <span>Cadeiras & Mesas</span>
          </div>

          <div className="card-categoria" onClick={() => aoNavegar("equipamentos")} style={{ cursor: 'pointer' }}>
            <div className="linha-detalhe"></div>
            <h3>Hardware</h3>
            <span>GPUs & Processadores</span>
          </div>
        </div>

        <h1 className="titulo-secao secao-margin">RECOMENDAÇÕES DA SEMANA</h1>
        
        <div className="grid-recomendacoes">
          {produtos.map((item) => (
            <CardProduto key={item.id} item={item} aoVerDetalhes={aoVerDetalhes} />
          ))}
        </div>
        <Rodape />
      </section>
    </>
  )
}

function App() {
  const [pagina, setPagina] = useState("home")
  const [produtoSelecionado, setProdutoSelecionado] = useState(null)
  // categoria do produto aberto dentro da página Equipamentos (pro Rex)
  const [categoriaEquip, setCategoriaEquip] = useState(null)

  function navegar(destino) {
    setProdutoSelecionado(null)
    setCategoriaEquip(null)
    setPagina(destino)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function verDetalhes(produto) {
    setProdutoSelecionado(produto)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  let conteudo

  if (produtoSelecionado !== null) {
    conteudo = (
      <DetalhesProduto
        produto={produtoSelecionado}
        aoVoltar={() => setProdutoSelecionado(null)}
      />
    )
  } else if (pagina === "equipamentos") {
    conteudo = <Equipamentos aoSelecionarProduto={setCategoriaEquip} />
  } else if (pagina === "guias") {
    conteudo = <PaginaEmBreve titulo="Guias & ergonomia" aoVoltarHome={() => navegar("home")} />
  } else if (pagina === "setup") {
    conteudo = <PaginaEmBreve titulo="Monte seu setup" aoVoltarHome={() => navegar("home")} />
  } else {
    conteudo = <PaginaHome aoVerDetalhes={verDetalhes} aoNavegar={navegar} />
  }

  let categoriaRex = null
  if (produtoSelecionado) {
    categoriaRex = produtoSelecionado.categoria
  } else if (pagina === "equipamentos" && categoriaEquip) {
    categoriaRex = categoriaParaRex[categoriaEquip] || null
  }

  return (
    <>
      <Header pagina={pagina} aoNavegar={navegar} />
      {conteudo}
      {pagina === "equipamentos" && <div className="footer-equipamentos"><Rodape /></div>}
    </>
  )
}

export default App





