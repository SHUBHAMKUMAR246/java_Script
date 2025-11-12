

// Named import

import add, { divide, prod } from './Math.js';
//import add from "./Math.js";

let division = divide(20, 10);
console.log(division);

let multiplication = prod(2,5);
console.log(multiplication);

// default Import
let addition = add(5,6);
console.log(addition);
