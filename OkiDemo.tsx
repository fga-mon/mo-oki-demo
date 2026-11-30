import { useEffect, useRef, useState, type ReactNode } from 'react';
import { PhoneFrame } from './PhoneFrame';
import './app.css';
import './oki.css';
import './pekao.css';

/* ------------------------------------------------------------------ */
/* Anna's numbers — read from her accounts (illustrative, PLN)         */
/* ------------------------------------------------------------------ */
const ANNA = {
  name: 'Anna',
  bonus: 12000,
  balance: 80000,
  buffer: 27000,
  income: 12800,
  fixed: 5100,
  consumption: 3700,
  external: 1500,
  leftover: [2100, 2600, 2300, 2900, 2500, 14500], // Jul–Dec, Dec incl. bonus
};
const ABOVE = ANNA.balance - ANNA.buffer; // 53,000
const SPARE = ANNA.income - ANNA.fixed - ANNA.consumption - ANNA.external; // 2,500
const OKI_LIMIT = 100000;
const RETURN = 0.06;
const BELKA = 0.19;

const LOGO = 'data:image/png;base64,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';
const pln = (n: number) => `PLN ${Math.round(n).toLocaleString('en-US')}`;

type Stage =
  | 'lock'
  | 'pulse'
  | 'understand'
  | 'oki'
  | 'explain'
  | 'adjust'
  | 'q1'
  | 'q2'
  | 'q3'
  | 'offer'
  | 'done'
  | 'advisor';

/* ------------------------------------------------------------------ */
type Turn = { id: number; who: 'me' | 'mo'; text?: ReactNode; card?: ReactNode; stage?: Stage };

