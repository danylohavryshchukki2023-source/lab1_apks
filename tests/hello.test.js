'use strict';

const { add, greet } = require('../src/hello');

describe('HelloTest', () => {
  test('BasicAddition', () => {
    expect(add(2, 3)).toBe(5);
    expect(add(-1, 1)).toBe(0);
  });

  test('Greeting', () => {
    expect(greet()).toBe('Hello, World!');
    expect(greet('KI-408')).toBe('Hello, KI-408!');
  });
});
