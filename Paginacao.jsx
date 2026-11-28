// Componente com os botões "Anterior" e "Próxima".
// Ele não busca nada: só avisa a página qual número de página foi escolhido.

// Props:
// - paginaAtual: número da página que está aparecendo
// - totalPaginas: quantas páginas existem no total
// - aoMudarPagina: função chamada com o número da nova página
function Paginacao({ paginaAtual, totalPaginas, aoMudarPagina }) {
  // Se só existe 1 página (ou nenhuma), não precisa mostrar a paginação
  if (totalPaginas <= 1) return null;

  return (
    <div className="paginacao">
      <button
        // Na primeira página, o botão "Anterior" fica desativado
        disabled={paginaAtual === 1}
        onClick={() => aoMudarPagina(paginaAtual - 1)}
      >
        ← Anterior
      </button>

      <span>
        Página {paginaAtual} de {totalPaginas}
      </span>

      <button
        // Na última página, o botão "Próxima" fica desativado
        disabled={paginaAtual === totalPaginas}
        onClick={() => aoMudarPagina(paginaAtual + 1)}
      >
        Próxima →
      </button>
    </div>
  );
}

export default Paginacao;