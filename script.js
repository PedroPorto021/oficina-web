// TECHJOVEM — INSCRIÇÃO SIMULADA NA PÁGINA

// Localiza o formulário pelo ID.
const formulario = document.getElementById("inscricao-oficina");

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

  // Localiza a caixa de mensagem.
  const mensagemInscricao = document.getElementById("mensagem-inscricao");

  // Monta o texto da confirmação.
  mensagemInscricao.textContent =
    `✅ Inscrição simulada realizada com sucesso, ${nome}! ` +
    `Turno: ${turno.value}. ` +
    `Interesses: ${listaInteresses || "Não informados"}.`;

  // Ativa o toast visual.
  mensagemInscricao.classList.add("ativo");

  // Depois de alguns segundos, esconde novamente.
  setTimeout(function () {
    mensagemInscricao.classList.remove("ativo");
  }, 4000);
});
