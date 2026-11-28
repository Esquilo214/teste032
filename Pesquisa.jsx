// Página de Pesquisa: o usuário digita um nome e vê os filmes encontrados,
// com paginação (a OMDb manda 10 filmes por página).
import { useState, useEffect } from "react";
import { buscarFilmes } from "../services/api"; // export nomeado → com chaves
import BarraPesquisa from "../components/BarraPesquisa";
import ListaFilmes from "../components/ListaFilmes";
import Paginacao from "../components/Paginacao";

function Pesquisa() {
  // ----- ESTADOS (useState) -----

  // Texto que foi pesquisado. Vazio = ainda não pesquisou nada.
  const [busca, setBusca] = useState("");
  // Página atual dos resultados. Começa na 1.
  const [pagina, setPagina] = useState(1);
  // Filmes que vieram da API.
  const [filmes, setFilmes] = useState([]);
  // Quantas páginas de resultado existem.
  const [totalPaginas, setTotalPaginas] = useState(0);
  // Começa como false porque, ao abrir a página, nada está sendo buscado.
  const [carregando, setCarregando] = useState(false);
  // Mensagem de erro (vazia = sem erro).
  const [erro, setErro] = useState("");
  // true quando a pesquisa não encontrou nenhum filme.
  const [semResultados, setSemResultados] = useState(false);

  // ----- EFEITO (useEffect) -----
  // Roda toda vez que "busca" OU "pagina" mudar.
  // Exemplo: nova pesquisa, ou clique em "Próxima".
  useEffect(() => {
    // Se ainda não pesquisou nada, não chama a API
    if (busca === "") return;

    // Controle para ignorar respostas antigas (cliques rápidos)
    let ativo = true;

    // useEffect não pode ser async, então criamos a função async aqui dentro
    async function carregarFilmes() {
      setCarregando(true);
      setErro("");
      setSemResultados(false);

      try {
        const dados = await buscarFilmes(busca, pagina);

        if (!ativo) return; // resposta antiga? ignora

        if (dados.Response === "True") {
          // Achou filmes
          setFilmes(dados.Search);

          // totalResults vem como texto (ex.: "523"), então convertemos com Number.
          // Cada página tem 10 filmes, então dividimos por 10 e arredondamos para cima.
          // A OMDb só deixa ir até a página 100, por isso o Math.min.
          const paginas = Math.ceil(Number(dados.totalResults) / 10);
          setTotalPaginas(Math.min(paginas, 100));
        } else if (dados.Error === "Movie not found!") {
          // A OMDb respondeu, mas não achou nenhum filme com esse nome
          setFilmes([]);
          setTotalPaginas(0);
          setSemResultados(true);
        } else {
          // Outro erro da OMDb (ex.: "Too many results." quando o texto é muito curto)
          setFilmes([]);
          setTotalPaginas(0);
          setErro(dados.Error);
        }
      } catch {
        // Sem internet ou API fora do ar
        if (ativo) setErro("Não foi possível conectar à API.");
      } finally {
        // Roda sempre, com sucesso ou erro
        if (ativo) setCarregando(false);
      }
    }

    carregarFilmes();

    // Limpeza: roda antes do próximo efeito
    return () => {
      ativo = false;
    };
  }, [busca, pagina]);

  // Chamada pela BarraPesquisa quando o usuário envia um texto
  function novaPesquisa(texto) {
    setBusca(texto);
    setPagina(1); // toda pesquisa nova começa na página 1
  }

  // Chamada pela Paginacao quando o usuário clica em Anterior/Próxima
  function mudarPagina(novaPagina) {
    setPagina(novaPagina);
    // Volta para o topo da tela, para ver os novos filmes desde o começo
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <main>
      <h1>Pesquisa</h1>

      <BarraPesquisa aoPesquisar={novaPesquisa} />

      {/* Antes da primeira pesquisa, mostramos uma dica */}
      {busca === "" && <p>Digite o nome de um filme e clique em Pesquisar.</p>}

      {/* Renderização condicional: aparece só a mensagem do momento */}
      {carregando && <p>Carregando filmes...</p>}
      {!carregando && erro && <p>Erro: {erro}</p>}
      {!carregando && semResultados && (
        <p>Nenhum filme encontrado para "{busca}".</p>
      )}

      {/* Só mostra a lista e a paginação quando tem filmes */}
      {!carregando && !erro && filmes.length > 0 && (
        <>
          <ListaFilmes filmes={filmes} />
          <Paginacao
            paginaAtual={pagina}
            totalPaginas={totalPaginas}
            aoMudarPagina={mudarPagina}
          />
        </>
      )}
    </main>
  );
}

export default Pesquisa;