// TECHJOVEM — INSCRIÇÃO SIMULADA NA PÁGINA

// Localiza o formulário pelo ID.
const formulario = document.getElementById("inscricao-oficina");

// Guarda o temporizador do toast.
let temporizadorToast;

// Escuta a tentativa de envio do formulário.
formulario.addEventListener("submit", function (evento) {
  // Impede a submissão padrão do HTML.
  evento.preventDefault();

  // Confere as validações do navegador.
  if (!formulario.reportValidity()) {
    return;
  }

  // Obtém o nome.
  const nome = document.getElementById("nome").value.trim();

  // Obtém o e-mail.
  const email = document.getElementById("email").value.trim();

  // Obtém o turno selecionado.
  const turno = document.querySelector('input[name="turno"]:checked');

  // Obtém os interesses marcados.
  const interesses = document.querySelectorAll(
    'input[name="interesses"]:checked',
  );

  // Obtém o nível de experiência.
  const nivel = document.getElementById("nivel").value;

  // Obtém as observações.
  const observacoes = document.getElementById("observacoes").value.trim();

  // Transforma os interesses selecionados em uma lista.
  const listaInteresses = Array.from(interesses)
    .map(function (item) {
      return item.value;
    })
    .join(", ");

  // Localiza o toast e o parágrafo de detalhes.
  const mensagemInscricao = document.getElementById("mensagem-inscricao");
  const detalhes = document.getElementById("toast-detalhes");

  // Atualiza apenas os detalhes, preservando o título e o botão.
  detalhes.textContent =
    `${nome}, sua inscrição simulada foi realizada com sucesso. ` +
    `Turno: ${turno.value}. ` +
    `Interesses: ${listaInteresses || "Não informados"}.`;

  // Cancela o fechamento automático anterior.
  clearTimeout(temporizadorToast);

  // Exibe o toast.
  mensagemInscricao.classList.add("ativo");

  // Fecha automaticamente após 5 segundos.
  temporizadorToast = setTimeout(function () {
    mensagemInscricao.classList.remove("ativo");
  }, 5000);
});

// Localiza o botão de fechar.
const fecharToast = document.getElementById("fechar-toast");

// Fecha a notificação ao clicar no X.
fecharToast.addEventListener("click", function () {
  clearTimeout(temporizadorToast);

  document.getElementById("mensagem-inscricao").classList.remove("ativo");
});

/* REINICIAR A PÁGINA AO CARREGAR */

// Impede a restauração automática da posição anterior.
if ("scrollRestoration" in history) {
  history.scrollRestoration = "manual";
}

// Executa quando a página é exibida.
window.addEventListener("pageshow", function () {
  // Limpa os dados preenchidos no formulário.
  formulario.reset();

  // Garante que o toast permaneça oculto.
  document.getElementById("mensagem-inscricao").classList.remove("ativo");

  // Remove a âncora da URL, quando possível.
  if (window.location.hash) {
    try {
      history.replaceState(null, "", window.location.href.split("#")[0]);
    } catch (erro) {
      // Alguns navegadores restringem alterações em URLs locais.
    }
  }

  // Retorna ao começo da página, sem animação.
  window.scrollTo(0, 0);
});
