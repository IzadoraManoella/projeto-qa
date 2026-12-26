# Planilha de Métricas e Matriz de Rastreabilidade — Rede "Raízes do Nordeste"

> **Status:** Esqueleto pronto para preenchimento com dados reais da **Rodada 1** e da **Rodada 2** de testes.  
> **Feature avaliada:** Fluxo de Pedido e Checkout Multicanal com Fidelização e Pagamento Simulado  
> **Protótipo:** `index.html`, `testes.html`, `css/estilo.css`, `js/*.js`  
> **Referências:** ISO/IEC 25010 e Lei nº 13.709/2018 (LGPD)

---

## Como usar este esqueleto

1. Substitua todos os marcadores `[PREENCHER]` pelos resultados **reais** obtidos ao executar os testes no navegador (`index.html` e `testes.html`), no Chrome DevTools e com os participantes do UAT.
2. Mantenha consistência exata entre os IDs deste arquivo (`RF-xx`, `RNF-xx`, `CT-xx`, `BUG-xx`, `M-xx`) e os números de **Figura** do PDF final (ex.: `Figura 4 — Execução CT-08`).
3. Para publicar no **Google Sheets**:
   - Crie uma nova planilha chamada `Raizes_do_Nordeste_Metricas_e_Rastreabilidade`.
   - Importe cada arquivo de `docs/csv/` em uma aba separada (**Arquivo → Importar → Fazer upload → Inserir nova página**):
     - Aba 1: `01_metricas_qa.csv` (`Metricas QA`)
     - Aba 2: `02_registro_defeitos.csv` (`Registro de Defeitos`)
     - Aba 3: `03_analise_e_plano_melhoria.csv` (`Analise e Melhoria`)
     - Aba 4: `04_matriz_rastreabilidade.csv` (`Matriz de Rastreabilidade`)
   - Clique em **Compartilhar → Qualquer pessoa com o link → Leitor**.
   - Teste o link em uma janela anônima antes de inserir no PDF final.

---

## Tabela 1 — Planilha de Métricas Obrigatórias (SLA/SLO)

| ID | Métrica | Fórmula / Unidade | Meta (SLA/SLO) | Método de Coleta / Simulação | Rodada 1 | Rodada 2 | Status vs Meta | Evidência (Figura / Link) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| M-01 | Taxa de defeitos | `(Defeitos encontrados ÷ Casos de teste executados) × 100` (%) | `≤ 5%` na Rodada 2 (0 críticos/bloqueantes) | Contagem de falhas em `testes.html` + roteiro manual (`CT-01` a `CT-16`) registrados na Tabela 2 | [PREENCHER: ex. X/16 = Y%] | [PREENCHER: ex. X/16 = Y%] | [PREENCHER: Atendida / Não atendida / Em melhoria] | [PREENCHER: Figura X — Resultado Rodadas 1 e 2] |
| M-02 | Cobertura de testes | `(Requisitos com ao menos 1 CT ÷ Total de requisitos RF/RNF) × 100` (%) | `≥ 90%` dos requisitos críticos (100% dos RF prioritários) | Cruzamento direto da Tabela 4 (Matriz de Rastreabilidade) + funções cobertas em `js/testesUnitarios.js` | [PREENCHER: ex. X/Y requisitos = Z%] | [PREENCHER: ex. X/Y requisitos = Z%] | [PREENCHER: Atendida / Não atendida / Em melhoria] | [PREENCHER: Figura X — testes.html + Aba Matriz] |
| M-03 | Tempo de resposta | Tempo médio e máximo da simulação de pagamento (`tempoMs`) e carregamento da página (`ms` / `s`) | `≤ 2.000 ms` (2 s) no checkout e carregamento inicial | `performance.now()` em `js/pagamentoMock.js` + Chrome DevTools (Network/Lighthouse) + cenário teórico k6/JMeter (500 usuários) | [PREENCHER: Checkout X ms / Load Y ms] | [PREENCHER: Checkout X ms / Load Y ms] | [PREENCHER: Atendida / Não atendida / Em melhoria] | [PREENCHER: Figura X — Print DevTools/Lighthouse] |
| M-04 | Disponibilidade | `(Tempo disponível ÷ Tempo total planejado) × 100` (%) | `≥ 99,5%` (SLO estimado em produção; 100% em GitHub Pages na janela de teste) | Verificação de acesso HTTP 200 nos links públicos (`index.html` e `testes.html`) em janela anônima + simulação teórica de uptime mensal | [PREENCHER: ex. X/Y verificações OK = Z%] | [PREENCHER: ex. X/Y verificações OK = Z%] | [PREENCHER: Atendida / Não atendida / Em melhoria] | [PREENCHER: Link GitHub Pages + Figura X] |
| M-05 | Satisfação do usuário | Média aritmética das notas de 1 a 5 atribuídas pelos participantes do UAT | `≥ 4,0 / 5,0` | Roteiro de 3 tarefas (pedido visitante, item sem estoque, adesão fidelidade) aplicado com 2 a 3 pessoas | [PREENCHER: média X/5 (n=Y)] | [PREENCHER: média X/5 (n=Y)] | [PREENCHER: Atendida / Não atendida / Em melhoria] | [PREENCHER: Figura X / Registro de respostas UAT] |
| M-06 | MTTR (Tempo médio de reparo) | `Soma do tempo para corrigir e revalidar cada defeito ÷ Total de defeitos corrigidos` (min ou h) | `≤ 60 min` para defeitos simples do protótipo (`≤ 4 h` em produção para severidade alta) | Registro do horário de identificação na Rodada 1 até a validação da correção na Rodada 2 (Tabela 2) | [PREENCHER: N/A ou tempo inicial] | [PREENCHER: ex. X min (soma ÷ n)] | [PREENCHER: Atendida / Não atendida / Em melhoria] | [PREENCHER: Tabela 2 + histórico de commits no GitHub] |

