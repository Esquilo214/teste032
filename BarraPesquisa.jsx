//ESTE É O CAMPO PESQUISA OBRIGATORIO DO ENUNCIADO!!!

// Componente com o campo de texto e o botão "Pesquisar".
// Ele guarda o que o usuário está digitando e, ao enviar,
// avisa a página qual texto deve ser pesquisado.
import { useState } from "react";

// Prop "aoPesquisar": função que a página passa para receber o texto
function BarraPesquisa({ aoPesquisar }) {
  // Estado com o texto que está no campo. Começa vazio.
  const [texto, setTexto] = useState("");

  // Roda quando o formulário é enviado (clique no botão ou Enter)
  function enviar(evento) {
    // Impede o navegador de recarregar a página (comportamento padrão do form)
    evento.preventDefault();

    // trim() tira os espaços do começo e do fim
    const textoLimpo = texto.trim();

    // Se o usuário não digitou nada, não pesquisa
    if (textoLimpo === "") return;

    // Avisa a página qual texto pesquisar
    aoPesquisar(textoLimpo);
  }

  return (
    // onSubmit: funciona tanto clicando no botão quanto apertando Enter
    <form className="barra-pesquisa" onSubmit={enviar}>
      <input
        type="text"
        placeholder="Digite o nome de um filme..."
        // Input "controlado": o valor vem do estado...
        value={texto}
        // ...e cada tecla digitada atualiza o estado
        onChange={(evento) => setTexto(evento.target.value)}
      />
      <button type="submit">Pesquisar</button>
    </form>
  );
}

export default BarraPesquisa;
