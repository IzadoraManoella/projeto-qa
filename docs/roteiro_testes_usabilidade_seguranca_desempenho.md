# Roteiro Prático de Testes — Usabilidade (UAT), Segurança e Desempenho

> **Projeto:** Rede "Raízes do Nordeste" — Fluxo de Pedido e Checkout Multicanal  
> **Integração com a Matriz e Métricas:** Este roteiro gera as evidências reais para `CT-13` (Segurança), `CT-14` (Desempenho/Carga), `CT-16` (Usabilidade/UAT), `M-03` (Tempo de Resposta) e `M-05` (Satisfação do Usuário) em [planilha_metricas_e_rastreabilidade.md](planilha_metricas_e_rastreabilidade.md).  
> **Importante:** Preencha os campos `[PREENCHER]` somente após executar cada etapa no navegador (`index.html` / `testes.html` ou URL pública do GitHub Pages).

---

## 1. Testes de Usabilidade e Aceitação (UAT) — `CT-16` / `RNF-02` / `M-05`

### 1.1 Objetivo e Critérios de Aceitação
- Validar se usuários reais conseguem concluir o fluxo de pedido sem treinamento prévio.
- **Meta de Usabilidade (`RNF-02`):** concluir um pedido em no máximo **3 passos** após selecionar o item.
- **Meta de Satisfação (`M-05`):** média geral **≥ 4,0 / 5,0** entre 2 ou 3 participantes.

### 1.2 Preparação do Moderador
1. Abra `index.html` em janela anônima (preferencialmente em modo mobile `360×800` ou no celular via GitHub Pages).
2. Recarregue a página antes de cada participante (`F5`) e limpe o `localStorage` clicando em **"Excluir meus dados (LGPD)"** para garantir estado inicial limpo.
3. Peça ao participante para pensar em voz alta; **não dê dicas de onde clicar**, apenas observe e anote hesitações, erros e quantidade de passos.
4. Deixe o cenário de pagamento em **"Pagamento Aprovado"** ao iniciar (salvo quando indicado).

### 1.3 Roteiro das 3 Tarefas (Entregar/Ler ao Participante)

| Tarefa | Instrução ao Participante | Comportamento Esperado no Protótipo | O que Observar e Registrar |
| :--- | :--- | :--- | :--- |
| **T1 — Pedido como Visitante** | *"Você está na unidade Recife - Boa Viagem e quer retirar no local (Pickup). Escolha um Baião de Dois Tradicional e finalize o pedido sem informar seus dados pessoais."* | Seleção de `Recife - Boa Viagem` + `Pickup`, clique em `Adicionar` no `Baião de Dois Tradicional` (R$ 28,00), sem marcar fidelidade, clique em `Finalizar Pedido`. Mensagem verde com código `RDN-XXXXXX` informando conclusão como visitante. | Conseguiu em até 3 passos após selecionar o item? Entendeu que fidelidade é opcional? |
| **T2 — Item sem Estoque e Limite** | *"Agora tente pedir um Cuscuz Recheado com Queijo Coalho nessa mesma unidade. Em seguida, tente adicionar 4 unidades de Tapioca de Carne de Sol."* | `Cuscuz Recheado com Queijo Coalho` aparece com `Estoque: 0` e botão **"Esgotado"** desabilitado. `Tapioca de Carne de Sol` tem `Estoque: 3`: ao tentar a 4ª unidade, exibe erro vermelho: *"Quantidade solicitada excede o estoque disponível (3)."* | A indicação de esgotado ficou clara? A mensagem de limite de estoque foi compreendida? |
| **T3 — Fidelidade, Desconto e LGPD** | *"Monte um pedido acima de R$ 25,00, participe do Programa de Fidelidade com desconto e tente finalizar primeiro sem marcar o termo de privacidade. Depois, aceite o termo, finalize e apague seus dados."* | Sem `#check-lgpd` marcado, exibe erro vermelho exigindo consentimento LGPD. Com nome, telefone (10–11 dígitos), desconto e consentimento marcados, aplica `-R$ 5,00`, confirma pontos (`+X ponto(s)`) e, ao clicar em **"Excluir meus dados (LGPD)"**, limpa campos e exibe confirmação verde. | Achou fácil localizar o aviso LGPD e o botão de exclusão? Alguma dúvida no formato do telefone? |

