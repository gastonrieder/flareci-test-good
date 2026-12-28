const { total } = require('./price.js');

test('an empty cart costs nothing', () => {
  expect(total([])).toBe(0);
});

test('the total counts every item', () => {
  expect(total([{ price: 5, quantity: 2 }, { price: 3, quantity: 1 }])).toBe(13);
});
