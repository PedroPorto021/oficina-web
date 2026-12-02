## 🔧 Dificuldade encontrada e solução

### Problema: Imagem não aparecia no navegador

Durante o desenvolvimento do projeto TechJovem,
encontrei uma dificuldade ao inserir uma imagem
utilizando a tag HTML `<img>`.

Embora o código estivesse escrito corretamente,
a imagem não era exibida no Firefox.
No lugar dela, aparecia apenas o texto alternativo
definido pelo atributo `alt`.

### 🔍 Identificação do problema

Após verificar o código, identifiquei que o caminho
informado no atributo `src` não correspondia à
localização real do arquivo de imagem.

### ✅ Solução aplicada

1. Verifiquei a localização da imagem no projeto.
2. Conferi o nome e a extensão do arquivo.
3. Corrigi o caminho informado no atributo `src`.
4. Salvei o arquivo HTML e atualizei o navegador.
5. Confirmei que a imagem passou a aparecer corretamente.

### 🧠 Aprendizado

Aprendi que o atributo `src` precisa indicar corretamente
a localização do arquivo e que o Linux diferencia
letras maiúsculas de minúsculas nos nomes dos arquivos.

Também compreendi a importância do atributo `alt`,
que fornece uma descrição alternativa da imagem.

**Resultado:** problema resolvido e imagem exibida
corretamente na página TechJovem.

## 🧪 Testes do Formulário de Inscrição — Aula 04

### Objetivo

Verificar o funcionamento dos campos do formulário de inscrição do projeto TechJovem, desenvolvido durante as aulas de Programação para Web I da FAETEC.

O formulário é um protótipo acadêmico, sem integração com banco de dados ou sistema de cadastro real.

### 1. Teste de preenchimento obrigatório

**Procedimento:** deixar o campo Nome vazio e clicar no botão "Testar inscrição fictícia".

**Resultado esperado:** o navegador deve impedir a submissão e solicitar o preenchimento do campo.

**Resultado obtido:** aprovado. O Firefox impediu a submissão e solicitou o preenchimento do campo Nome.

**Conceito aplicado:** atributo `required`.

### 2. Teste de seleção de turno

**Procedimento:** selecionar a opção Manhã e, em seguida, selecionar Noite.

**Resultado esperado:** somente a última opção selecionada deve permanecer marcada.

**Resultado obtido:** funcionamento confirmado durante a prática no Firefox.

**Conceito aplicado:** `type="radio"` com o mesmo atributo `name`.

### 3. Teste de múltiplos interesses

**Procedimento:** selecionar simultaneamente HTML, CSS e JavaScript.

**Resultado esperado:** as três opções devem permanecer marcadas.

**Resultado obtido:** funcionamento confirmado durante a prática no Firefox.

**Conceito aplicado:** `type="checkbox"`.

### 4. Teste de validação do e-mail

**Procedimento:** preencher o campo com um e-mail inválido.

**Resultado esperado:** o navegador deve impedir a submissão.

**Resultado obtido:** pendente de confirmação.

**Conceito aplicado:** `type="email"`.

### 5. Teste de comprimento mínimo do nome

**Procedimento:** preencher o nome com apenas um caractere.

**Resultado esperado:** o navegador deve exigir pelo menos dois caracteres.

**Resultado obtido:** pendente de confirmação.

**Conceito aplicado:** `minlength="2"`.

### 6. Teste de navegação pelo teclado

**Procedimento:** navegar pelos campos utilizando Tab.

**Resultado esperado:** os controles devem receber foco em sequência lógica.

**Resultado obtido:** pendente de confirmação.

**Conceito aplicado:** acessibilidade e navegação por teclado.

### 📚 Conhecimentos aplicados

Durante a atividade, foram utilizados:

- `<form>` — organização do formulário.
- `<label>` — identificação dos campos.
- `<input>` — entrada de dados.
- `<fieldset>` — agrupamento de controles.
- `<legend>` — identificação dos grupos.
- `<textarea>` — campo de observações.
- `<select>` e `<option>` — seleção do nível de experiência.
- `required` — preenchimento obrigatório.
- `minlength` e `maxlength` — limites de caracteres.

### ✅ Conclusão

O projeto TechJovem foi ampliado com um formulário de inscrição demonstrativo, permitindo praticar diferentes controles HTML e compreender a importância da validação e da organização dos dados.

