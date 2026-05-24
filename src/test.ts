import { formatAustralianPhone, isValidAustralianNumber } from './index'

console.log(formatAustralianPhone('0412345678'))    // 0412 345 678
console.log(formatAustralianPhone('+61412345678'))  // 0412 345 678
console.log(formatAustralianPhone('0298765432'))    // (02) 9876 5432
console.log(formatAustralianPhone('+61298765432'))  // (02) 9876 5432

console.log(isValidAustralianNumber('0412345678'))   // true
console.log(isValidAustralianNumber('1234567890'))   // false