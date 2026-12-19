import { createContext, useContext, useState, useRef, useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  X,
  Plus,
  Landmark,
  House,
  Car,
  CreditCard,
  Bike,
  HeartPulse,
  ShieldCheck,
  Umbrella,
  Shield,
  Stethoscope,
  Fingerprint,
  ChevronRight,
  Search,
  UserRound,
  ChevronDown,
  Menu,
  Bookmark,
} from 'lucide-react';
import {
  groups,
  loanNames,
  insuranceNames,
  cardTypes,
  names,
  products,
  calculators,
  calculatorLabels,
  articles,
  stories,
  Product,
} from './data';
export const icons = [
  Landmark,
  House,
  Car,
  CreditCard,
  Car,
  Bike,
  HeartPulse,
  ShieldCheck,
  Umbrella,
  Shield,
  Stethoscope,
  Fingerprint,
];
export function Glyph({ group, ...props }: any) {
  const Icon = icons[groups.indexOf(group)] || Landmark;
  return <Icon {...props} />;
}
export const AppContext = createContext<any>({});
export const app = () => useContext(AppContext);
export function Link({ to, children, className = '', onClick, ...props }: any) {
  const { go } = app();
  return (
    <a
      href={document.documentElement.hasAttribute('data-standalone') ? '#' + to : to}
      className={className}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        onClick?.();
        go(to);
      }}
      {...props}
    >
      {children}
    </a>
  );
}
export function Reveal({ children, className = '', delay = 0, side = 0 }: any) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0, y: side ? 10 : 22, x: side * 18, scale: 0.991 }}
      whileInView={{ opacity: 1, y: 0, x: 0, scale: 1 }}
      viewport={{ once: true, margin: '80px' }}
      transition={{ duration: 0.66, delay, ease: [0.2, 0.7, 0.22, 1] }}
    >
      {children}
    </motion.div>
  );
}
export function Avatar({ n = 0 }) {
  return <span className={'avatar tile t' + n} aria-hidden="true" />;
}
export function Art({ n = 0 }) {
  return <span className={'art tile t' + n} aria-hidden="true" />;
}
export function Brand() {
  return (
    <Link className="brand" to="/">
      <img src="/vs.svg" alt="" />
      Vicky Singh
    </Link>
  );
}
export function Modal({ children, title, close, wide = false }: any) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const el = ref.current;
    el.showModal();
    const o = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      el.close();
      document.body.style.overflow = o;
    };
  }, []);
  return (
    <dialog
      ref={ref}
      aria-label={title}
      className={wide ? 'wide' : ''}
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
    >
      <div className="dialog-inner">
        <div className="spread">
          <h3>{title}</h3>
          <button className="circle" aria-label="Close" onClick={close}>
            <X />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}
