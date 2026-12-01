import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Auth.css";

export default function Login() {
  const [usuario, setUsuario] = useState("");
  const [senha, setSenha] = useState("");
  const [mensagem, setMensagem] = useState("");

  const navigate = useNavigate();

  async function entrar(e) {
    e.preventDefault();

    try {
      const resposta = await fetch("http://localhost:5000/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ usuario, senha }),
        credentials: "include",
      });

      const dados = await resposta.json();

      if (!resposta.ok) {
        setMensagem(dados.erro || "Usuário ou senha inválidos.");
        return;
      }

      if (dados.pode_cadastrar) {
        navigate("/cadastro-produto");
      } else {
        navigate("/equipamentos");
      }
    } catch {
      setMensagem("Não foi possível conectar ao Flask.");
    }
  }

  return (
    <div className="auth-container">
      <form className="auth-form" onSubmit={entrar}>
        <h2>Entrar</h2>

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

        <button type="submit">Login</button>

        <p>{mensagem}</p>

        <p>
          Não tem conta? <Link to="/cadastro">Cadastre-se</Link>
        </p>
      </form>
    </div>
  );
}