# Roteiro de Projeto — Qualidade de Software (Rede "Raízes do Nordeste")

**Feature escolhida:** Fluxo de Pedido e Checkout Multicanal com Fidelização e Pagamento Simulado  
**Stack do Protótipo:** HTML5, CSS3 (Mobile-First) e JavaScript Puro (sem frameworks)  
**Entrega Final:** Arquivo único PDF (`SEU_RU_Projeto_Qualidade.PDF`) + Links públicos (GitHub + GitHub Pages + Planilha)

---

## 1. Mapa de Pontuação (Rubrica Oficial — 100 pontos)

| Critério de Avaliação | Peso | Foco para Nota Máxima (Excelente) |
| :--- | :---: | :--- |
| **Planejamento de QA, Testes e Validação** | **25 pts** | QA Plan + Plano de Testes, 9 tipos de teste, ≥ 10 cenários (positivos/negativos), fluxo crítico (pedido/pagamento/estoque), matriz de rastreabilidade (≥ 8 itens) e evidências. |
| **Análise do Problema, Requisitos e Qualidade** | **20 pts** | Operação multiunidade, multicanalidade explícita (App, Web, Totem, Balcão, Pickup), RF/RNF priorizados, riscos, fidelização, pagamento mock e impactos da LGPD. |
| **Especificação da Qualidade e Arquitetura** | **20 pts** | 1 feature com 8 requisitos mensuráveis (ISO/IEC 25010), camadas separadas (Interface, Controle, Domínio, Infraestrutura/Mock), fluxos, tratamento de falhas e pontos de teste. |
| **Métricas, Indicadores e Monitoramento** | **15 pts** | 6 métricas obrigatórias com metas (SLA/SLO), planilha de métricas, método de coleta/simulação explicado, análise crítica e plano de melhoria. |
| **LGPD, Segurança e Privacidade na Interface** | **10 pts** | Consentimento explícito, minimização de dados, avisos de finalidade e opção de exclusão demonstrados diretamente nas telas e fluxos. |
| **Documentação e Postura Profissional** | **10 pts** | PDF único bem estruturado (ABNT), linguagem técnica clara, anexos verificáveis e **links públicos funcionando**. |

---

## 2. Boas Práticas de Autoria e Cuidados Críticos

- **Regra sobre IA:** Não usar IA para gerar a solução pronta ou respostas finais. Se usar para revisão ortográfica, organização ou dúvidas conceituais, declarar ao final do PDF (ferramenta, prompts e trechos aproveitados).
- **Evitar plágio:** Personalize nomes de unidades, itens do cardápio, preços, mensagens de erro, nomes de variáveis e comentários antes de subir o código.
- **Autenticidade no texto:** Evite frases genéricas. Cite diretamente as telas, regras e defeitos reais encontrados e corrigidos entre a Rodada 1 e a Rodada 2 de testes.
- **Links públicos (Nota Zero se inacessível):** Teste todos os links (GitHub, GitHub Pages, Google Sheets) em janela anônima antes de enviar o PDF.

---

## 3. Script de Produção do PDF (`RU_Projeto_Qualidade.PDF`)

### Etapa 1 — Introdução, Multicanalidade e Requisitos (20 pts)
- Contextualizar a expansão da rede de franquias e a padronização mobile-first.
- Tabela comparativa dos 5 canais: **App Mobile, Web, Totem, Balcão e Pickup**.
- Listar 6 a 8 Requisitos Funcionais (RF), 6 Requisitos Não Funcionais (RNF), análise de riscos priorizados e itens **fora de escopo** (gateway real, infraestrutura física, operação comercial).

### Etapa 2 — Casos de Uso, Feature e Arquitetura (20 pts)
- **Diagrama de Casos de Uso** (ex.: Draw.io) + **Descrição dos Casos de Uso** seguindo o modelo dos Anexos do roteiro.
- **8 Requisitos de Qualidade Mensuráveis (ISO/IEC 25010):**
  1. *Desempenho:* resposta da simulação de checkout em até 2 segundos.
  2. *Usabilidade:* conclusão do pedido em no máximo 3 passos após selecionar o item.
  3. *Confiabilidade:* manter o carrinho salvo em caso de recusa ou timeout do pagamento.
  4. *Integridade funcional:* bloquear pedidos acima do estoque disponível na unidade.
  5. *Privacidade (LGPD):* não gravar dados pessoais sem consentimento explícito marcado.
  6. *Responsividade:* zero rolagem horizontal em telas mobile a partir de 360px.
  7. *Testabilidade:* regras de cálculo e validação isoladas em funções puras.
  8. *Manutenibilidade:* código separado em camadas distintas.
