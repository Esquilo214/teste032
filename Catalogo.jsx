// Catálogo: exibe uma seleção variada para cada categoria.
import { useState, useEffect } from "react";

// Busca cada filme pelo IMDb ID e já traz sua nota.
import { buscarDetalhes } from "../services/api";

// Componente com export default e lista com export nomeado.
import Categorias, { CATEGORIAS } from "../components/Categorias";
import ListaFilmes from "../components/ListaFilmes";

function Catalogo() {
  // Começa na primeira categoria da lista: Ação.
  const [categoria, setCategoria] = useState(CATEGORIAS[0]);

  // Guarda os filmes disponíveis da categoria selecionada.
  const [filmes, setFilmes] = useState([]);

  // Controla a mensagem de carregamento.
  const [carregando, setCarregando] = useState(true);

  // Guarda erros que impedem a exibição da lista.
  const [erro, setErro] = useState("");

  // Avisa quando apenas uma parte dos filmes conseguiu carregar.
  const [aviso, setAviso] = useState("");

  // Executa ao abrir a página e sempre que a categoria mudar.
  useEffect(() => {
    // Impede que uma resposta antiga sobrescreva a categoria atual.
    let ativo = true;

    // O useEffect não é async: a função async fica dentro dele.
    async function carregarFilmes() {
      setCarregando(true);
      setErro("");
      setAviso("");
      setFilmes([]);

      try {
        // Busca os oito filmes da categoria ao mesmo tempo.
        // Cada busca trata sua própria falha para não impedir as outras.
        const resultados = await Promise.all(
          categoria.ids.map(async (id) => {
            try {
              const dados = await buscarDetalhes(id);

              // Guarda somente respostas confirmadas pela OMDb.
              return dados.Response === "True" ? dados : null;
            } catch {
              // Se esta busca falhar, representa o resultado como null.
              return null;
            }
          })
        );

        // Se o usuário já trocou de categoria ou saiu da página, ignora.
        if (!ativo) return;

        // Remove os resultados que falharam.
        // A ordem dos filmes continua igual à lista da categoria.
        const filmesDisponiveis = resultados.filter(
          (filme) => filme !== null
        );

        if (filmesDisponiveis.length === 0) {
          setErro("Não foi possível carregar os filmes desta categoria.");
        } else {
          setFilmes(filmesDisponiveis);

          // Não esconde uma falha parcial: mostra os filmes disponíveis
          // e avisa que alguns não conseguiram carregar.
          if (filmesDisponiveis.length < categoria.ids.length) {
            setAviso(
              "Alguns filmes não puderam ser carregados. Tente novamente mais tarde."
            );
          }
        }
      } catch {
        if (ativo) {
          setErro("Não foi possível carregar os filmes desta categoria.");
        }
      } finally {
        // Só encerra o carregamento se esta ainda for a busca atual.
        if (ativo) {
          setCarregando(false);
        }
      }
    }

    carregarFilmes();

    // Limpeza: invalida a busca ao trocar de categoria ou sair da página.
    return () => {
      ativo = false;
    };
  }, [categoria]);

  return (
    <main>
      <h1>Catálogo</h1>

      {/* Os botões continuam funcionando como antes. */}
      <Categorias
        categoriaAtual={categoria.nome}
        aoSelecionar={setCategoria}
      />

      {/* Mostra carregamento, erro ou a lista da categoria atual. */}
      {carregando && (
        <p role="status">Carregando filmes...</p>
      )}

      {!carregando && erro && (
        <p role="alert">Erro: {erro}</p>
      )}

      {!carregando && !erro && (
        <>
          {aviso && <p role="status">{aviso}</p>}
          <ListaFilmes filmes={filmes} />
        </>
      )}
    </main>
  );
}

export default Catalogo;