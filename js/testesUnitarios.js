async function executarSuiteDeTestes() {
  const testes = [
    {
      id: "CT-01",
      descricao: "Positivo: aceitar quantidade dentro do estoque disponível",
      executar: async function () {
        const r = validarQuantidadeEstoque(2, 5);
        return r.valido === true;
      }
    },
    {
      id: "CT-02",
      descricao: "Negativo: bloquear adição quando estoque for zero",
      executar: async function () {
        const r = validarQuantidadeEstoque(1, 0);
        return r.valido === false;
      }
    },
    {
      id: "CT-03",
      descricao: "Negativo: bloquear quantidade acima do estoque da unidade",
      executar: async function () {
        const r = validarQuantidadeEstoque(6, 5);
        return r.valido === false;
      }
    },
    {
      id: "CT-04",
      descricao: "Positivo: calcular subtotal e total sem desconto fidelidade",
      executar: async function () {
        const r = calcularTotalPedido([{ preco: 28, qtd: 1 }, { preco: 9, qtd: 2 }], false);
        return r.subtotal === 46 && r.desconto === 0 && r.total === 46;
      }
    },
    {
      id: "CT-05",
      descricao: "Positivo: aplicar desconto de R$ 5,00 em pedido >= R$ 25,00",
      executar: async function () {
        const r = calcularTotalPedido([{ preco: 28, qtd: 1 }], true);
        return r.desconto === 5 && r.total === 23;
      }
    },
    {
      id: "CT-06",
      descricao: "Borda: não aplicar desconto fidelidade em pedido abaixo de R$ 25,00",
      executar: async function () {
        const r = calcularTotalPedido([{ preco: 19.5, qtd: 1 }], true);
        return r.desconto === 0 && r.total === 19.5;
      }
    },
    {
      id: "CT-07",
      descricao: "LGPD (Positivo): permitir compra como visitante sem dados pessoais",
      executar: async function () {
        const r = validarDadosFidelidade(false, "", "", false);
        return r.valido === true;
      }
    },
    {
      id: "CT-08",
      descricao: "LGPD (Negativo): bloquear cadastro fidelidade sem checkbox de consentimento",
      executar: async function () {
        const r = validarDadosFidelidade(true, "João Lima", "81988887777", false);
        return r.valido === false;
      }
    },
    {
      id: "CT-09",
      descricao: "Integração Mock (Positivo): aprovar pagamento simulado em menos de 2000 ms",
      executar: async function () {
        const r = await simularPagamento(35, "aprovado");
        return r.aprovado === true && r.status === "APROVADO" && r.tempoMs < 2000;
      }
    },
    {
      id: "CT-10",
      descricao: "Integração Mock (Negativo): tratar erro de timeout sem quebrar o sistema",
      executar: async function () {
        const r = await simularPagamento(35, "timeout");
        return r.aprovado === false && r.status === "TIMEOUT";
      }
    }
  ];

  const container = document.getElementById("lista-resultados");
  const resumo = document.getElementById("resumo-testes");

  let aprovados = 0;

  for (let i = 0; i < testes.length; i++) {
    const t = testes[i];
    const passou = await t.executar();
    if (passou) aprovados++;

    const linha = document.createElement("div");
    linha.className = "resultado " + (passou ? "sucesso" : "erro");
    linha.innerHTML =
      "<strong>" + t.id + " — " + (passou ? "PASSOU" : "FALHOU") + ":</strong> " + t.descricao;
    container.appendChild(linha);
  }

  const percentual = Math.round((aprovados / testes.length) * 100);
  resumo.innerHTML =
    "<strong>Resumo:</strong> " + aprovados + " de " + testes.length +
    " testes passaram (" + percentual + "% de sucesso).";
}

executarSuiteDeTestes();
