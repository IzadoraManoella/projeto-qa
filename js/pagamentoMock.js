function simularPagamento(valorTotal, cenario) {
  return new Promise(function (resolve) {
    const inicio = performance.now();
    const atraso = cenario === "timeout" ? 900 : 300;

    setTimeout(function () {
      const tempoMs = Math.round(performance.now() - inicio);

      if (valorTotal <= 0) {
        resolve({
          aprovado: false,
          status: "VALOR_INVALIDO",
          codigoTransacao: null,
          mensagem: "Não é possível cobrar um pedido com valor zerado.",
          tempoMs: tempoMs
        });
        return;
      }

      if (cenario === "aprovado") {
        resolve({
          aprovado: true,
          status: "APROVADO",
          codigoTransacao: "RDN-" + Math.floor(100000 + Math.random() * 900000),
          mensagem: "Pagamento simulado aprovado com sucesso.",
          tempoMs: tempoMs
        });
      } else if (cenario === "recusado") {
        resolve({
          aprovado: false,
          status: "RECUSADO",
          codigoTransacao: null,
          mensagem: "Pagamento recusado pelo emissor. Seu carrinho foi mantido.",
          tempoMs: tempoMs
        });
      } else {
        resolve({
          aprovado: false,
          status: "TIMEOUT",
          codigoTransacao: null,
          mensagem: "Falha de comunicação com o serviço de pagamento. Tente novamente.",
          tempoMs: tempoMs
        });
      }
    }, atraso);
  });
}
