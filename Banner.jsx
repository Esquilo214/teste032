// Componente Banner: mostra UM filme em destaque no topo da página inicial.
// Ele busca sozinho os dados do filme na OMDb, a partir do IMDb ID recebido.
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { buscarDetalhes } from "../services/api"; // export nomeado → com chaves

// Prop "imdbId": o código do filme que vai ficar em destaque
function Banner({ imdbId }) {
  // ----- ESTADOS (useState) -----
  // Dados do filme em destaque. null = ainda não chegou.
  const [filme, setFilme] = useState(null);
  // Mensagem de erro (vazia = sem erro).
  const [erro, setErro] = useState("");

  // ----- EFEITO (useEffect) -----
  // Roda quando o Banner aparece e sempre que o "imdbId" mudar
  useEffect(() => {
    let ativo = true; // controle para ignorar respostas antigas

    // useEffect não pode ser async, então a função async fica aqui dentro
    async function carregarDestaque() {
      try {
        const dados = await buscarDetalhes(imdbId);
        if (!ativo) return;

        if (dados.Response === "True") {
          setFilme(dados);
        } else {
          setErro(dados.Error);
        }
      } catch {
        if (ativo) setErro("Não foi possível carregar o destaque.");
      }
    }

    carregarDestaque();

    return () => {
      ativo = false;
    };
  }, [imdbId]);

  // Renderização condicional: erro, carregando ou o banner pronto
  if (erro) return <p>Erro: {erro}</p>;
  if (!filme) return <div className="banner banner-carregando">Carregando destaque...</div>;

  return (
    <section
      className="banner"
      // O pôster vira a imagem de fundo do banner.
      // Isso é um "style" em JavaScript: as chaves de fora são do JSX
      // e as de dentro são do objeto com o estilo.
      style={{ backgroundImage: `url(${filme.Poster})` }}
    >
      {/* Camada escura por cima da imagem, para o texto ficar legível */}
      <div className="banner-conteudo">
        <span className="banner-etiqueta">Em destaque</span>
        <h2>{filme.Title}</h2>
        <p className="banner-info">
          {filme.Year} • {filme.Genre} • ⭐ {filme.imdbRating}
        </p>
        <p className="banner-sinopse">{filme.Plot}</p>

        {/* Link para a página de detalhes do filme em destaque */}
        <Link to={`/filme/${filme.imdbID}`} className="botao">
          Ver detalhes
        </Link>
      </div>
    </section>
  );
}

export default Banner;