---

## Tabela 2 — Registro de Defeitos (Rodada 1 vs Rodada 2)

> Registre aqui **defeitos reais** encontrados durante a execução manual ou automatizada da Rodada 1 (ex.: validação de campo, usabilidade, layout em 360px, comportamento de botão ou mensagem). Os campos abaixo são apenas modelos para preenchimento.

| ID Defeito | CT Relacionado | Descrição do Defeito | Severidade | Arquivo Afetado | Aberto em (Data/Hora) | Corrigido e Validado em (Data/Hora) | Tempo de Reparo (min) | Causa Raiz / Correção Aplicada | Status na Rodada 2 (Regressão) | Evidência (Figura / Commit) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| BUG-01 | [PREENCHER: ex. CT-XX] | [PREENCHER: descrever defeito real encontrado na Rodada 1] | [PREENCHER: Baixa / Média / Alta / Crítica] | [PREENCHER: ex. js/regrasPedido.js] | [PREENCHER: DD/MM/AAAA HH:MM] | [PREENCHER: DD/MM/AAAA HH:MM] | [PREENCHER] | [PREENCHER: causa raiz e ajuste aplicado] | [PREENCHER: Corrigido / Aberto] | [PREENCHER: Figura X / Link commit] |
| BUG-02 | [PREENCHER: ex. CT-XX] | [PREENCHER: descrever defeito real encontrado na Rodada 1] | [PREENCHER: Baixa / Média / Alta / Crítica] | [PREENCHER: ex. css/estilo.css] | [PREENCHER: DD/MM/AAAA HH:MM] | [PREENCHER: DD/MM/AAAA HH:MM] | [PREENCHER] | [PREENCHER: causa raiz e ajuste aplicado] | [PREENCHER: Corrigido / Aberto] | [PREENCHER: Figura X / Link commit] |
| BUG-03 | [PREENCHER: ex. CT-XX] | [PREENCHER: descrever defeito real encontrado na Rodada 1] | [PREENCHER: Baixa / Média / Alta / Crítica] | [PREENCHER: ex. js/app.js] | [PREENCHER: DD/MM/AAAA HH:MM] | [PREENCHER: DD/MM/AAAA HH:MM] | [PREENCHER] | [PREENCHER: causa raiz e ajuste aplicado] | [PREENCHER: Corrigido / Aberto] | [PREENCHER: Figura X / Link commit] |

