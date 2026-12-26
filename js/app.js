let unidadeAtual = UNIDADES[0];
let carrinho = [];

const selectUnidade = document.getElementById("select-unidade");
const selectCanal = document.getElementById("select-canal");
const avisoCanal = document.getElementById("aviso-canal");
const listaCardapio = document.getElementById("lista-cardapio");
const listaCarrinho = document.getElementById("lista-carrinho");
const resumoValores = document.getElementById("resumo-valores");

const checkFidelidade = document.getElementById("check-fidelidade");
const blocoFidelidade = document.getElementById("bloco-fidelidade");
const inputNome = document.getElementById("input-nome");
const inputTelefone = document.getElementById("input-telefone");
const checkDesconto = document.getElementById("check-desconto");
const checkLgpd = document.getElementById("check-lgpd");

const selectCenarioPagamento = document.getElementById("select-cenario-pagamento");
const btnFinalizar = document.getElementById("btn-finalizar");
const btnExcluirDados = document.getElementById("btn-excluir-dados");
const areaResultado = document.getElementById("area-resultado");

function formatarMoeda(valor) {
  return "R$ " + valor.toFixed(2).replace(".", ",");
}

function mostrarMensagem(texto, tipo) {
  areaResultado.textContent = texto;
  areaResultado.className = "resultado " + tipo;
}

function limparMensagem() {
  areaResultado.textContent = "";
  areaResultado.className = "resultado escondido";
}

function carregarUnidades() {
  selectUnidade.innerHTML = "";
  UNIDADES.forEach(function (unidade) {
    const option = document.createElement("option");
    option.value = unidade.id;
    option.textContent = unidade.nome;
    selectUnidade.appendChild(option);
  });
}

function atualizarAvisoCanal() {
  avisoCanal.textContent = MENSAGENS_CANAL[selectCanal.value];
}

function renderizarCardapio() {
  listaCardapio.innerHTML = "";

  CARDAPIO.forEach(function (produto) {
    const estoque = unidadeAtual.estoque[produto.id] || 0;

    const div = document.createElement("div");
    div.className = "item-produto";

    const info = document.createElement("div");
    info.className = "item-info";
    info.innerHTML =
      "<strong>" + produto.nome + "</strong>" +
      "<span>" + formatarMoeda(produto.preco) + " • Estoque: " + estoque + "</span>";

    const botao = document.createElement("button");
    botao.className = "btn-pequeno";
    botao.textContent = estoque > 0 ? "Adicionar" : "Esgotado";
    botao.disabled = estoque <= 0;

    botao.addEventListener("click", function () {
      adicionarAoCarrinho(produto);
    });

    div.appendChild(info);
    div.appendChild(botao);
    listaCardapio.appendChild(div);
  });
}

function adicionarAoCarrinho(produto) {
  limparMensagem();
  const estoque = unidadeAtual.estoque[produto.id] || 0;
  const itemExistente = carrinho.find(function (item) {
    return item.id === produto.id;
  });

  const novaQtd = itemExistente ? itemExistente.qtd + 1 : 1;
  const validacao = validarQuantidadeEstoque(novaQtd, estoque);

  if (!validacao.valido) {
    mostrarMensagem(validacao.mensagem, "erro");
    return;
  }

  if (itemExistente) {
    itemExistente.qtd = novaQtd;
  } else {
    carrinho.push({
      id: produto.id,
      nome: produto.nome,
      preco: produto.preco,
      qtd: 1
    });
  }

  renderizarCarrinho();
}

function removerDoCarrinho(produtoId) {
  limparMensagem();
  const indice = carrinho.findIndex(function (item) {
    return item.id === produtoId;
  });

  if (indice !== -1) {
    if (carrinho[indice].qtd > 1) {
      carrinho[indice].qtd -= 1;
    } else {
      carrinho.splice(indice, 1);
    }
  }

  renderizarCarrinho();
}

