"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isValidAustralianNumber = isValidAustralianNumber;
exports.formatMobile = formatMobile;
exports.formatLandline = formatLandline;
exports.formatAustralianPhone = formatAustralianPhone;
//Stripping everthing except the digits and leading +
function clean(phone) {
    return phone.replace(/[^\d+]/g, ''); // ...\d all digits from 0 to 9, + means or the plus sign, ^ inside brackets means NOT, g means global i.e. all such occurances. in short, remove every character that is not a number or a plus sign
}
//validating the australian number
function isValidAustralianNumber(phone) {
    const cleaned = clean(phone);
    //either 04xxxxxxxx or +614xxxxxxxx
    const mobile = /^(04\d{8}|\+614\d{8})$/; //^ start of string, & end of string
    // Landline: 02/03/07/08 + 8 digits or +612/3/7/8 + 8 digits
    const landline = /^(0[2378]\d{8}|\+61[2378]\d{8})$/;
    return mobile.test(cleaned) || landline.test(cleaned); //.test() is a regex function that cheecks the strings against regex pattern
}
//formatting a mobile number like: 04xx xxx xxx
function formatMobile(phone) {
    const cleaned = clean(phone).replace(/^\+614/, '04');
    if (!/^04\d{8}$/.test(cleaned))
        throw new Error("Invalid Australian Mobile Number");
    return `${cleaned.slice(0, 4)} ${cleaned.slice(4, 7)} ${cleaned.slice(7)}`;
}
//formatting a landline number: (02) 9876 5432
function formatLandline(phone) {
    const cleaned = clean(phone).replace(/^\+61/, '0');
    if (!/^0[2378]\d{8}$/.test(cleaned))
        throw new Error("Invalid Australian Landline Number");
    return `(${cleaned.slice(0, 2)}) ${cleaned.slice(2, 6)} ${cleaned.slice(6)}`;
}
//smart formatter -- for detecting type automatically
function formatAustralianPhone(phone) {
    const cleaned = clean(phone).replace(/^\+614/, '04').replace(/^\+61/, '0');
    if (/^04/.test(cleaned))
        return formatMobile(phone);
    if (/^0[2378]/.test(cleaned))
        return formatLandline(phone);
    throw new Error('Not a recognised Australian phone number');
}