export function FAQ({ items, title = 'Common questions' }: any) {
  const [active, set] = useState(-1);
  return (
    <section className="wrap section narrow">
      <Reveal>
        <h2>{title}</h2>
      </Reveal>
      <div className="faq">
        {items.map(([q, a], i) => (
          <div className={i === active ? 'open' : ''} key={q}>
            <button aria-expanded={i === active} onClick={() => set(i === active ? -1 : i)}>
              {q}
              <Plus />
            </button>
            <div className="answer">
              <div>
                <p>{a}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
export function Intro({
  title,
  desc,
  children,
  photo = -1,
  parent = '',
  parentLabel = '',
  sample = true,
}: any) {
  return (
    <section className={'intro ' + (photo >= 0 ? 'imaged' : '')}>
      <div className="wrap intro-flex">
        <div>
          <div className="crumb">
            <Link to="/">Home</Link>
            <ChevronRight />
            {parent && (
              <>
                <Link to={parent}>{parentLabel}</Link>
                <ChevronRight />
              </>
            )}
            <span>{title}</span>
          </div>
          <h1>{title}</h1>
          <p>{desc}</p>
          {children}
          {sample && <div className="note">Demo only · Illustrative figures and fictional offers</div>}
        </div>
        {photo >= 0 && <Art n={photo} />}
      </div>
    </section>
  );
}
export function SectionTitle({ title, desc, children }: any) {
  return (
    <div className="section-title spread">
      <div>
        <h2>{title}</h2>
        {desc && <p>{desc}</p>}
      </div>
      {children}
    </div>
  );
}
export function Choice({ label, items, value, set, required = false }: any) {
  return (
    <label>
      {label}
      <select value={value} onChange={(e) => set(e.target.value)} required={required}>
        {items.map((s, i) => (
          <option key={i} value={Array.isArray(s) ? s[0] : s}>
            {Array.isArray(s) ? s[1] : s}
          </option>
        ))}
      </select>
    </label>
  );
}
export function BookmarkBtn({ p }: { p: Product }) {
  const { saved, save } = app(),
    on = saved.includes(p.id);
  return (
    <button
      onClick={() => save(p.id)}
      className={'circle save ' + (on ? 'on' : '')}
      aria-pressed={on}
      aria-label={on ? 'Remove saved product' : 'Save product'}
    >
      <Bookmark fill={on ? 'currentColor' : 'none'} />
    </button>
  );
}
const nav = [
  ['Loans', '/loans', loanNames.map((n, i) => [n, '/' + groups[i]]), Landmark],
  [
    'Credit Cards',
    '/credit-cards',
    cardTypes.map((n) => [n + ' cards', '/credit-cards?type=' + n]),
    CreditCard,
  ],
  ['Insurance', '/insurance', insuranceNames.map((n, i) => [n, '/' + groups[i + 4]]), ShieldCheck],
] as any[];
export function Header() {
  const { path, logged } = app(),
    [menu, set] = useState(-1),
    [mobile, toggle] = useState(false),
    [search, open] = useState(false),
    [compact, scroll] = useState(false);
  const header = useRef<HTMLElement>(null);
  useEffect(() => {
    set(-1);
    toggle(false);
    open(false);
  }, [path]);
  useEffect(() => {
    function key(e) {
      if (e.key === 'Escape') {
        set(-1);
        toggle(false);
      }
    }
    function outside(e) {
      if (!header.current?.contains(e.target)) {
        set(-1);
        toggle(false);
      }
    }
    const move = () => scroll(window.scrollY > 35);
    move();
    window.addEventListener('scroll', move, { passive: true });
    document.addEventListener('keydown', key);
    document.addEventListener('pointerdown', outside);
    return () => {
      window.removeEventListener('scroll', move);
      document.removeEventListener('keydown', key);
      document.removeEventListener('pointerdown', outside);
    };
  }, []);
  function close() {
    set(-1);
    toggle(false);
  }
  return (
    <>
      <header
        ref={header}
        className={compact || mobile ? 'compact' : ''}
        onMouseLeave={() => {
          if (!mobile) set(-1);
        }}
      >
        <div className="navwrap">
          <Brand />
          <nav className={mobile ? 'expanded' : ''} aria-label="Main navigation">
            <Link to="/" onClick={close} className={path === '/' ? 'active' : ''}>
              Home
            </Link>
            {nav.map(([title, url, items, Icon], i) => (
              <div className="menuItem" key={title}>
                <button
                  aria-expanded={menu === i}
                  onClick={() => set(menu === i ? -1 : i)}
                  className={path.startsWith(url) || (!i && path.includes('-loans')) ? 'active' : ''}
                >
                  {title}
                  <ChevronDown />
                </button>
                {menu === i && (
                  <div className={'mega m' + i}>
                    <Link className="megaTitle" to={url} onClick={close}>
                      <Icon />
                      Explore all {title.toLowerCase()} <ChevronRight />
                    </Link>
                    <div>
                      {items.map(([n, to], j) => (
                        <Link key={n} to={to} onClick={close} style={{ animationDelay: j * 0.02 + 's' }}>
                          {n}
                        </Link>
                      ))}
                    </div>
                    {i === 1 && (
                      <Link className="banksLink" to="/credit-cards#banks" onClick={close}>
                        Browse by issuer
                      </Link>
                    )}
                  </div>
                )}
              </div>
            ))}
            <Link to="/calculators" onClick={close}>
              Calculators
            </Link>
            <div className="mobileLinks">
              <Link to="/about" onClick={close}>
                About us
              </Link>
              <Link to="/contact" onClick={close}>
                Contact us
              </Link>
              <Link to={logged ? '/dashboard' : '/login'} onClick={close}>
                {logged ? 'My account' : 'Log in'}
              </Link>
            </div>
          </nav>
          <div className="navRight">
            <button
              aria-label="Search"
              className="search"
              onClick={() => {
                close();
                open(true);
              }}
            >
              <Search />
            </button>
            <Link to={logged ? '/dashboard' : '/login'} className="user">
              {logged ? <UserRound /> : null}
              {logged ? 'My account' : 'Log in'}
            </Link>
            <Link to="/contact" className="btn white" aria-label="Talk to an Expert">
              Talk to an Expert
            </Link>
            <button
              className="hamburger"
              aria-label={mobile ? 'Close menu' : 'Open menu'}
              aria-expanded={mobile}
              onClick={() => {
                toggle(!mobile);
                set(-1);
              }}
            >
              {mobile ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>
      {search && <SearchPanel close={() => open(false)} />}
    </>
  );
}
const index = [
  ...groups.map((g) => [names[g], '/' + g]),
  ...calculators.map((c, i) => [calculatorLabels[i] + ' calculator', '/calculators/' + c]),
  ['About us', '/about'],
  ['Talk to an expert · Contact us', '/contact'],
  ['Frequently asked questions', '/faq'],
  ['Insurance plans', '/insurance'],
  ['Loan options', '/loans'],
  ['Financial guides', '/blog'],
  ...products.map((p) => [p.name + ' · ' + p.bank + ' · ' + names[p.group], '/' + p.id]),
  ...stories.map((s, i) => [s[1], articles[i]]),
];
function SearchPanel({ close }) {
  const [query, set] = useState(''),
    results = index
      .filter(([s]) =>
        query
          .toLowerCase()
          .trim()
          .split(/\s+/)
          .every((w) => s.toLowerCase().includes(w)),
      )
      .slice(0, 10);
  return (
    <Modal title="Search" close={close}>
      <input
        type="search"
        autoFocus
        aria-label="Search products and tools"
        placeholder="Try home loan, cashback or health"
        value={query}
        onChange={(e) => set(e.target.value)}
      />
      <div className="linklist">
        {results.map(([s, url]) => (
          <Link key={url} to={url} onClick={close}>
            {s}
            <ChevronRight />
          </Link>
        ))}
        {!results.length && <p>Try another product name or a shorter search.</p>}
      </div>
    </Modal>
  );
}
export function Footer() {
  const [sent, set] = useState(false);
  return (
    <footer>
      <div className="wrap">
        <div className="footerTop">
          <div>
            <Brand />
            <p>Compare loans, credit cards and insurance in one place.</p>
            <form
              className="newsletter"
              onSubmit={(e) => {
                e.preventDefault();
                e.currentTarget.reset();
                set(true);
              }}
            >
              <label htmlFor="news">Monthly guides · Demo newsletter</label>
              <div className="row">
                <input type="email" id="news" required autoComplete="off" placeholder="name@example.com" />
                <button className="btn dark">Subscribe</button>
              </div>
              {sent && <small role="status">Preview complete. No address was saved.</small>}
            </form>
          </div>
          {[
            [
              ['Products', '/loans'],
              ['Personal loans', '/personal-loans'],
              ['Home loans', '/home-loans'],
              ['Car loans', '/car-loans'],
              ['Credit cards', '/credit-cards'],
              ['Insurance', '/insurance'],
            ],
            [
              ['Resources', '/calculators'],
              ['Calculators', '/calculators'],
              ['Guides', '/blog'],
              ['FAQs', '/faq'],
              ['My account', '/dashboard'],
            ],
            [
              ['Company', '/about'],
              ['About us', '/about'],
              ['Contact us', '/contact'],
              ['Privacy policy', '/privacy-policy'],
              ['Terms of use', '/terms-and-conditions'],
              ['Disclaimer', '/disclaimer'],
            ],
          ].map((links) => (
            <div key={links[0][0]}>
              {links.map(([t, u]) => (
                <Link to={u} key={t}>
                  {t}
                </Link>
              ))}
            </div>
          ))}
        </div>
        <div className="fineprint">
          <span>
            Demo only. All offers, financial estimates and customer stories are illustrative. No issuer
            affiliation or financial advice is implied.
          </span>
          <span>© 2026 Vicky Singh</span>
        </div>
        <div className="signature" aria-hidden="true">
          Vicky Singh
        </div>
      </div>
    </footer>
  );
}
