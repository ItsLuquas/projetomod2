import { useState } from "react"

function ImagemProduto({ produto, indice = 0, ampliada = false }) {
  const [falhou, setFalhou] = useState(false)
  const src = produto.imagens[indice]
  return (
    <div className={ampliada ? "detalhe-foto-box" : "foto"}>
      {src && !falhou ? (
        <img src={src} alt={produto.titulo} onError={() => setFalhou(true)} />
      ) : (
        <div className="eq-ficha">
          <strong>{produto.specs[0]?.valor}</strong>
          <span>{produto.specs[1]?.valor}</span>
        </div>
      )}
    </div>
  )
}

function Estrelas({ nota }) {
  const cheias = Math.round(nota)
  return (
    <span className="estrelas">
      {"★".repeat(cheias)}{"☆".repeat(5 - cheias)}
    </span>
  )
}

export function CardProduto({ item, aoVerDetalhes, botaoRef }) {
  return (
    <div className="caixa">
      <ImagemProduto produto={item} /> 
      <div className="card-corpo">
        <span className="badge-categoria">{item.categoria}</span>
        <h2 className="titulo-produto">{item.titulo}</h2>
        <p className="secundario-card">{item.descricaoCurta}</p>
        <div className="card-rodape">
          <h2 className="valor">{item.valor}</h2>
          <button ref={botaoRef} className="btn-ciano-sm" onClick={() => aoVerDetalhes(item)}>
            Ver Detalhes
          </button>
        </div>
      </div>
    </div>
  )
}

export function DetalhesProduto({ produto, aoVoltar }) {
  const [imagemAtiva, setImagemAtiva] = useState(0);

  return (
    <div className="detalhe-container">
      <button className="detalhe-voltar" onClick={aoVoltar}>
        ← Voltar
      </button>

      <div className="detalhe-grid">
        <div className="detalhe-foto-coluna">
          <ImagemProduto key={imagemAtiva} produto={produto} indice={imagemAtiva} ampliada />
          {produto.imagens.length > 1 && (
            <div className="detalhe-thumbs">
              {produto.imagens.map((img, index) => (
                <button type="button" key={img}
                  className={imagemAtiva === index ? "thumb thumb-ativa" : "thumb"}
                  aria-label={`Mostrar foto ${index + 1} de ${produto.titulo}`}
                  aria-pressed={imagemAtiva === index}
                  onClick={() => setImagemAtiva(index)}>
                  <img src={img} alt="" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="detalhe-info">
          <div className="detalhe-badges">
            <span className="badge-categoria">{produto.categoria}</span>
            {produto.selo && <span className="badge-selo">✓ {produto.selo}</span>}
          </div>

          <h1 className="detalhe-titulo">{produto.titulo}</h1>
          <p className="detalhe-subtitulo">{produto.subtitulo}</p>

          {produto.rating != null && <div className="detalhe-rating">
            <Estrelas nota={produto.rating} />
            <span className="detalhe-rating-texto">
              {produto.ratingTexto} <span className="qtd-avaliacoes">• ({produto.avaliacoes} {produto.avaliacoes === 1 ? "avaliação" : "avaliações"})</span>
            </span>
          </div>}

          <h2 className="detalhe-preco">{produto.valor}</h2>

          <p className="detalhe-descricao">{produto.descricaoCurta}</p>

          <div className="detalhe-specs-box">
            <h3>Especificações Chaves</h3>
            <ul className="detalhe-specs-lista">
              {produto.specs.map((item, index) => (
                <li key={index} className={item.label ? undefined : "spec-sem-label"}>
                  {item.label && <span className="spec-label">{item.label}:</span>}
                  <span className="spec-valor">{item.valor}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="detalhe-botoes">
            <button className="btn-ciano">Comprar</button>
            <button className="btn">Adicionar ao carrinho</button>
            <button className="btn">+ Adicionar ao Meu Setup</button>
          </div>
        </div>
      </div>

      <div className="detalhe-ergonomia-box">
        <h3 className="ciano">{produto.ergonomiaTitulo}</h3>
        <p className="detalhe-ergonomia-texto">{produto.ergonomia}</p>

        {produto.pros && <div className="detalhe-proscontras">
          <p><span className="pro-label">PRÓS:</span> {produto.pros}</p>
          <p><span className="contra-label">CONTRAS:</span> {produto.contras}</p>
        </div>}
      </div>
    </div>
  )
}
