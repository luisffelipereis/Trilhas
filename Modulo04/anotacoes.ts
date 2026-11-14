let number = 100;

// Observe que não há necessidade de especificar o tipo da variável, pois o TypeScript infere automaticamente que é do tipo number com base no valor atribuído. Isso é conhecido como inferência de tipos, onde o compilador deduz o tipo da variável a partir do valor inicial.

// QUANDO UTILIZAR A DECLARAÇÃO DE TIPO EXPLÍCITA

// Quando uma variável começa sem valor, é importante declarar o tipo.
// Nos parâmetros de funções, devemos informar os tipos para deixar claro quais dados a função recebe.

let idade: number; // Declaração de tipo explícita
let nome: string; // Declaração de tipo explícita com valor inicial
nome = "João"; // Atribuição de valor à variável nome

// OBJETOS 

const pessoa: {
    nome: string;
    idade: number;
} = {
    nome: "Maria",
    idade: 25
}

const jogador: {
    nome: string;
    posicao: string;
    numero: number;
} = {
    nome: "Ronaldo",
    posicao: "Atacante",
    numero: 9
};

jogador.posicao = "Meio-campo"; // Alterando a posição do jogador para "Meio-campo"

jogador.numero = "dez" // Isso dará um erro de compilação, pois o tipo da propriedade numero é number, e estamos tentando atribuir uma string. O TypeScript garante que os tipos das propriedades sejam consistentes, evitando erros de tipo em tempo de compilação.

// E se tentarmos adicionar uma nova propriedade ao objeto jogador, como por exemplo:
jogador.time = "Brasil"; // Isso também dará um erro de compilação, pois a propriedade time não foi definida no tipo do objeto jogador. O TypeScript garante que apenas as propriedades definidas no tipo do objeto possam ser acessadas ou modificadas, evitando erros de tipo e garantindo a consistência dos dados.

// ?. ?? Optional Chaining e Nullish Coalescing

// O Optional Chaining (?.) permite acessar propriedades de um objeto de forma segura, evitando erros caso a propriedade não exista. Por exemplo:
const endereco = jogador?.endereco; // Se a propriedade endereco não existir, endereco será undefined em vez de lançar um erro.
// O Nullish Coalescing (??) permite fornecer um valor padrão caso uma expressão seja null ou undefined. Por exemplo:
const cidade = jogador.endereco ?? "Cidade não informada"; // Se jogador.endereco for null ou undefined, cidade será "Cidade não informada".
console.log(cidade); // Saída: "Cidade não informada"

