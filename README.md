# Raízes do Nordeste — Protótipo QA (Pedido e Checkout Multicanal)

Protótipo acadêmico de Qualidade de Software desenvolvido em **HTML5, CSS3 (Mobile-First) e JavaScript puro** para validar o fluxo de **Pedido e Checkout Multicanal com Fidelização, LGPD e Pagamento Simulado** da rede de franquias *Raízes do Nordeste*.

---

## Acesso Público (GitHub Pages)

> Links disponíveis após habilitar o GitHub Pages na branch `main` (`/ (root)`):

- **Aplicação (Pedido Online):** https://izadoramanoella.github.io/projeto-qa/
- **Painel de Testes Automatizados:** https://izadoramanoella.github.io/projeto-qa/testes.html

---

## Arquitetura do Protótipo

O código foi organizado em camadas separadas para facilitar testabilidade e manutenção (ISO/IEC 25010):

- **Interface:** `index.html`, `testes.html` e `css/estilo.css` (layout mobile-first responsivo a partir de 360px)
- **Controle:** `js/app.js` (interação com o DOM, carrinho, seleção de unidade/canal, fidelidade e exclusão LGPD)
- **Domínio (Funções Puras):** `js/regrasPedido.js` (validação de estoque, cálculo de subtotal/desconto, pontos de fidelidade e validação LGPD)
- **Infraestrutura Simulada:** `js/dados.js` (franquias, estoque por unidade, cardápio e canais de atendimento)
- **Integração Simulada (Mock):** `js/pagamentoMock.js` (cenários `aprovado`, `recusado` e `timeout` com medição de tempo de resposta)
- **Suíte Automatizada:** `js/testesUnitarios.js` (10 casos de teste `CT-01` a `CT-10`)

---

## Estrutura de Pastas

```text
raizes-do-nordeste/
├── index.html                                         # Interface principal (Mobile-First)
├── testes.html                                        # Painel de execução dos testes automatizados
├── README.md                                          # Documentação do repositório
├── roteiro_projeto_qa_ra_zes_do_nordeste.md           # Roteiro do projeto acadêmico
├── css/
│   └── estilo.css                                     # Estilos responsivos
├── js/
│   ├── dados.js                                       # Unidades, cardápio, estoque e mensagens por canal
│   ├── regrasPedido.js                                # Regras de negócio, fidelidade e LGPD
│   ├── pagamentoMock.js                               # Gateway de pagamento simulado (mock)
│   ├── app.js                                         # Controle da interface
│   └── testesUnitarios.js                             # Suíte de testes automatizados (CT-01 a CT-10)
└── docs/
    ├── planilha_metricas_e_rastreabilidade.md         # Esqueleto das métricas SLA/SLO e Matriz de Rastreabilidade
    ├── roteiro_testes_usabilidade_seguranca_desempenho.md # Roteiro prático de UAT, Segurança (XSS/LGPD) e Desempenho
    ├── csv/                                           # Planilhas CSV (UTF-8 BOM) prontas para Google Sheets
    │   ├── 01_metricas_qa.csv
    │   ├── 02_registro_defeitos.csv
    │   ├── 03_analise_e_plano_melhoria.csv
    │   └── 04_matriz_rastreabilidade.csv
    └── perf/
        └── teste_carga_k6.js                          # Script k6 de carga/estresse (500 VUs)
```

---

## Como Executar Localmente

1. Clone o repositório ou abra a pasta do projeto.
2. Abra `index.html` no navegador — ou, para testar métricas HTTP reais no Chrome DevTools (Network/Lighthouse), inicie um servidor local na raiz do projeto:

```bash
python -m http.server 8000
```

3. Acesse `http://localhost:8000/index.html` (protótipo) e `http://localhost:8000/testes.html` (painel de testes unitários).

---

## Privacidade e LGPD (Lei nº 13.709/2018)

- Compra como **visitante** habilitada por padrão (nenhum dado pessoal é coletado).
- **Minimização de dados:** apenas Nome e Telefone com DDD quando o cliente opta pela fidelidade.
- **Consentimento explícito:** checkbox LGPD desmarcado por padrão e obrigatório para salvar dados.
- **Direito de exclusão:** botão **Excluir meus dados (LGPD)** remove imediatamente o registro do `localStorage`.
