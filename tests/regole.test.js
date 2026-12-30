// Le regole di base della scheda: modificatori, competenza e slot del Warlock.
const test = require('node:test');
const assert = require('node:assert/strict');
const estrai = require('./estrai');
const { sm, fm, profByLevel, pactMagicTable } = estrai(['sm', 'fm', 'profByLevel', 'pactMagicTable']);

test('modificatore di caratteristica', () => {
  for (const [punteggio, atteso] of [[1, -5], [8, -1], [9, -1], [10, 0], [11, 0], [15, 2], [20, 5], [30, 10]]) assert.equal(sm(punteggio), atteso);
  assert.equal(sm(undefined), 0);
});

test('il segno si scrive sempre', () => {
  assert.equal(fm(3), '+3');
  assert.equal(fm(0), '+0');
  assert.equal(fm(-2), '-2');
});

test('bonus di competenza dal livello 1 al 20', () => {
  const attesi = [2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 6, 6, 6, 6];
  attesi.forEach((b, i) => assert.equal(profByLevel(i + 1), b));
});

test('slot del patto del Warlock', () => {
  const v = (lv) => { const r = pactMagicTable(lv); return [r.m, r.lv]; };
  assert.deepEqual(v(0), [0, 0]);
  assert.deepEqual(v(1), [1, 1]);
  assert.deepEqual(v(2), [2, 1]);
  assert.deepEqual(v(5), [2, 3]);
  assert.deepEqual(v(9), [2, 5]);
  assert.deepEqual(v(11), [3, 5]);
  assert.deepEqual(v(17), [4, 5]);
});