### 1.4 Perguntas Rápidas Pós-Teste (Aplicar ao Final)
1. **De 1 a 5**, qual nota você dá para a facilidade geral de fazer o pedido? (`1 = Muito difícil` ... `5 = Muito fácil`)
2. As mensagens de erro e confirmação (estoque, LGPD e pagamento) foram fáceis de entender? (`Sim / Parcialmente / Não`)
3. Você se sentiu seguro(a) sobre como seus dados (nome e telefone) seriam usados e excluídos? (`Sim / Parcialmente / Não`)
4. O que você melhoraria na tela ou no fluxo?

### 1.5 Tabela de Registro de Resultados — UAT (`M-05` e `CT-16`)

| Participante | Perfil (ex.: colega/familiar) | Dispositivo / Navegador | T1 (Concluiu? Passos) | T2 (Entendeu bloqueios?) | T3 (Fidelidade + LGPD OK?) | Nota (1 a 5) | Comentário / Sugestão de Melhoria |
| :--- | :--- | :--- | :--- | :--- | :--- | :---: | :--- |
| P1 | [PREENCHER] | [PREENCHER] | [PREENCHER: Sim/Não — X passos] | [PREENCHER: Sim/Não] | [PREENCHER: Sim/Não] | [PREENCHER] | [PREENCHER] |
| P2 | [PREENCHER] | [PREENCHER] | [PREENCHER: Sim/Não — X passos] | [PREENCHER: Sim/Não] | [PREENCHER: Sim/Não] | [PREENCHER] | [PREENCHER] |
| P3 | [PREENCHER] | [PREENCHER] | [PREENCHER: Sim/Não — X passos] | [PREENCHER: Sim/Não] | [PREENCHER: Sim/Não] | [PREENCHER] | [PREENCHER] |
| **Média / Resumo** | — | — | [PREENCHER: % sucesso] | [PREENCHER: % sucesso] | [PREENCHER: % sucesso] | **[PREENCHER: média]** | [PREENCHER: principal insight para Tabela 3] |

- **Evidências para o PDF:** print da planilha/ficha preenchida (sem expor dados sensíveis dos avaliadores) e prints das telas usadas nas tarefas (`Figura X — Registro da avaliação UAT`).

---

## 2. Testes de Segurança e Privacidade (LGPD) — `CT-13`, `CT-07`, `CT-08` / `RNF-05`

### 2.1 Objetivo
Validar no protótipo as proteções implementadas no front-end contra **XSS (Cross-Site Scripting)**, **entradas inválidas** e **conformidade com a LGPD** (minimização, consentimento explícito e direito de exclusão), além de documentar os controles necessários para ambiente de produção.

### 2.2 Roteiro Prático de Execução no Protótipo

Abra `index.html` e o **Chrome DevTools (`F12`)** nas abas **Console** e **Application → Storage → Local Storage**.