---

## Tabela 3 — Análise Crítica e Plano de Melhoria Priorizado

> Após preencher as Tabelas 1 e 2, revise a coluna "Insight / Diagnóstico" com os números reais encontrados.

| Prioridade | Dimensão / Métrica | Insight / Diagnóstico (Baseado nos Dados) | Ação de Melhoria (Próxima Release) | Responsável | Prazo / Release | Critério de Sucesso |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| P1 (Alta) | Persistência e Segurança / `M-01`, `M-04` | [PREENCHER: ex. protótipo usa `localStorage` e pagamento mock; dados não sincronizam entre dispositivos/unidades em tempo real] | Criar API back-end com banco de dados relacional, HTTPS obrigatório, sanitização server-side e autenticação/controle de acesso | [PREENCHER: Tech Lead / Back-end] | [PREENCHER: Release 2.0] | Dados persistidos em servidor seguro, estoque transacional e 0 falhas OWASP básicas |
| P1 (Alta) | Integração e Confiabilidade / `M-03`, `M-04` | [PREENCHER: ex. simular apenas atrasos locais não valida concorrência nem falhas reais de rede] | Integrar gateway de pagamento real em sandbox, implementar retry/idempotência e monitoramento de uptime e alertas | [PREENCHER: DevOps / Integrações] | [PREENCHER: Release 2.0] | Disponibilidade `≥ 99,5%` e p95 `< 2 s` sob teste de carga real |
| P2 (Média) | Cobertura e Automação / `M-02`, `M-06` | [PREENCHER: ex. `testes.html` cobre regras unitárias e mock, mas fluxos de DOM/E2E e regressão ainda são manuais] | Adicionar testes E2E automatizados (ex.: Playwright/Cypress) e pipeline CI no GitHub Actions para rodar suíte a cada push | [PREENCHER: QA] | [PREENCHER: Release 1.2] | 100% dos fluxos críticos automatizados no CI e MTTR reduzido |
| P3 (Baixa) | Usabilidade e Desempenho Mobile / `M-03`, `M-05` | [PREENCHER: registrar observações reais do teste UAT e pontuação do Lighthouse] | Ajustar microcopy, contraste, feedbacks visuais do carrinho/fidelidade e rodar nova rodada de UAT com amostra maior | [PREENCHER: UX / Front-end] | [PREENCHER: Release 1.1] | Satisfação UAT `≥ 4,5 / 5,0` e Lighthouse Performance `≥ 90` |

---

## Tabela 4 — Matriz de Rastreabilidade (Requisitos × Casos de Teste × Evidências)

> Os casos `CT-01` a `CT-10` correspondem exatamente à suíte automatizada em `js/testesUnitarios.js`. Os casos `CT-11` a `CT-16` completam os **9 tipos obrigatórios de teste** (Unitário, Integração, Sistema, Regressão, Aceitação/UAT, Usabilidade, Desempenho/Carga, Segurança e Responsividade Mobile).

