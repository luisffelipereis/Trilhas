const nome: string = "João";
const idade: number = 30;
const altura: number = 1.75;
const isEstudante: boolean = true;

// Listas
const frutas: string[] = ["maçã", "banana", "laranja"];
const numeros: number[] = [1, 2, 3, 4, 5];

// tipo any
const qualquerCoisa: any = "Pode ser qualquer coisa";
const outraCoisa: any = 42;

// TUPLAS
const pessoa: [string, number] = ["Maria", 25];
const coordenadas: [number, number] = [10.5, 20.3];
// As dupla pessoa contém uma string e um número, enquanto a tupla coordenadas contém dois números. Ele permite que você defina um conjunto fixo de elementos com tipos específicos, garantindo que a estrutura dos dados seja consistente.

// LISTAS DE TUPLAS
const listaDePessoas: [string, number][] = [
  ["Ana", 28],
  ["Carlos", 35],
  ["Beatriz", 22]
]; // Você pode criar uma lista de tuplas, onde cada tupla representa uma pessoa com seu nome e idade. Isso é útil para armazenar informações estruturadas em um array, mantendo a consistência dos tipos de dados.

// INTERCEPTION DE TIPOS

// É quando você quer criar um tipo que pode ser um de vários tipos possíveis. Por exemplo, você pode ter uma variável que pode ser uma string ou um número. Para isso, você pode usar o operador de união (|) para definir o tipo da variável.
let valor: string | number;
valor = "Olá"; // valor é uma string
valor = 42; // valor é um número

// Funcões 

function somar(a:number, b:number): number {
  return a + b;
} // A função somar recebe dois parâmetros do tipo number e retorna um valor do tipo number. O TypeScript garante que os tipos dos parâmetros e do retorno sejam consistentes, evitando erros de tipo em tempo de compilação. Mas se eu não colocar o parametro de retorno, o TypeScript vai inferir que o retorno é do tipo number, já que a função retorna a soma de dois números.

console.log(somar(5, 10)); // Saída: 15

function cumprimentar(nome: string): void {
  console.log(`Olá, ${nome}!`);
} // A função cumprimentar recebe um parâmetro do tipo string e não retorna nenhum valor (void). Ela apenas imprime uma mensagem no console. O TypeScript garante que o parâmetro seja do tipo correto, evitando erros de tipo. O void indica que a função não retorna nenhum valor, o que é útil para funções que apenas executam uma ação sem produzir um resultado.

function calcularMedia(notas: number[]): number {
  const soma = notas.reduce((total, nota) => total + nota, 0);
  return soma / notas.length;
} // A função calcularMedia recebe um array de números (notas) e retorna a média dessas notas. Ela utiliza o método reduce para somar todas as notas e depois divide pelo comprimento do array para calcular a média. O TypeScript garante que o parâmetro seja um array de números e que o retorno seja um número, evitando erros de tipo.

