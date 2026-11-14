
// INTERFACE
// A interface define a estrutura que um objeto deve seguir.
// Ou seja, determina quais propriedades e tipos de dados são obrigatórios.

interface Pessoa {
    id: number;     // Identificador da pessoa (número)
    nome: string;   // Nome da pessoa (texto)
    idade: number;  // Idade da pessoa (número)
}

// Criando um objeto chamado pessoa1 do tipo Pessoa.
// Ele precisa ter todas as propriedades definidas na interface.

const pessoa1: Pessoa = {
    id: 1,
    nome: "Carlos",
    idade: 30
};


// TYPE
// O type também permite criar tipos personalizados.
// Neste exemplo, estamos definindo a estrutura de um Aluno.

type Aluno = {
    id: number;     // Identificador do aluno
    nota: number;   // Nota do aluno
    email: string;  // E-mail do aluno
};

// Criando uma variável do tipo Aluno.
// Todas as propriedades definidas no type precisam estar presentes.

let Vitoria: Aluno = {
    id: 3,
    nota: 9.5,
    email: "vitoria@example.com"
};


// PARTIAL
// Partial transforma todas as propriedades de um tipo em opcionais.
// Isso significa que podemos criar um objeto utilizando apenas
// algumas das propriedades definidas originalmente.

let Lucas: Partial<Aluno> = {
    email: "lucas@example.com"
};

// Neste caso, não precisamos informar id e nota,
// pois o Partial permite deixar essas propriedades de fora.


// PICK
// Pick permite selecionar apenas algumas propriedades de um tipo existente.
// Aqui estamos selecionando somente a propriedade "idade" da interface Pessoa.

type Jovem = Pick<Pessoa, "idade">;

// Agora o tipo Jovem possui somente a propriedade idade.

let Ana: Jovem = {
    idade: 25
};


// OMIT
// Omit faz o contrário do Pick.
// Ele permite criar um tipo removendo uma ou mais propriedades
// de um tipo existente.

// Aqui estamos removendo a propriedade "id" da interface Pessoa.

type PessoaSemId = Omit<Pessoa, "id">;

// O tipo PessoaSemId agora possui apenas:
// nome: string
// idade: number

let bruno: PessoaSemId = {
    nome: "Bruno",
    idade: 28
};
