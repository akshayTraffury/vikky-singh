import { createRoot } from 'react-dom/client';
import { useLayoutEffect, useEffect, useState, useRef } from 'react';
import { MotionConfig } from 'framer-motion';
import { AppContext, Header, Footer, Link, Modal } from './ui';
import { Catalog, Landing, Detail, Comparison, Tray } from './market';
import { Home, Reading, Company } from './home';
import { Contact, Login, Dashboard } from './account';
import { Tools } from './tools';
import {
  articles,
  accounts,
  products,
  groups,
  list,
  byId,
  loanTypes,
  calculators,
  Product,
  cardGroup,
  names,
} from './data';
import './base.css';
import './hero.css';
import './pages.css';
function Router({ path }) {
  const key = path.slice(1),
    p = byId(key);
  if (path === '/') return <Home />;
  if (p) return <Detail p={p} />;
  if (groups.includes(key)) return <Catalog group={key} />;
  if (key.startsWith('credit-cards/bank/')) return <Catalog group={cardGroup} bank={key.split('/').pop()} />;
  if (key === 'insurance' || key === 'loans') return <Landing type={key} />;
  if (key.endsWith('/compare') && groups.includes(key.replace('/compare', '')))
    return <Comparison group={key.replace('/compare', '')} />;
  if (key.endsWith('/calculator')) return <Tools id={loanTypes.indexOf(key.split('/')[0])} />;
  if (key.startsWith('calculators')) return <Tools id={calculators.indexOf(key.split('/')[1])} />;
  if (key === 'login') return <Login />;
  if (accounts.includes(path)) return <Dashboard id={accounts.indexOf(path)} />;
  if (key === 'contact') return <Contact />;
  if (key === 'blog' || articles.includes(path)) return <Reading index={articles.indexOf(path)} />;
  if (['terms-and-conditions', 'about', 'privacy-policy', 'disclaimer', 'faq'].includes(key))
    return <Company page={key} />;
  return (
    <div className="login">
      <div className="panel stack">
        <h2>Page not found</h2>
        <Link to="/" className="btn dark">
          Back to home
        </Link>
      </div>
    </div>
  );
}
const offline = document.documentElement.hasAttribute('data-standalone');
const address = () => routeLocation().pathname.replace(/\/+$/, '') || '/';
function routeLocation() {
  return offline ? new URL(location.hash.slice(1) || '/', 'https://demo.invalid') : new URL(location.href);
}
const samples = () => [products[0].id, products[19].id, list('insurance/health')[1].id];
const initialSets = () => [
  [products[18].id, products[19].id],
  [products[6].id, products[7].id],
];
const initialRequests = () =>
  [0, 20, 36, 9, 14].map((index, i) => [
    products[index].id,
    ['Enquiry received', 'Under review', 'Documents pending', 'Processing', 'Completed'][i],
  ]);
