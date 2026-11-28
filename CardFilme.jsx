// Card de um filme: pôster, título, ano e nota.
// Clicar no card abre a página de detalhes do filme.
import { useState } from "react"; // useState para saber se a imagem quebrou
import { Link } from "react-router-dom";

// Prop "filme": um objeto de filme vindo da OMDb
function CardFilme({ filme }) {
  // A OMDb manda "N/A" quando o filme não tem pôster
  const temPoster = filme.Poster && filme.Poster !== "N/A";

  // A nota só existe quando a lista veio da função buscarFilmesComNota
  const temNota = filme.imdbRating && filme.imdbRating !== "N/A";

  // ----- O NOVO: controlar imagem quebrada -----
  // Começa false: ainda não tentamos carregar, então ainda não quebrou.
  const [imagemQuebrou, setImagemQuebrou] = useState(false);

  // O aviso muda conforme o motivo:
  // - "Sem imagem" = a OMDb não mandou endereço nenhum
  // - "Imagem não encontrada" = mandou, mas o endereço não abre
  const aviso = imagemQuebrou ? "Imagem não encontrada" : "Sem imagem";

  return (
    <Link to={`/filme/${filme.imdbID}`} className="card-filme">
      {/* Só mostra a foto se existe endereço E se ela não quebrou */}
      {temPoster && !imagemQuebrou ? (
        <img
          src={filme.Poster}
          alt={filme.Title}
          // onError dispara quando o navegador NÃO consegue baixar a imagem.
          // Aí mudamos o estado, o componente re-renderiza e o quadro
          // de aviso aparece no lugar da foto quebrada.
          onError={() => setImagemQuebrou(true)}
        />
      ) : (
        <div className="sem-poster">{aviso}</div>
      )}

      <h3>{filme.Title}</h3>
      <p>{filme.Year}</p>

      {/* Renderização condicional: a nota só aparece se existir */}
      {temNota && <p className="nota">⭐ {filme.imdbRating}</p>}
    </Link>
  );
}

export default CardFilme;