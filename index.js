const promptSync = require('prompt-sync');
const prompt = promptSync();

//Base de Dados do Sistema (Mock Data)
const produtos = [
  {
    id: 1,
    nome: "Teclado Mecânico RGB",
    preco: 250.00,
    categoria: { id: 10, descricao: "Periféricos" },
    fornecedor: { nome: "Tech Distribution", cidade: "Curitiba" },
    historicoVendas: [12, 15, 8, 20]
  },
  {
    id: 2,
    nome: "Mouse Gamer Sem Fio",
    preco: 180.00,
    categoria: { id: 10, descricao: "Periféricos" },
    fornecedor: { nome: "Norte Peças", cidade: "Maringá" },
    historicoVendas: [10, 5, 7]
  },
  {
    id: 3,
    nome: "Monitor 24 Polegadas",
    preco: 899.00,
    categoria: { id: 20, descricao: "Monitores" },
    fornecedor: { nome: "Display Sul", cidade: "Campo Mourão" },
    historicoVendas: [3, 6, 9, 4]
  }
];

//Desafio 1: Acesso a Dados Aninhados
function desafio1() {
  const terceiroProduto = produtos[2]; // índice 2 = terceiro item
  console.log(
    `Fornecedor: ${terceiroProduto.fornecedor.nome} | Cidade: ${terceiroProduto.fornecedor.cidade}`
  );
}

//Desafio 2: Função de Média de Vendas
function calcularMediaVendas(produto) {
  const vendas = produto.historicoVendas;
  const soma = vendas.reduce((acc, valor) => acc + valor, 0);
  return soma / vendas.length;
}

//Desafio 3:Relatório Formatado e Interatividade
function desafio3() {
  const resposta = prompt("Deseja imprimir o relatório de vendas? (s/n): ");

  if (resposta.toLowerCase() === "s") {
    for (const produto of produtos) {
      const media = calcularMediaVendas(produto);
      console.log(
        `${produto.nome} | ${produto.categoria.descricao} | Média de Vendas: ${media.toFixed(2)}`
      );
    }
  } else if (resposta.toLowerCase() === "n") {
    console.log("Encerrando a aplicação.");
  } else {
    console.log("Resposta inválida. Encerrando a aplicação.");
  }
}

//Execução
console.log("--- Desafio 1 ---");
desafio1();

console.log("\n--- Desafio 2 (teste) ---");
console.log(`Média de vendas do produto 1: ${calcularMediaVendas(produtos[0]).toFixed(2)}`);

console.log("\n--- Desafio 3 ---");
desafio3();