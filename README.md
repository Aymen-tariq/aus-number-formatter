# aus-number-formatter

Format and validate Australian phone numbers — mobiles and landlines.

## Install

npm install aus-number-formatter

## Usage

const { formatAustralianPhone, isValidAustralianPhone } = require('aus-number-formatter')

// Mobiles
formatAustralianPhone('0412345678')    // '0412 345 678'
formatAustralianPhone('+61412345678')  // '0412 345 678'

// Landlines
formatAustralianPhone('0298765432')    // '(02) 9876 5432'
formatAustralianPhone('+61298765432')  // '(02) 9876 5432'

// Validation
isValidAustralianPhone('0412345678')   // true
isValidAustralianPhone('1234567890')   // false

## Supported formats

- Australian mobiles (04XX XXX XXX)
- Landlines for NSW/ACT (02), VIC/TAS (03), QLD (07), SA/WA/NT (08)
- International format (+61)

## License

MIT