| ID | Cenário de Segurança | Passos Exatos no Protótipo | Entrada de Teste | Resultado Esperado | Onde Verificar / Printar |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **SEC-01** | **Prevenção de XSS no campo Nome** | 1. Adicione `Baião de Dois Tradicional` ao carrinho.<br>2. Marque fidelidade.<br>3. Insira o payload XSS em `#input-nome`, preencha `#input-telefone` com `81999998888`, marque `#check-lgpd` e clique em `Finalizar Pedido`.<br>4. Repita com payload de tag `<img>`. | `<script>alert(1)</script>`<br>e<br>`<img src=x onerror=alert(1)>` | Nenhum `alert(1)` é executado na página nem há erro de execução injetada no Console. A área de resultado (`#area-resultado`) usa `textContent` em `js/app.js` (não interpreta HTML) e o valor gravado em `localStorage` fica apenas como string serializada em JSON. | Print da tela após finalizar + aba **Console** limpa + `Local Storage` (`Figura X`). |
| **SEC-02** | **Consentimento LGPD e Minimização de Dados** | 1. Limpe o `Local Storage` e recarregue `index.html`.<br>2. Verifique se `#check-lgpd` inicia **desmarcado**.<br>3. Faça um pedido como visitante (sem marcar fidelidade) e confira o `Local Storage`.<br>4. Agora marque fidelidade, preencha Nome e Telefone, deixe `#check-lgpd` **desmarcado** e clique em `Finalizar Pedido`.<br>5. Marque `#check-lgpd`, finalize e inspecione o JSON gravado. | Visitante: vazio.<br>Fidelidade: `Maria Silva` / `81999998888` | Na compra visitante e sem `#check-lgpd`, a chave `raizes_cliente_fidelidade` **não é criada**. Com consentimento marcado e pagamento aprovado, grava apenas os campos mínimos (`nome`, `telefone`, `pontosGanhos`, `consentimentoLgpd`, `dataConsentimento`) — sem CPF, e-mail, endereço ou dados de cartão. | Print do bloqueio sem checkbox + print da aba **Application → Local Storage** (`Figura X`). |
| **SEC-03** | **Direito de Exclusão de Dados (LGPD)** | 1. Com a chave `raizes_cliente_fidelidade` visível no `Local Storage` (após SEC-02), clique em **"Excluir meus dados (LGPD)"** (`#btn-excluir-dados`).<br>2. Observe a aba `Local Storage` e os campos do formulário. | Clique no botão `#btn-excluir-dados` | A chave `raizes_cliente_fidelidade` desaparece imediatamente do `Local Storage`; `#input-nome` e `#input-telefone` são limpos; `#check-lgpd` é desmarcado; mensagem de confirmação é exibida. | Print antes/depois na aba **Application → Local Storage** (`Figura X`). |
| **SEC-04** | **Validação de Entrada (Telefone e Nome)** | 1. Marque fidelidade e `#check-lgpd`.<br>2. Teste Nome com espaços (`"   "`) ou 1 letra (`"A"`).<br>3. Teste Telefone com menos de 10 dígitos (`"81999"`), só letras (`"abcdefghij"`) e letras misturadas com 11 dígitos (`"abc81999998888"`). | Nome: `"   "`, `"A"`<br>Telefone: `"81999"`, `"abcdefghij"`, `"abc81999998888"` | Nome curto/vazio, telefone com `< 10` dígitos e só letras devem ser bloqueados.<br>**Ponto de atenção para QA:** no código atual (`js/regrasPedido.js`), `.replace(/\D/g, "")` remove letras antes de contar os dígitos, então `"abc81999998888"` passa. Avalie registrar isso como achado/defeito real na Rodada 1 (`BUG-01`) e endurecer a validação se desejar evidenciar o ciclo de Regressão! | Print das mensagens de validação (`Figura X`). |

### 2.3 Tabela de Registro de Resultados — Segurança (`CT-13`)

| ID | Cenário | Rodada 1 (Resultado) | Defeito Encontrado? (`BUG-xx`) | Rodada 2 (Após Correção) | Evidência (`Figura X`) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| SEC-01 | Prevenção de XSS no campo Nome | [PREENCHER: Passou / Falhou] | [PREENCHER: Nenhum / BUG-XX] | [PREENCHER: Passou / Falhou] | [PREENCHER: Figura X] |
| SEC-02 | Consentimento LGPD e Minimização | [PREENCHER: Passou / Falhou] | [PREENCHER: Nenhum / BUG-XX] | [PREENCHER: Passou / Falhou] | [PREENCHER: Figura X] |
| SEC-03 | Exclusão de Dados (`localStorage`) | [PREENCHER: Passou / Falhou] | [PREENCHER: Nenhum / BUG-XX] | [PREENCHER: Passou / Falhou] | [PREENCHER: Figura X] |
| SEC-04 | Validação de Entrada (Nome / Telefone) | [PREENCHER: Passou / Falhou] | [PREENCHER: Nenhum / BUG-XX] | [PREENCHER: Passou / Falhou] | [PREENCHER: Figura X] |

### 2.4 Controles de Segurança Previstos para Produção (Base para o Relatório PDF)
> Como o protótipo é estático (front-end puro + mock), documente no PDF os controles arquiteturais obrigatórios antes de ir para produção:
- **Transporte seguro (HTTPS/TLS 1.3):** criptografia ponta a ponta em todos os canais (App, Web, Totem e API), com cabeçalho `HSTS`.
- **Sanitização e validação no back-end:** nunca confiar apenas na validação do navegador; validar tipos, tamanhos, regras de estoque/preço e rejeitar caracteres inválidos no servidor (prevenção contra XSS armazenado, SQL Injection via queries parametrizadas e adulteração de preço).
- **Cabeçalhos de segurança (CSP):** aplicar `Content-Security-Policy` restritiva, `X-Content-Type-Options: nosniff` e evitar uso de `innerHTML` mesmo em dados vindos de API (nota técnica: em `js/app.js`, `renderizarCardapio()` usa `innerHTML` para dados estáticos; em produção com API externa, deve ser trocado por `textContent`/elementos DOM seguros).
- **Controle de acesso e autenticação:** segregação por perfil (cliente, operador de balcão, gerente de unidade) e tokens seguros com expiração curta, além de rate limiting no checkout.
- **Governança LGPD em produção:** criptografia em repouso para dados de fidelidade, registro auditável de versão do termo/data/IP do consentimento, endpoint real de revogação/anonimização (`DELETE /api/fidelidade/meus-dados`) e política de retenção mínima.
- **Gateway de pagamento PCI-DSS:** tokenização no provedor real de pagamentos — a aplicação da rede nunca armazena número de cartão ou CVV.

