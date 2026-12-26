/**
 * Script de Teste de Carga e Estresse (k6) — Rede "Raízes do Nordeste"
 * Requisito associado: RNF-01 (Tempo de resposta <= 2.000 ms) | CT-14 | M-03
 *
 * Modos de execução:
 *  - MODO=api (padrão): cenário planejado de homologação/produção (cardápio + checkout) com até 500 VUs.
 *  - MODO=estatico: validação de entrega das páginas estáticas do protótipo (index.html / testes.html).
 *
 * Perfis de carga:
 *  - PERFIL=carga (padrão): rampa até 500 usuários simultâneos (cenário oficial do Plano de Testes).
 *  - PERFIL=estresse: rampa progressiva de 500 até 1.000 VUs para identificar ponto de saturação.
 *  - PERFIL=smoke: execução leve local (5 VUs por 15s) para validação segura do protótipo local.
 *
 * Exemplo local seguro (servidor local na porta 8000):
 *   k6 run -e MODO=estatico -e PERFIL=smoke -e BASE_URL=http://localhost:8000 docs/perf/teste_carga_k6.js
 */

import http from "k6/http";
import { check, sleep } from "k6";

const BASE_URL = __ENV.BASE_URL || "https://homologacao.raizesdonordeste.exemplo";
const MODO = __ENV.MODO || "api";
const PERFIL = __ENV.PERFIL || "carga";

function obterEstagios(perfil) {
  if (perfil === "smoke") {
    return [
      { duration: "5s", target: 5 },
      { duration: "10s", target: 5 },
      { duration: "5s", target: 0 }
    ];
  }

  if (perfil === "estresse") {
    return [
      { duration: "1m", target: 250 },
      { duration: "2m", target: 500 },
      { duration: "2m", target: 750 },
      { duration: "2m", target: 1000 },
      { duration: "1m", target: 0 }
    ];
  }

  // Perfil padrão: Carga nominal (500 usuários simultâneos em horário de pico)
  return [
    { duration: "1m", target: 200 },
    { duration: "2m", target: 500 },
    { duration: "5m", target: 500 },
    { duration: "1m", target: 0 }
  ];
}

export const options = {
  stages: obterEstagios(PERFIL),
  thresholds: {
    // Meta RNF-01 / M-03: 95% das requisições abaixo de 2.000 ms (2 s)
    http_req_duration: ["p(95)<2000", "p(99)<3000"],
    // Meta de estabilidade e disponibilidade: taxa de falha inferior a 1%
    http_req_failed: ["rate<0.01"],
    // Verificações funcionais com sucesso >= 99%
    checks: ["rate>=0.99"]
  }
};

const UNIDADES = ["recife", "fortaleza", "salvador"];
const CANAIS = ["app", "web", "pickup", "totem", "balcao"];

export default function () {
  if (MODO === "estatico") {
    const resIndex = http.get(BASE_URL + "/index.html");
    check(resIndex, {
      "index.html retornou HTTP 200": function (r) {
        return r.status === 200;
      },
      "index.html carregou em < 2000 ms": function (r) {
        return r.timings.duration < 2000;
      }
    });

    sleep(1);

    const resTestes = http.get(BASE_URL + "/testes.html");
    check(resTestes, {
      "testes.html retornou HTTP 200": function (r) {
        return r.status === 200;
      }
    });

    sleep(1);
    return;
  }

  // Cenário planejado de API (Produção / Homologação)
  const unidade = UNIDADES[Math.floor(Math.random() * UNIDADES.length)];
  const canal = CANAIS[Math.floor(Math.random() * CANAIS.length)];

  // 1. Consulta do cardápio e estoque da unidade
  const resCardapio = http.get(BASE_URL + "/api/unidades/" + unidade + "/cardapio");
  check(resCardapio, {
    "cardápio retornou HTTP 200": function (r) {
      return r.status === 200;
    },
    "cardápio respondeu em < 2000 ms": function (r) {
      return r.timings.duration < 2000;
    }
  });

  // Simula tempo de leitura e escolha dos itens pelo cliente
  sleep(1.5);

  // 2. Envio do pedido no checkout multicanal (visitante por padrão — minimização LGPD)
  const payload = JSON.stringify({
    unidadeId: unidade,
    canal: canal,
    itens: [
      { produtoId: 1, quantidade: 1 },
      { produtoId: 4, quantidade: 1 }
    ],
    fidelidade: {
      participar: false,
      consentimentoLgpd: false
    }
  });

  const params = {
    headers: { "Content-Type": "application/json" }
  };

  const resCheckout = http.post(BASE_URL + "/api/pedidos/checkout", payload, params);
  check(resCheckout, {
    "checkout retornou HTTP 200 ou 201": function (r) {
      return r.status === 200 || r.status === 201;
    },
    "checkout respondeu em < 2000 ms": function (r) {
      return r.timings.duration < 2000;
    }
  });

  sleep(1);
}
