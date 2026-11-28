// Página de Detalhes: mostra as informações completas de um filme.
// O IMDb ID do filme vem na URL (ex.: /filme/tt0372784).
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { buscarDetalhes } from "../services/api"; // export nomeado → com chaves

// Função de ajuda: a OMDb manda "N/A" quando não tem a informação.
// Em vez de mostrar "N/A" na tela, mostramos "Não informado".
function mostrar(valor) {
  return valor && valor !== "N/A" ? valor : "Não informado";
}

function Detalhes() {
  // useParams lê o pedaço ":id" da rota "/filme/:id" (definida no App.jsx)
  const { id } = useParams();

  // useNavigate permite mudar de página pelo código (usamos no botão Voltar)
  const navigate = useNavigate();

  // ----- ESTADOS (useState) -----

  // Dados do filme. Começa como null (= ainda não temos o filme).
  const [filme, setFilme] = useState(null);
  // Começa true porque, assim que a página abre, já vamos buscar o filme.
  const [carregando, setCarregando] = useState(true);
  // Mensagem de erro (vazia = sem erro).
  const [erro, setErro] = useState("");
  // CONTROLA IMAGEM QUEBRADA: false = ainda não quebrou.
  // Fica aqui em cima, junto dos outros useState, porque os useState
  // não podem vir depois de um "return" antecipado.
  const [imagemQuebrou, setImagemQuebrou] = useState(false);

  // ----- EFEITO (useEffect) -----
  // Roda quando a página abre E toda vez que o "id" da URL mudar.
  // Assim, se o usuário for de um filme para outro, a página busca o novo.
  useEffect(() => {
    // Controle para ignorar respostas antigas
    let ativo = true;

    // useEffect não pode ser async, então a função async fica aqui dentro
    async function carregarDetalhes() {
      // FILME NOVO, AVISO ZERADO: sem isso, se um filme deu
      // "Imagem não encontrada", o próximo já abriria com o aviso na tela
      // antes de tentar carregar a imagem dele.
      setImagemQuebrou(false);
      setCarregando(true);
      setErro("");

      try {
        // Nova requisição à API, agora pelo IMDb ID (o enunciado pede isso)
        const dados = await buscarDetalhes(id);

        if (!ativo) return; // resposta antiga? ignora

        if (dados.Response === "True") {
          setFilme(dados); // guarda o objeto inteiro do filme
        } else {
          // Ex.: ID inválido → a OMDb responde "Incorrect IMDb ID."
          setFilme(null);
          setErro(dados.Error);
        }
      } catch {
        // Sem internet ou API fora do ar
        if (ativo) setErro("Não foi possível conectar à API.");
      } finally {
        if (ativo) setCarregando(false);
      }
    }

    carregarDetalhes();

    // Limpeza: roda antes do próximo efeito
    return () => {
      ativo = false;
    };
  }, [id]);

  // ----- RENDERIZAÇÃO CONDICIONAL -----
  // Enquanto carrega ou se deu erro, paramos aqui com um "return" antecipado.
  if (carregando) return <p>Carregando detalhes...</p>;
  if (erro) return <p>Erro: {erro}</p>;
  if (!filme) return null;

  // Confere se o filme tem pôster (a OMDb manda "N/A" quando não tem)
  const temPoster = filme.Poster && filme.Poster !== "N/A";

  return (
    <main className="detalhes">
      {/* navigate(-1) volta para a página anterior, igual ao botão do navegador */}
      <button className="voltar" onClick={() => navigate(-1)}>
        ← Voltar
      </button>

      <div className="detalhes-conteudo">
        {/* Pôster, quadro "Sem imagem" ou aviso de "Imagem não encontrada" */}
        {temPoster && !imagemQuebrou ? (
          <img
            src={filme.Poster}
            alt={filme.Title}
            className="detalhes-poster"
            // Se o navegador não conseguir baixar a foto, mostramos o aviso
            onError={() => setImagemQuebrou(true)}
          />
        ) : (
          <div className="sem-poster detalhes-poster">
            {imagemQuebrou ? "Imagem não encontrada" : "Sem imagem"}
          </div>
        )}

        <div className="detalhes-info">
          {/* Título e ano */}
          <h1>
            {filme.Title} <span>({mostrar(filme.Year)})</span>
          </h1>

          {/* Cada <p> é uma informação que o enunciado pede */}
          <p><strong>Gênero:</strong> {mostrar(filme.Genre)}</p>
          <p><strong>Duração:</strong> {mostrar(filme.Runtime)}</p>
          <p><strong>Classificação indicativa:</strong> {mostrar(filme.Rated)}</p>
          <p><strong>Diretor:</strong> {mostrar(filme.Director)}</p>
          <p><strong>Elenco principal:</strong> {mostrar(filme.Actors)}</p>
          <p>
            <strong>Nota IMDb:</strong> {mostrar(filme.imdbRating)}
            {/* Número de avaliações: só aparece quando a OMDb manda esse dado */}
            {filme.imdbVotes && filme.imdbVotes !== "N/A" && (
              <> ({filme.imdbVotes} avaliações)</>
            )}
          </p>

          <h2>Sinopse</h2>
          <p>{mostrar(filme.Plot)}</p>
        </div>
      </div>
    </main>
  );
}

export default Detalhes;