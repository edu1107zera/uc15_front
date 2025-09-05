const produtos = require("./produtos.json")
const vendas = require("./vendas.json")
const vendaProdutos = require("./vendaProdutos.json")

const vendasExtendido = vendas.map(venda => {
    const produtosVenda = vendaProdutos
        .filter(vp => vp.idVenda === venda.id)
        .map(vp => {
            const produto = produtos.find(p => p.id === vp.idProduto);
            return {
                nome: produto.nome,
                preco: produto.preco,
                quantidade: vp.quantidade
            };
        });

    const valorTotal = produtosVenda.reduce((total, item) => total + item.preco * item.quantidade, 0);

    return JSON.stringify({
        id: venda.id,
        data: venda.data,
        produtos: produtosVenda,
        valorTotal: valorTotal
    });
});

console.log(vendasExtendido);