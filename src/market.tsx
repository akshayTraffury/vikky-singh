import { useState, useEffect } from 'react';
import {
  Plus,
  Check,
  ChevronRight,
  X,
  Scale,
  Calculator,
  ArrowUpRight,
  SlidersHorizontal,
  Landmark,
  Wifi,
  CheckCircle2,
} from 'lucide-react';
import {
  cash,
  emi,
  Product,
  list,
  short,
  groups,
  loanInfo,
  loanOptions,
  loanTypes,
  cardGroup,
  issuers,
  cardTypes,
  faq,
  coverage,
  insurance,
  names,
  slug,
  byId,
  lenders,
  calculators,
  docs,
} from './data';
import { Link, app, Modal, Choice, Glyph, Reveal, BookmarkBtn, FAQ, Intro, SectionTitle, Art } from './ui';

export function CompareBtn({ p }) {
  const { chosen, select } = app(),
    on = chosen.includes(p.id);
  return (
    <button
      className={'btn compareBtn ' + (on ? 'dark' : 'line')}
      aria-pressed={on}
      onClick={() => select(p)}
    >
      {on ? <Check /> : <Plus />}
      {on ? 'Added' : 'Compare'}
    </button>
  );
}
export function Plastic({ p }: { p: Product }) {
  return (
    <div className={'plastic color' + (p.index % 7)} aria-hidden="true">
      <span>{p.bank}</span>
      <i />
      <Wifi />
      <b>{p.name}</b>
      <div className="waves">
        {Array.from({ length: 20 }, (_, i) => (
          <div key={i} style={{ transform: 'rotate(' + i * 2.15 + 'deg)' }} />
        ))}
      </div>
    </div>
  );
}
function example(p: Product, amount = p.amount, years = p.years) {
  return loanTypes.includes(p.group)
    ? {
        ...p.data,
        'Monthly EMI': cash(emi(amount, p.rate, years)),
        'Example amount': cash(amount),
        'Example term': years + (years === 1 ? ' year' : ' years'),
      }
    : p.data;
}
export function ProductCard({
  p,
  amount = p.amount,
  years = p.years,
  featured = false,
}: {
  p: Product;
  amount?: number;
  years?: number;
  featured?: boolean;
}) {
  const card = p.group === cardGroup,
    loan = loanTypes.includes(p.group),
    d = example(p, amount, years),
    title = loan ? p.bank : p.name;
  const rows = card
    ? [
        'Joining fee',
        'Cashback',
        'Reward points',
        'Welcome benefit',
        'Lounge access',
        'Fuel waiver',
        'Eligibility',
      ]
    : loan
      ? ['Loan range', 'Tenure', 'Processing fee', 'Monthly EMI']
      : ['Cover limit', 'Duration'];
  return (
    <article className={'product card ' + (featured ? 'featured ' : '') + (card ? 'bankcard' : '')}>
      <div className="spread">
        <div className="row">
          <span className="symbol">
            <Glyph group={p.group} />
          </span>
          <span className="smalltitle">{loan ? p.tag : p.bank}</span>
        </div>
        <BookmarkBtn p={p} />
      </div>
      <Link to={'/' + p.id} className="pintro" aria-label={title + ' details'}>
        {card && <Plastic p={p} />}
        <h3>{title}</h3>
        <div className="big">
          {loan ? p.rate + '%' : cash(card ? p.fee : p.price)}
          <span>{loan ? ' p.a.' : card ? ' annual fee' : ' / year'}</span>
        </div>
      </Link>
      <div className="facts">
        {rows.map((s) => (
          <div className="spread" key={s}>
            <span>{s}</span>
            <b>{d[s]}</b>
          </div>
        ))}
      </div>
      {loan && (
        <small>
          EMI on {cash(amount)} over {years} {years === 1 ? 'year' : 'years'}
        </small>
      )}
      <p className="feature">
        <CheckCircle2 />
        {p.text}
      </p>
      <div className="bottomActions">
        <Link to={'/' + p.id} className="btn dark">
          View details
        </Link>
        <CompareBtn p={p} />
      </div>
    </article>
  );
}
export function Cards({ items, selected = 0, amount, years }: any) {
  return (
    <div className="grid products">
      {items.map((p, i) => (
        <Reveal key={p.id} delay={Math.min((i % 3) * 0.055, 0.15)}>
          <ProductCard p={p} featured={selected === i + 1} amount={amount} years={years} />
        </Reveal>
      ))}
    </div>
  );
}
export function Categories({ type = 'all' }) {
  const gs = type === 'all' ? ['loans', cardGroup, 'insurance'] : type === 'loans' ? loanTypes : insurance;
  return (
    <div className={'grid category-grid ' + (gs === insurance ? 'quad' : '')}>
      {gs.map((g, i) => {
        const top = type === 'all',
          title = top ? ['Loans', 'Credit cards', 'Insurance'][i] : names[g],
          desc = top
            ? [
                'Compare personal, home and car loans by rate, fee and EMI.',
                'Find cards for travel, shopping and everyday cashback.',
                'Explore cover for health, family, vehicles and online risks.',
              ][i]
            : type === 'loans'
              ? loanInfo[i][0]
              : coverage[i].slice(0, 3).join(' · ');
        return (
          <Reveal key={g} delay={(i % 3) * 0.065}>
            <Link to={'/' + g} className="category card">
              {top ? (
                <Art n={i} />
              ) : (
                <span className="symbol">
                  <Glyph group={g} />
                </span>
              )}
              <h3>{title}</h3>
              <p>{desc}</p>
              <span className="textBtn">
                Explore {title.toLowerCase()}
                <ArrowUpRight />
              </span>
            </Link>
          </Reveal>
        );
      })}
    </div>
  );
}
export function Landing({ type }) {
  const loan = type === 'loans';
  return (
    <>
      <Intro
        title={loan ? 'Loans' : 'Insurance'}
        desc={
          loan
            ? 'Start with what you want to finance. Compare the cost of borrowing for a home, a car or a personal expense.'
            : 'Choose what you want to protect. Review sample premiums, exclusions and the steps for making a claim.'
        }
        photo={loan ? 0 : 2}
      />
      <section className="wrap section">
        <Categories type={type} />
      </section>
      <section className="wrap section">
        <SectionTitle
          title={loan ? 'Compare personal loans' : 'Family health plans'}
          desc="Illustrative examples"
        />
        <Cards items={list(loan ? loanTypes[0] : insurance[2]).slice(0, 3)} selected={2} />
      </section>
      <FAQ items={faq.slice(0, 4)} />
    </>
  );
}
export function Banks({ isCard = false }) {
  const banks = isCard ? issuers : lenders;
  return (
    <section className="wrap section" id="banks">
      <SectionTitle
        title={isCard ? 'Browse by issuer' : 'Meet the sample lenders'}
        desc={
          isCard
            ? 'Issuer names are navigation examples only. Cards are fictional. No affiliation is implied. AIS and Capital / CAP are unverified labels.'
            : 'These fictional banks and finance companies illustrate how partner offers could appear.'
        }
      />
      <div className="bankGrid">
        {banks.map((b, i) => (
          <Link
            key={b}
            to={isCard ? '/credit-cards/bank/' + slug(b) : '/personal-loans?bank=' + slug(b) + '#offers'}
          >
            <Landmark />
            {b}
            <ChevronRight />
          </Link>
        ))}
      </div>
    </section>
  );
}
export function Catalog({ group, bank = '' }) {
  const { query, go, setScenario } = app(),
    i = groups.indexOf(group),
    loan = i < 3,
    card = i === 3,
    ins = i - 4,
    options = list(group),
    title = names[group],
    issuer = issuers.find((b) => slug(b) === bank);
  const [filters, F] = useState<Record<string, string>>({
    type: query.get('type') || '',
    bank: issuer || lenders.find((b) => slug(b) === query.get('bank')) || '',
  });
  const [more, M] = useState(false),
    [open, O] = useState(false),
    [sample, S] = useState<any>(null);
  function update(k, v) {
    F((f) => ({ ...f, [k]: v }));
    if (k !== 'sort') S(null);
  }
  const input = (key, label, items, all = 'Any') => (
    <Choice
      key={key}
      label={label}
      value={filters[key] || ''}
      items={[['', all], ...items]}
      set={(v) => update(key, v)}
    />
  );
  const f = filters,
    amount = +f.amount || undefined,
    years = +f.years || undefined;
  useEffect(() => {
    if (loan) setScenario(group, amount, years);
  }, [group, amount, years]);
  const matches = options.filter(
    (p) =>
      (!f.type || p.tags.includes(f.type)) &&
      (!f.bank || p.bank === f.bank) &&
      (!f.fee || p.fee <= +f.fee) &&
      (!f.rate || p.rate <= +f.rate) &&
      (!f.kind || p.data['Lender type'] === f.kind) &&
      (!f.price || p.price <= +f.price) &&
      (!f.cover || p.limit >= +f.cover) &&
      (!amount || (p.limit >= amount && p.min <= amount)) &&
      (!years || p.tenure >= years) &&
      (!f.reward || p.rewards >= +f.reward) &&
      (!f.cashback || p.cashback >= +f.cashback) &&
      (!f.lounge || p.limit >= +f.lounge) &&
      (!f.extra || (f.extra === 'Fuel waiver' ? p.data['Fuel waiver'] !== 'None' : p.tags.includes(f.extra))),
  );
  if (f.sort)
    matches.sort((a, b) => {
      let k = f.sort.replace('-', '');
      return (f.sort.startsWith('-') ? -1 : 1) * (a[k] - b[k]);
    });
  const reset = () => {
    F({});
    S(null);
    if (issuer || query.size) go('/' + group + '#offers');
  };
  const types = card ? cardTypes : loan ? Array.from(new Set(loanOptions[i])) : coverage[ins].slice(0, 3);
  const desc = loan
    ? loanInfo[i][0]
    : card
      ? 'Compare cashback, annual fees, lounge access and rewards. All cards and benefits shown are fictional. Issuer names do not indicate a partnership.'
      : coverage[ins].slice(0, 3).join(', ') + '. See what each example covers and where limits apply.';
  const tool = [0, 1, 2, 10, 8, 9, 6, 7, 7][i];
  const qas = loan
    ? [
        ['Who can enquire?', loanInfo[i][1]],
        ['Which documents would I need?', loanInfo[i][2]],
        ['What can I adjust?', loanInfo[i][3]],
        [
          'How is the EMI calculated?',
          'The monthly payment uses the selected loan amount, annual rate and repayment term. Fees and taxes are separate.',
        ],
        faq[0],
      ]
    : card
      ? [
          [
            'Which issuers are represented?',
            'The issuer directory demonstrates how to browse cards by bank. All products and benefits shown are fictional.',
          ],
          faq[1],
          faq[3],
          faq[0],
        ]
      : [
          ['What cover can I explore?', coverage[ins].slice(0, 3).join(', ') + '.'],
          ['Which benefits and add-ons can I check?', coverage[ins][3]],
          ['Which exclusions should I review?', coverage[ins][4]],
          ['How would a claim work?', coverage[ins][5]],
          faq[0],
        ];
  const countFilters = Object.entries(filters).filter(([k, v]) => k !== 'sort' && k !== 'type' && v).length;
  return (
    <>
      <Intro
        title={issuer ? issuer + ' cards' : title}
        desc={desc}
        photo={loan ? (i === 1 ? 0 : 3) : card ? 1 : 2}
        parent={loan ? '/loans' : card ? (issuer ? '/credit-cards' : '') : '/insurance'}
        parentLabel={loan ? 'Loans' : card ? 'Credit cards' : 'Insurance'}
      >
        <div className="actions">
          {card ? (
            <button
              className="btn dark"
              onClick={() => {
                reset();
                go('/credit-cards#offers');
              }}
            >
              Explore all cards
            </button>
          ) : (
            <button className="btn dark" onClick={() => O(true)}>
              {loan ? 'Find loan options' : 'Explore my cover'}
            </button>
          )}
          {tool != null && (
            <Link className="btn line" to={'/calculators/' + calculators[tool]}>
              <Calculator />
              {loan
                ? 'EMI calculator'
                : card
                  ? 'Calculate rewards'
                  : 'Estimate ' + (ins < 2 ? 'premium' : 'cover')}
            </Link>
          )}
          {card && (
            <Link className="textBtn" to="/credit-cards#banks">
              Browse issuers
            </Link>
          )}
        </div>
      </Intro>
      <section className="wrap section" id="offers">
        <SectionTitle
          title={loan ? 'Compare loan offers' : card ? 'Explore cards' : 'Compare plans'}
          desc="Choose up to three sample products to compare side by side."
        >
          <button className="btn line" onClick={() => M(!more)} aria-expanded={more}>
            <SlidersHorizontal />
            Filters{countFilters ? ' (' + countFilters + ')' : ''}
          </button>
        </SectionTitle>
        <div className="pills">
          {['', ...types].map((t) => (
            <button
              key={t}
              className={'btn ' + ((f.type || '') === t ? 'dark' : 'soft')}
              onClick={() => update('type', t)}
            >
              {t || 'All'}
            </button>
          ))}
        </div>
        {more && (
          <div className="filterbox panel">
            {loan ? (
              <>
                {input('bank', 'Lender', lenders)}
                {input('kind', 'Institution', ['Bank', 'NBFC'])}
                {input(
                  'rate',
                  'Maximum rate',
                  [
                    [8.5, 11, 12],
                    [8.5, 9, 9.75],
                    [9.25, 10, 10.5],
                  ][i].map((n) => [n, n + '%']),
                )}
                {input('fee', 'Processing fee up to', [
                  ['0', 'Zero'],
                  ['0.5', '0.5%'],
                  ['1', '1%'],
                ])}
                {input(
                  'amount',
                  'Loan amount',
                  Array.from(
                    new Set([
                      ...[
                        [100000, 500000, 1500000, 2500000],
                        [1000000, 4000000, 10000000],
                        [500000, 800000, 2000000, 3000000],
                      ][i],
                      ...(amount ? [amount] : []),
                    ]),
                  ).map((n) => [n, cash(n)]),
                )}
                {input(
                  'years',
                  'Loan tenure',
                  Array.from({ length: i === 1 ? 30 : 7 }, (_, j) => [j + 1, j + 1 + ' yr']),
                )}
              </>
            ) : card ? (
              <>
                {input('bank', 'Issuer', issuers)}
                {input('fee', 'Annual fee up to', [
                  [0, 'Free'],
                  [499, '₹499'],
                  [999, '₹999'],
                ])}
                {input('price', 'Joining fee up to', [
                  [0, 'Free'],
                  [499, '₹499'],
                  [999, '₹999'],
                ])}
                {input('cashback', 'Minimum cashback', [
                  [2, '2%'],
                  [3, '3%'],
                  [5, '5%'],
                ])}
                {input('reward', 'Points per ₹100', [
                  [2, '2+'],
                  [4, '4+'],
                  [5, '5+'],
                ])}
                {input('lounge', 'Lounge visits', [
                  [1, 'Included'],
                  [4, '4 or more'],
                ])}
                {input('extra', 'Benefit', ['Travel', 'Shopping', 'Fuel waiver', 'Lifetime-free'])}
              </>
            ) : (
              <>
                {input(
                  'bank',
                  'Provider',
                  options.map((p) => p.bank),
                )}
                {input(
                  'cover',
                  'Minimum cover',
                  options.map((p) => [p.limit, short(p.limit)]),
                )}
                {input(
                  'price',
                  'Maximum premium',
                  options.map((p) => [p.price, cash(p.price)]),
                )}
              </>
            )}
            <button onClick={reset} className="btn white">
              Reset filters
            </button>
          </div>
        )}
        {sample && (
          <div className="banner">
            <span>{sample}</span>
            <button className="textBtn" onClick={() => O(true)}>
              Edit
            </button>
          </div>
        )}
        <div className="spread resultline">
          <div>
            <b>
              {matches.length} {matches.length === 1 ? 'result' : 'results'}
            </b>{' '}
            {countFilters || f.type ? (
              <button className="clear" onClick={reset}>
                Clear filters
              </button>
            ) : null}
          </div>
          {input(
            'sort',
            'Sort by',
            loan
              ? [
                  ['rate', 'Lowest rate'],
                  ['fee', 'Lowest fee'],
                  ['-tenure', 'Longest term'],
                ]
              : card
                ? [
                    ['fee', 'Lowest annual fee'],
                    ['-cashback', 'Highest cashback'],
                    ['-rewards', 'Most points'],
                  ]
                : [
                    ['price', 'Lowest premium'],
                    ['-limit', 'Highest cover'],
                  ],
            'Featured',
          )}
        </div>
        {matches.length ? (
          <Cards items={matches} amount={amount} years={years} />
        ) : (
          <div className="panel center">
            <p>No sample offers fit this combination.</p>
            <button onClick={reset} className="btn dark">
              Show all offers
            </button>
          </div>
        )}
      </section>
      {card ? <Banks isCard /> : loan ? <Banks /> : null}
      <FAQ title={'About ' + title.toLowerCase()} items={qas} />
      {open && (
        <Discovery
          group={group}
          close={() => O(false)}
          apply={(values, msg) => {
            F(values);
            S(msg);
            O(false);
            requestAnimationFrame(() => document.querySelector('#offers')?.scrollIntoView());
          }}
        />
      )}
    </>
  );
}
function Discovery({ group, close, apply }) {
  const i = groups.indexOf(group),
    loan = i < 3,
    car = i === 2,
    home = i === 1,
    vehicle = [4, 5, 9].includes(i),
    health = i === 6;
  const [v, V] = useState<any>({
    amount: home ? 4000000 : car ? 800000 : 500000,
    years: home ? 15 : car ? 5 : 3,
    price: 1000000,
    down: 200000,
    income: 85000,
    obligation: 5000,
    model: '',
    cover: 1000000,
  });
  const put = (k, x) => V((prev) => ({ ...prev, [k]: x }));
  const num = (k, label, min = 0, max = 50000000) => (
    <label>
      {label}
      <input
        type="number"
        required
        min={min}
        max={max}
        value={v[k]}
        onChange={(e) => put(k, e.target.value)}
      />
    </label>
  );
  const choice = (key, label, items) => (
    <Choice
      label={label}
      items={items}
      value={v[key] ?? (Array.isArray(items[0]) ? items[0][0] : items[0])}
      set={(x) => put(key, x)}
    />
  );
  const city = choice('city', 'City', [
    'Delhi',
    'Mumbai',
    'Bengaluru',
    'Chennai',
    'Hyderabad',
    'Pune',
    'Other',
  ]);
  const category = loan ? loanOptions[i] : coverage[i - 4].slice(0, 3);
  const amt = car ? v.price - v.down : +v.amount;
  function submit(e) {
    e.preventDefault();
    const filters: any = loan
      ? { amount: String(amt), years: String(v.years) }
      : health
        ? { cover: String(v.cover) }
        : { type: v.type || category[0] };
    if (car) filters.type = v.type || category[0];
    if (home && v.type) filters.type = v.type;
    const note = loan
      ? cash(amt) +
        ' over ' +
        v.years +
        ' years · ' +
        (v.work || 'Salaried') +
        ' · ' +
        (v.city || 'Delhi') +
        (i === 0 ? ' · ' + (v.score || '750–799') : '')
      : health
        ? short(+v.cover) + ' minimum cover · ' + (v.members || '2') + ' members · ' + (v.city || 'Delhi')
        : (v.type || category[0]) +
          (vehicle
            ? ' · ' + (v.make || 'Demo Motors') + ' ' + (v.model || 'Metro') + ' · ' + (v.year || 2024)
            : '');
    apply(filters, 'Sample search · ' + note);
  }
  return (
    <Modal title={names[group]} close={close} wide>
      <p>
        Use fictional details only. Your choices update these examples without requesting a quote or checking
        eligibility.
      </p>
      <form onSubmit={submit}>
        <div className="formgrid">
          {loan ? (
            <>
              {car && (
                <>
                  {choice('type', 'Vehicle', ['New car', 'Used car', 'Balance transfer'])}
                  {num('price', 'Car price (₹)', 100001, 5000000)}
                  {num('down', 'Down payment (₹)', 0, +v.price - 100000)}
                  <label>
                    Loan amount
                    <input readOnly value={cash(amt)} />
                  </label>
                </>
              )}
              {!car &&
                num('amount', 'Desired loan amount (₹)', home ? 500000 : 50000, home ? 20000000 : 3000000)}
              {home && choice('type', 'Purpose', [['', 'All purposes'], ...category])}
              {num('years', 'Tenure in years', 1, home ? 30 : 7)}
              {choice('work', 'Employment', ['Salaried', 'Self-employed', 'Business owner'])}
              {num('income', 'Monthly income (₹)', 1)}
              {city}
              {!i && (
                <>
                  {choice('org', 'Organisation', ['Private company', 'Government', 'Public sector', 'Other'])}
                  {num('obligation', 'Existing monthly EMIs (₹)')}
                  {choice('score', 'Approximate credit score', [
                    '750–799',
                    '800–900',
                    '700–749',
                    'Below 700',
                    'Unknown',
                  ])}
                </>
              )}
            </>
          ) : (
            <>
              {vehicle && (
                <>
                  <label>
                    Registration number
                    <input readOnly value="DL •• DEMO" />
                  </label>
                  {choice('make', 'Vehicle make', ['Demo Motors', 'Iris Auto', 'Vale Motors'])}
                  {choice('model', 'Vehicle model', ['Metro', 'Swiftline', 'Everest'])}
                  {choice('year', 'Manufacturing year', [2024, 2023, 2022, 2021, 2020])}
                  {city}
                  {choice('status', 'Existing policy', ['Active', 'Expired', 'New vehicle'])}
                </>
              )}
              {health ? (
                <>
                  {choice('age', 'Age group', ['26–35', '18–25', '36–50', '51–60', '60+'])}
                  {choice('members', 'Family members', [2, 1, 3, 4, 5])}
                  {city}
                  {choice('cover', 'Required sum insured', [
                    [500000, '₹5 lakh'],
                    [1000000, '₹10 lakh'],
                    [1500000, '₹15 lakh'],
                  ])}
                  {choice('existing', 'Existing coverage', ['None', 'Individual', 'Employer', 'Family'])}
                </>
              ) : (
                <>
                  {choice('type', 'Plan type', category)}
                  {!vehicle && choice('period', 'Payment preference', ['Annual', 'Monthly'])}
                </>
              )}
            </>
          )}
        </div>
        <div className="actions">
          <button className="btn dark">Show sample options</button>
          <button type="button" className="btn line" onClick={close}>
            Cancel
          </button>
        </div>
      </form>
    </Modal>
  );
}