A atividade contribuiu para o aprendizado de HTML semântico, formulários, acessibilidade e testes no navegador.

**Observação:** o formulário não realiza inscrições reais. Seu objetivo é exclusivamente educacional.

## Aula 05 — Integração do formulário com JavaScript

> **Registro histórico:** esta seção descreve a implementação
> anterior com `mailto:` e abertura do Gmail.
>
> Na avaliação final, o TechJovem foi atualizado para utilizar
> confirmação simulada diretamente na página, sem envio de e-mail.

### Objetivo

Implementar uma funcionalidade no projeto TechJovem para preparar inscrições por e-mail utilizando JavaScript, sem necessidade de integração com MySQL nesta etapa.

### Tecnologias utilizadas

- **HTML5:** estrutura do formulário e campos de inscrição.
- **CSS3:** estilização da página e dos controles.
- **JavaScript:** leitura dos campos, organização das informações e preparação da mensagem.
- **Gmail:** serviço utilizado para abrir a mensagem de inscrição.
- **`mailto:`:** protocolo utilizado para solicitar a abertura do serviço de e-mail.

### Funcionamento da inscrição

O visitante preenche o formulário com nome, e-mail, turno, interesses, experiência e observações.

Ao clicar no botão de inscrição, o JavaScript verifica as regras de validação do formulário e reúne os dados preenchidos.

Em seguida, prepara uma mensagem com assunto e conteúdo organizados, utilizando `mailto:` para solicitar a abertura do serviço de e-mail configurado no navegador.

O visitante precisa conferir e enviar a mensagem manualmente.

### Testes realizados

**Teste 1 — Campos obrigatórios**

- Procedimento: tentar submeter o formulário sem preencher os campos obrigatórios.
- Resultado esperado: impedir a submissão e solicitar o preenchimento.
- Resultado obtido: aprovado. O navegador solicitou o preenchimento do campo obrigatório.

**Teste 2 — Integração com Gmail**

- Procedimento: preencher o formulário e clicar no botão de preparação da inscrição por e-mail.
- Resultado esperado: abrir o Gmail com uma mensagem preparada.
- Resultado obtido: aprovado. O Gmail abriu a tela de composição com destinatário, assunto e informações do participante.

**Teste 3 — Organização das informações**

- Procedimento: conferir os dados apresentados no corpo da mensagem.
- Resultado esperado: apresentar nome, e-mail, turno, interesses, experiência e observações.
- Resultado obtido: aprovado. As informações apareceram organizadas no corpo do e-mail.

### Dificuldade encontrada

Durante o primeiro teste, o Gmail permaneceu na tela de carregamento e não abriu imediatamente a mensagem.

### Solução aplicada

Foi realizado um teste de acesso direto ao Gmail pelo Firefox, para verificar o funcionamento do serviço independentemente do formulário.

O Gmail carregou normalmente e, posteriormente, a mensagem preparada pelo TechJovem também foi aberta corretamente.

Não foi necessário modificar a lógica JavaScript.

### Conhecimentos adquiridos

Durante a implementação, foram praticados os seguintes conceitos:

- `const` — declaração de variáveis que não serão reatribuídas.
- `document.getElementById()` — localização de elementos HTML.
- `addEventListener()` — tratamento de eventos.
- `submit` — evento de submissão do formulário.
- `preventDefault()` — interrupção da ação padrão.
- `reportValidity()` — verificação das regras de preenchimento.
- `.value` — obtenção dos valores dos campos.
- `.trim()` — remoção de espaços no início e no final de textos.
- `querySelector()` e `querySelectorAll()` — seleção de elementos.
- `Array.from()`, `.map()` e `.join()` — organização dos interesses selecionados.
- `encodeURIComponent()` — codificação de informações para utilização em URLs.
- `window.location.href` — solicitação de navegação para o endereço `mailto:`.

### Resultado final

A integração entre HTML, CSS e JavaScript foi implementada com sucesso.

O TechJovem agora consegue validar os campos e preparar uma inscrição por e-mail sem utilizar banco de dados.

**Limitação:** o sistema ainda não possui armazenamento automático, confirmação de recebimento ou gerenciamento de participantes. A abertura da mensagem não garante seu envio.

### Próximas melhorias

