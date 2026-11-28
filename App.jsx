import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Catalogo from "./pages/Catalogo";
import Pesquisa from "./pages/Pesquisa";
import Detalhes from "./pages/Detalhes";

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/catalogo" element={<Catalogo />} />
        <Route path="/pesquisa" element={<Pesquisa />} />
        <Route path="/filme/:id" element={<Detalhes />} />
      </Routes>
      <Footer />
    </>
  );
}

// filmes/:id -> Detalhes do filme com o ID fornecido

export default App;