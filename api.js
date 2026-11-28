const API_KEY = "95ba72d1";
const BASE_URL = "https://www.omdbapi.com/";

// Pesquisa filmes pelo nome.
// "pagina" começa em 1 se ninguém passar outro valor.
export async function buscarFilmes(termo, pagina = 1) {
  // encodeURIComponent deixa o texto seguro para ir na URL.
  // Sem ele, uma pesquisa com "&" ou acento poderia quebrar o endereço.
  const termoSeguro = encodeURIComponent(termo);

  const resposta = await fetch(
    `${BASE_URL}?apikey=${API_KEY}&s=${termoSeguro}&type=movie&page=${pagina}`
  );
  return resposta.json();
}


// Busca os detalhes de um filme pelo IMDb ID
export async function buscarDetalhes(id) {
  const resposta = await fetch(
    `${BASE_URL}?apikey=${API_KEY}&i=${id}&plot=full`
  );
  return resposta.json();
}

// Pesquisa filmes E busca a nota do IMDb de cada um.
// Por que isso? A pesquisa (s=) da OMDb NÃO manda a nota.
// A nota só vem na busca de detalhes (i=), então fazemos uma busca de
// detalhes para cada filme encontrado.
export async function buscarFilmesComNota(termo, pagina = 1) {
  // 1º: pesquisa normal (até 10 filmes)
  const dados = await buscarFilmes(termo, pagina);

  // Se não achou nada (ou deu erro), devolve a resposta como veio
  if (dados.Response !== "True") return dados;

  // 2º: busca os detalhes de todos os filmes AO MESMO TEMPO.
  // Promise.all espera todas as buscas terminarem e devolve os resultados
  // na mesma ordem da lista.
  const filmesComNota = await Promise.all(
    dados.Search.map(async (filme) => {
      try {
        const detalhes = await buscarDetalhes(filme.imdbID);
        // "...filme" copia tudo o que o filme já tinha
        // e acrescentamos a nota (imdbRating)
        return { ...filme, imdbRating: detalhes.imdbRating };
      } catch {
        // Se a busca de UM filme falhar, ele aparece sem nota,
        // e os outros continuam funcionando
        return filme;
      }
    })
  );

  // Devolve a resposta no mesmo formato da OMDb, com a lista nova
  return { ...dados, Search: filmesComNota };
}
