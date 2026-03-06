/*Cenário
Você deseja usar uma biblioteca externa do seu projeto Typescript para manipulação de dados,
mas precisa garantir que as funções dessa biblioteca sejam corretamente tipadas para evitar
erros e melhorar a auto completação.
O lodash é uma biblioteca popular para manipulação de arrays e objetos, e possui tipos oficiais
para TypeScript. Seu objetivo é usar o loadash para realizar algumas operações com arrays e objetos,
tipando as variáveis corretamente.

Tarefas:
    - Instale a biblioteca lodash e seu arquivo de tipos para TypeScript
    - importe funções específicas do loadash no seu código.
    - Crie um código que utilize as funções _.uniq, _.sortBy e _cloneDeep para realizar operações com
    arrays e objetos. Tipifique as variáveis corretamente e use os recursos da tipagem TypeScript.

Requisitos:
    - Instalar a biblioteca lodash e as tipagens para TypeScript (@types/lodash).
    - Usar a função _.uniq para remover elementos duplicados de um array de números;
    - Usar _.sortBy para ordenar um array de objetos de acordo com uma chave
    - Usar _.cloneDeep para criar uma cópia profunda de um objeto
    - Tipar corretamente as variáveis no seu código TypeScript


*/
import * as _ from "lodash";
let numLista = [2, 6, 4, 5, 5, 1, 6, 3, 5, 9, 8, 7, 2, 1, 3, 8];
const listaUsuarios = [
    { nome: "Ana" },
    { nome: "Luana" },
    { nome: "Zafir" },
    { nome: "Amir" },
    { nome: "Cleo" },
];
console.log(_.uniq(numLista));
console.log(_.sortBy(listaUsuarios));
console.log(_.cloneDeep(listaUsuarios));
//# sourceMappingURL=ExercicioLibsExternas.js.map