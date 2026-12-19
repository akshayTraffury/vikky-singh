import { useState } from 'react';
import { Calculator, ChevronRight, RotateCcw } from 'lucide-react';
import { motion } from 'framer-motion';
import { calculatorLabels, calculators, cash, emi, groups } from './data';
import { Intro, Link, SectionTitle, Choice, app } from './ui';
import { fields, notes, compute } from './formulas';
export function Calc({ id = 0 }) {
  const [v, set] = useState(() => fields[id].map((f) => f[1]));
  const [label, value, first, val1, second, val2, frac] = compute(id, v);
  const change = (i, x) => {
    let n = [...v];
    n[i] = x;
    if ((id === 1 || id === 2) && i <= 2) {
      if (i === 2) n[1] = n[0] - n[2];
      else {
        n[1] = Math.min(n[1], n[0] - fields[id][2][2]);
        n[2] = n[0] - n[1];
      }
    }
    set(n);
  };
  const caption = [
    'Principal',
    'Principal',
    'Principal',
    'EMI room',
    'Principal',
    'Term used',
    'Covered',
    'Covered',
    'Base cost',
    'Base cost',
    'Return',
    'Cap used',
    'Fee share',
  ][id];
  return (
    <div className="calc panel">
      <div className="sliders">
        <div className="spread">
          <h3>{calculatorLabels[id]}</h3>
          <button
            className="circle white"
            aria-label="Reset calculator"
            onClick={() => set(fields[id].map((f) => f[1]))}
          >
            <RotateCcw />
          </button>
        </div>
        {fields[id].map(([name, def, min, max, step, unit], i) => {
          if ((id === 1 || id === 2) && (i === 1 || i === 2)) max = v[0] - (i === 1 ? fields[id][2][2] : 0);
          const num = unit
            ? v[i] + (unit === 'yr' ? ' ' + (v[i] === 1 ? 'year' : 'years') : unit)
            : step < 1
              ? '₹' + v[i].toFixed(2)
              : cash(v[i]);
          return (
            <label key={i}>
              <span className="spread">
                {name}
                <b>{num}</b>
              </span>
              <input
                aria-label={name}
                aria-valuetext={num}
                type="range"
                value={v[i]}
                min={min}
                max={max}
                step={step}
                onChange={(e) => change(i, +e.target.value)}
                style={{ '--fill': ((v[i] - min) / (max - min)) * 100 + '%' } as any}
              />
            </label>
          );
        })}
      </div>
      <div className="output">
        <p>{label}</p>
        <motion.div
          key={value}
          initial={{ opacity: 0.86, y: 1 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.18 }}
          className="total"
          aria-live="polite"
        >
          {value}
        </motion.div>
        <div className="chart">
          <svg viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="43" fill="none" stroke="#ffbf94" strokeWidth="10" />
            <motion.circle
              initial={false}
              animate={{ pathLength: frac }}
              transition={{ duration: 0.4 }}
              cx="50"
              cy="50"
              r="43"
              stroke="#486cd2"
              strokeWidth="10"
              fill="none"
            />
          </svg>
          <div>
            <b>{Math.round(frac * 100)}%</b>
            <small>{caption}</small>
          </div>
        </div>
        <div className="facts">
          <div className="spread">
            <span>{first}</span>
            <b>{val1}</b>
          </div>
          <div className="spread">
            <span>{second}</span>
            <b>{val2}</b>
          </div>
          {id < 3 && (
            <div className="spread">
              <span>Total repayment</span>
              <b>{cash(emi(...(v.slice(-3) as [number, number, number])) * v.at(-1) * 12)}</b>
            </div>
          )}
        </div>
      </div>
      <small className="calcNote">Sample estimate only. {notes[id]}</small>
    </div>
  );
}
export function Tools({ id = -1 }) {
  const { go } = app();
  if (id === -1)
    return (
      <>
        <Intro
          photo={3}
          title="Financial calculators"
          desc="Test how a different term, a larger down payment or a card fee changes the numbers."
        />
        <section className="wrap section stack">
          {['Loans', 'Insurance', 'Credit cards'].map((title, i) => (
            <div key={i} className="toolGroup">
              <SectionTitle title={title} />
              <div className="grid">
                {calculators.map(
                  (c, j) =>
                    (j < 6 ? 0 : j < 10 ? 1 : 2) === i && (
                      <Link key={c} className="card toolLink" to={'/calculators/' + c}>
                        <Calculator />
                        {calculatorLabels[j]}
                        <ChevronRight />
                      </Link>
                    ),
                )}
              </div>
            </div>
          ))}
        </section>
      </>
    );
  return (
    <>
      <Intro
        title={calculatorLabels[id] + (id === 3 || (id >= 6 && id < 10) ? ' estimator' : ' calculator')}
        desc="Move the sliders to explore a sample scenario. These figures are illustrative and do not represent a quote or approval."
        parent="/calculators"
        parentLabel="Calculators"
        sample={false}
      />
      <section className="wrap section narrowCalc">
        <div className="spread resultline">
          <Choice
            label="Calculator"
            items={calculatorLabels.map((n, j) => [j, n])}
            value={id}
            set={(x) => go('/calculators/' + calculators[x])}
          />
        </div>
        <Calc key={id} id={id} />
        <div className="actions">
          <Link to={'/' + groups[[0, 1, 2, 0, 0, 0, 6, 7, 4, 5, 3, 3, 3][id]]} className="btn dark">
            Explore related products
          </Link>
          <Link to="/calculators" className="btn line">
            All calculators
          </Link>
        </div>
      </section>
    </>
  );
}