- **Diagrama de Arquitetura:** `Interface (HTML/CSS)` → `Controle (app.js)` → `Domínio (regrasPedido.js)` → `Infraestrutura (dados.js)` e `Integração (pagamentoMock.js)`.

### Etapa 3 — LGPD na Interface (10 pts)
- Justificar a **minimização de dados** (apenas Nome e Telefone, e somente se o cliente aderir à fidelidade).
- Anexar prints reais mostrando: aviso de finalidade, checkbox de consentimento desmarcado por padrão, compra como visitante e botão de exclusão de dados.

### Etapa 4 — QA Plan, Plano de Testes e Rastreabilidade (25 pts)
- **QA Plan:** papéis e responsabilidades, cronograma semanal de validação e checklist de homologação por release.
- **Plano de Testes:** contemplar os **9 tipos obrigatórios** (Unitário, Integração, Sistema, Regressão, Aceitação/UAT, Usabilidade, Desempenho/Carga, Segurança e Responsividade Mobile).
- **Cenários de Teste:** mínimo 10 (recomendado 12, misturando positivos, negativos e casos de borda).
- **Matriz de Rastreabilidade:** mínimo 8 linhas (`ID Requisito → ID Caso de Teste → Tipo de Teste → Evidência`).

### Etapa 5 — Planilha de Métricas e Relatório de Conformidade (15 pts)
- **6 Métricas Obrigatórias:** Taxa de defeitos, Cobertura de testes, Tempo de resposta, Disponibilidade, Satisfação do usuário e MTTR.
- Registrar metas (SLA/SLO), resultados da Rodada 1, resultados da Rodada 2 após correções e explicar como os dados foram coletados/simulados.
- Redigir o **Relatório Final de Conformidade** + **Conclusão**.

### Etapa 6 — Normas ABNT e Entrega (10 pts)
- Formatar referências (ISO/IEC 25010, Lei nº 13.709/2018 — LGPD).
- Revisar links públicos e salvar como `SEU_RU_Projeto_Qualidade.PDF`.

---

## 4. Estrutura de Pastas do Protótipo

~~~text
raizes-do-nordeste-qa/
├── index.html             # Interface principal (Mobile-First)
├── testes.html            # Painel de execução dos testes unitários
├── css/
│   └── estilo.css         # Estilos responsivos
└── js/
    ├── dados.js           # Infraestrutura simulada (unidades, cardápio e estoque)
    ├── regrasPedido.js    # Domínio (validações, totais, fidelidade e LGPD)
    ├── pagamentoMock.js   # Integração Externa simulada (gateway mock)
    ├── app.js             # Controle da interface
    └── testesUnitarios.js # Suíte automatizada simples (10 casos de teste)
~~~

---

## 5. Código-Base (Nível Iniciante)

### `index.html`

~~~html
<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Raízes do Nordeste - Pedido Online</title>
  <link rel="stylesheet" href="css/estilo.css">
