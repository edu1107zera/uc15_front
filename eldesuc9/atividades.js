const vendas = require('./vendas.json'); 
const produtos = require('./produtos.json'); 
const vendaProdutos = require('./vendaProdutos.json'); 

// Criar o array vendasExtendido
const vendasExtendido = []; // Array final que será preenchido

for (let i = 0; i < vendas.length; i++) {
  const venda = vendas[i]; // Venda atual
  const produtosDaVenda = []; // Produtos vendidos nesta venda

  // Filtrar os produtos vendidos nesta venda
  for (let j = 0; j < vendaProdutos.length; j++) {
    const vp = vendaProdutos[j];
    if (vp.idVenda === venda.id) {
      produtosDaVenda.push(vp); // Adiciona o produto à lista de produtos da venda
    }
  }

  // Mapear os produtos para incluir nome, quantidade e preço
  const produtosDetalhados = [];
  for (let k = 0; k < produtosDaVenda.length; k++) {
    const vp = produtosDaVenda[k];
    let produtoDetalhado = null;

    // Buscar o produto pelo id
    for (let l = 0; l < produtos.length; l++) {
      const produto = produtos[l];
      if (produto.id === vp.idProduto) {
        produtoDetalhado = {
          nome: produto.nome,
          quantidade: vp.quantidade,
          preco: produto.preco,
        };
        break; // Encontrou o produto, pode sair do loop
      }
    }

    if (produtoDetalhado) {
      produtosDetalhados.push(produtoDetalhado); // Adiciona o produto detalhado à lista
    }
  }

  // Calcular o valor total da venda
  let valorTotal = 0;
  for (let m = 0; m < produtosDetalhados.length; m++) {
    const produto = produtosDetalhados[m];
    valorTotal += produto.quantidade * produto.preco; // Soma o valor total
  }

  // Criar o objeto final para esta venda
  const vendaExtendida = {
    id: venda.id,
    data: venda.data,
    produtos: produtosDetalhados,
    valorTotal: valorTotal,
  };

  vendasExtendido.push(vendaExtendida); // Adiciona a venda ao array final
}

// Mostrar o resultado no console
console.log(vendasExtendido);