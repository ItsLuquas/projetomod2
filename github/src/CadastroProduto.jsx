import { useState } from "react";
import "./CadastroProduto.css";

const API_URL = "http://localhost:5000";

function CadastroProduto() {
  const [nome, setNome] = useState("");
  const [categoria, setCategoria] = useState("Periféricos");
  const [descricao, setDescricao] = useState("");
  const [preco, setPreco] = useState("");
  const [imagem, setImagem] = useState(null);
  const [mensagem, setMensagem] = useState("");
  const [erro, setErro] = useState(false);
  const [enviando, setEnviando] = useState(false);

  async function cadastrarProduto(event) {
    event.preventDefault();
    setMensagem("");
    setErro(false);

    if (!imagem) {
      setMensagem("Selecione uma imagem para o produto.");
      setErro(true);
      return;
    }

    const dados = new FormData();
    dados.append("nome", nome.trim());
    dados.append("categoria", categoria);
    dados.append("descricao", descricao.trim());
    dados.append("preco", preco);
    dados.append("imagem", imagem);

    setEnviando(true);

    try {
      const resposta = await fetch(`${API_URL}/api/produtos`, {
        method: "POST",
        body: dados,
        credentials: "include",
      });

      const resultado = await resposta.json();

      if (resposta.status === 401) {
        setMensagem("Você precisa fazer login antes de cadastrar.");
        setErro(true);
        return;
      }

      if (!resposta.ok) {
        setMensagem(resultado.erro || "Não foi possível cadastrar o produto.");
        setErro(true);
        return;
      }

      setMensagem("Produto cadastrado! Ele já pode aparecer em Equipamentos.");
      setNome("");
      setCategoria("Periféricos");
      setDescricao("");
      setPreco("");
      setImagem(null);
      event.target.reset();
    } catch {
      setMensagem("Não foi possível conectar ao Flask. Confira se ele está rodando.");
      setErro(true);
    } finally {
      setEnviando(false);
    }
  }

  return (
    <main className="cadastro-produto-page">
      <section className="cadastro-produto-card">
        <span className="cadastro-produto-tag">ÁREA DE CADASTRO</span>
        <h1>Adicionar produto</h1>
        <p className="cadastro-produto-intro">
          Cadastre um equipamento para ele aparecer na página de produtos do DevDock.
        </p>

        <form onSubmit={cadastrarProduto} className="cadastro-produto-form">
          <label htmlFor="produto-nome">Nome do produto</label>
          <input
            id="produto-nome"
            type="text"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            placeholder="Ex.: Teclado mecânico"
            required
            maxLength={120}
          />

          <label htmlFor="produto-categoria">Categoria</label>
          <select
            id="produto-categoria"
            value={categoria}
            onChange={(e) => setCategoria(e.target.value)}
            required
          >
            <option>Periféricos</option>
            <option>Monitores</option>
            <option>Ergonomia</option>
            <option>Hardware</option>
          </select>

          <label htmlFor="produto-descricao">Descrição</label>
          <textarea
            id="produto-descricao"
            value={descricao}
            onChange={(e) => setDescricao(e.target.value)}
            placeholder="Descreva o produto"
            rows="4"
            maxLength={500}
          />

          <label htmlFor="produto-preco">Preço (R$)</label>
          <input
            id="produto-preco"
            type="number"
            min="0.01"
            step="0.01"
            value={preco}
            onChange={(e) => setPreco(e.target.value)}
            placeholder="Ex.: 599.90"
            required
          />

          <label htmlFor="produto-imagem">Imagem do produto</label>
          <input
            id="produto-imagem"
            type="file"
            accept="image/png,image/jpeg,image/webp,image/gif"
            onChange={(e) => setImagem(e.target.files[0] || null)}
            required
          />

          {imagem && (
            <p className="arquivo-selecionado">Imagem selecionada: {imagem.name}</p>
          )}

          <button type="submit" disabled={enviando}>
            {enviando ? "Enviando..." : "Cadastrar produto"}
          </button>
        </form>

        {mensagem && (
          <p className={`cadastro-feedback ${erro ? "feedback-erro" : "feedback-sucesso"}`}>
            {mensagem}
          </p>
        )}

      
      </section>
    </main>
  );
}

export default CadastroProduto;
