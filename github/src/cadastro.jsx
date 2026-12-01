
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Auth.css";

export default function Cadastro() {
  const [usuario, setUsuario] = useState("");
  const [senha, setSenha] = useState("");
  const [mensagem, setMensagem] = useState("");

  const navigate = useNavigate();

  
async function cadastrar(e) {
  e.preventDefault();

  try {
    const resposta = await fetch("http://localhost:5000/api/cadastro", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ usuario, senha }),
      credentials: "include"
    });

    const dados = await resposta.json();

    if (resposta.ok) {
      navigate("/login");
    } else {
      setMensagem(dados.erro || "Erro ao cadastrar");
    }

  } catch {
    setMensagem("Não foi possível conectar ao Flask.");
  }
}


  return (
    <div className="auth-container">
      <form className="auth-form" onSubmit={cadastrar}>
        <h2>Criar conta</h2>

        <input
          type="text"
          placeholder="Nome de usuário"
          value={usuario}
          onChange={(e) => setUsuario(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Senha"
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
          required
        />

        <button type="submit">Cadastrar</button>

        <p>{mensagem}</p>

        <p>
          Já tem uma conta? <Link to="/login">Entrar</Link>
        </p>
      </form>
    </div>
  );
}

