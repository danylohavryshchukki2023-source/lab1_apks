'use strict';

/**
 * Повертає рядок привітання.
 * @param {string} [name='World'] ім'я адресата
 * @returns {string}
 */
function greet(name = 'World') {
  return `Hello, ${name}!`;
}

/**
 * Додає два числа (тестова функція для BasicAddition).
 * @param {number} a
 * @param {number} b
 * @returns {number}
 */
function add(a, b) {
  return a + b;
}

module.exports = { greet, add };
