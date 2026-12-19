import { useRef, useEffect } from 'react';
import { motion, useReducedMotion, useMotionValue, useSpring, useTransform, useScroll } from 'framer-motion';
import {
  Landmark,
  House,
  ShieldCheck,
  HeartPulse,
  Wallet,
  Calculator,
  ArrowDownRight,
  Bell,
  Wifi,
  BatteryFull,
  Signal,
  CreditCard,
  Home,
  Bookmark,
  UserRound,
  Plus,
  LayoutGrid,
  ChartNoAxesCombined,
  Plane,
} from 'lucide-react';
import { Avatar, Link } from './ui';

function Line({ id = 'blue' }) {
  return (
    <svg viewBox="0 0 180 54" className="spark" preserveAspectRatio="none">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="currentColor" stopOpacity=".3" />
          <stop offset="1" stopColor="currentColor" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        d="M1 45 C15 44 18 22 30 26 S46 45 60 34 S73 14 88 18 S101 32 113 24 S126 5 139 12 S157 21 176 4 V54 H0Z"
        fill={'url(#' + id + ')'}
      />
      <path
        d="M1 45 C15 44 18 22 30 26 S46 45 60 34 S73 14 88 18 S101 32 113 24 S126 5 139 12 S157 21 176 4"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <circle cx="176" cy="4" r="3.5" fill="currentColor" />
    </svg>
  );
}
export function Screen({ variant = 0 }) {
  const options = [
    [
      ['Home loan', 'Annual rate', House, '8.35%'],
      ['Health cover', 'Family floater', HeartPulse, '₹10 L'],
      ['Travel card', 'Lounge access', CreditCard, '4 visits'],
    ],
    [
      ['Mira Bank', 'No security deposit', Landmark, '10.5%'],
      ['Bluehill Bank', 'Part payments', Wallet, '10.95%'],
      ['Sona Credit', 'No setup fee', House, '12.3%'],
    ],
    [
      ['Daily Mint', 'Cashback', CreditCard, '5%'],
      ['Vista Plus', 'Points per ₹100', Plane, '5 pts'],
      ['Aero Blue', 'Lounge access', CreditCard, '4 visits'],
    ],
    [
      ['Individual', 'Annual premium', HeartPulse, '₹6,450'],
      ['Family floater', 'Annual premium', ShieldCheck, '₹12,800'],
      ['Parents', 'Annual premium', HeartPulse, '₹25,900'],
    ],
    [
      ['Home loan', 'Example rate', House, '8.35%'],
      ['Daily Mint', 'Cashback', CreditCard, '5%'],
      ['Health cover', 'Sum insured', ShieldCheck, '₹10 L'],
    ],
  ][variant] as any[];
  return (
    <div className="screen" aria-hidden="true">
      <div className="status">
        <strong>9:41</strong>
        <span>
          <Signal />
          <Wifi />
          <BatteryFull />
        </span>
      </div>
      <div className="appBody">
        <div className="appUser">
          <Avatar />
          <div>
            <small>Welcome back</small>Aarav Sharma
          </div>
          <span className="bell">
            <Bell />
          </span>
        </div>
        <div className="appValue">
          <div className="spread">
            <span>
              {
                [
                  'Loan eligibility',
                  'Loan amount',
                  'Annual cashback',
                  'Family health cover',
                  'Your shortlist',
                ][variant]
              }
            </span>
            <small>Sample</small>
          </div>
          <div className="amount">
            {['₹12,50,000', '₹5,00,000', '₹6,000', '₹10,00,000', '3 saved'][variant]}
          </div>
          <div className="trend">
            {variant === 0 ? (
              <>
                <span>
                  <ChartNoAxesCombined /> +12%
                </span>{' '}
                vs last month
              </>
            ) : (
              [
                '',
                '3-year repayment term',
                'On eligible spending',
                '2 adults, 2 children',
                'Ready to compare',
              ][variant]
            )}
          </div>
        </div>
        <div className="appLabel">Quick access</div>
        <div className="appShortcuts">
          {[Landmark, CreditCard, ShieldCheck, Calculator].map((I, i) => (
            <div key={i}>
              <span>
                <I />
              </span>
              {['Loans', 'Cards', 'Insurance', 'Tools'][i]}
            </div>
          ))}
        </div>
        <div className="spread appLabel">
          {['For you', 'Loan offers', 'Your cards', 'Health plans', 'Saved products'][variant]}
          <small>See all</small>
        </div>
        <div className="appOffers">
          {options.map(([n, t, I, v], i) => (
            <div key={i}>
              <span>
                <I />
              </span>
              <div>
                {n}
                <small>{t}</small>
              </div>
              <b>{v}</b>
            </div>
          ))}
        </div>
      </div>
      <div className="bottomNav">
        {[Home, LayoutGrid, Plus, Bookmark, UserRound].map((I, i) => (
          <span key={i}>
            <I />
            {['Home', 'Explore', '', 'Saved', 'Profile'][i]}
          </span>
        ))}
      </div>
      <div className="grab" />
    </div>
  );
}
export function Device({ variant = 0, still = false }) {
  const reduced = useReducedMotion();
  const x = useMotionValue(0),
    y = useMotionValue(0),
    rx = useSpring(x, { damping: 22, stiffness: 95 }),
    ry = useSpring(y, { damping: 22, stiffness: 95 });
  useEffect(() => {
    if (still || reduced || !matchMedia('(pointer:fine)').matches) return;
    const move = (e: PointerEvent) => {
      x.set((e.clientX / window.innerWidth - 0.5) * 2.6);
      y.set((0.5 - e.clientY / window.innerHeight) * 1.6);
    };
    window.addEventListener('pointermove', move);
    return () => window.removeEventListener('pointermove', move);
  }, [still, reduced]);
  return (
    <motion.div className="handLayer" style={{ rotateY: rx, rotateX: ry, transformPerspective: 1400 }}>
      <div className="floatPhone">
        <img
          src="/hand.webp"
          alt="Hand holding an iPhone with an illustrative financial dashboard"
          fetchPriority={still ? 'low' : 'high'}
        />
        <Screen variant={variant} />
      </div>
    </motion.div>
  );
}
function Extras({ end = false }) {
  return (
    <div className="extras" aria-label="Sample financial data">
      <Link to={end ? '/credit-cards' : '/calculators/loan-eligibility'} className="floatCard score">
        <span className="micro">{end ? 'Monthly cashback' : 'Credit score'}</span>
        <div className="scoreline">
          <b>{end ? '₹650' : '782'}</b>
          <span>{end ? '+6%' : 'Excellent'}</span>
        </div>
        <Line id={end ? 'end' : 'top'} />
      </Link>
      <Link to="/insurance/health" className="floatCard protect">
        <span className="shield">
          <ShieldCheck />
        </span>
        <div>
          <span className="micro">Health cover</span>
          <b>₹10 lakh</b>
        </div>
      </Link>
      <Link to="/calculators/personal-loan" className="floatCard pie">
        <div className="micro">Monthly EMI</div>
        <b>₹16,251</b>
        <div className="ring"></div>
        <div className="key">
          <i />
          Principal <em>85%</em>
        </div>
        <div className="key">
          <i />
          Interest <em>15%</em>
        </div>
      </Link>
    </div>
  );
}
export function Hero({ end = false }) {
  const root = useRef(null),
    reduce =
      useReducedMotion() ||
      (typeof window !== 'undefined' && window.matchMedia('(max-width: 760px)').matches);
  const { scrollYProgress } = useScroll({ target: root, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 64]),
    skyY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 120]);
  return (
    <section className={'hero ' + (end ? 'closing' : '')} ref={root}>
      <motion.div className="sky" style={{ y: skyY }} />
      <div className="heroIn">
        {end ? (
          <div className="center endtext">
            <h2>
              Ready to compare
              <br />
              your options?
            </h2>
            <div className="actions">
              <Link to="/#explore" className="btn dark">
                Explore products
              </Link>
              <Link to="/contact" className="btn white">
                Talk to an Expert
              </Link>
            </div>
          </div>
        ) : (
          <div className="heroCopy">
            <h1>
              <span>Your Finances,</span>
              <span>Made Simple.</span>
            </h1>
            <div className="pitch">
              <p>Compare loans, credit cards and insurance plans in one place. Find what fits your life.</p>
              <Link to="/#explore" className="btn line">
                Explore Products <ArrowDownRight />
              </Link>
            </div>
          </div>
        )}
        <motion.div className="display" style={{ y }}>
          <Device variant={end ? 4 : 0} still={end} />
          <Extras end={end} />
        </motion.div>
      </div>
    </section>
  );
}
