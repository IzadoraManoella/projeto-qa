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