---

## 3. Testes de Desempenho, Carga e Estresse — `CT-14` / `RNF-01` / `M-03`

> Como o protótipo roda no navegador sem servidor real, a validação de desempenho combina **medição real no navegador** (parte 3.1) e **cenário/script de carga planejado para 500 usuários simultâneos** (parte 3.2).

### 3.1 Medição Real no Navegador (Chrome DevTools — Network e Lighthouse)

#### Passo A — Aba Network (Tempo de Carregamento)
1. Abra `index.html` (de preferência pela URL pública do **GitHub Pages**; caso teste localmente, use um servidor local como `python -m http.server 8000` em vez de `file://` para capturar cabeçalhos HTTP reais).
2. Abra o DevTools (`F12`) → aba **Network**.
3. Marque **Disable cache** e teste primeiro sem limitação (*No throttling*) e depois em perfil mobile (*Fast 4G* ou *Slow 4G*).
4. Recarregue a página (`Ctrl+Shift+R`) e anote:
   - Total de requisições e status HTTP (todos `200`)
   - Total transferido (KB)
   - `DOMContentLoaded` (ms)
   - `Load` (ms) — **Meta (`RNF-01`): `< 2.000 ms`**

#### Passo B — Aba Lighthouse (Auditoria Mobile)
1. No DevTools (`F12`), abra a aba **Lighthouse**.
2. Selecione **Mode: Navigation**, **Device: Mobile**, categorias **Performance**, **Accessibility** e **Best Practices**.
3. Clique em **Analyze page load**.
4. Anote as pontuações (0–100) e métricas **FCP (First Contentful Paint)**, **LCP (Largest Contentful Paint)** e **CLS (Cumulative Layout Shift)**.
5. Tire um print do relatório (`Figura X — Auditoria Lighthouse Mobile`).

#### Passo C — Tempo de Resposta do Checkout Simulado (`js/pagamentoMock.js`)
1. Execute um checkout em cada cenário do seletor `#select-cenario-pagamento` e anote o valor `(Resposta em X ms)` exibido em `#area-resultado`:
   - **Aprovado** (atraso simulado base ~300 ms — meta `< 2.000 ms`)
   - **Recusado** (atraso simulado base ~300 ms — meta `< 2.000 ms`)
   - **Timeout** (atraso simulado base ~900 ms — meta `< 2.000 ms`, sem travar a interface e mantendo o carrinho intacto)
2. Confirme também o resultado do `CT-09` em `testes.html` (`tempoMs < 2000`).

#### Tabela de Registro — Medições Reais (`M-03` e `CT-14`)

