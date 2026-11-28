// Componente que recebe uma lista de filmes e mostra um CardFilme para cada um.
// Assim não repetimos esse código em todas as páginas (Home, Catálogo, Pesquisa).
import CardFilme from "./cards/CardFilme";

// Prop "filmes": array de filmes vindo da OMDb
function ListaFilmes({ filmes }) {
  // Se a lista estiver vazia, mostramos uma mensagem em vez de nada
  if (filmes.length === 0) {
    return <p>Nenhum filme encontrado.</p>;
  }

  return (
    <div className="lista-filmes">
      {/* Para cada filme, um card. O imdbID é único, então serve como key */}
      {filmes.map((filme) => (
        <CardFilme key={filme.imdbID} filme={filme} />
      ))}
    </div>
  );
}

export default ListaFilmes;