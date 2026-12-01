import { useEffect, useState } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import logo from "./assets/logointegrador.png";
import "./Header.css";

function Header() {
  const [logado, setLogado] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    async function checarSessao() {
      try {
        const resposta = await fetch("http://localhost:5000/api/sessao", {
          credentials: "include",
        });

        if (resposta.ok) {
          const dados = await resposta.json();
          setLogado(Boolean(dados.logado));
        } else {
          setLogado(false);
        }
      } catch {
        setLogado(false);
      }
    }

    checarSessao();
  }, [location.pathname]);

  async function fazerLogout() {
    try {
      await fetch("http://localhost:5000/api/logout", {
        method: "POST",
        credentials: "include",
      });
    } catch {
      // Limpa o estado local mesmo se o servidor não responder
    } finally {
      setLogado(false);
      navigate("/login");
    }
  }

  return (
    <header className="topo">
      <NavLink to="/" aria-label="DevDock - Página inicial">
        <img
          src={logo}
          alt="Logo DevDock"
          className="logo-header"
        />
      </NavLink>

      <nav aria-label="Navegação principal">
        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive ? "nav-ativo" : "nav-link"
          }
        >
          Home
        </NavLink>

        <NavLink
          to="/equipamentos"
          className={({ isActive }) =>
            isActive ? "nav-ativo" : "nav-link"
          }
        >
          Equipamentos
        </NavLink>

        <NavLink
          to="/guia"
          className={({ isActive }) =>
            isActive ? "nav-ativo" : "nav-link"
          }
        >
          Guias & ergonomia
        </NavLink>

        <NavLink
          to="/setup"
          className={({ isActive }) =>
            isActive ? "nav-ativo" : "nav-link"
          }
        >
          Monte seu setup
        </NavLink>

        {logado ? (
          <button
  type="button"
  onClick={fazerLogout}
  className="nav-link"
>
  Sair
</button>
        ) : (
          <NavLink
            to="/login"
            className={({ isActive }) =>
              isActive ? "nav-ativo" : "nav-link"
            }
          >
            Entrar
          </NavLink>
        )}

        <NavLink
          to="/cadastro"
          className={({ isActive }) =>
            isActive ? "nav-ativo" : "nav-link"
          }
        >
          Cadastrar
        </NavLink>

        <NavLink
          to="/cadastro-produto"
          className={({ isActive }) =>
            isActive ? "nav-ativo" : "nav-link"
          }
        >
          Cadastrar produto
        </NavLink>
      </nav>
    </header>
  );
}

export default Header;