| ID Requisito | Descrição do Requisito | Atributo (ISO/IEC 25010 / LGPD) | ID Caso de Teste | Cenário (Tipo) | Tipo de Teste | Módulo / Arquivo | Rodada 1 | Rodada 2 | Evidência (Figura / Link) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| RF-01 | Validar disponibilidade de estoque por unidade ao adicionar item | Integridade funcional (Adequação funcional) | CT-01 | Positivo — aceitar quantidade dentro do estoque disponível (`2 <= 5`) | Unitário | `js/regrasPedido.js` (`validarQuantidadeEstoque`) | [PREENCHER: Passou / Falhou] | [PREENCHER: Passou / Falhou] | [PREENCHER: Figura X — testes.html CT-01] |
| RF-01 | Bloquear adição de item sem estoque na unidade selecionada | Integridade funcional (Adequação funcional) | CT-02 | Negativo — bloquear adição quando estoque for zero (`1`, estoque `0`) | Unitário | `js/regrasPedido.js` (`validarQuantidadeEstoque`) | [PREENCHER: Passou / Falhou] | [PREENCHER: Passou / Falhou] | [PREENCHER: Figura X — testes.html CT-02] |
| RF-01 | Bloquear pedido acima do estoque disponível na unidade | Integridade funcional (Adequação funcional) | CT-03 | Negativo — bloquear quantidade acima do estoque (`6 > 5`) | Unitário | `js/regrasPedido.js` (`validarQuantidadeEstoque`) | [PREENCHER: Passou / Falhou] | [PREENCHER: Passou / Falhou] | [PREENCHER: Figura X — testes.html CT-03] |
| RF-02 | Calcular subtotal e total do pedido corretamente | Adequação funcional / Testabilidade | CT-04 | Positivo — calcular subtotal e total sem desconto (`28×1 + 9×2 = 46`) | Unitário | `js/regrasPedido.js` (`calcularTotalPedido`) | [PREENCHER: Passou / Falhou] | [PREENCHER: Passou / Falhou] | [PREENCHER: Figura X — testes.html CT-04] |
| RF-03 | Aplicar desconto fidelidade de R$ 5,00 em pedidos `>= R$ 25,00` | Adequação funcional / Testabilidade | CT-05 | Positivo — aplicar desconto em pedido de R$ 28,00 (total R$ 23,00) | Unitário | `js/regrasPedido.js` (`calcularTotalPedido`) | [PREENCHER: Passou / Falhou] | [PREENCHER: Passou / Falhou] | [PREENCHER: Figura X — testes.html CT-05] |
| RF-03 | Não aplicar desconto fidelidade abaixo do valor mínimo | Adequação funcional / Testabilidade | CT-06 | Borda — pedido de R$ 19,50 não recebe desconto de R$ 5,00 | Unitário | `js/regrasPedido.js` (`calcularTotalPedido`) | [PREENCHER: Passou / Falhou] | [PREENCHER: Passou / Falhou] | [PREENCHER: Figura X — testes.html CT-06] |
| RF-04 / RNF-05 | Permitir pedido como visitante sem coleta de dados pessoais | Privacidade (LGPD — Minimização) | CT-07 | Positivo — compra como visitante autorizada sem nome/telefone/checkbox | Unitário | `js/regrasPedido.js` (`validarDadosFidelidade`) | [PREENCHER: Passou / Falhou] | [PREENCHER: Passou / Falhou] | [PREENCHER: Figura X — testes.html CT-07] |
| RF-04 / RNF-05 | Exigir consentimento explícito LGPD para adesão à fidelidade | Privacidade (LGPD — Consentimento) | CT-08 | Negativo — bloquear cadastro fidelidade sem marcar checkbox LGPD | Unitário | `js/regrasPedido.js` (`validarDadosFidelidade`) | [PREENCHER: Passou / Falhou] | [PREENCHER: Passou / Falhou] | [PREENCHER: Figura X — testes.html CT-08 + tela index.html] |
| RF-05 / RNF-01 | Processar pagamento simulado aprovado em até 2 segundos | Desempenho / Integração | CT-09 | Positivo — aprovar pagamento mock com `status = APROVADO` e `tempoMs < 2000` | Integração (Mock) | `js/pagamentoMock.js` (`simularPagamento`) | [PREENCHER: Passou / Falhou] | [PREENCHER: Passou / Falhou] | [PREENCHER: Figura X — testes.html CT-09] |
| RF-05 / RNF-03 | Tratar falha/timeout de pagamento mantendo o carrinho íntegro | Confiabilidade (Tolerância a falhas) | CT-10 | Negativo — retornar `TIMEOUT` sem quebrar a aplicação ou limpar carrinho | Integração (Mock) | `js/pagamentoMock.js` (`simularPagamento`) | [PREENCHER: Passou / Falhou] | [PREENCHER: Passou / Falhou] | [PREENCHER: Figura X — testes.html CT-10 + print erro] |
| RF-06 | Executar fluxo completo multicanal (unidade, canal, carrinho, baixa de estoque e exclusão LGPD) | Adequação funcional / Manutenibilidade | CT-11 | Positivo — pedido E2E do cardápio até confirmação, baixa de estoque e botão Excluir dados | Sistema | `index.html`, `js/app.js`, `js/dados.js` | [PREENCHER: Passou / Falhou] | [PREENCHER: Passou / Falhou] | [PREENCHER: Figura X — prints fluxo completo] |
| RNF-04 | Garantir ausência de regressão após correções da Rodada 1 | Manutenibilidade / Confiabilidade | CT-12 | Positivo/Negativo — reexecutar suíte completa após corrigir `BUG-01..BUG-03` | Regressão | `testes.html`, `index.html`, arquivos corrigidos | [PREENCHER: N/A ou falhas iniciais] | [PREENCHER: Passou / Falhou] | [PREENCHER: Figura X — comparativo Rodada 1 × Rodada 2] |
| RNF-05 | Proteger interface contra XSS e uso indevido de dados pessoais | Segurança / Privacidade (LGPD) | CT-13 | Negativo — inserir `<script>alert(1)</script>` no Nome e validar bloqueio/escapamento seguro via `textContent` | Segurança | `index.html`, `js/app.js` | [PREENCHER: Passou / Falhou] | [PREENCHER: Passou / Falhou] | [PREENCHER: Figura X — teste XSS + nota produção] |
| RNF-01 | Atender meta de tempo de carregamento e resposta `< 2 s` e escalabilidade | Desempenho (Eficiência de desempenho) | CT-14 | Positivo — medição real no DevTools/Lighthouse + cenário teórico de carga (500 usuários, k6/JMeter) | Desempenho / Carga | `index.html`, `js/pagamentoMock.js` | [PREENCHER: X ms / Y ms] | [PREENCHER: X ms / Y ms] | [PREENCHER: Figura X — print Lighthouse + script teórico] |
| RNF-06 | Exibir interface sem rolagem horizontal em telas mobile a partir de 360px | Responsividade (Compatibilidade / Usabilidade) | CT-15 | Positivo — verificar viewport `360×800` sem overflow horizontal em `index.html` e `testes.html` | Responsividade Mobile | `css/estilo.css`, `index.html`, `testes.html` | [PREENCHER: Passou / Falhou] | [PREENCHER: Passou / Falhou] | [PREENCHER: Figura X — print DevTools 360px] |
| RNF-02 | Permitir conclusão do pedido em até 3 passos com satisfação `≥ 4/5` | Usabilidade / Aceitação | CT-16 | Positivo — roteiro de 3 tarefas (visitante, sem estoque, fidelidade) com 2–3 usuários | Usabilidade e Aceitação (UAT) | `index.html`, fluxo completo | [PREENCHER: média X/5] | [PREENCHER: média X/5] | [PREENCHER: Figura X — registro das avaliações UAT] |

---

## Notas Rápidas de Consistência (Antes de Fechar o PDF)

- [ ] Todos os 9 tipos obrigatórios de teste estão presentes na Tabela 4: **Unitário, Integração, Sistema, Regressão, Aceitação/UAT, Usabilidade, Desempenho/Carga, Segurança e Responsividade Mobile**.
- [ ] Todas as 6 métricas obrigatórias (`M-01` a `M-06`) estão preenchidas com valores reais na Tabela 1.
- [ ] O MTTR (`M-06`) bate exatamente com a média da coluna `Tempo de Reparo (min)` da Tabela 2.
- [ ] A Taxa de Defeitos (`M-01`) bate exatamente com a quantidade de defeitos registrados na Tabela 2 dividida pelo total de casos executados.
- [ ] Todos os `[PREENCHER]` foram substituídos antes da exportação do PDF.
- [ ] Links públicos do GitHub, GitHub Pages e Google Sheets foram testados em janela anônima.