function renderizarCarrinho() {
  if (carrinho.length === 0) {
    listaCarrinho.innerHTML = '<p class="texto-auxiliar">Nenhum item adicionado ao pedido.</p>';
    resumoValores.innerHTML = "";
    return;
  }

  listaCarrinho.innerHTML = "";

  carrinho.forEach(function (item) {
    const linha = document.createElement("div");
    linha.className = "item-carrinho";

    const texto = document.createElement("span");
    texto.textContent = item.qtd + "x " + item.nome + " (" + formatarMoeda(item.preco * item.qtd) + ")";

    const btnRemover = document.createElement("button");
    btnRemover.className = "btn-remover";
    btnRemover.textContent = "Remover";
    btnRemover.addEventListener("click", function () {
      removerDoCarrinho(item.id);
    });

    linha.appendChild(texto);
    linha.appendChild(btnRemover);
    listaCarrinho.appendChild(linha);
  });

  const usarDesconto = checkFidelidade.checked && checkDesconto.checked;
  const valores = calcularTotalPedido(carrinho, usarDesconto);

  resumoValores.innerHTML =
    "<div>Subtotal: " + formatarMoeda(valores.subtotal) + "</div>" +
    "<div>Desconto fidelidade: -" + formatarMoeda(valores.desconto) + "</div>" +
    "<div><strong>Total a pagar: " + formatarMoeda(valores.total) + "</strong></div>";
}

selectUnidade.addEventListener("change", function () {
  unidadeAtual = UNIDADES.find(function (u) {
    return u.id === selectUnidade.value;
  });
  carrinho = [];
  renderizarCardapio();
  renderizarCarrinho();
  mostrarMensagem("Unidade alterada para " + unidadeAtual.nome + ". O carrinho foi reiniciado.", "sucesso");
});

selectCanal.addEventListener("change", atualizarAvisoCanal);

checkFidelidade.addEventListener("change", function () {
  if (checkFidelidade.checked) {
    blocoFidelidade.classList.remove("escondido");
  } else {
    blocoFidelidade.classList.add("escondido");
    checkDesconto.checked = false;
  }
  renderizarCarrinho();
});

checkDesconto.addEventListener("change", renderizarCarrinho);

btnExcluirDados.addEventListener("click", function () {
  localStorage.removeItem("raizes_cliente_fidelidade");
  inputNome.value = "";
  inputTelefone.value = "";
  checkLgpd.checked = false;
  mostrarMensagem("Seus dados de fidelidade foram removidos deste navegador conforme a LGPD.", "sucesso");
});

btnFinalizar.addEventListener("click", async function () {
  limparMensagem();

  if (carrinho.length === 0) {
    mostrarMensagem("Adicione pelo menos um item ao carrinho antes de finalizar.", "erro");
    return;
  }

  const validacaoLgpd = validarDadosFidelidade(
    checkFidelidade.checked,
    inputNome.value,
    inputTelefone.value,
    checkLgpd.checked
  );

  if (!validacaoLgpd.valido) {
    mostrarMensagem(validacaoLgpd.mensagem, "erro");
    return;
  }

  const usarDesconto = checkFidelidade.checked && checkDesconto.checked;
  const valores = calcularTotalPedido(carrinho, usarDesconto);
  const cenario = selectCenarioPagamento.value;

  btnFinalizar.disabled = true;
  btnFinalizar.textContent = "Processando pagamento...";

  const resposta = await simularPagamento(valores.total, cenario);

  btnFinalizar.disabled = false;
  btnFinalizar.textContent = "Finalizar Pedido";

  if (!resposta.aprovado) {
    mostrarMensagem(
      "Status: " + resposta.status + " — " + resposta.mensagem +
      " (Tempo de resposta: " + resposta.tempoMs + " ms)",
      "erro"
    );
    return;
  }

  carrinho.forEach(function (item) {
    unidadeAtual.estoque[item.id] -= item.qtd;
  });

  let textoFidelidade = "Pedido concluído como visitante (sem dados pessoais salvos).";

  if (checkFidelidade.checked) {
    const pontos = calcularPontosFidelidade(valores.total);
    const registro = {
      nome: inputNome.value.trim(),
      telefone: inputTelefone.value.replace(/\D/g, ""),
      pontosGanhos: pontos,
      consentimentoLgpd: true,
      dataConsentimento: new Date().toISOString()
    };
    localStorage.setItem("raizes_cliente_fidelidade", JSON.stringify(registro));
    textoFidelidade = "Fidelidade: +" + pontos + " ponto(s) creditado(s) com consentimento LGPD.";
  }

  mostrarMensagem(
    "Pedido confirmado! Código: " + resposta.codigoTransacao +
    " | Unidade: " + unidadeAtual.nome +
    " | Canal: " + selectCanal.options[selectCanal.selectedIndex].text +
    " | Total: " + formatarMoeda(valores.total) +
    " | " + textoFidelidade +
    " (Resposta em " + resposta.tempoMs + " ms)",
    "sucesso"
  );

  carrinho = [];
  renderizarCardapio();
  renderizarCarrinho();
});

carregarUnidades();
atualizarAvisoCanal();
renderizarCardapio();
renderizarCarrinho();