export default function OkiDemo() {
  const [stage, setStage] = useState<Stage>('lock');
  const [turns, setTurns] = useState<Turn[]>([]);
  const [thinking, setThinking] = useState(false);
  const [lump, setLump] = useState(ABOVE);
  const [monthly, setMonthly] = useState(2000);
  const [answers, setAnswers] = useState<string[]>([]);
  const idRef = useRef(0);
  const endRef = useRef<HTMLDivElement>(null);
  const lastRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (thinking) endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
    else lastRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [turns, thinking]);

  function push(t: Omit<Turn, 'id'>) {
    setTurns((p) => [...p, { ...t, id: ++idRef.current }]);
  }

  type Snap = { stage: Stage; turns: Turn[]; answers: string[]; lump: number; monthly: number };
  const undo = useRef<Snap[]>([]);
  const redo = useRef<Snap[]>([]);
  const snap = (): Snap => ({ stage, turns, answers, lump, monthly });
  function restore(x: Snap) {
    setStage(x.stage);
    setTurns(x.turns);
    setAnswers(x.answers);
    setLump(x.lump);
    setMonthly(x.monthly);
  }
  /** Every step the customer takes is undoable with the arrow keys. */
  function record() {
    undo.current.push(snap());
    redo.current = [];
  }

  function customer(text: string, next: () => void) {
    record();
    push({ who: 'me', text });
    setThinking(true);
    setTimeout(() => {
      setThinking(false);
      next();
    }, 900);
  }

  function go(s: Stage) {
    setStage(s);
    push({ who: 'mo', stage: s });
  }

  function restart() {
    undo.current = [];
    redo.current = [];
    setTurns([]);
    setStage('lock');
    setLump(ABOVE);
    setMonthly(2000);
    setAnswers([]);
  }

  function openFromNotification() {
    record();
    setThinking(true);
    setStage('pulse');
    setTimeout(() => {
      setThinking(false);
      push({ who: 'mo', stage: 'pulse' });
    }, 700);
  }

  /* ---- Keyboard: → / Space / Enter forward, ← back ---- */
  function answer(label: string, next: Stage) {
    setAnswers((a) => [...a, label]);
    customer(label, () => go(next));
  }
  function forward() {
    if (thinking) return;
    const r = redo.current.pop();
    if (r) {
      undo.current.push(snap());
      restore(r);
      return;
    }
    switch (stage) {
      case 'lock': return openFromNotification();
      case 'pulse': return customer('Show me what I could do', () => go('understand'));
      case 'understand': return customer('Is there a way to avoid that tax?', () => go('oki'));
      case 'oki': return customer('That sounds interesting, what would it mean for me?', () => go('explain'));
      case 'explain': return customer('Set up my OKI', () => go('adjust'));
      case 'adjust': return customer('Continue', () => go('q1'));
      case 'q1': return answer('3 to 10 years', 'q2');
      case 'q2': return answer('Wait it out', 'q3');
      case 'q3': return answer('Yes, for more than a year', 'offer');
      case 'offer': return customer('Open and invest', () => go('done'));
    }
  }
  function back() {
    if (thinking) return;
    const u = undo.current.pop();
    if (!u) return;
    redo.current.push(snap());
    restore(u);
  }
  const keys = useRef({ forward, back });
  keys.current = { forward, back };
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.repeat) return;
      if (['ArrowRight', 'ArrowDown', 'PageDown', ' ', 'Enter'].includes(e.key)) {
        e.preventDefault();
        keys.current.forward();
      } else if (['ArrowLeft', 'ArrowUp', 'PageUp', 'Backspace'].includes(e.key)) {
        e.preventDefault();
        keys.current.back();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const live = turns.filter((t) => t.who === 'mo').at(-1)?.id;
  const yearly = Math.min(OKI_LIMIT, lump + monthly * 12) * RETURN * BELKA;
  const full = OKI_LIMIT * RETURN * BELKA;

  function advisor() {
    customer('Talk to an advisor', () => go('advisor'));
  }

  function render(t: Turn): ReactNode {
    const stale = t.id !== live;
    switch (t.stage) {
      case 'pulse':
        return (
          <>
            <div className="bubble-advisor">
              Your bonus just landed: <b>{pln(ANNA.bonus)}</b>. Before it disappears into everyday
              spending, here is where you stand.
            </div>
            <div className="card">
              <h2>{pln(ABOVE)} is sitting above your buffer.</h2>
              <p className="lede">
                Your buffer stays untouched: <span className="marker">three months of costs</span>,
                kept for anything unexpected.
              </p>
              <dl className="terms">
                <div className="terms-row"><dt>Salary account</dt><dd>{pln(ANNA.balance)}</dd></div>
                <div className="terms-row"><dt>Buffer, 3 months of costs</dt><dd>−{pln(ANNA.buffer)}</dd></div>
                <div className="terms-row emphasis"><dt>Above your buffer</dt><dd>{pln(ABOVE)}</dd></div>
              </dl>
              <div className="ok-chart">
                <p className="ok-chart-t">Left over each month</p>
                <div className="ok-bars">
                  {ANNA.leftover.map((v, i) => (
                    <span key={i} className={i === 5 ? 'hi' : ''} style={{ height: `${Math.max(8, (v / 14500) * 100)}%` }} />
                  ))}
                </div>
                <div className="ok-months">
                  {['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].map((m) => <span key={m}>{m}</span>)}
                </div>
              </div>
            </div>
            {!stale && (
              <div className="suggestions">
                <button className="suggestion" onClick={() => customer('Show me what I could do', () => go('understand'))}>
                  <span className="arrow">→</span>Show me what I could do
                </button>
                <button className="suggestion" onClick={() => customer('Not now', () => push({ who: 'mo', text: 'No problem. I will remind you before OKI opens on 1 January.' }))}>
                  <span className="arrow">→</span>Not now
                </button>
              </div>
            )}
          </>
        );
      case 'understand':
        return (
          <>
            <div className="bubble-advisor">
              You already invest <b>{pln(ANNA.external)} a month</b> on another platform, and pay 19%
              tax on what it earns.
            </div>
            <div className="card">
              <h2>Your month, read from your accounts.</h2>
              <dl className="terms">
                <div className="terms-row"><dt>Income after tax</dt><dd>{pln(ANNA.income)}</dd></div>
                <div className="terms-row"><dt>Fixed costs</dt><dd>−{pln(ANNA.fixed)}</dd></div>
                <div className="terms-row"><dt>Everyday spending</dt><dd>−{pln(ANNA.consumption)}</dd></div>
                <div className="terms-row"><dt>Investing elsewhere</dt><dd>−{pln(ANNA.external)}</dd></div>
                <div className="terms-row emphasis"><dt>Still left each month</dt><dd>{pln(SPARE)}</dd></div>
              </dl>
              <ul className="assumptions">
                <li>Room for {pln(2000)} more a month, and still {pln(SPARE - 2000)} to spare.</li>
                <li>Categorised from 13 months of transactions.</li>
              </ul>
            </div>
            {!stale && (
              <div className="suggestions">
                <button className="suggestion" onClick={() => customer('Is there a way to avoid that tax?', () => go('oki'))}>
                  <span className="arrow">→</span>Is there a way to avoid that tax?
                </button>
                <button className="suggestion" onClick={advisor}><span className="arrow">→</span>Talk to an advisor</button>
              </div>
            )}
          </>
        );
      case 'oki':
        return (
          <>
            <div className="bubble-advisor">
              Yes. From 1&nbsp;January there is a new account for exactly this. Here it is in short.
            </div>
            <div className="card">
              <h2>OKI, in 30 seconds.</h2>
              <dl className="terms oki-facts">
                <div className="terms-row"><dt>New from 1 January</dt><dd>A personal investment account created by Polish law.</dd></div>
                <div className="terms-row"><dt>No Belka tax</dt><dd>Gains on up to {pln(OKI_LIMIT)} are free of the 19% tax.</dd></div>
                <div className="terms-row"><dt>Open it with us</dt><dd>In the app, in a few minutes.</dd></div>
              </dl>
              <ul className="assumptions">
                <li>Existing investments cannot be moved into OKI. New money can.</li>
              </ul>
            </div>
            {!stale && (
              <div className="suggestions">
                <button className="suggestion" onClick={() => customer('That sounds interesting, what would it mean for me?', () => go('explain'))}>
                  <span className="arrow">→</span>That sounds interesting, what would it mean for me?
                </button>
                <button className="suggestion" onClick={advisor}><span className="arrow">→</span>Talk to an advisor</button>
              </div>
            )}
          </>
        );
      case 'explain':
        return (
          <>
            <div className="bubble-advisor">
              Here is what OKI would mean for you, using your own numbers.
            </div>
            <div className="card">
              <h2>Move your surplus, keep your buffer.</h2>
              <dl className="terms">
                <div className="terms-row"><dt>Put in now, from above your buffer</dt><dd>{pln(ABOVE)}</dd></div>
                <div className="terms-row"><dt>Add every payday</dt><dd>{pln(2000)}</dd></div>
                <div className="terms-row"><dt>In your OKI after one year</dt><dd>{pln(ABOVE + 2000 * 12)}</dd></div>
                <div className="terms-row emphasis"><dt>Tax you keep each year</dt><dd>≈ {pln((ABOVE + 2000 * 12) * RETURN * BELKA)}</dd></div>
              </dl>
              <ul className="assumptions">
                <li>Your buffer of three months' costs stays untouched.</li>
                <li>Once OKI is full, you keep about {pln(full)} a year.</li>
                <li>Your {pln(ANNA.external)} a month elsewhere is still taxed. We can look at that later.</li>
                <li>At 6% a year, for illustration. Returns are not guaranteed.</li>
              </ul>
            </div>
            {!stale && (
              <div className="suggestions">
                <button className="suggestion" onClick={() => customer('Set up my OKI', () => go('adjust'))}>
                  <span className="arrow">→</span>Set up my OKI
                </button>
                <button className="suggestion" onClick={advisor}><span className="arrow">→</span>Talk to an advisor</button>
              </div>
            )}
          </>
        );
      case 'adjust':
        return (
          <div className="card">
            <h2>Your OKI, your numbers.</h2>
            <p className="lede">Choose what moves now, and what moves every payday.</p>
            <Pills label="Move now" value={lump} set={setLump} disabled={stale} options={[[0, 'Nothing'], [30000, pln(30000)], [ABOVE, pln(ABOVE)]]} />
            <Pills label="Every payday" value={monthly} set={setMonthly} disabled={stale} options={[[1500, pln(1500)], [2000, pln(2000)], [2500, pln(2500)]]} />
            {monthly > SPARE - 500 && <p className="ok-warn">This leaves {pln(SPARE - monthly)} spare each month.</p>}
            <div className="adj-preview">
              <div className="adj-preview-text">
                <span className="adj-preview-label">Belka tax saved per year</span>
                <span className="adj-preview-sub">At 6% a year · {pln(full)} once OKI is full</span>
              </div>
              <span className="adj-preview-value">≈ {pln(yearly)}</span>
            </div>
            {!stale && (
              <div className="actions">
                <button className="btn btn-primary" onClick={() => customer('Continue', () => go('q1'))}>Continue</button>
                <button className="btn btn-secondary" onClick={advisor}>Talk to an advisor</button>
              </div>
            )}
          </div>
        );
      case 'q1':
      case 'q2':
      case 'q3': {
        const q = QUESTIONS[t.stage];
        return (
          <>
            {t.stage === 'q1' && <div className="bubble-advisor">Three quick questions, so the investment fits you.</div>}
            <div className="card">
              <p className="ok-step">Suitability · {t.stage.slice(1)} of 3</p>
              <h2 className="question-headline">{q.h}</h2>
              {q.body && <p className="lede">{q.body}</p>}
              <div className="choices">
                {q.o.map(([label, detail]) => (
                  <button key={label} className="choice" disabled={stale} onClick={() => answer(label, q.next)}>
                    <span className="choice-label">{label}</span>
                    {detail && <span className="choice-detail">{detail}</span>}
                  </button>
                ))}
              </div>
            </div>
          </>
        );
      }
      case 'offer':
        return (
          <>
            <div className="bubble-advisor">That gives you a <b>balanced</b> profile. Here is your OKI, ready to open.</div>
            <div className="card">
              <h2>Your OKI, ready to open.</h2>
              <p className="lede">
                Tax-free from 2 January, and about <span className="marker">{pln(yearly)} a year</span> kept from Belka tax.
              </p>
              <dl className="terms">
                <div className="terms-row"><dt>Account</dt><dd>OKI, tax-free</dd></div>
                <div className="terms-row"><dt>Moves on 2 January</dt><dd>{pln(lump)}</dd></div>
                <div className="terms-row"><dt>Every payday</dt><dd>{pln(monthly)}</dd></div>
                <div className="terms-row"><dt>Portfolio</dt><dd>Balanced</dd></div>
                <div className="terms-row emphasis"><dt>Tax saved per year</dt><dd>≈ {pln(yearly)}</dd></div>
              </dl>
              <ul className="assumptions">
                <li>6% a year is an example, not a promise. Investments can fall in value.</li>
                <li>Key information document and fees attached before you sign.</li>
              </ul>
              <p className="binding">Suitability checked today · {answers.length} answers saved</p>
              {!stale && (
                <div className="actions">
                  <button className="btn btn-primary" onClick={() => customer('Open and invest', () => go('done'))}>Open and invest</button>
                  <button className="btn btn-secondary" onClick={advisor}>Talk to an advisor</button>
                </div>
              )}
            </div>
          </>
        );
      case 'done':
        return (
          <>
            <div className="card ok-done">
              <p className="ok-check">✓</p>
              <h2>Done. Your OKI is open.</h2>
              <ul className="ok-list">
                <li>OKI account opened in your name</li>
                <li>{pln(lump)} invested from 2 January</li>
                <li>{pln(monthly)} moves every payday</li>
                <li>Confirmation and documents in your inbox</li>
              </ul>
            </div>
            {!stale && (
              <div className="suggestions">
                <button className="suggestion" onClick={advisor}><span className="arrow">→</span>Talk to an advisor</button>
                <button className="suggestion" onClick={restart}><span className="arrow">→</span>Start the demo again</button>
              </div>
            )}
          </>
        );
      case 'advisor':
        return (
          <>
            <div className="bubble-advisor">
              Booked. <b>Marta</b>, your investment advisor, calls you tomorrow at 10:00. She sees
              exactly what you have seen here, so you will not have to start over.
            </div>
            {!stale && (
              <div className="suggestions">
                <button className="suggestion" onClick={restart}><span className="arrow">→</span>Start the demo again</button>
              </div>
            )}
          </>
        );
      default:
        return t.text ? <div className="bubble-advisor">{t.text}</div> : null;
    }
  }

  const lastId = turns.at(-1)?.id;
  const scale = useFitScale();

  return (
    <div className="ok-wrap pk-wrap" style={{ zoom: scale }}>
      <PhoneFrame>
        {stage === 'lock' ? (
          <div className="ok-lock">
            <p className="ok-lock-date">Tuesday 15 December</p>
            <p className="ok-lock-time">9:41</p>
            <button className="ok-notif" onClick={openFromNotification}>
              <span className="ok-notif-app"><i className="pk-appicon"><img src={LOGO} alt="" /></i>BANK PEKAO<em>now</em></span>
              <span className="ok-notif-t">Your bonus just landed</span>
              <span className="ok-notif-b">A new tax-free investment account opens on 1&nbsp;January. See what it could mean for you.</span>
            </button>
            <p className="ok-lock-hint">Tap the notification</p>
          </div>
        ) : (
          <>
            <header className="pk-top">
              <span className="pk-back" aria-hidden>←</span>
              <span className="pk-brand"><img className="pk-logo" src={LOGO} alt="" /><i />Bank Pekao</span>
            </header>
            <div className="pk-agent">
              <span className="pk-avatar" aria-hidden><img src={LOGO} alt="" /></span>
              <span className="pk-agent-t"><b>Konsultant</b><span>Bank Pekao S.A. · AI assistant</span></span>
              <span className="pk-read">Accounts read 07:14</span>
            </div>
            <div className="transcript">
              {turns.map((t) =>
                t.who === 'me' ? (
                  <div className="bubble-customer" key={t.id} ref={t.id === lastId ? lastRef : undefined}>{t.text}</div>
                ) : (
                  <div className="pk-mo" key={t.id} ref={t.id === lastId ? lastRef : undefined}>
                    <div className="pk-mo-av"><img src={LOGO} alt="" /><span>{`9:${String(42 + Math.min(17, Math.floor(t.id / 2))).padStart(2, '0')}`}</span></div>
                    <div className="turn">{render(t)}</div>
                  </div>
                ),
              )}
              {thinking && <div className="thinking"><i /><i /><i /></div>}
              <div ref={endRef} />
            </div>
            <form className="composer pk-composer" onSubmit={(e) => e.preventDefault()}>
              <span className="pk-clip" aria-hidden>
                <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="m20 11.5-7.8 7.8a5 5 0 0 1-7.1-7.1l8.5-8.5a3.3 3.3 0 0 1 4.7 4.7l-8.5 8.5a1.7 1.7 0 0 1-2.4-2.4l7.8-7.8" /></svg>
              </span>
              <div className="pk-field">
                <input placeholder="Type your message here" aria-label="Message" disabled />
                <button className="pk-send" type="submit" disabled aria-label="Send">
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"><path d="M4 4l17 8-17 8 3-8-3-8Z" /><path d="M7 12h6" /></svg>
                </button>
              </div>
            </form>
          </>
        )}
      </PhoneFrame>
      <p className="pk-caption">Concept prototype by Monthio · Illustrative data</p>
    </div>
  );
}

function Pills({ label, value, set, options, disabled }: {
  label: string; value: number; set: (v: number) => void; options: [number, string][]; disabled: boolean;
}) {
  return (
    <div className="adj-field">
      <div className="adj-head"><span className="adj-label">{label}</span></div>
      <div className="adj-pills">
        {options.map(([v, l]) => (
          <button key={v} type="button" className={`adj-pill ${v === value ? 'on' : ''}`} disabled={disabled} onClick={() => set(v)}>{l}</button>
        ))}
      </div>
    </div>
  );
}

const QUESTIONS: Record<'q1' | 'q2' | 'q3', { h: string; body?: string; o: [string, string?][]; next: Stage }> = {
  q1: {
    h: 'How long can this money stay invested?',
    o: [['Less than 3 years'], ['3 to 10 years', 'Most people choose this'], ['More than 10 years']],
    next: 'q2',
  },
  q2: {
    h: 'If it fell 15% in a month, what would you do?',
    o: [['Sell, to stop the loss'], ['Wait it out'], ['Invest a little more']],
    next: 'q3',
  },
  q3: {
    h: 'You invest every month already. Is that right?',
    body: 'We can see PLN 1,500 going to an investment platform each month.',
    o: [['Yes, for more than a year'], ['Yes, I started recently'], ['No, that is something else']],
    next: 'offer',
  },
};

/**
 * Shrinks the phone to fit the window (laptops, projectors, small screens),
 * never enlarges it. The frame is 422x894 px; #root adds 24px padding each side.
 */
function useFitScale() {
  const calc = () => Math.min(1, (window.innerHeight - 48) / 930, (window.innerWidth - 48) / 422);
  const [s, setS] = useState(calc);
  useEffect(() => {
    const on = () => setS(calc());
    window.addEventListener('resize', on);
    return () => window.removeEventListener('resize', on);
  }, []);
  return s;
}
