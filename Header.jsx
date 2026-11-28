// Cabeçalho do site: logomarca e menu de navegação.
// NavLink é igual ao Link, mas adiciona sozinho a classe "active"
// no link da página em que o usuário está. O CSS usa isso para destacar.
import { Link, NavLink } from "react-router-dom";

function Header() {
  return (
    <header className="header">
      {/* Logomarca: o "4" fica num <span> para ganhar outra cor no CSS */}
      <Link to="/" className="logo">
        🎬 Tech<span>4</span>Cine
      </Link>

      <nav className="menu">
        {/* "end" faz o Início ficar ativo SÓ na página "/".
            Sem ele, o Início ficaria destacado em todas as páginas,
            porque todo endereço começa com "/". */}
        <NavLink to="/" end>Início</NavLink>
        <NavLink to="/catalogo">Catálogo</NavLink>
        <NavLink to="/pesquisa">Pesquisa</NavLink>
      </nav>
    </header>
  );
}

export default Header;