</head>
<body>
  <header class="topo">
    <h1>Raízes do Nordeste</h1>
    <p>Sistema de Pedidos Multicanal (Protótipo QA)</p>
  </header>

  <main class="container">
    <section class="card">
      <h2>1. Unidade e Canal de Atendimento</h2>

      <label for="select-unidade">Escolha a franquia:</label>
      <select id="select-unidade"></select>

      <label for="select-canal">Canal do pedido:</label>
      <select id="select-canal">
        <option value="app">App Mobile</option>
        <option value="web">Site Web</option>
        <option value="pickup">Pickup (Retirada no local)</option>
        <option value="totem">Totem de Autoatendimento</option>
        <option value="balcao">Balcão</option>
      </select>

      <p id="aviso-canal" class="texto-auxiliar"></p>
    </section>

    <section class="card">
      <h2>2. Cardápio da Unidade</h2>
      <div id="lista-cardapio" class="lista-produtos"></div>
    </section>

    <section class="card">
      <h2>3. Resumo e Checkout</h2>

      <div id="lista-carrinho">
        <p class="texto-auxiliar">Nenhum item adicionado ao pedido.</p>
      </div>

      <div id="resumo-valores" class="resumo-valores"></div>

      <hr>

      <div class="bloco-opcao">
        <label class="linha-check">
          <input type="checkbox" id="check-fidelidade">
          <span>Quero participar do Programa de Fidelidade (opcional)</span>
        </label>
        <p class="texto-auxiliar">
          Você pode concluir seu pedido sem informar dados pessoais.
        </p>
      </div>

      <div id="bloco-fidelidade" class="sub-bloco escondido">
        <label for="input-nome">Nome:</label>
        <input type="text" id="input-nome" placeholder="Ex.: Maria Silva">

        <label for="input-telefone">Telefone com DDD:</label>
        <input type="tel" id="input-telefone" placeholder="Ex.: 81999998888">

        <label class="linha-check">
          <input type="checkbox" id="check-desconto">
          <span>Resgatar desconto fidelidade (R$ 5,00 para pedidos a partir de R$ 25,00)</span>
        </label>

        <div class="caixa-lgpd">
          <strong>Privacidade e LGPD:</strong>
          <p>
            Coletamos apenas seu nome e telefone com a finalidade exclusiva de
            registrar pontos no programa de fidelidade entre as unidades da rede.
            Os dados ficam simulados apenas neste navegador e podem ser apagados a qualquer momento.
          </p>
          <label class="linha-check">
            <input type="checkbox" id="check-lgpd">
            <span>Li e concordo com o uso dos meus dados para o programa de fidelidade.</span>
          </label>
        </div>
      </div>

      <hr>

      <label for="select-cenario-pagamento">Cenário do pagamento simulado (Mock para QA):</label>
      <select id="select-cenario-pagamento">
        <option value="aprovado">Pagamento Aprovado</option>
        <option value="recusado">Pagamento Recusado (saldo insuficiente)</option>
        <option value="timeout">Erro de Comunicação (timeout do gateway)</option>
      </select>

      <div class="acoes">
        <button id="btn-finalizar" class="btn-primario">Finalizar Pedido</button>
        <button id="btn-excluir-dados" class="btn-secundario" type="button">
          Excluir meus dados (LGPD)
        </button>
      </div>

      <div id="area-resultado" class="resultado escondido" aria-live="polite"></div>
    </section>
  </main>

  <footer class="rodape">
    <p>Protótipo acadêmico para validação de Qualidade de Software — <a href="testes.html">Abrir painel de testes unitários</a></p>
  </footer>

  <script src="js/dados.js"></script>
  <script src="js/regrasPedido.js"></script>
  <script src="js/pagamentoMock.js"></script>
  <script src="js/app.js"></script>
</body>
</html>
~~~

---

### `css/estilo.css`

~~~css
* {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: Arial, Helvetica, sans-serif;
  background-color: #f7f4ef;
  color: #2b2b2b;
  line-height: 1.4;
}

.topo {
  background-color: #9c3d1a;
  color: #ffffff;
  text-align: center;
  padding: 18px 12px;
}

.topo h1 {
  margin: 0;
  font-size: 1.4rem;
}

.topo p {
  margin: 4px 0 0;
  font-size: 0.9rem;
}

.container {
  max-width: 680px;
  margin: 16px auto;
  padding: 0 12px;
}

.card {
  background-color: #ffffff;
  border: 1px solid #e2dcd3;
  border-radius: 8px;
  padding: 16px;
  margin-bottom: 16px;
}

.card h2 {
  margin-top: 0;
  font-size: 1.1rem;
  color: #7c2f12;
}

label {
  display: block;
  margin-top: 10px;
  margin-bottom: 4px;
  font-weight: bold;
  font-size: 0.92rem;
}

input[type="text"],
input[type="tel"],
select {
  width: 100%;
  padding: 10px;
  border: 1px solid #bdb5aa;
  border-radius: 6px;
  font-size: 1rem;
  background-color: #fff;
}

.texto-auxiliar {
  font-size: 0.85rem;
  color: #5c5c5c;
  margin-top: 6px;
}

