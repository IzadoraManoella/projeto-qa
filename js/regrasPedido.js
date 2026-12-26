function validarQuantidadeEstoque(quantidadeDesejada, estoqueDisponivel) {
  if (quantidadeDesejada <= 0) {
    return { valido: false, mensagem: "A quantidade deve ser maior que zero." };
  }
  if (estoqueDisponivel <= 0) {
    return { valido: false, mensagem: "Item indisponível no estoque desta unidade." };
  }
  if (quantidadeDesejada > estoqueDisponivel) {
    return {
      valido: false,
      mensagem: "Quantidade solicitada excede o estoque disponível (" + estoqueDisponivel + ")."
    };
  }
  return { valido: true, mensagem: "OK" };
}

function calcularTotalPedido(itensCarrinho, aplicarDescontoFidelidade) {
  let subtotal = 0;

  for (let i = 0; i < itensCarrinho.length; i++) {
    subtotal += itensCarrinho[i].preco * itensCarrinho[i].qtd;
  }

  let desconto = 0;
  if (aplicarDescontoFidelidade && subtotal >= 25) {
    desconto = 5.00;
  }

  let total = subtotal - desconto;
  if (total < 0) {
    total = 0;
  }

  return {
    subtotal: Number(subtotal.toFixed(2)),
    desconto: Number(desconto.toFixed(2)),
    total: Number(total.toFixed(2))
  };
}

function calcularPontosFidelidade(valorTotal) {
  if (valorTotal <= 0) {
    return 0;
  }
  return Math.floor(valorTotal / 10);
}

function validarDadosFidelidade(participarFidelidade, nome, telefone, aceitouLgpd) {
  if (!participarFidelidade) {
    return { valido: true, mensagem: "Pedido como visitante autorizado." };
  }

  if (!nome || nome.trim().length < 2) {
    return { valido: false, mensagem: "Informe seu nome para aderir à fidelidade." };
  }

  const apenasNumeros = (telefone || "").replace(/\D/g, "");
  if (apenasNumeros.length < 10 || apenasNumeros.length > 11) {
    return { valido: false, mensagem: "Informe um telefone válido com DDD (10 ou 11 dígitos)." };
  }

  if (!aceitouLgpd) {
    return {
      valido: false,
      mensagem: "É obrigatório marcar o consentimento da LGPD para salvar seus dados."
    };
  }

  return { valido: true, mensagem: "Dados validados com consentimento LGPD." };
}
