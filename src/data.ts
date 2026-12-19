export const slug = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
export const cash = (n: number) => '₹' + Math.round(n).toLocaleString('en-IN');
export const short = (n: number) =>
  n >= 1e7 ? '₹' + n / 1e7 + ' Cr' : n >= 1e5 ? '₹' + n / 1e5 + ' lakh' : cash(n);
export function emi(principal: number, rate: number, years: number) {
  const i = rate / 1200;
  return i ? (principal * i) / (1 - (1 + i) ** (-12 * years)) : principal / (years * 12);
}
export const loanTypes = ['personal-loans', 'home-loans', 'car-loans'];
export const issuers = [
  'HDFC Bank',
  'ICICI Bank',
  'SBI Card',
  'IDFC FIRST Bank',
  'Axis Bank',
  'Axis LIC',
  'YES POP',
  'YES KWI',
  'AIS',
  'IndusInd Bank',
  'Capital / CAP',
  'Mira Bank',
];
export const cardTypes = [
  'Cashback',
  'Travel',
  'Rewards',
  'Shopping',
  'Fuel',
  'Lifestyle',
  'Premium',
  'Lifetime-free',
  'Co-branded',
];
export const kinds = ['car', 'bike', 'health', 'term', 'life-protection', 'motor-protect', 'opd', 'cyber'];
export const loanNames = ['Personal loans', 'Home loans', 'Car loans'];
export const insuranceNames = [
  'Car insurance',
  'Bike insurance',
  'Health insurance',
  'Term insurance',
  'Life protection',
  'Motor Protect',
  'OPD plans',
  'Cyber insurance',
];
export const insurance = kinds.map((k) => 'insurance/' + k);
export const groups = [...loanTypes, 'credit-cards', ...insurance];
export const names = Object.fromEntries(
  groups.map((g, i) => [g, [...loanNames, 'Credit cards', ...insuranceNames][i]]),
);
export const paths = groups.map((g) => '/' + g);
export const products: Product[] = [];
export type Product = {
  id: string;
  group: string;
  name: string;
  bank: string;
  tag: string;
  text: string;
  index: number;
  data: Record<string, string>;
  rate: number;
  fee: number;
  limit: number;
  tenure: number;
  price: number;
  rewards: number;
  cashback: number;
  tags: string[];
  amount: number;
  years: number;
  min: number;
};
function add(
  group: string,
  name: string,
  bank: string,
  tag: string,
  text: string,
  data: Record<string, string>,
  params: Partial<Product>,
) {
  products.push({
    id: group + '/details/' + slug(name),
    group,
    name,
    bank,
    tag,
    text,
    index: products.length,
    data,
    rate: 0,
    fee: 0,
    limit: 0,
    tenure: 0,
    price: 0,
    rewards: 0,
    cashback: 0,
    tags: [tag],
    amount: 0,
    years: 0,
    min: 0,
    ...params,
  });
}
export const lenders = [
  'Mira Bank',
  'Indus Vale Finance',
  'Bluehill Bank',
  'Sona Credit',
  'Willow Bank',
  'Oris Finance',
];
export const loanOptions = [
  ['Personal expenses', 'Education', 'Wedding', 'Travel', 'Debt consolidation', 'Medical expenses'],
  ['Home purchase', 'Home construction', 'Home improvement', 'Home extension', 'Balance transfer', 'Top-up'],
  ['New car', 'Used car', 'Balance transfer', 'New car', 'Used car', 'Balance transfer'],
];
export const loanInfo = [
  [
    'Compare unsecured loans for a one-off expense and see how much each monthly payment would be.',
    'Salaried or self-employed, ages 21–60. Sample minimum income of ₹25,000 a month.',
    'Photo ID, proof of address, recent payslips or income statements and bank statements.',
    'No collateral in these examples. Choose your own amount and repayment term.',
  ],
  [
    'Compare financing for a new place, a renovation or a move to a different lender.',
    'Adults with regular income, a down payment and a property that meets the example lender’s criteria.',
    'Proof of identity and income, property title, cost estimate and purchase agreement.',
    'Compare fixed and floating rate examples. Tax treatment depends on applicable law and your circumstances. No deductions are assumed.',
  ],
  [
    'Choose a new or used car and compare what you would pay each month after your down payment.',
    'Adults with a regular income and a vehicle that meets the sample age and price limits.',
    'Photo ID, proof of income and address, dealer quotation or used vehicle papers.',
    'Adjust your down payment and compare different repayment terms for the same car.',
  ],
];
loanTypes.forEach((g, k) =>
  lenders.forEach((bank, i) => {
    const rate = +([10.5, 8.35, 9.1][k] + [0, 1.25, 0.45, 1.8, 0.7, 1][i]).toFixed(2),
      fee = [1, 0.5, 0.75, 0, 1.25, 0.4][i],
      limit =
        [
          [20, 12, 30, 15, 25, 10],
          [150, 95, 80, 125, 200, 90],
          [35, 18, 25, 40, 22, 30],
        ][k][i] * 100000,
      min = [50000, 500000, 100000][k],
      amount = [500000, 4000000, 800000][k],
      years = [3, 15, 5][k],
      tenure = [
        [5, 7, 6, 4, 5, 7],
        [30, 25, 20, 30, 20, 25],
        [7, 6, 5, 7, 5, 6],
      ][k][i],
      tag = loanOptions[k][i];
    const feature = [
      [
        'No security deposit',
        'One EMI date change per year',
        'Part payments after month six',
        'No setup charge',
        'Choose your first due date',
        'Fixed monthly payments',
      ],
      [
        'Floating rate with annual review',
        'Stage payments during construction',
        'Funds for repairs and fixtures',
        'Extra space for your family',
        'Move an existing loan',
        'Extra funds on an existing mortgage',
      ],
      [
        'Dealer payment included',
        'Used cars up to six years old',
        'Move your remaining balance',
        'No setup charge',
        'Independent valuation included',
        'Flexible payment date',
      ],
    ][k][i];
    add(
      g,
      bank.split(' ')[0] + ' ' + tag,
      bank,
      tag,
      feature,
      {
        'Interest per year': rate + '%',
        'Processing fee': fee + '%',
        'Loan range': short(min) + ' – ' + short(limit),
        Tenure: '1–' + tenure + ' years',
        'Monthly EMI': cash(emi(amount, rate, years)),
        'Example amount': cash(amount),
        'Example term': years + ' years',
        'Lender type': i % 2 ? 'NBFC' : 'Bank',
        Benefit: feature,
      },
      { rate, fee, limit, tenure, amount, years, min },
    );
  }),
);
export const cardGroup = 'credit-cards';
const offers = [
  ['Aero Blue', 'Travel', 999, 999, 2, 4, 4, 'Two domestic flight vouchers', 'Travel,Premium,Rewards'],
  ['Daily Mint', 'Cashback', 0, 0, 5, 1, 0, '₹500 shopping voucher', 'Shopping,Lifetime-free,Cashback'],
  ['Vista Plus', 'Rewards', 499, 499, 1, 5, 2, '1,000 bonus points', 'Lifestyle,Rewards'],
  ['Everyday Zero', 'Lifetime-free', 0, 0, 1, 3, 0, '₹200 dining voucher', 'Lifetime-free,Shopping'],
  ['Orbit Reserve', 'Premium', 2499, 2999, 2, 6, 8, 'Airport transfer credit', 'Travel,Premium,Lifestyle'],
  ['Vital Duo', 'Co-branded', 299, 499, 2, 3, 0, '500 bonus points', 'Co-branded,Rewards'],
  ['Pop Bazaar', 'Shopping', 0, 499, 4, 2, 0, '₹750 online voucher', 'Shopping,Cashback'],
  ['Skyway', 'Travel', 799, 999, 2, 5, 4, '2,000 air miles', 'Travel,Rewards'],
  ['Roadster', 'Fuel', 399, 399, 3, 2, 0, '₹300 fuel credit', 'Fuel,Co-branded'],
  ['Table One', 'Lifestyle', 999, 1499, 3, 4, 2, 'Dinner for two voucher', 'Lifestyle,Premium'],
  ['Onyx Drive', 'Fuel', 0, 0, 2, 2, 0, '₹250 fuel credit', 'Fuel,Lifetime-free'],
  ['Mira Bloom', 'Cashback', 199, 299, 4, 1, 0, '₹400 grocery voucher', 'Cashback,Shopping'],
  ['Silk Reserve', 'Lifestyle', 1499, 1499, 2, 4, 4, '₹1,500 hotel voucher', 'Premium,Lifestyle,Travel'],
  ['Echo Miles', 'Travel', 0, 799, 1, 4, 3, 'One lounge pass', 'Travel,Rewards'],
  ['City Perks', 'Shopping', 0, 0, 3, 1, 0, '₹300 online voucher', 'Cashback,Shopping,Lifetime-free'],
] as const;
offers.forEach(([name, tag, join, fee, back, reward, lounge, welcome, ts], i) => {
  const tags = ts.split(','),
    bank = issuers[i % issuers.length],
    text = [
      'Extra points on flights',
      'Cashback on groceries',
      'Dining and online orders',
      'No recurring fee',
      'International lounge access',
      'Points on renewal payments',
      'Partner store discounts',
      'Transfer points to miles',
      'Extra rewards at fuel stations',
      'Weekend dining discounts',
      'No annual fee',
      'Cashback on household bills',
      'Hotel and dining privileges',
      'Points on rail and air travel',
      'Online store cashback',
    ][i];
  add(
    cardGroup,
    name,
    bank,
    tag,
    text,
    {
      'Annual fee': cash(fee),
      'Joining fee': cash(join),
      Cashback: back + '% on eligible purchases',
      'Reward points': reward + (reward === 1 ? ' point' : ' points') + ' per ₹100',
      'Welcome benefit': welcome,
      'Lounge access': lounge ? lounge + ' visits per year' : 'None',
      'Fuel waiver': tags.includes('Fuel') ? '1% up to ₹500/month' : i % 3 ? '1% up to ₹100/month' : 'None',
      Milestone: 500 + i * 100 + ' points at ₹1 lakh spend',
      Eligibility: 'Age 21+, ' + cash(fee > 999 ? 60000 : 25000) + ' monthly income',
      'Extra benefit': text,
    },
    { fee, price: join, limit: lounge, cashback: back, rewards: reward, tags },
  );
});
export const coverage = [
  [
    'Third-party liability',
    'Own damage',
    'Comprehensive',
    'Zero depreciation, engine protection, return to invoice, roadside assistance and personal accident cover',
    'Wear and tear, mechanical failure or driving outside the policy terms',
    'Record the incident, report damage and arrange a survey before repairs. Review the insured value and add-ons at renewal.',
  ],
  [
    'Third-party liability',
    'Comprehensive',
    'Electric two-wheeler',
    'Own damage, battery protection, roadside help and personal accident cover',
    'Normal battery degradation and unauthorised modifications',
    'Keep incident photos and repair estimates. At renewal, check vehicle details and claim history.',
  ],
  [
    'Individual',
    'Family floater',
    'Parents & seniors',
    'Hospitalisation, daycare procedures and network cashless treatment. Optional critical illness and maternity benefits',
    'Non-medical costs and pre-existing conditions during the sample waiting period',
    'For cashless treatment, contact the network desk. For reimbursement, keep bills and discharge records.',
  ],
  [
    'Pure term',
    'Term with riders',
    'Return of premium',
    'Critical illness, accidental death and premium waiver riders',
    'Events outside the term or specified by a rider exclusion',
    'A nominee would provide the policy reference, claim form and supporting certificates.',
  ],
  [
    'Family income',
    'Level life cover',
    'Increasing life cover',
    'Income payments, accidental death and disability riders',
    'Lapsed cover and events after the policy ends',
    'The nominee can request a sample lump sum or scheduled family income.',
  ],
  [
    'Roadside assistance',
    'Breakdown support',
    'Accident assistance',
    'Battery support, towing, emergency transport and key replacement',
    'Routine service, fuel and spare parts',
    'Request roadside support and share a sample location and breakdown type.',
  ],
  [
    'Consultations',
    'Diagnostics',
    'Complete OPD',
    'Doctor visits, diagnostic tests, pharmacy benefits and preventive checkups',
    'Inpatient care and non-prescription purchases',
    'Keep the prescription and itemised invoices for an outpatient claim.',
  ],
  [
    'Payment fraud',
    'Identity protection',
    'Digital family',
    'Phishing, identity theft, digital payment fraud and data breach support',
    'Deliberate transfers, pre-existing incidents and losses above the limit',
    'Record transaction references and keep copies of the incident report and correspondence.',
  ],
];
export const plans = [
  [
    'Third-party property damage and injury',
    'Repair costs for your car only',
    'Own damage and third-party liability',
  ],
  [
    'Liability for injury or damage to others',
    'Own damage plus third-party cover',
    'Accidental damage to a bike and its battery',
  ],
  [
    'Hospital and daycare bills for one adult',
    'One shared limit for family hospitalisation',
    'Hospital care for parents, including senior citizens',
  ],
  [
    'Fixed death benefit only',
    'Death benefit with optional illness cover',
    'Death benefit or eligible premiums back at maturity',
  ],
  [
    'Monthly support for dependants',
    'A single fixed payout to beneficiaries',
    'Cover increases by 5% each year',
  ],
  [
    'Two roadside visits per year',
    'Four callouts including towing',
    'Six callouts and emergency travel support',
  ],
  [
    'Doctor visits in the provider network',
    'Visits and prescribed tests',
    'Visits, lab work and pharmacy expenses',
  ],
  [
    'Unauthorised digital payment losses',
    'Identity misuse and recovery costs',
    'Online fraud and breach response for a household',
  ],
];
insurance.forEach((g, k) =>
  [0, 1, 2].forEach((i) => {
    const [tag1, tag2, tag3, addons, exclusions, claims] = coverage[k],
      tag = [tag1, tag2, tag3][i],
      bank = ['Aster Cover', 'Harbour Life', 'Cove Assurance'][i];
    const limit = [
      [750000, 600000, 1000000],
      [100000, 120000, 180000],
      [500000, 1000000, 1500000],
      [5000000, 10000000, 15000000],
      [2500000, 5000000, 7500000],
      [5000, 10000, 25000],
      [5000, 15000, 25000],
      [100000, 300000, 500000],
    ][k][i];
    const price = [
      [2450, 5340, 8960],
      [890, 1890, 2640],
      [6450, 12800, 25900],
      [5400, 9600, 18600],
      [8900, 15400, 21600],
      [699, 1199, 1699],
      [1600, 3500, 5250],
      [599, 999, 1699],
    ][k][i];
    const life = k === 3 || k === 4;
    add(
      g,
      tag,
      bank,
      tag,
      plans[k][i],
      {
        'Annual premium': cash(price),
        'Cover limit': short(limit),
        Duration: life ? [20, 25, 30][i] + ' years' : '1 year',
        Included: plans[k][i],
        'Options to check': k === 0 && !i ? 'Personal accident cover' : addons,
        Exclusions: exclusions,
        'Claim steps': claims,
        Eligibility: life
          ? 'Adults aged 21–55'
          : k === 2
            ? ['One adult', '2 adults and 2 children', 'Adults aged 60+'][i]
            : [0, 1, 5].includes(k)
              ? 'Registered vehicle owners'
              : 'Adults aged 18+',
        ...(life ? { 'Payment options': 'Monthly or annual' } : {}),
        ...(k === 2
          ? { 'Sample waiting period': [24, 36, 24][i] + ' months for pre-existing conditions' }
          : {}),
      },
      { price, limit },
    );
  }),
);
export const byId = (id: string) => products.find((p) => p.id === id);
export const list = (g: string) => products.filter((p) => p.group === g);
export const calculatorLabels = [
  'Personal loan EMI',
  'Home loan EMI',
  'Car loan EMI',
  'Loan eligibility',
  'Interest',
  'Loan repayment',
  'Health insurance coverage',
  'Term life cover',
  'Car insurance premium',
  'Bike insurance premium',
  'Credit card rewards',
  'Cashback',
  'Annual fee vs benefits',
];
export const calculators = [
  'personal-loan',
  'home-loan',
  'car-loan',
  'loan-eligibility',
  'interest',
  'loan-repayment',
  'health-insurance',
  'term-insurance',
  'car-insurance',
  'bike-insurance',
  'credit-card-rewards',
  'cashback',
  'annual-fee',
];
export const faq = [
  [
    'Can I apply for a product here?',
    'You can walk through a sample application and see each step. The demo never sends a request to a lender or insurer.',
  ],
  [
    'How do I compare products?',
    'Choose Compare on two or three products in the same category. Open the comparison bar and switch on Differences only to focus on what changes.',
  ],
  [
    'Will exploring a loan affect my credit score?',
    'This preview runs entirely in your browser. It never contacts a credit bureau or requests a credit report.',
  ],
  [
    'Are these rates and benefits available today?',
    'All product names, rates, fees, rewards and premiums are illustrative. The issuer filters show how browsing could work and do not indicate partnerships.',
  ],
  [
    'Where do saved products go?',
    'Tap the bookmark on a product and open Saved products in the demo account. Your selection lasts until the page is refreshed or you log out.',
  ],
  [
    'Can I speak to someone?',
    'Try the callback or email form to preview the support journey. No call or message is sent.',
  ],
];
export const docs = ['Identity and address proof', 'Proof of income', 'Recent bank statements'];
export const stories = [
  [
    'Loan education',
    'What changes when you extend a loan?',
    'A monthly payment is only one part of a loan’s cost.',
    'Compare two terms',
    'Try the same ₹5 lakh principal at 10.5% over three years and over five. The longer example has smaller monthly instalments, but interest accrues for more months.',
    'Look at the whole repayment',
    'Use the calculator to compare the two interest totals. Add the processing charge shown in each offer separately. Keep the rate fixed while you compare terms.',
    0,
    0,
  ],
  [
    'Credit card guides',
    'What are your rewards worth?',
    'A large points balance and a large cash benefit are different things.',
    'Start with your spending',
    'For a sample ₹10,000 of eligible purchases, two points per ₹100 earns 200 points. If each is worth ₹0.25, those points have a value of ₹50.',
    'Account for the fee',
    'Twelve such months add up to ₹600. Deduct a sample ₹499 annual fee and the net benefit is ₹101 before any other charges. Repeat the calculation for your own sample basket.',
    1,
    10,
  ],
  [
    'Insurance awareness',
    'How does a family floater work?',
    'A family floater groups covered members under one shared limit.',
    'Follow the balance',
    'In our simplified ₹10 lakh family plan, a ₹3 lakh paid claim leaves ₹7 lakh for covered family members during the remaining year, assuming no restoration benefit.',
    'Compare the wording',
    'Check who can use the cover, whether limits apply to individual treatments, and which hospitals support cashless care. Look for waiting periods before comparing premiums.',
    2,
    6,
  ],
  [
    'Personal finance',
    'Build a monthly spending picture',
    'A budget is easier to read when recurring and occasional expenses are separate.',
    'Group recurring payments',
    'List regular amounts for rent, travel and existing loan payments. Then add a second group for expenses that change each month.',
    'Include annual costs',
    'Divide occasional bills such as an annual premium into monthly amounts. Compare that total with your usual monthly income to see what remains.',
    3,
    3,
  ],
  [
    'Credit score education',
    'Reading a credit report',
    'A score is a summary. The underlying account history adds context.',
    'Review the accounts',
    'A sample report might list a closed loan, a current card balance and a recent enquiry. Match each entry with your own records.',
    'Check the dates',
    'Look at the last update before drawing conclusions about a balance. This demo uses a fictional score and never pulls a report.',
    1,
    3,
  ],
  [
    'Tax awareness',
    'Organising home loan records',
    'Keeping interest and principal separate makes your yearly records easier to review.',
    'Read the annual statement',
    'Look for totals for interest paid and principal repaid. Keep the purchase agreement and annual statement alongside your payment records.',
    'Confirm applicable rules',
    'Tax treatment varies with applicable law, the property and individual circumstances. No tax saving is included in these examples. Consult a qualified tax professional about actual eligibility.',
    0,
    1,
  ],
  [
    'Financial planning',
    'Comparing two household scenarios',
    'A single change to income or expenses can alter a monthly plan.',
    'Set a baseline',
    'Try one example with a monthly income of ₹80,000 and existing repayments of ₹10,000. Record the output from the eligibility tool.',
    'Test another scenario',
    'Change only the existing repayments to ₹15,000. The estimator shows how this reduces room for another instalment under its sample assumptions.',
    3,
    3,
  ],
] as const;
export const articles = stories.map((s) => '/blog/' + slug(s[1]));
export const account = [
  'Overview',
  'Enquiries',
  'Saved products',
  'Comparisons',
  'Profile',
  'Notifications',
  'Support',
];
export const accounts = account.map((s, i) => '/dashboard' + (i ? '/' + slug(s) : ''));
export const routes = Array.from(
  new Set([
    '/',
    ...paths,
    ...products.map((p) => '/' + p.id),
    ...paths.map((p) => p + '/compare'),
    ...issuers.map((v) => '/credit-cards/bank/' + slug(v)),
    '/insurance',
    '/loans',
    '/home-loans/calculator',
    '/car-loans/calculator',
    '/personal-loans/calculator',
    '/calculators',
    ...calculators.map((v) => '/calculators/' + v),
    '/login',
    ...accounts,
    '/about',
    '/contact',
    '/blog',
    ...articles,
    '/faq',
    '/privacy-policy',
    '/terms-and-conditions',
    '/disclaimer',
  ]),
);
