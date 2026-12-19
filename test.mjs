import assert from 'node:assert/strict';
import {
  routes,
  products,
  groups,
  list,
  issuers,
  cardGroup,
  cardTypes,
  emi,
  loanTypes,
  cash,
  calculators,
} from './src/data.ts';
import { compute, fields } from './src/formulas.ts';
assert.equal(routes.length, 135);
assert.equal(products.length, 57);
assert.equal(new Set(products.map((p) => p.id)).size, products.length);
for (const g of groups) {
  assert.ok(routes.includes('/' + g));
  assert.ok(routes.includes('/' + g + '/compare'));
  assert.ok(list(g).length >= 3);
}
for (const p of products) {
  assert.ok(routes.includes('/' + p.id));
  assert.ok(Object.values(p.data).every(Boolean));
  if (loanTypes.includes(p.group)) {
    const monthly = emi(p.amount, p.rate, p.years);
    assert.equal(cash(monthly), p.data['Monthly EMI']);
    let balance = p.amount;
    for (let m = 0; m < 12 * p.years; m++) balance = balance * (1 + p.rate / 1200) - monthly;
    assert.ok(Math.abs(balance) < 0.01);
  }
}
for (const issuer of issuers) assert.ok(list(cardGroup).some((p) => p.bank === issuer));
for (const tag of cardTypes) assert.ok(list(cardGroup).some((p) => p.tags.includes(tag)));
assert.equal(emi(120000, 0, 1), 10000);
assert.equal(fields.length, calculators.length);
const expected = [
  '₹16,251',
  '₹39,039',
  '₹16,646',
  '₹6,15,338',
  '₹1,57,500',
  '32 months',
  '₹10,50,000',
  '₹1,05,00,000',
  '₹14,460',
  '₹2,120',
  '₹1,350',
  '₹5,400',
  '₹3,001',
];
fields.forEach((f, i) => {
  const base = f.map((s) => s[1]);
  assert.equal(compute(i, base)[1], expected[i]);
  for (const value of [1, 2, 3]) {
    const result = compute(
      i,
      f.map((s) => s[value]),
    );
    assert.ok(!result.join().match(/NaN|Infinity/));
    assert.ok(result[6] >= 0 && result[6] <= 1);
  }
});
assert.equal(compute(1, [5000000, 1050000, 3950000, 8.35, 15])[1], '₹38,551');
assert.equal(compute(5, [120000, 0, 1, 10000])[1], '6 months');
assert.equal(compute(6, [1, 0, 500000, 600000])[1], '₹0');
assert.equal(compute(11, [100000, 5, 1000])[1], '₹12,000');
console.log('Passed routing data, product catalogue, repayment balances and 13 calculator checks.');
