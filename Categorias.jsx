// Categorias do Catálogo com uma seleção variada de filmes.
// Agora usamos IMDb IDs em vez de pesquisas como "Mission Impossible".
// Um filme pode pertencer a mais de um gênero.

// Export nomeado: a página importa esta lista com chaves.
export const CATEGORIAS = [
  {
    nome: "Ação",
    ids: [
      "tt0095016", // Duro de Matar
      "tt1392190", // Mad Max: Estrada da Fúria
      "tt2911666", // John Wick
      "tt0172495", // Gladiador
      "tt0103064", // O Exterminador do Futuro 2
      "tt0133093", // Matrix
      "tt0468569", // Batman: O Cavaleiro das Trevas
      "tt0117060", // Missão: Impossível
    ],
  },
  {
    nome: "Aventura",
    ids: [
      "tt0107290", // Jurassic Park
      "tt0120737", // O Senhor dos Anéis: A Sociedade do Anel
      "tt0325980", // Piratas do Caribe: A Maldição do Pérola Negra
      "tt0082971", // Indiana Jones: Os Caçadores da Arca Perdida
      "tt0088763", // De Volta para o Futuro
      "tt0120616", // A Múmia
      "tt0113497", // Jumanji
      "tt0089218", // Os Goonies
    ],
  },
  {
    nome: "Comédia",
    ids: [
      "tt0099785", // Esqueceram de Mim
      "tt0110475", // O Máskara
      "tt0109686", // Debi & Loide
      "tt1119646", // Se Beber, Não Case!
      "tt0829482", // Superbad
      "tt0107048", // Feitiço do Tempo
      "tt0120382", // O Show de Truman
      "tt2278388", // O Grande Hotel Budapeste
    ],
  },
  {
    nome: "Drama",
    ids: [
      "tt0111161", // Um Sonho de Liberdade
      "tt0068646", // O Poderoso Chefão
      "tt0109830", // Forrest Gump
      "tt0120689", // À Espera de um Milagre
      "tt0454921", // À Procura da Felicidade
      "tt2582802", // Whiplash
      "tt0268978", // Uma Mente Brilhante
      "tt0097165", // Sociedade dos Poetas Mortos
    ],
  },
  {
    nome: "Terror",
    ids: [
      "tt0070047", // O Exorcista
      "tt0081505", // O Iluminado
      "tt1457767", // Invocação do Mal
      "tt5052448", // Corra!
      "tt1396484", // It: A Coisa
      "tt0117571", // Pânico
      "tt0077651", // Halloween
      "tt0078748", // Alien
    ],
  },
  {
    nome: "Ficção Científica",
    ids: [
      "tt0816692", // Interestelar
      "tt1375666", // A Origem
      "tt0083658", // Blade Runner
      "tt2543164", // A Chegada
      "tt1160419", // Duna
      "tt0076759", // Star Wars: Uma Nova Esperança
      "tt0083866", // E.T.: O Extraterrestre
      "tt3659388", // Perdido em Marte
    ],
  },
];

// Este componente só mostra os botões.
// A busca dos filmes continua sendo responsabilidade da página.
function Categorias({ categoriaAtual, aoSelecionar }) {
  return (
    <div className="categorias">
      {CATEGORIAS.map((categoria) => (
        <button
          type="button"
          key={categoria.nome}
          // Destaca visualmente a categoria escolhida.
          className={categoria.nome === categoriaAtual ? "ativa" : ""}
          // Informa também aos leitores de tela qual botão está selecionado.
          aria-pressed={categoria.nome === categoriaAtual}
          // Entrega a categoria inteira à página, incluindo seus IMDb IDs.
          onClick={() => aoSelecionar(categoria)}
        >
          {categoria.nome}
        </button>
      ))}
    </div>
  );
}

// Export default: o componente é importado sem chaves.
export default Categorias;
