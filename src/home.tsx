import { useState, useEffect, useRef } from 'react';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Scale,
  BookmarkCheck,
  Headset,
  Quote,
  Search,
} from 'lucide-react';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Link, Intro, FAQ, Avatar, Art, Reveal, SectionTitle } from './ui';
import { faq, list, loanTypes, insurance, cardGroup, stories, articles, calculators, names } from './data';
import { Hero, Screen } from './hero';
import { Categories, Cards, Banks } from './market';
import { Calc } from './tools';
gsap.registerPlugin(ScrollTrigger);
const quotes = [
  [
    'I changed the deposit on a car and could see exactly how much that took off the EMI.',
    'Aarav Sharma',
    'Car loan',
  ],
  [
    'I thought I wanted travel points. Seeing my grocery cashback next to the annual fee made the choice easier.',
    'Meera Sethi',
    'Credit cards',
  ],
  [
    'The family plan comparison gave us a short list of questions to ask about waiting periods.',
    'Kabir Rao',
    'Health insurance',
  ],
  [
    'I saved two home loans and looked at the total repayment with my partner that evening.',
    'Naina Roy',
    'Home loan',
  ],
];
function Testimonials() {
  const track = useRef<HTMLDivElement>(null),
    start = useRef<any>(null),
    [pos, P] = useState(0),
    [count, C] = useState(2);
  useEffect(() => {
    const t = track.current;
    function update() {
      const d = t.children[1].getBoundingClientRect().left - t.children[0].getBoundingClientRect().left;
      P(Math.round(t.scrollLeft / d));
      C(1 + Math.round((t.scrollWidth - t.clientWidth) / d));
    }
    update();
    const o = new ResizeObserver(update);
    o.observe(t);
    t.addEventListener('scroll', update);
    return () => {
      o.disconnect();
      t.removeEventListener('scroll', update);
    };
  }, []);
  const slide = (n) => {
    const t = track.current;
    t.scrollTo({
      left: n * ((t.children[0] as HTMLElement).offsetWidth + 20),
      behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'instant' : 'smooth',
    });
  };
  return (
    <section className="wrap section center">
      <h2>Customer stories</h2>
      <p className="note">Illustrative examples with fictional customers</p>
      <div
        className="testimonials"
        ref={track}
        onPointerDown={(e) => {
          if (e.pointerType === 'mouse') {
            start.current = [e.clientX, e.currentTarget.scrollLeft];
            e.currentTarget.setPointerCapture(e.pointerId);
            e.currentTarget.style.scrollSnapType = 'none';
          }
        }}
        onPointerMove={(e) => {
          if (start.current) e.currentTarget.scrollLeft = start.current[1] + start.current[0] - e.clientX;
        }}
        onLostPointerCapture={(e) => {
          if (start.current) {
            start.current = null;
            e.currentTarget.style.scrollSnapType = '';
          }
        }}
      >
        {quotes.map(([q, n, t], i) => (
          <article className="card quote" key={n}>
            <Quote />
            <p>{q}</p>
            <div className="row">
              <Avatar n={i} />
              <div>
                {n}
                <small>{t}</small>
              </div>
            </div>
          </article>
        ))}
      </div>
      <div className="row controls">
        <button
          className="circle"
          aria-label="Previous story"
          disabled={pos === 0}
          onClick={() => slide(pos - 1)}
        >
          <ChevronLeft />
        </button>
        {Array.from({ length: count }, (_, i) => (
          <button
            key={i}
            aria-label={'Slide ' + (i + 1)}
            onClick={() => slide(i)}
            className={'dot ' + (pos === i ? 'on' : '')}
          />
        ))}
        <button
          className="circle"
          aria-label="Next story"
          disabled={pos >= count - 1}
          onClick={() => slide(pos + 1)}
        >
          <ChevronRight />
        </button>
      </div>
    </section>
  );
}
const steps = [
  [
    'Choose a product',
    'Pick a loan, a credit card or a type of insurance to see the details that matter for that product.',
    'Explore loans',
    '/loans',
  ],
  [
    'Narrow your options',
    'Filter by issuer, fee or spending category and see which cards match your everyday purchases.',
    'Browse cards',
    '/credit-cards',
  ],
  [
    'Compare the details',
    'Set two plans side by side to spot differences in cover, exclusions and annual premium.',
    'Explore cover',
    '/insurance',
  ],
  [
    'Save your shortlist',
    'Bookmark the options you like. Revisit them in the demo account or try an expert enquiry.',
    'Talk to an expert',
    '/contact',
  ],
];
function Steps() {
  const [active, A] = useState(0),
    ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const ctx = gsap.matchMedia();
    ctx.add('(min-width: 900px) and (prefers-reduced-motion: no-preference)', () => {
      const el = ref.current;
      const t = ScrollTrigger.create({
        trigger: el,
        start: 'top 58%',
        end: 'bottom 60%',
        onUpdate: (s) => A(Math.min(3, Math.floor(s.progress * 4))),
      });
      return () => t.kill();
    });
    return () => ctx.revert();
  }, []);
  return (
    <section ref={ref} className="wrap section steps">
      <div className="stepsContent">
        <h2>
          From first look to
          <br />
          your shortlist.
        </h2>
        {steps.map(([q, a, cta, url], i) => (
          <div className={'step ' + (i === active ? 'on' : '')} key={q}>
            <button aria-expanded={active === i} onClick={() => A(i)}>
              {q}
              <ChevronDownIcon />
            </button>
            <div className="answer">
              <div>
                <p>{a}</p>
                <Link className="textBtn" to={url}>
                  {cta}
                  <ArrowUpRight />
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="deviceTile">
        <div className="standalone">
          <i />
          <div key={active} className="transitionScreen">
            <Screen variant={active + 1} />
          </div>
        </div>
      </div>
    </section>
  );
}
function ChevronDownIcon() {
  return <ChevronRight className="toggleIcon" />;
}
function Why() {
  return (
    <section className="wrap section split why">
      <Reveal className="deviceTile" side={-1}>
        <div className="standalone">
          <i />
          <Screen variant={1} />
        </div>
      </Reveal>
      <Reveal className="whyText" side={1}>
        <h2>
          Everything you need
          <br />
          to compare.
        </h2>
        <p>Start with a goal, then look at the numbers that could change your decision.</p>
        <div className="whyGrid">
          {[Search, Scale, BookmarkCheck, Headset].map((I, i) => (
            <div key={i}>
              <I />
              <h4>{['Simple search', 'Side by side', 'Your shortlist', 'Expert support'][i]}</h4>
              <p>
                {
                  [
                    'Browse by product, provider or benefit.',
                    'Check fees, terms and exclusions together.',
                    'Save your picks as you browse on any screen.',
                    'Preview a callback about a specific question.',
                  ][i]
                }
              </p>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
export function Guides({ single = -1, all = false }) {
  const [choice, select] = useState('All guides');
  return (
    <section className="section wrap">
      <SectionTitle title={single >= 0 ? 'Related reading' : all ? 'Browse by topic' : 'Money guides'}>
        {!all && (
          <Link className="btn line" to="/blog">
            All guides
          </Link>
        )}
      </SectionTitle>
      {all && (
        <div className="pills">
          {['All guides', ...stories.map((s) => s[0])].map((c) => (
            <button className={'btn ' + (choice === c ? 'dark' : 'soft')} onClick={() => select(c)} key={c}>
              {c}
            </button>
          ))}
        </div>
      )}
      <div className="grid guides">
        {stories
          .map((s, i) =>
            i !== single && (choice === 'All guides' || s[0] === choice) ? (
              <Reveal key={i}>
                <Link to={articles[i]} className="guide">
                  <Art n={s[7]} />
                  <small>{s[0]} · 1 min read</small>
                  <h3>{s[1]}</h3>
                </Link>
              </Reveal>
            ) : null,
          )
          .filter(Boolean)
          .slice(0, all ? 7 : 3)}
      </div>
    </section>
  );
}
export function Reading({ index }) {
  if (index < 0)
    return (
      <>
        <Intro
          title="Money guides"
          desc="Short examples to help you read an offer, plan a payment or understand an insurance benefit."
          photo={3}
          sample={false}
        />
        <Guides all />
      </>
    );
  const s = stories[index];
  return (
    <>
      <Intro title={s[1]} desc={s[2]} parent="/blog" parentLabel="Guides" photo={s[7]} sample={false}>
        <p className="note">Demo editorial team · 10 Dec 2026 · 1 min read</p>
      </Intro>
      <article className="section wrap narrow reading">
        <h3>{s[3]}</h3>
        <p>{s[4]}</p>
        <h3>{s[5]}</h3>
        <p>{s[6]}</p>
        <small>For illustration only. All examples use sample figures.</small>
        <div className="actions">
          <Link to={'/calculators/' + calculators[s[8]]} className="btn dark">
            Try the calculator
          </Link>
        </div>
      </article>
      <Guides single={index} />
    </>
  );
}
export function Home() {
  const [f, F] = useState(0),
    [calc, C] = useState(0),
    cat = [...loanTypes.slice(0, 2), cardGroup, insurance[2]][f];
  return (
    <>
      <Hero />
      <section className="wrap center statement">
        <Reveal>
          <div className="orb" />
          <h2>
            From your first credit card to a home of your own, find the <span>right fit</span> for your next
            step.
          </h2>
        </Reveal>
      </section>
      <section id="explore" className="wrap section">
        <SectionTitle title="What are you looking for?" />
        <Categories />
      </section>
      <Why />
      <section className="wash">
        <div className="wrap section">
          <div className="center">
            <h2>Compare your options</h2>
            <p className="note">Sample offers · Fictional products and terms</p>
          </div>
          <div className="pills centered">
            {['Personal loans', 'Home loans', 'Credit cards', 'Health insurance'].map((t, i) => (
              <button className={'btn ' + (i === f ? 'dark' : 'white')} key={t} onClick={() => F(i)}>
                {t}
              </button>
            ))}
          </div>
          <div key={f} className="featuredList">
            <Cards items={list(cat).slice(0, 3)} selected={2} />
          </div>
          <div className="center">
            <Link className="textBtn" to={'/' + cat}>
              View all {names[cat].toLowerCase()}
              <ChevronRight />
            </Link>
          </div>
        </div>
      </section>
      <Steps />
      <section className="wrap section">
        <SectionTitle
          title="Plan your payments"
          desc="See how your loan amount and term affect each instalment."
        >
          <Link to="/calculators" className="btn line">
            All calculators
          </Link>
        </SectionTitle>
        <div className="pills">
          {['Personal loan', 'Home loan', 'Car loan'].map((t, i) => (
            <button key={t} className={'btn ' + (calc === i ? 'dark' : 'soft')} onClick={() => C(i)}>
              {t}
            </button>
          ))}
        </div>
        <Calc key={calc} id={calc} />
      </section>
      <Banks />
      <Testimonials />
      <Guides />
      <FAQ items={faq.slice(0, 5)} />
      <Hero end />
    </>
  );
}
export function Company({ page }) {
  if (page === 'faq')
    return (
      <>
        <Intro
          title="How can we help?"
          desc="Answers about products, comparisons and your sample account."
          sample={false}
        />
        <FAQ items={faq} />
        <div className="center section">
          <Link className="btn dark" to="/contact">
            Contact us
          </Link>
        </div>
      </>
    );
  if (page === 'about')
    return (
      <>
        <Intro
          title="About Vicky Singh"
          desc="A financial marketplace concept that brings loans, credit cards and insurance together, with clear comparisons and room to explore."
          photo={0}
          sample={false}
        />
        <Why />
        <Steps />
        <section className="wrap section">
          <Categories />
        </section>
      </>
    );
  const [title, sections] = (
    {
      'privacy-policy': [
        'Privacy policy',
        [
          [
            'What stays in this session',
            'The demo keeps selected products, comparison history and sample profile choices in temporary memory. Refreshing the page clears those changes.',
          ],
          [
            'Forms and contact details',
            'Use invented information only. Contact and newsletter fields are cleared on completion and are never sent to a provider. There is no document upload or credit check.',
          ],
          [
            'Site access',
            'The hosting service handles access to this private preview. The marketplace itself uses no advertising trackers, banking connections or production sign-in.',
          ],
        ],
      ],
      'terms-and-conditions': [
        'Terms of use',
        [
          [
            'Preview access',
            'Use this demonstration to review a proposed customer experience. All accounts, application stages and support interactions are simulations.',
          ],
          [
            'Sample information',
            'Product terms, benefits, estimates, reviews and provider relationships are illustrative. No transaction or binding agreement is created.',
          ],
          [
            'Responsible use',
            'Please use sample details only and avoid entering confidential or identifying information.',
          ],
        ],
      ],
      disclaimer: [
        'Disclaimer',
        [
          [
            'Illustrative products',
            'Vicky Singh Financial Services is presented here as a marketplace concept. No brokerage, lender approval or insurer partnership is claimed. Bank names are sample browsing labels.',
          ],
          [
            'Calculator limits',
            'Results use the assumptions shown and exclude unlisted fees, taxes and individual underwriting. They are neither quotes nor personalised financial advice.',
          ],
          [
            'No applications',
            'This preview cannot issue a policy, open an account, arrange credit, accept payments or generate a real callback.',
          ],
        ],
      ],
    } as any
  )[page];
  return (
    <>
      <Intro title={title} desc="Vicky Singh Financial Services · Website demonstration" sample={false} />
      <section className="wrap section narrow reading">
        {sections.map(([q, a]) => (
          <div key={q}>
            <h3>{q}</h3>
            <p>{a}</p>
          </div>
        ))}
        <Link to="/contact" className="textBtn">
          Contact us
        </Link>
      </section>
    </>
  );
}
