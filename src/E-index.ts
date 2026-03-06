/*Cenário
Você possui um código que gera números aleatórios, ordena esses números e 
exibe o resultado. O código está começando a ficar grande e difícil de  
manter. Para melhorar a organização e reutilização do código, você decide 
dividir o código em módulos.

Separe o código em módulos: 
    - randomUtils.ts: Contém funções relacionadas à geração de números aleatórios e verificação de números exclusivos.
    - sortUtils.ts: Contém funções de ordenação (ordem crescente e descrescente).
    - index.ts O arquivo principal que importa os módulos e chama as funções.

Requisitos:
    - O módulo randomUtils.ts deve conter:
        - Uma função generateUniqueRandomNumbers que gera números aleatórios exclusivos.
    - O módulo sortUtils deve conter:
        - Funções sortAscending e sortDescending para ordenar números.
    - O módulo index.ts deve importar e usar as funções dos outros módulos para gerar os números e ordená-los.

*/
import { sortAscending } from "./E-sortUtils.js";
import { sortDescending } from "./E-sortUtils.js";
import { generateUniqueRandomNumbers } from "./E-randomUtils.js";

const num1: number = Math.trunc(generateUniqueRandomNumbers());
const num2: number = Math.trunc(generateUniqueRandomNumbers());
const num3: number = Math.trunc(generateUniqueRandomNumbers());

const listaNumeros: number[] = [num1, num2, num3];

console.log(sortAscending(listaNumeros));
console.log(sortDescending(listaNumeros));
