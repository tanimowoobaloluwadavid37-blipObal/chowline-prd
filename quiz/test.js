const test = require('node:test');
const assert = require('node:assert');
const getMonthName = require('./Quiz.js');

const expected = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December'
];

test('returns the correct month name for 1 to 12', () => {
  for (let i = 1; i <= 12; i++) {
    assert.strictEqual(getMonthName(i), expected[i - 1]);
  }
});

test('returns "Invalid month" for numbers outside 1 to 12', () => {
  assert.strictEqual(getMonthName(0), 'Invalid month');
  assert.strictEqual(getMonthName(13), 'Invalid month');
  assert.strictEqual(getMonthName(-1), 'Invalid month');
  assert.strictEqual(getMonthName(100), 'Invalid month');
});