| Métrica / Cenário | Ferramenta | Meta (SLA/SLO) | Rodada 1 | Rodada 2 | Status | Evidência (`Figura X`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Carregamento completo (`Load`) — No throttling | Chrome DevTools (Network) | `< 2.000 ms` | [PREENCHER: X ms] | [PREENCHER: X ms] | [PREENCHER] | [PREENCHER: Figura X] |
| Carregamento completo (`Load`) — Mobile 4G | Chrome DevTools (Network) | `< 2.000 ms` | [PREENCHER: X ms] | [PREENCHER: X ms] | [PREENCHER] | [PREENCHER: Figura X] |
| Lighthouse Performance (Mobile) | Chrome Lighthouse | `≥ 90 / 100` | [PREENCHER: X / 100 (LCP Y s)] | [PREENCHER: X / 100 (LCP Y s)] | [PREENCHER] | [PREENCHER: Figura X] |
| Checkout Mock — `aprovado` | `index.html` / `testes.html` (`CT-09`) | `< 2.000 ms` | [PREENCHER: X ms] | [PREENCHER: X ms] | [PREENCHER] | [PREENCHER: Figura X] |
| Checkout Mock — `recusado` | `index.html` | `< 2.000 ms` | [PREENCHER: X ms] | [PREENCHER: X ms] | [PREENCHER] | [PREENCHER: Figura X] |
| Checkout Mock — `timeout` | `index.html` / `testes.html` (`CT-10`) | `< 2.000 ms` (tratado) | [PREENCHER: X ms] | [PREENCHER: X ms] | [PREENCHER] | [PREENCHER: Figura X] |

---

### 3.2 Cenário Teórico / Script de Carga e Estresse (500 Usuários Simultâneos)

Para validar a operação multiunidade em horários de pico (ex.: almoço 12h–14h nas unidades Recife, Fortaleza e Salvador), planeja-se a execução automatizada com **k6** (script pronto em [perf/teste_carga_k6.js](perf/teste_carga_k6.js)) ou **Apache JMeter**:

#### Especificação dos Cenários
| Tipo | Perfil de Usuários Virtuais (VUs) | Duração / Estágios | Alvo / Operação | Critério de Aprovação (SLO) |
| :--- | :--- | :--- | :--- | :--- |
| **Carga (Load)** | Até **500 VUs simultâneos** | 1 min rampa `0→200 VUs`, 2 min rampa `200→500 VUs`, 5 min sustentado em `500 VUs`, 1 min rampa `500→0 VUs` | Consulta ao cardápio da unidade + envio de checkout (`POST /api/pedidos/checkout` em produção; ou carga de entrega estática no GitHub Pages em modo `estatico`) | `p(95) < 2.000 ms`, `p(99) < 3.000 ms`, taxa de erro `< 1%`, disponibilidade `≥ 99,5%` |
| **Estresse (Stress)** | Rampa além da capacidade nominal (`500 → 750 → 1.000 VUs`) | Estágios de 2 min por patamar até identificar ponto de degradação | Mesmo fluxo de checkout com concorrência no controle de estoque por unidade | Identificar limite de saturação, garantir degradação graciosa (HTTP 429/503 controlado sem corromper estoque) e recuperação automática após queda da carga |

#### Parâmetros Equivalentes (Caso Documente em Apache JMeter)
- **Thread Group:** Number of Threads = `500`, Ramp-up Period = `120 s`, Duration = `300 s` (Scheduler habilitado).
- **HTTP Request Defaults:** Protocolo `https`, servidor de homologação/produção da API.
- **Samplers:** `GET /api/unidades/recife/cardapio` + `POST /api/pedidos/checkout` (payload JSON com unidade, canal, itens e flag visitante/fidelidade) + `Uniform Random Timer` (1–3 s simulando tempo de leitura do cliente).
- **Assertions & Listeners:** `Response Assertion` (HTTP 200/201), `Duration Assertion` (`≤ 2000 ms`), `Summary Report` e `Aggregate Report` (p95, throughput req/s, % de erro).

#### Como Executar o Script k6 (Opcional — Ambiente de Homologação)
> **Atenção:** Nunca dispare 500 VUs contra servidores de terceiros sem autorização. Para demonstração local, execute contra um servidor local ou em perfil reduzido; para o PDF, o script [perf/teste_carga_k6.js](perf/teste_carga_k6.js) documenta o cenário oficial de 500 VUs planejado para homologação/produção.

```bash
# Modo 1: Cenário planejado de API de produção (500 VUs)
k6 run -e MODO=api -e BASE_URL=https://homologacao.raizesdonordeste.exemplo docs/perf/teste_carga_k6.js

# Modo 2: Smoke test seguro contra o protótipo local (ex.: python -m http.server 8000)
k6 run -e MODO=estatico -e PERFIL=smoke -e BASE_URL=http://localhost:8000 docs/perf/teste_carga_k6.js
```

---

## 4. Checklist Rápido de Evidências (Integração com o PDF)

- [ ] **UAT (`CT-16` / `M-05`):** 2 a 3 participantes concluíram as 3 tarefas e a média das notas foi lançada na aba `01_metricas_qa.csv` e `04_matriz_rastreabilidade.csv`.
- [ ] **Segurança (`CT-13`):** Prints de XSS (`SEC-01`), bloqueio LGPD sem consentimento (`SEC-02`), remoção no `Local Storage` (`SEC-03`) e validação de campos (`SEC-04`) numerados como Figuras no PDF.
- [ ] **Desempenho (`CT-14` / `M-03`):** Prints da aba Network e Lighthouse (Mobile) + tabela de tempos do mock + anexo/trecho do script [perf/teste_carga_k6.js](perf/teste_carga_k6.js) descrevendo a simulação de 500 usuários simultâneos.
- [ ] **Regressão (`CT-12` / `M-01` / `M-06`):** Se `SEC-04` ou qualquer teste de Usabilidade/Responsividade revelar um ajuste necessário na Rodada 1, registre em `02_registro_defeitos.csv`, corrija no código e reexecute `testes.html` + o fluxo completo na Rodada 2.
