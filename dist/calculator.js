"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.divide = exports.multiply = exports.subtract = exports.add = void 0;
// Example calculator utility
const add = (a, b) => {
    return a + b;
};
exports.add = add;
const subtract = (a, b) => {
    return a - b;
};
exports.subtract = subtract;
const multiply = (a, b) => {
    return a * b;
};
exports.multiply = multiply;
const divide = (a, b) => {
    if (b === 0) {
        throw new Error('Division by zero');
    }
    return a / b;
};
exports.divide = divide;
//# sourceMappingURL=calculator.js.map