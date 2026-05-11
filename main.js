import { fibs, fibsRec } from "./fibs.js";
import mergeSort from "./mergeSort.js";

console.log(fibs(8)); // [0, 1, 1, 2, 3, 5, 8, 13]
console.log(fibsRec(8)); // [0, 1, 1, 2, 3, 5, 8, 13]

console.log(mergeSort([3, 1, 4, 2])); // [1, 2, 3, 4]
console.log(mergeSort([8, 3, 5, 1, 9, 2])); // [1, 2, 3, 5, 8, 9]
console.log(mergeSort([1]));
