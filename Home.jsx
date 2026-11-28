// Página inicial: banner, apresentação e uma seleção variada de filmes.
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

// Busca os dados completos de cada filme, incluindo a nota do IMDb.
import { buscarDetalhes } from "../services/api";

import Banner from "../components/Banner";
import ListaFilmes from "../components/ListaFilmes";

// Seleção de filmes para a página inicial.
// Cada código identifica um filme específico na OMDb.
// Essa lista NÃO depende das categorias do Catálogo.
//
// Para trocar um destaque no futuro, basta substituir o IMDb ID.
// O comentário ao lado serve apenas para identificar o filme no código.
const FILMES_EM_DESTAQUE = [
  "tt0133093", // Matrix
  "tt0816692", // Interestelar
  "tt0114709", // Toy Story
  "tt0107290", // Jurassic Park
  "tt0120338", // Titanic
  "tt0468569", // Batman: O Cavaleiro das Trevas
  "tt0088763", // De Volta para o Futuro
  "tt0245429", // A Viagem de Chihiro
];

function Home() {
  // Guarda os filmes completos recebidos da API.
  const [destaques, setDestaques] = useState([]);

  // Controla o aviso de carregamento.
  const [carregando, setCarregando] = useState(true);

  // Começa vazio: significa que não há erro.
  const [erro, setErro] = useState("");

  useEffect(() => {
    // Impede atualizações de estado depois que o usuário sair da página.
    let ativo = true;

    // O useEffect não é async; a função async fica dentro dele.
    async function carregarDestaques() {
      setCarregando(true);
      setErro("");

      try {
        // Promise.all busca os filmes ao mesmo tempo.
        // Cada busca tem seu próprio tratamento de falha:
        // se um filme falhar, os outros ainda podem aparecer.
        const resultados = await Promise.all(
          FILMES_EM_DESTAQUE.map(async (id) => {
            try {
              const dados = await buscarDetalhes(id);

              // Só devolve o filme quando a OMDb confirma o sucesso.
              return dados.Response === "True" ? dados : null;
            } catch {
              // null representa um filme que não conseguimos carregar.
              return null;
            }
          })
        );

        // Se o usuário já saiu da página, ignora a resposta.
        if (!ativo) return;

        // Remove as buscas que falharam, mantendo os filmes disponíveis.
        const filmesDisponiveis = resultados.filter(
          (filme) => filme !== null
        );

        if (filmesDisponiveis.length === 0) {
          setDestaques([]);
          setErro("Não foi possível carregar os filmes em destaque.");
        } else {
          setDestaques(filmesDisponiveis);
        }
      } catch {
        if (ativo) {
          setErro("Não foi possível carregar os filmes em destaque.");
        }
      } finally {
        if (ativo) {
          setCarregando(false);
        }
      }
    }

    carregarDestaques();

    // Limpeza: ao sair da página, a busca deixa de atualizar os estados.
    return () => {
      ativo = false;
    };
  }, []); // Não depende de gênero: busca a seleção quando a página abre.

  return (
    <main>
      {/* Banner separado mostrando Italian Spiderman. */}
      <Banner imdbId="tt2705436" />

      {/* Apresentação da plataforma e link para o catálogo. */}
      <section className="apresentacao">
        <h1>Bem-vindo ao Tech4Cine</h1>
        <p>
          Aqui você encontra informações sobre milhares de filmes: pôster,
          sinopse, elenco, diretor e nota do IMDb. Explore por gênero no
          catálogo ou pesquise pelo nome do seu filme favorito.
        </p>

        <Link to="/catalogo" className="botao">
          Ver catálogo
        </Link>
      </section>

      {/* Seleção variada e independente das categorias do Catálogo. */}
      <section>
        <h2 className="titulo-secao">Filmes em destaque 🔥</h2>

        {carregando && (
          <p role="status">Carregando filmes...</p>
        )}

        {!carregando && erro && (
          <p role="alert">Erro: {erro}</p>
        )}

        {!carregando && !erro && (
          <ListaFilmes filmes={destaques} />
        )}
      </section>
    </main>
  );
}

export default Home;