export function Detail({ p }: { p: Product }) {
  const [show, S] = useState(false);
  const group = p.group,
    i = groups.indexOf(group),
    card = i === 3,
    loan = i < 3;
  const rows = Object.entries(p.data);
  const other = list(group)
    .filter((x) => x.id !== p.id)
    .slice(0, 3);
  const info = loan
    ? [
        ...loanInfo[i].slice(1),
        cash(emi(p.amount, p.rate, p.years)) +
          ' each month for ' +
          12 * p.years +
          ' months on ' +
          cash(p.amount) +
          '. The separate setup fee is ' +
          cash((p.amount * p.fee) / 100) +
          '.',
      ]
    : card
      ? [
          p.data.Eligibility,
          docs.join(', '),
          p.text + '. Check the rewards cap and applicable spending categories.',
          'Compare the value of your rewards with the annual fee of ' +
            cash(p.fee) +
            '. Carrying a balance can add interest charges.',
        ]
      : [
          p.data.Eligibility,
          'A sample policy form, proof of identity and supporting information for the selected cover.',
          p.text,
          p.data['Claim steps'],
        ];
  return (
    <>
      <Intro title={p.name} desc={p.bank + ' · ' + p.text} parent={'/' + group} parentLabel={names[group]}>
        <div className="actions">
          <button className="btn dark" onClick={() => S(true)}>
            {loan || card ? 'Preview application' : 'Preview enquiry'}
          </button>
          <CompareBtn p={p} />
          <BookmarkBtn p={p} />
        </div>
      </Intro>
      <section className="wrap section split detail">
        <div>
          <h2>At a glance</h2>
          <div className="facts">
            {rows.map(([label, value]) => (
              <div className="spread" key={label}>
                <span>{label}</span>
                <b>{value}</b>
              </div>
            ))}
          </div>
        </div>
        <div className="panel stack">
          {card && <Plastic p={p} />}
          {[
            'Eligibility',
            'Documents',
            card ? 'Advantages' : 'Key benefits',
            loan ? 'Repayment' : card ? 'Considerations' : 'Claims',
          ].map((label, j) => (
            <div key={label}>
              <h4>{label}</h4>
              <p>{info[j]}</p>
            </div>
          ))}
          <Link
            className="textBtn"
            to={loan ? '/' + group + '/calculator' : card ? '/calculators/credit-card-rewards' : '/contact'}
          >
            {loan ? 'Calculate EMI' : card ? 'Estimate rewards' : 'Talk to an expert'}
            <ChevronRight />
          </Link>
        </div>
      </section>
      <section className="wrap section">
        <SectionTitle title="Similar options">
          <Link to={'/' + group} className="btn line">
            View all
          </Link>
        </SectionTitle>
        <Cards items={other} />
      </section>
      <FAQ
        items={[
          ...[
            ...(loan
              ? [
                  [
                    'What is the processing charge?',
                    p.data['Processing fee'] + ' of the loan amount in this example.',
                  ],
                ]
              : card
                ? [
                    [
                      'Is lounge access included?',
                      p.data['Lounge access'] === 'None'
                        ? 'This example excludes lounge access.'
                        : p.data['Lounge access'] + ' are included in this example.',
                    ],
                  ]
                : [['Which exclusions apply?', p.data.Exclusions]]),
          ],
          faq[0],
          faq[1],
          faq[3],
        ]}
      />
      {show && <Apply p={p} close={() => S(false)} />}
    </>
  );
}
function Apply({ p, close }) {
  const [step, N] = useState(0),
    [city, C] = useState('Delhi'),
    [pref, P] = useState('Email'),
    { record } = app();
  return (
    <Modal title={['Sample profile', 'Review your enquiry', 'Preview complete'][step]} close={close}>
      {step < 2 ? (
        <>
          <p>
            {p.name} · {p.bank}
          </p>
          <div className="progress">
            <i style={{ width: step ? '100%' : '50%' }} />
          </div>
          {step === 0 ? (
            <>
              <div className="banner">Aarav Sharma · aarav@example.com</div>
              <div className="formgrid">
                <Choice label="City" value={city} set={C} items={['Delhi', 'Bengaluru', 'Mumbai', 'Pune']} />
                <Choice label="Contact preference" value={pref} set={P} items={['Email', 'Phone']} />
              </div>
              <p className="note">
                This is a simulated application. No documents or personal details are needed.
              </p>
            </>
          ) : (
            <div className="stack">
              <p>
                Aarav Sharma · {city} · {pref}
              </p>
              <h3>
                {String(Object.values(p.data)[0])} <small>{Object.keys(p.data)[0]}</small>
              </h3>
              <p>{p.text}. The preview adds a sample entry to the demo dashboard only.</p>
            </div>
          )}
          <div className="actions">
            {step > 0 && (
              <button className="btn line" onClick={() => N(0)}>
                Back
              </button>
            )}
            <button
              className="btn dark"
              onClick={() => {
                if (step === 1) record(p);
                N(step + 1);
              }}
            >
              {step ? 'Finish preview' : 'Review details'}
            </button>
          </div>
        </>
      ) : (
        <>
          <p>Your sample enquiry is visible in the dashboard. Nothing was sent to a provider.</p>
          <div className="actions">
            <Link to="/dashboard/enquiries" className="btn dark">
              View enquiries
            </Link>
            <button onClick={close} className="btn line">
              Close
            </button>
          </div>
        </>
      )}
    </Modal>
  );
}
export function Tray() {
  const { chosen, path, clear, select, go } = app(),
    ps = chosen.map(byId);
  if (!ps.length || path.endsWith('/compare') || path.startsWith('/dashboard')) return null;
  return (
    <aside className="tray">
      <div className="row">
        <Scale />
        <b>{ps.length} of 3</b>
      </div>
      <div className="trayNames">
        {ps.map((p) => (
          <button onClick={() => select(p)} key={p.id}>
            {loanTypes.includes(p.group) ? p.bank : p.name}
            <X />
          </button>
        ))}
      </div>
      <button className="btn white" onClick={() => go('/' + ps[0].group + '/compare')}>
        {ps.length === 1 ? 'Add another' : 'Compare now'}
      </button>
      <button className="closeTray" aria-label="Clear comparison" onClick={clear}>
        <X />
      </button>
    </aside>
  );
}
export function Comparison({ group }) {
  const { chosen, replace, saveSet, historySets, go, scenarios } = app(),
    [diff, D] = useState(false);
  const ps: Product[] = chosen.map(byId).filter((p) => p.group === group);
  const rest = list(group).filter((p) => !ps.includes(p));
  const values = (p: Product) => {
    const { amount, years } = scenarios[group] || {};
    return example(
      p,
      amount >= p.min && amount <= p.limit ? amount : p.amount,
      years <= p.tenure ? years : p.years,
    );
  };
  const keys = [...new Set(ps.flatMap((p) => Object.keys(p.data)))];
  const saved = historySets.some((s) => s.join() === chosen.join());
  const [adding, A] = useState(false);
  const add = (p) => {
    replace([...ps.map((x) => x.id), p.id]);
    A(false);
  };
  const remove = (p) => replace(ps.filter((x) => x !== p).map((x) => x.id));
  return (
    <>
      <Intro
        title={'Compare ' + names[group].toLowerCase()}
        parent={'/' + group}
        parentLabel={names[group]}
        desc="Check up to three products side by side. Highlighted rows show where they differ."
      />
      <section className="wrap section">
        <div className="spread comparebar">
          <label className="check">
            <input type="checkbox" checked={diff} onChange={() => D(!diff)} />
            Differences only
          </label>
          <div className="row">
            {ps.length < 3 && (
              <button className="btn line" onClick={() => A(true)}>
                <Plus />
                Add product
              </button>
            )}
            {ps.length > 1 && (
              <button
                className="btn dark"
                onClick={() => (saved ? go('/dashboard/comparisons') : saveSet(chosen))}
              >
                {saved ? 'View saved comparisons' : 'Save comparison'}
              </button>
            )}
          </div>
        </div>
        {ps.length > 0 && (
          <div className="compareTable">
            <table>
              <thead>
                <tr>
                  <th>Feature</th>
                  {ps.map((p) => (
                    <th key={p.id}>
                      <div className="spread">
                        <Link to={'/' + p.id}>{p.name}</Link>
                        <button className="circle" aria-label={'Remove ' + p.name} onClick={() => remove(p)}>
                          <X />
                        </button>
                      </div>
                      <small>{p.bank}</small>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {keys.map((k) => {
                  const unique = new Set(ps.map((p) => values(p)[k])).size > 1;
                  if (!unique && diff && ps.length > 1) return null;
                  return (
                    <tr key={k} className={unique ? 'different' : ''}>
                      <th>{k}</th>
                      {ps.map((p) => (
                        <td key={p.id}>{values(p)[k] || '—'}</td>
                      ))}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
        {ps.length < 2 && (
          <div className="stack section">
            <h3>{ps.length ? 'Choose another option' : 'Start a comparison'}</h3>
            <PickList items={rest} add={add} />
          </div>
        )}
        <div className="actions">
          <Link className="btn line" to={'/' + group}>
            Back to {names[group].toLowerCase()}
          </Link>
        </div>
      </section>
      {adding && (
        <Modal title="Add to comparison" close={() => A(false)}>
          <PickList items={rest} add={add} />
        </Modal>
      )}
    </>
  );
}
function PickList({ items, add }) {
  return (
    <div className="linklist">
      {items.map((p) => (
        <button key={p.id} onClick={() => add(p)}>
          <span>
            {p.name} · {p.bank}
          </span>
          <Plus />
        </button>
      ))}
    </div>
  );
}
