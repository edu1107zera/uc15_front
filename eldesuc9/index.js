const usuarios =
[
    {nome: "Ana",
    idade: 18},
    {nome: "Bruna",
    idade: 16},
    {nome: "Carlos",
    idade: 20},
];

function mapear(usuarios){
    const mensagem = `Ola meu nome é ${usuarios.nome} e tenho ${usuarios.idade}!`//ou só return`Ola meu nome é ${usuarios[i].nome} e tenho ${usuarios[i].idade}!`
    return mensagem
}
function ehmaior(usuarios){
    if(usuarios.idade >= 18) return true
    else return false
}
function somaIdade(soma,usuarios){
    return soma + usuarios.idade
}


const mensagens = usuarios.map(mapear) //metodo com funçao propria para mapear  ele "subtituie o for para fazer o loop"
const usuariosMaiores = usuarios.filter(ehmaior)//pecorre o arry inteiro 
const primeiroMaior =usuarios.find(ehmaior)//ele para  no primerio que encontrar
const  totalIdades = usuarios.reduce(somaIdade, 0)//percorre todo o arry
console.log(mensagens)   


/*
////////
funciona só que com a funçao mapear
///////
for (let i = 0; i < usuarios.length; i++) {
    const mensagem = mapear(usuarios[i])
    mensagens.push(mensagem)
}

console.log(mensagens)

*/
//---------------------------------------------------------------------------
/*
//////////////
funciona sem funçao 
//////////////
const mensagens =[];
for (let i = 0; i < usuarios.length; i++) {
    const mensagem =`Ola meu nome é ${usuarios[i].nome} e tenho ${usuarios[i].idade}!`
    mensagens.push(mensagem)
    
}
console.log(mensagens)
*/