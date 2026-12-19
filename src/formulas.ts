import { cash, emi } from './data.ts';
type Field = [string, number, number, number, number, string?];
const rate: Field = ['Annual interest rate', 10.5, 0, 30, 0.05, '%'],
  years: Field = ['Loan tenure', 3, 1, 10, 1, 'yr'],
  base: Field = ['Loan amount', 500000, 10000, 5000000, 10000],
  spend: Field = ['Monthly eligible spend', 15000, 0, 300000, 500],
  income: Field = ['Monthly income', 75000, 10000, 500000, 1000];
export const fields: Field[][] = [
  [base, rate, years],
  [
    ['Property value', 5000000, 500000, 50000000, 50000],
    ['Down payment', 1000000, 0, 4950000, 50000],
    ['Loan amount', 4000000, 50000, 5000000, 50000],
    ['Annual interest rate', 8.35, 0, 25, 0.05, '%'],
    ['Loan tenure', 15, 1, 30, 1, 'yr'],
  ],
  [
    ['Car price', 1000000, 100000, 10000000, 10000],
    ['Down payment', 200000, 0, 990000, 10000],
    ['Loan amount', 800000, 10000, 1000000, 10000],
    ['Annual interest rate', 9.1, 0, 25, 0.05, '%'],
    ['Loan tenure', 5, 1, 8, 1, 'yr'],
  ],
  [income, ['Existing monthly EMIs', 10000, 0, 250000, 1000], rate, years],
  [base, rate, years],
  [base, rate, years, ['Extra payment per month', 2000, 0, 50000, 500]],
  [
    ['Adults', 2, 1, 6, 1, ' '],
    ['Children', 1, 0, 5, 1, ' '],
    ['Cover per adult', 500000, 100000, 2500000, 50000],
    ['Existing cover', 200000, 0, 5000000, 50000],
  ],
  [
    ['Annual income', 1200000, 100000, 10000000, 50000],
    ['Income replacement', 10, 1, 30, 1, 'yr'],
    ['Outstanding debts', 500000, 0, 20000000, 50000],
    ['Existing cover & savings', 2000000, 0, 30000000, 50000],
  ],
  ...[true, false].map((car): Field[] => [
    ['Vehicle value', car ? 800000 : 120000, car ? 50000 : 10000, car ? 5000000 : 500000, 10000],
    ['Sample premium rate', car ? 1.8 : 1.5, 0.5, 5, 0.1, '%'],
    ['Optional add-ons', car ? 1500 : 500, 0, 20000, 100],
    ['Discount', 10, 0, 50, 1, '%'],
  ]),
  [spend, ['Points per ₹100', 3, 1, 20, 1, ' pts'], ['Value per point', 0.25, 0.05, 2, 0.05]],
  [spend, ['Cashback rate', 3, 0.5, 10, 0.5, '%'], ['Monthly cap', 1000, 100, 10000, 100]],
  [
    ['Annual cashback', 3000, 0, 50000, 250],
    ['Other annual perks', 1000, 0, 50000, 250],
    ['Annual fee', 999, 0, 20000, 1],
  ],
];
export const notes = [
  'The EMI uses a fixed annual rate and a reducing balance. Processing charges, taxes and any insurance are excluded.',
  'Adjust the property value, down payment or loan amount. The loan and down payment always add up to the property value.',
  'The loan and down payment add up to the car price. Fees, registration and insurance are separate.',
  'This example allocates up to 40% of monthly income to repayments, then subtracts existing EMIs. No credit check is performed.',
  'This is simple interest on the full amount, with no compounding or instalments.',
  'The extra payment goes towards principal each month until the balance reaches zero. This assumes no prepayment fee.',
  'This illustration assigns one cover unit per adult and half a unit per child, then subtracts existing cover.',
  'Multiply annual income by the selected years, add debts and subtract existing resources. This example ignores inflation.',
  'The discount applies to the sample base premium only. Optional add-ons are added afterwards. Taxes are excluded.',
  'The discount applies to the sample base premium only. Optional add-ons are added afterwards. Taxes are excluded.',
  'Only full ₹100 blocks earn points here. We use a fixed redemption value for all points.',
  'Each month is capped separately. This assumes the same eligible spending every month.',
  'The annual fee is deducted from the combined value of cashback and perks. Other charges are excluded.',
];
export function compute(id: number, v: number[]): [string, string, string, string, string, string, number] {
  const [a, b, c, d, e] = v;
  if (id <= 2 || id === 5) {
    const [amount, r, t] = id === 1 || id === 2 ? [c, d, e] : [a, b, c],
      m = emi(amount, r, t),
      total = m * 12 * t;
    if (id === 5) {
      let left = a,
        interest = 0,
        months = 0;
      while (left > 0.0001 && months < t * 12) {
        const due = (left * b) / 1200;
        interest += due;
        left -= m + d - due;
        months++;
      }
      return [
        'Time to repay',
        months + ' months',
        'Regular EMI + extra',
        cash(m + d),
        'Interest saved',
        cash(Math.max(0, total - a - interest)),
        months / (12 * t),
      ];
    }
    return [
      'Monthly EMI',
      cash(m),
      'Principal',
      cash(amount),
      'Total interest',
      cash(total - amount),
      amount / total,
    ];
  }
  if (id === 3) {
    const capacity = Math.max(0, 0.4 * a - b);
    return [
      'Illustrative loan amount',
      cash(capacity / emi(1, c, d)),
      'Monthly EMI room',
      cash(capacity),
      'Existing EMIs',
      cash(b),
      capacity / (0.4 * a),
    ];
  }
  if (id === 4) {
    let earned = (a * b * c) / 100;
    return [
      'Simple interest',
      cash(earned),
      'Principal',
      cash(a),
      'Principal + interest',
      cash(a + earned),
      a / (a + earned),
    ];
  }
  if (id === 6 || id === 7) {
    const total = id === 6 ? (a + 0.5 * b) * c : a * b + c;
    return [
      'Illustrative cover gap',
      cash(Math.max(0, total - d)),
      'Example target',
      cash(total),
      'Already covered',
      cash(d),
      Math.min(1, d / total),
    ];
  }
  if (id === 8 || id === 9) {
    let pr = ((a * b) / 100) * (1 - d / 100);
    return ['Annual premium', cash(pr + c), 'Discounted base', cash(pr), 'Add-ons', cash(c), pr / (pr + c)];
  }
  if (id === 10) {
    let pts = Math.floor(a / 100) * b;
    return [
      'Annual reward value',
      cash(pts * c * 12),
      'Monthly points',
      String(pts),
      'Annual points',
      String(pts * 12),
      Math.min(1, (pts * c) / Math.max(1, a)),
    ];
  }
  if (id === 11) {
    let result = Math.min((a * b) / 100, c);
    return [
      'Annual cashback',
      cash(result * 12),
      'Monthly cashback',
      cash(result),
      'Monthly limit',
      cash(c),
      result / c,
    ];
  }
  return [
    'Net annual benefit',
    cash(a + b - c),
    'Total perks',
    cash(a + b),
    'Fee',
    cash(c),
    Math.min(1, c / Math.max(1, a + b)),
  ];
}