- Continuar a estilização responsiva com CSS3.
- Melhorar a apresentação dos cartões e das seções.
- Aprofundar os fundamentos de JavaScript.
- Implementar uma confirmação visual antes da abertura do e-mail.
- Avaliar futuramente um serviço de formulários ou backend para gerenciar inscrições.

### Conclusão

A atividade permitiu aplicar conhecimentos de desenvolvimento web em um projeto funcional.

A integração demonstrou como HTML, CSS e JavaScript trabalham juntos e como um formulário pode preparar informações para envio por e-mail sem exigir, inicialmente, um banco de dados.

---

## Avaliação Final — Inscrição Simulada com JavaScript

### Objetivo

Adaptar o formulário do TechJovem para apresentar uma confirmação
de inscrição simulada diretamente na página, sem recarregamento,
envio de e-mail ou utilização de banco de dados.

O projeto é acadêmico e utiliza exclusivamente dados fictícios.

### Tecnologias utilizadas

- HTML5: estrutura semântica e formulário.
- CSS3: aparência, Flexbox, responsividade e animações.
- JavaScript: eventos, validação e interação com a página.
- Git e GitHub: controle de versões e publicação.

### Funcionamento

1. O visitante preenche o formulário.
2. O navegador verifica os campos obrigatórios.
3. O JavaScript captura o evento submit.
4. preventDefault() impede o envio tradicional.
5. Os dados preenchidos são consultados.
6. textContent atualiza a mensagem de confirmação.
7. classList.add("ativo") exibe a notificação.
8. setTimeout() programa o fechamento automático.
9. O botão X permite fechar a mensagem manualmente.

A notificação apresenta um ícone verde, o título
"Inscrição confirmada!" e os dados resumidos da simulação.

O sistema não armazena, transmite ou confirma inscrições reais.

### Testes realizados

**Teste 1 — Fechamento automático**

- Procedimento: realizar uma inscrição válida e não fechar a mensagem.
- Resultado esperado: a notificação desaparece após cinco segundos.
- Resultado obtido: APROVADO.

**Teste 2 — Inscrições consecutivas**

- Procedimento: realizar duas inscrições em sequência.
- Resultado esperado: a segunda confirmação não deve ser
  encerrada pelo temporizador da primeira.
- Resultado obtido: APROVADO.

**Teste 3 — Validação dos campos**

- Procedimento: tentar confirmar com campos obrigatórios
  vazios ou informações inválidas.
- Resultado esperado: o navegador impede a confirmação.
- Resultado obtido: APROVADO.

**Teste 4 — Atualização da página**

- Procedimento: preencher dados, rolar a página e pressionar F5.
- Resultado esperado: retornar ao início e restaurar o formulário.
- Resultado obtido: APROVADO.

### Problemas encontrados e soluções

**Problema 1 — Tag HTML excedente**

Uma tag de fechamento `</div>` impedia a formatação do HTML.

Solução: identificar a linha pelo relatório do Prettier,
remover a tag excedente e executar a formatação novamente.

**Problema 2 — Identificador HTML duplicado**

Dois elementos utilizavam o ID `mensagem-inscricao`.

Solução: remover a duplicidade e manter um único elemento
responsável pela notificação.

**Problema 3 — Confirmação aparecia no banner**

O JavaScript atualizava o primeiro elemento encontrado,
fazendo a confirmação aparecer no local errado.

Solução: posicionar o toast no formulário e corrigir
a estrutura HTML.

### Melhorias implementadas

- Remoção do botão duplicado no banner.
- Notificação flutuante personalizada.
- Ícone verde e título de confirmação.
- Botão para fechamento manual.
- Fechamento automático após cinco segundos.
- Controle de temporizadores com clearTimeout().
- Reinicialização do formulário ao atualizar a página.
- Estilos responsivos para telas menores.
- Respeito à preferência por movimento reduzido no CSS.

### Conceitos de JavaScript praticados

- const e let
- getElementById()
- addEventListener()
- preventDefault()
- reportValidity()
- querySelector() e querySelectorAll()
- textContent
- classList.add() e classList.remove()
- setTimeout() e clearTimeout()
- reset()
- scrollTo()

### Conclusão

O projeto TechJovem demonstra a integração entre HTML,
CSS e JavaScript para construir uma página interativa.

A inscrição é apenas uma simulação acadêmica. A atividade
permitiu praticar validação, eventos, manipulação de elementos,
testes funcionais e manutenção do código.