.lista-produtos {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.item-produto {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  border: 1px solid #eee7dd;
  border-radius: 6px;
  padding: 10px;
}

.item-info strong {
  display: block;
}

.item-info span {
  font-size: 0.85rem;
  color: #555;
}

.item-carrinho {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 6px 0;
  border-bottom: 1px solid #f0ebe3;
  font-size: 0.92rem;
}

.resumo-valores {
  margin-top: 10px;
  font-size: 0.95rem;
}

.linha-check {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  font-weight: normal;
  cursor: pointer;
}

.linha-check input {
  margin-top: 3px;
}

.sub-bloco {
  margin-top: 10px;
  padding: 12px;
  background-color: #faf7f2;
  border-radius: 6px;
  border: 1px solid #e6dfd5;
}

.caixa-lgpd {
  margin-top: 12px;
  padding: 10px;
  background-color: #eef5f0;
  border-left: 4px solid #2e7d32;
  font-size: 0.85rem;
}

.caixa-lgpd p {
  margin: 4px 0 8px;
}

.acoes {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 14px;
}

button {
  padding: 10px 14px;
  border: none;
  border-radius: 6px;
  font-size: 0.95rem;
  cursor: pointer;
}

.btn-primario {
  background-color: #9c3d1a;
  color: #ffffff;
  font-weight: bold;
}

.btn-primario:disabled {
  background-color: #bfa195;
  cursor: not-allowed;
}

.btn-secundario {
  background-color: #e6dfd5;
  color: #2b2b2b;
}

.btn-pequeno {
  padding: 6px 10px;
  font-size: 0.85rem;
  background-color: #2e7d32;
  color: #ffffff;
}

.btn-pequeno:disabled {
  background-color: #b0b0b0;
  cursor: not-allowed;
}

.btn-remover {
  padding: 4px 8px;
  font-size: 0.8rem;
  background-color: #c62828;
  color: #ffffff;
}

.resultado {
  margin-top: 14px;
  padding: 12px;
  border-radius: 6px;
  font-size: 0.92rem;
}

.resultado.sucesso {
  background-color: #e8f5e9;
  border: 1px solid #2e7d32;
  color: #1b5e20;
}

.resultado.erro {
  background-color: #ffebee;
  border: 1px solid #c62828;
  color: #8e0000;
}

.escondido {
  display: none;
}

.rodape {
  text-align: center;
  padding: 14px;
  font-size: 0.85rem;
  color: #555;
}
~~~

---

### `js/dados.js`

~~~javascript
const UNIDADES = [
  {
    id: "recife",
    nome: "Recife - Boa Viagem",
    estoque: { 1: 5, 2: 3, 3: 0, 4: 10 }
  },
  {
    id: "fortaleza",
    nome: "Fortaleza - Aldeota",
    estoque: { 1: 8, 2: 6, 3: 4, 4: 12 }
  },
  {
    id: "salvador",
    nome: "Salvador - Barra",
    estoque: { 1: 2, 2: 4, 3: 2, 4: 5 }
  }
];

const CARDAPIO = [
  { id: 1, nome: "Baião de Dois Tradicional", preco: 28.00 },
  { id: 2, nome: "Tapioca de Carne de Sol", preco: 19.50 },
  { id: 3, nome: "Cuscuz Recheado com Queijo Coalho", preco: 16.00 },
  { id: 4, nome: "Suco Natural de Cajá (400ml)", preco: 9.00 }
];

const MENSAGENS_CANAL = {
  app: "Canal App Mobile: pedido sincronizado com a unidade escolhida.",
  web: "Canal Web: interface responsiva padronizada para navegador.",
  pickup: "Canal Pickup: retire o pedido direto no balcão da unidade selecionada.",
  totem: "Canal Totem: sessão rápida sem login obrigatório.",
  balcao: "Canal Balcão: atendimento presencial registrado no sistema."
};
~~~

---

### `js/regrasPedido.js`

~~~javascript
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
~~~

---

### `js/pagamentoMock.js`

~~~javascript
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
~~~

---

### `js/app.js`

~~~javascript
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
~~~

---

### `testes.html`

~~~html
<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Testes Automatizados - Raízes do Nordeste</title>
  <link rel="stylesheet" href="css/estilo.css">
</head>
<body>
  <header class="topo">
    <h1>Suíte de Testes Automatizados (QA)</h1>
    <p>Validação das regras de negócio, LGPD e Mock de Pagamento</p>
  </header>

  <main class="container">
    <section class="card">
      <h2>Resultado da Execução</h2>
      <p id="resumo-testes">Executando testes...</p>
      <div id="lista-resultados"></div>
      <p style="margin-top: 16px;">
        <a href="index.html">← Voltar para o protótipo de pedidos</a>
      </p>
    </section>
  </main>

  <script src="js/regrasPedido.js"></script>
  <script src="js/pagamentoMock.js"></script>
  <script src="js/testesUnitarios.js"></script>
</body>
</html>
~~~

---

### `js/testesUnitarios.js`

~~~javascript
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
~~~