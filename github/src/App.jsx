import { Routes, Route } from "react-router-dom";

import Header from "./Header.jsx";
import Home from "./Home.jsx";
import Equipamentos from "./Equipamentos.jsx";
import Guia from "./Guia.jsx";
import Setup from "./Setup.jsx";
import CadastroProduto from "./CadastroProduto.jsx";
import Cadastro from "./cadastro.jsx";
import Login from "./login.jsx";

import "./App.css";

function App() {
  return (
    <>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/equipamentos" element={<Equipamentos />} />
        <Route path="/guia" element={<Guia />} />
        <Route path="/setup" element={<Setup />} />
        <Route path="/cadastro" element={<Cadastro />} />
        <Route path="/login" element={<Login />} />
        <Route path="/cadastro-produto" element={<CadastroProduto />} />
      </Routes>
    </>
  );
}

export default App;