const activity = [
  'Viewed a home loan example',
  'Saved a family health plan',
  'Compared travel and cashback cards',
];
function App() {
  const [url, U] = useState(location.href),
    [chosen, replace] = useState<string[]>([]),
    [saved, update] = useState(samples),
    [historySets, H] = useState(initialSets),
    [requests, R] = useState(initialRequests),
    [logged, L] = useState(false),
    [support, B] = useState(['Callback · Home loans']),
    [profile, setProfile] = useState({ city: 'Delhi', pref: 'Email' }),
    [read, mark] = useState(false),
    [activities, Z] = useState(activity),
    [toast, T] = useState(''),
    [decision, D] = useState<Product>(null);
  const [scenarios, updateScenario] = useState({});
  const setScenario = (g, amount, years) => updateScenario((prev) => ({ ...prev, [g]: { amount, years } }));
  const timer = useRef<any>(null);
  function notify(msg) {
    T(msg);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => T(''), 2700);
  }
  function log(s) {
    Z((prev) => [s, ...prev].slice(0, 10));
  }
  const path = address(),
    query = routeLocation().searchParams;
  function go(dest) {
    const u = offline ? new URL('#' + dest, location.href) : new URL(dest, location.origin);
    if (u.href !== location.href) {
      history.pushState({}, '', u);
      U(u.href);
    } else if (routeLocation().hash) document.getElementById(routeLocation().hash.slice(1))?.scrollIntoView();
    else window.scrollTo({ top: 0, behavior: 'instant' });
  }
  useEffect(() => {
    const pop = () => U(location.href);
    window.addEventListener('popstate', pop);
    window.addEventListener('hashchange', pop);
    return () => {
      window.removeEventListener('hashchange', pop);
      window.removeEventListener('popstate', pop);
    };
  }, []);
  useLayoutEffect(() => {
    if (accounts.includes(path)) L(true);
    const h = routeLocation().hash;
    if (h)
      requestAnimationFrame(() =>
        document
          .getElementById(h.slice(1))
          ?.scrollIntoView({
            behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'instant' : 'smooth',
          }),
      );
    else window.scrollTo({ top: 0, behavior: 'instant' });
    const title = document.querySelector('main h1')?.textContent;
    document.title =
      path === '/' ? 'Vicky Singh Financial Services' : (title || 'Finance') + ' · Vicky Singh';
  }, [url]);
  function save(id) {
    const on = saved.includes(id);
    update(on ? saved.filter((s) => s !== id) : [id, ...saved]);
    notify(on ? 'Removed from saved products' : 'Saved to your demo account');
    log((on ? 'Removed ' : 'Saved ') + byId(id).name);
  }
  function select(p) {
    if (chosen.includes(p.id)) replace(chosen.filter((id) => id !== p.id));
    else if (chosen.length && byId(chosen[0]).group !== p.group) D(p);
    else if (chosen.length === 3) notify('Remove one product to compare another.');
    else replace([...chosen, p.id]);
  }
  function saveSet(ids) {
    H([ids, ...historySets]);
    log('Saved a comparison for ' + names[byId(ids[0]).group].toLowerCase());
    notify('Comparison saved to your demo account');
  }
  function record(p) {
    R([[p.id, 'Enquiry received'], ...requests]);
    log('Previewed an enquiry for ' + p.name);
  }
  function addSupport(t, s) {
    B([t + ' · ' + s, ...support]);
    log('Previewed a support request');
  }
  function logout() {
    L(false);
    updateScenario({});
    replace([]);
    H(initialSets());
    update(samples());
    R(initialRequests());
    B(['Callback · Home loans']);
    setProfile({ city: 'Delhi', pref: 'Email' });
    mark(false);
    Z(activity);
    go('/');
    notify('Demo session reset');
  }
  return (
    <MotionConfig reducedMotion="user">
      <AppContext.Provider
        value={{
          path,
          go,
          query,
          chosen,
          select,
          scenarios,
          setScenario,
          clear: () => replace([]),
          replace,
          saved,
          save,
          logged,
          login: () => L(true),
          logout,
          notify,
          historySets,
          saveSet,
          removeSet: (i) => H(historySets.filter((_, j) => j !== i)),
          requests,
          record,
          profile,
          setProfile,
          support,
          addSupport,
          read,
          markRead: () => mark(true),
          activities,
        }}
      >
        <Header key={url} />
        <main key={path + routeLocation().search}>
          <Router path={path} />
        </main>
        <Footer />
        <Tray />
        {toast && (
          <div className="toast" role="status">
            {toast}
          </div>
        )}
        {decision && (
          <Modal title="Start a new comparison?" close={() => D(null)}>
            <p>
              You can compare products in one category at a time. Starting a new list will clear your current
              selection.
            </p>
            <div className="actions">
              <button
                className="btn dark"
                onClick={() => {
                  replace([decision.id]);
                  D(null);
                }}
              >
                Start new list
              </button>
              <button className="btn line" onClick={() => D(null)}>
                Keep selection
              </button>
            </div>
          </Modal>
        )}
      </AppContext.Provider>
    </MotionConfig>
  );
}
createRoot(document.getElementById('root')).render(<App />);
