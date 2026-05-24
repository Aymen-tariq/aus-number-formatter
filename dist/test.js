"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const index_1 = require("./index");
console.log((0, index_1.formatAustralianPhone)('0412345678')); // 0412 345 678
console.log((0, index_1.formatAustralianPhone)('+61412345678')); // 0412 345 678
console.log((0, index_1.formatAustralianPhone)('0298765432')); // (02) 9876 5432
console.log((0, index_1.formatAustralianPhone)('+61298765432')); // (02) 9876 5432
console.log((0, index_1.isValidAustralianNumber)('0412345678')); // true
console.log((0, index_1.isValidAustralianNumber)('1234567890')); // false
