import { useEffect, useRef, useState, type ReactNode, type MouseEvent } from 'react';
import { AnimatePresence, MotionConfig, motion, useReducedMotion, useInView, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { ArrowUpRight, Menu, Moon, Sun, X, House, Layers, FlaskConical, UserRound, Mail, Github, Linkedin, MapPin, Clock3, Copy, Check, Eye, ArrowDown, Atom, Braces, CodeXml, Database, Sparkles, GitBranch, Wind, Server, Cloud, Film, type LucideIcon } from 'lucide-react';
import { LINKS, PROFILE } from './data/portfolio';
import { Cursor, Ticker } from './effects';
import mcD from './assets/mc-desktop.jpg';
import mcP from './assets/mc-phone.jpg';
import lbD from './assets/lb-desktop.jpg';
import lbP from './assets/lb-phone.jpg';
import khD from './assets/kh-desktop.jpg';
import khP from './assets/kh-phone.jpg';
import mcLogo from './assets/mc-logo.png';
import lbLogo from './assets/lb-logo.jpg';

const VISUAL = {
  mindcare: { d: mcD, p: mcP, logo: mcLogo, name: 'MindCare AI' },
  letterboxd: { d: lbD, p: lbP, logo: lbLogo, name: 'LetterBoxd Plus' },
  khatwa: { d: khD, p: khP, logo: '', name: 'Khatwa guest preview, with sample data' },
};
const ICONS: Record<string, LucideIcon> = { HTML: CodeXml, CSS: Braces, JavaScript: Braces, TypeScript: CodeXml, React: Atom, 'Tailwind CSS': Wind, Supabase: Database, Postgres: Database, 'Gemini API': Sparkles, Gemini: Sparkles, Git: GitBranch, 'Edge Functions': Server, TMDB: Film, 'Cloudflare Worker': Cloud };
const Tags = ({ list }: { list: string }) => (
  <ul className="tags">{list.split(', ').map((t, i) => { const I = ICONS[t] ?? CodeXml; return (
    <motion.li key={t} translate="no" initial={{ y: 24, rotate: 8, opacity: 0 }} whileInView={{ y: 0, rotate: 0, opacity: 1 }} viewport={{ once: true }} transition={{ type: 'spring', delay: i * 0.07 }}><I size={16} aria-hidden />{t}</motion.li>); })}</ul>
);

/* Live time in Casablanca; each digit rolls when it changes */
const clockFormat = new Intl.DateTimeFormat('en-GB', { timeZone: 'Africa/Casablanca', hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23' });
function Clock() {
  const [time, setTime] = useState(() => clockFormat.format(new Date()));
  useEffect(() => { const t = setInterval(() => setTime(clockFormat.format(new Date())), 250); return () => clearInterval(t); }, []);
  return (
    <div className="clock">
      <span className="place"><MapPin size={16} aria-hidden />Casablanca, Morocco</span>
      <span className="time"><Clock3 size={18} aria-hidden /><span className="sr">Local time {time.slice(0, 5)}</span>
        <span className="digits" aria-hidden>{time.split('').map((c, i) => <span key={i} className={c === ':' ? 'colon' : 'digit'}><motion.span key={c} initial={{ y: '-90%', opacity: 0 }} animate={{ y: 0, opacity: 1 }}>{c}</motion.span></span>)}</span>
      </span>
    </div>
  );
}

function Contact() {
  const [copied, setCopied] = useState('');
  const items: [string, LucideIcon, string, string][] = [
    ['Email', Mail, PROFILE.email && `mailto:${PROFILE.email}`, PROFILE.email],
    ['GitHub', Github, PROFILE.github, 'd4oudd'],
    ['LinkedIn', Linkedin, PROFILE.linkedin, 'View profile'],
  ];
  return (
    <footer id="contact" className="cinema contact">
      <div className="blob b1" aria-hidden /><div className="blob b2" aria-hidden />
      <div className="wrap">
        <h2><Rise text="Have something in mind? Letâ€™s talk." /></h2>
        <ul className="ways">{items.map(([label, I, href, value], i) => (
          <motion.li key={label} initial={{ y: 90, rotateX: -50, opacity: 0 }} whileInView={{ y: 0, rotateX: 0, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: i * 0.12, ease: EASE }}>
            {href ? <a href={href} {...(href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}><I size={34} aria-hidden /><b>{label}</b><span>{value}</span><ArrowUpRight className="go" aria-hidden /></a>
              : <div className="empty"><I size={34} aria-hidden /><b>{label}</b><span>Not added yet</span></div>}
          </motion.li>))}</ul>
        <div className="chips">
          <a className="btn solid" href={PROFILE.email ? `mailto:${PROFILE.email}` : PROFILE.github}>{PROFILE.email ? <Mail size={18} aria-hidden /> : <Github size={18} aria-hidden />}<span>{PROFILE.email ? 'Email me' : 'Find me on GitHub'}</span></a>
          {PROFILE.email && <button className="btn" onClick={() => navigator.clipboard.writeText(PROFILE.email).then(() => setCopied('Email copied'), () => setCopied('Copy failed. Select the address instead.'))}>{copied === 'Email copied' ? <Check size={18} aria-hidden /> : <Copy size={18} aria-hidden />}<span>Copy email</span></button>}
          <span aria-live="polite">{copied}</span>
        </div>
        <div className="sign"><p className="big"><Rise text="Daoud Soulaimane â€” Morocco ðŸ‡²ðŸ‡¦" /></p><Clock /></div>
      </div>
    </footer>
  );
}

const NAV: [string, string, LucideIcon][] = [['top', 'Home', House], ['work', 'Work', Layers], ['lab', 'More projects', FlaskConical], ['about', 'About', UserRound], ['contact', 'Contact', Mail]];
const EASE = [0.16, 1, 0.3, 1] as const;
const LANGS = [
  { code: 'fr', label: 'FranÃ§ais', text: 'Un compagnon Ã  votre Ã©coute, Ã  tout moment' },
  { code: 'en', label: 'English', text: 'A companion who listens, anytime' },
  { code: 'ar', label: 'Ø§Ù„Ø¹Ø±Ø¨ÙŠØ©', text: 'Ø±ÙÙŠÙ‚ ÙŠØµØºÙŠ Ø¥Ù„ÙŠÙƒØŒ ÙÙŠ Ø£ÙŠ ÙˆÙ‚Øª' },
  { code: 'ary-Latn', label: 'Darija', text: 'Sahbek li kaysm3ek, f ay wa9t' },
];
const FILMS = [['Spirited Away', '2001'], ['Parasite', '2019'], ['Arrival', '2016'], ['Paddington 2', '2017'], ['Heat', '1995'], ['AmÃ©lie', '2001']];

const WIDE = '(min-width: 861px) and (min-height: 621px)';
const TICKER = ['HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'React', 'Tailwind CSS', 'Vite', 'Supabase', 'PostgreSQL', 'Supabase Edge Functions', 'Row Level Security', 'Gemini API', 'TMDB API', 'Cloudflare Workers', 'REST APIs', 'API Integration', 'Database Integration', 'Authentication', 'WebGL', 'Creative Coding', 'Progressive Web Apps', 'Git', 'GitHub', 'Frontend Development', 'Responsive Web Design', 'UI/UX Design', 'Interactive Web Development', 'Web Application Development'];
const STACK: [string, string[]][] = [['Interface', ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React', 'Tailwind CSS']], ['Data and AI', ['Supabase', 'Postgres', 'Gemini API']], ['Workflow', ['Git']]];
type Id = 'mindcare' | 'letterboxd';
const PROJECTS: { id: Id; title: string; tone: string; line: string; more: string; tech: string }[] = [
  { id: 'mindcare', title: 'MindCare AI', tone: 'plum', line: 'An AI listening companion for everyday feelings, in four languages.', more: 'I replaced canned keyword replies with Gemini behind a Supabase server function, so the API key stays out of the browser. It is not a therapist or doctor.', tech: 'JavaScript, Edge Functions, Postgres, Gemini' },
  { id: 'letterboxd', title: 'LetterBoxd Plus', tone: 'cinema', line: 'Canâ€™t decide what to watch? Let your own Watchlist choose.', more: 'It reads a public Letterboxd watchlist and picks a film. No account or password needed.', tech: 'HTML, CSS, JavaScript, TMDB, Cloudflare Worker' },
];

const Out = ({ href, children }: { href: string; children: ReactNode }) =>
  href ? <a className="btn" href={href} target="_blank" rel="noreferrer"><span>{children}</span><ArrowUpRight size={18} aria-hidden /></a> : null;

/* Text that rises out of a mask, one piece after another */
function Rise({ text, delay = 0, letters }: { text: string; delay?: number; letters?: boolean }) {
  return (
    <span>
      <span className="sr">{text}</span>
      {text.split(letters ? '' : ' ').map((part, i) => (
        <motion.span key={i} className="mask" aria-hidden initial="hide" whileInView="show" viewport={VIEW}>
          <motion.span variants={{ hide: { y: '110%', rotate: 6 }, show: { y: 0, rotate: 0 } }} transition={{ duration: 0.9, ease: EASE, delay: delay + i * (letters ? 0.045 : 0.07) }}>{part}</motion.span>
          {!letters && ' '}
        </motion.span>
      ))}
    </span>
  );
}

const VIEW = { once: true, margin: '0px 0px -40px 0px' };

/* Words uncovered left to right, as if written. Marked words get a highlighter sweep. */
function Write({ text, marks = [], delay = 0 }: { text: string; marks?: string[]; delay?: number }) {
  if (useReducedMotion()) return <>{text}</>;
  const words = text.split(' ');
  return (
    <motion.span className="write" initial="hide" whileInView="show" viewport={VIEW} transition={{ delayChildren: delay, staggerChildren: Math.min(0.05, 0.9 / words.length) }}>
      <span className="sr">{text}</span>
      {words.map((w, i) => (
        <span key={i} aria-hidden>
          <motion.span className={marks.includes(w.replace(/[.,?â€™â€]+$/, '')) ? 'w mark' : 'w'}
            variants={{ hide: { clipPath: 'inset(-10% 100% -10% 0)', y: 8 }, show: { clipPath: 'inset(-10% -4% -10% 0)', y: 0 } }}
            transition={{ duration: 0.5, ease: EASE }}>{w}</motion.span>{' '}
        </span>
      ))}
    </motion.span>
  );
}

/* The statement inks itself in as the visitor scrolls */
function Ink({ text, marks }: { text: string; marks: string[] }) {
  const ref = useRef<HTMLSpanElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.9', 'end 0.5'] });
  const words = text.split(' ');
  return (
    <span ref={ref}>
      <span className="sr">{text}</span>
      {words.map((w, i) => <Word key={i} p={scrollYProgress} from={i / words.length} to={(i + 1) / words.length} still={!!still} mark={marks.includes(w.replace('.', ''))}>{w}</Word>)}
    </span>
  );
}

function Word({ p, from, to, still, mark, children }: { p: MotionValue<number>; from: number; to: number; still: boolean; mark: boolean; children: string }) {
  const opacity = useTransform(p, [from, to], [0.14, 1]);
  return <><motion.span aria-hidden className={mark ? 'ink blue-word' : 'ink'} style={{ opacity: still ? 1 : opacity }}>{children}</motion.span>{' '}</>;
}

/* A section that widens into place as it arrives */
function useOpening() {
  const ref = useRef<HTMLElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'start 0.35'] });
  const clipPath = useTransform(scrollYProgress, [0, 1], ['inset(0% 7% 0% 7% round 48px)', 'inset(0% 0% 0% 0% round 0px)']);
  return { ref, style: still ? {} : { clipPath } };
}

function Art({ id }: { id: keyof typeof VISUAL }) {
  const v = VISUAL[id];
  return (
    <div className={`mock ${id}`}>
      <i className="orb" aria-hidden /><i className="orb two" aria-hidden />
      <motion.div className="browser" initial={{ x: '-12%', rotate: -5, opacity: 0 }} whileInView={{ x: 0, rotate: 0, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1.1, ease: EASE }}>
        <span aria-hidden><i /><i /><i /></span><img src={v.d} alt={`${v.name} on desktop`} width={1280} height={800} loading="lazy" />
      </motion.div>
      <motion.div className="phone" initial={{ y: '40%', rotate: 14, opacity: 0 }} whileInView={{ y: 0, rotate: 4, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1.1, delay: 0.25, ease: EASE }}>
        <img src={v.p} alt={`${v.name} on a phone`} width={390} height={844} loading="lazy" />
      </motion.div>
    </div>
  );
}

function Demo({ id }: { id: Id }) {
  const [n, setN] = useState(0);
  if (id === 'mindcare') return (
    <div className="demo">
      <div className="chips" role="group" aria-label="Headline language">{LANGS.map((l, i) => <button key={l.code} aria-pressed={i === n} onClick={() => setN(i)}>{l.label}</button>)}</div>
      <motion.p key={n} lang={LANGS[n].code} dir="auto" initial={{ clipPath: 'inset(0 100% 0 0)' }} animate={{ clipPath: 'inset(0 0% 0 0)' }} transition={{ duration: 0.7, ease: EASE }}>{LANGS[n].text}</motion.p>
    </div>
  );
  return (
    <div className="demo">
      <button className="btn" onClick={() => setN((v) => v + 1 + Math.floor(Math.random() * (FILMS.length - 1)))}>Pick a sample film</button>
      <div className="slot" aria-live="polite"><motion.p key={n} initial={{ y: '-100%' }} animate={{ y: 0 }} transition={{ type: 'spring', bounce: 0.35 }}>{n ? FILMS[n % FILMS.length][0] : 'Tonight: ?'}</motion.p></div>
    </div>
  );
}

/* One full-width scene per project: the screen opens as you scroll to it */
function Scene({ p, onOpen }: { p: (typeof PROJECTS)[number]; onOpen: (id: Id, e: MouseEvent) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const clipPath = useTransform(scrollYProgress, [0.05, 0.42], ['inset(14% 18% 14% 18% round 40px)', 'inset(0% 0% 0% 0% round 20px)']);
  const y = useTransform(scrollYProgress, [0, 1], ['-3%', '3%']);
  const x = useTransform(scrollYProgress, [0, 0.45], ['-7%', '0%']);
  return (
    <article className={`scene ${p.tone}`} aria-labelledby={`t-${p.id}`}>
      <div className="wrap">
        <motion.h3 id={`t-${p.id}`} translate="no" style={still ? {} : { x }}><img className="logo" src={VISUAL[p.id].logo} alt="" width={96} height={96} /><Rise text={p.title} /></motion.h3>
        <motion.div ref={ref} className="screen" data-cursor style={still ? {} : { clipPath }} onClick={(e) => onOpen(p.id, e)}>
          <motion.div style={still ? {} : { y }}><Art id={p.id} /></motion.div>
        </motion.div>
        <div className="about-project">
          <div>
            <p className="lead"><Write text={p.line} marks={['listening', 'Watchlist']} /></p>
            <div className="chips">
              <button className="btn" onClick={(e) => onOpen(p.id, e)}><Eye size={18} aria-hidden /><span>Read about it</span></button>
              <Out href={LINKS[p.id]}>Visit site</Out>
            </div>
          </div>
          <div><Demo id={p.id} /><Tags list={p.tech} /></div>
        </div>
      </div>
    </article>
  );
}

function Details({ open, close }: { open: { id: Id; x: number; y: number }; close: () => void }) {
  const p = PROJECTS.find((q) => q.id === open.id)!;
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => { ref.current?.showModal(); document.body.style.overflow = 'hidden'; return () => { document.body.style.overflow = ''; }; }, []);
  const at = `${open.x}px ${open.y}px`;
  return (
    <dialog ref={ref} aria-labelledby="dt" onCancel={(e) => { e.preventDefault(); close(); }}>
      <motion.div className={`sheet ${p.tone}`} initial={{ clipPath: `circle(0% at ${at})` }} animate={{ clipPath: `circle(150% at ${at})` }} exit={{ clipPath: `circle(0% at ${at})` }} transition={{ duration: 0.7, ease: EASE }}>
        <button className="btn close" onClick={close}><X size={18} aria-hidden /><span>Close</span></button>
        <div className="wrap">
          <h2 id="dt"><Rise text={p.title} delay={0.25} /></h2>
          <p className="lead"><Write text={p.more} delay={0.5} /></p>
          <Tags list={p.tech} />
          {p.id in LINKS && <Out href={LINKS[p.id]}>Visit project</Out>}
          <motion.div className="shot" initial={{ y: 80, scale: 0.94 }} animate={{ y: 0, scale: 1 }} transition={{ duration: 0.9, delay: 0.2, ease: EASE }}><Art id={p.id} /></motion.div>
        </div>
      </motion.div>
    </dialog>
  );
}

/* The opening shot: the name parts and the product tilts up to face you */
function Hero({ start }: { start: number }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const [wide, setWide] = useState(() => matchMedia(WIDE).matches);
  useEffect(() => { const m = matchMedia(WIDE); const f = () => setWide(m.matches); m.addEventListener('change', f); return () => m.removeEventListener('change', f); }, []);
  const still = reduce || !wide;
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const rotateX = useTransform(p, [0, 0.7], [34, 0]);
  const scale = useTransform(p, [0, 0.7], [0.82, 1]);
  const y = useTransform(p, [0, 0.7], ['33svh', '4svh']);
  const left = useTransform(p, [0, 0.55], ['0vw', '-24vw']);
  const right = useTransform(p, [0, 0.55], ['0vw', '24vw']);
  const fade = useTransform(p, [0.15, 0.5], [1, 0]);
  const hide = useTransform(fade, (v) => (v < 0.05 ? 'hidden' : 'visible'));
  const backX = useTransform(p, [0.2, 0.8], ['0%', '46%']);
  const backR = useTransform(p, [0.2, 0.8], [0, 8]);
  return (
    <section id="top" ref={ref} className="hero">
      <div className="pin">
        <h1 className="wrap">
          <motion.span style={still ? {} : { x: left, opacity: fade }}><Rise letters text="Daoud" delay={start} /></motion.span>
          <motion.em style={still ? {} : { x: right, opacity: fade }}><Rise letters text="Soulaimane" delay={start + 0.15} /></motion.em>
        </h1>
        <motion.div className="wrap intro" style={still ? {} : { opacity: fade, visibility: hide }}>
          <p className="lead"><Write text={`I build web apps you can try. Developer in ${PROFILE.location}.`} marks={['try']} delay={start + 0.6} /></p>
          <a className="btn" href="#work"><span>See the work</span><ArrowDown size={18} aria-hidden /></a>
        </motion.div>
        <Clock />
        <div className="shapes" aria-hidden><i /><i /><i /></div>
        <div className="stage" aria-hidden>
          <motion.div className="rig" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: start + 0.4, duration: 1.2 }}>
            <motion.div className="rig3d" style={still ? {} : { rotateX, scale, y }}>
              <motion.img className="back" style={still ? {} : { x: backX, rotate: backR }} src={lbD} alt="" width={1280} height={800} />
              <img className="front" src={mcD} alt="" width={1280} height={800} fetchPriority="high" />
              <span className="salam" lang="ar">Ø³Ù„Ø§Ù…</span>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* "Selected work": tilted, gently arced lettering that rises out of per-letter masks on first scroll into view.
   Each letter's resting [tilt in deg, drop in em] is hand-set so the line curves without looking mechanical. */
const LINES: [string, [number, number][]][] = [
  ['Selected', [[-7, .11], [-4, .04], [-4, 0], [-1, -.03], [1, -.02], [1, -.03], [5, .02], [6, .09]]],
  ['work', [[-6, .06], [-1, -.01], [1, 0], [7, .06]]],
];
const SETTLE = [0.16, 1, 0.3, 1] as const;

function WorkTitle() {
  const ref = useRef<HTMLHeadingElement>(null);
  const still = useReducedMotion();
  const seen = useInView(ref, { once: true, margin: '0px 0px -22% 0px' });
  const [done, setDone] = useState(false);
  // Failsafe: once triggered, force the final state even if the animation stalls.
  useEffect(() => { if (!seen) return; const t = setTimeout(() => setDone(true), 2600); return () => clearTimeout(t); }, [seen]);
  const plain = still || done || !('IntersectionObserver' in window);
  let n = 0;
  return (
    <h2 id="work-title" ref={ref} className="wrap work-title">
      <span className="sr">Selected work</span>
      <motion.span key={plain ? 'plain' : 'anim'} className="wt" aria-hidden
        initial={plain ? false : { rotate: 5, y: 48 }} animate={plain || !seen ? undefined : { rotate: 0, y: 0 }}
        transition={{ duration: 1.7, ease: SETTLE }}>
        {LINES.map(([word, pose]) => (
          <span key={word} className="wt-line">
            {[...word].map((c, i) => {
              const delay = n++ * 0.065;
              return (
                <span key={i} className="wt-pose" style={{ transform: `translateY(${pose[i][1]}em) rotate(${pose[i][0]}deg)` }}>
                  <span className="wt-mask">
                    <motion.span initial={plain ? false : { y: '115%', rotate: 18 }} animate={plain || !seen ? undefined : { y: '0%', rotate: 0 }}
                      transition={{ duration: 1.1, delay, ease: SETTLE }}>{c}</motion.span>
                  </span>
                </span>
              );
            })}
          </span>
        ))}
      </motion.span>
    </h2>
  );
}

export function App() {
  const still = useReducedMotion();
  const [dark, setDark] = useState(() => { try { const savedTheme = localStorage.getItem('theme'); return savedTheme === null ? true : savedTheme === 'dark'; } catch { return true; } });
  const [menu, setMenu] = useState(false);
  const [loading, setLoading] = useState(!still);
  const [active, setActive] = useState('top');
  const [open, setOpen] = useState<{ id: Id; x: number; y: number } | null>(() => {
    const id = new URLSearchParams(location.search).get('project');
    return PROJECTS.some((p) => p.id === id) ? { id: id as Id, x: innerWidth / 2, y: innerHeight / 2 } : null;
  });
  useEffect(() => { const u = new URL(location.href); if (open) u.searchParams.set('project', open.id); else u.searchParams.delete('project'); history.replaceState(null, '', u); }, [open]);
  const { scrollYProgress } = useScroll();
  const lab = useRef<HTMLDivElement>(null);
  const labOpen = useOpening();

  useEffect(() => { const t = setTimeout(() => setLoading(false), 700); return () => clearTimeout(t); }, []);
  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    document.querySelector('meta[name=theme-color]')?.setAttribute('content', dark ? '#14141F' : '#F4F5F7');
    try { localStorage.setItem('theme', dark ? 'dark' : 'light'); } catch { /* storage blocked */ }
  }, [dark]);
  useEffect(() => {
    const io = new IntersectionObserver((list) => list.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-45% 0px -50%' });
    NAV.forEach(([id]) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);
  const show = (id: Id, e: MouseEvent) => setOpen({ id, x: e.clientX || innerWidth / 2, y: e.clientY || innerHeight / 2 });
  const start = still ? 0 : 0.7;

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>
        {loading && !still && (
          <motion.div className="loader" aria-hidden exit={{ y: '-100%', borderBottomLeftRadius: '50%', borderBottomRightRadius: '50%' }} transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}>
            <Rise text="Daoud Soulaimane" />
          </motion.div>
        )}
      </AnimatePresence>
      <Cursor />
      <a className="skip" href="#main">Skip to content</a>
      <motion.div className="progress" style={{ scaleX: scrollYProgress }} aria-hidden />
      <header onKeyDown={(e) => e.key === 'Escape' && setMenu(false)}>
        <nav id="nav" aria-label="Main" className={menu ? 'open' : ''}>
          {NAV.map(([id, label, Icon]) => (
            <a key={id} href={`#${id}`} onClick={() => setMenu(false)} aria-current={active === id ? 'true' : undefined}>
              {active === id && <motion.i layoutId="pill" />}<span><Icon size={16} aria-hidden />{label}</span>
            </a>
          ))}
        </nav>
        <button className="icon menu" onClick={() => setMenu(!menu)} aria-expanded={menu} aria-controls="nav" aria-label="Menu">{menu ? <X size={18} /> : <Menu size={18} />}</button>
        <button className="icon" onClick={() => setDark(!dark)} aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}>{dark ? <Sun size={18} /> : <Moon size={18} />}</button>
      </header>
      <main id="main">
        <Hero start={start} />
        <Ticker skills={TICKER} />
        <section id="work" aria-labelledby="work-title">
          <WorkTitle />
          {PROJECTS.map((p) => <Scene key={p.id} p={p} onOpen={show} />)}
        </section>
        <motion.section id="lab" {...labOpen} className="lab cinema">
          <div className="wrap"><h2><Rise text="More projects" /></h2></div>
          <div ref={lab} className="wrap split">
            <div>
              <p className="status"><i aria-hidden />IN DEVELOPMENT</p>
              <h3><Rise text="Khatwa" letters /></h3>
              <p className="lead"><Write text="A planner meant to connect long-term vision to todayâ€™s task, with AI-assisted planning. Iâ€™m a co-creator, and it isnâ€™t finished yet." marks={['vision', 'todayâ€™s', 'finished']} delay={0.3} /></p>
              <Tags list="React, TypeScript, Supabase, Gemini" />
            </div>
            <div className="path">
              <Art id="khatwa" />
              <motion.b lang="ar" initial={{ clipPath: 'inset(0 0 0 100%)' }} whileInView={{ clipPath: 'inset(0 0 0 0%)' }} viewport={{ once: true }} transition={{ duration: 1.4, ease: EASE }}>Ø®Ø·ÙˆØ©</motion.b>
            </div>
          </div>
        </motion.section>
        <section id="about" className="wrap about">
          <h2><Ink text="I like turning an idea into something people can open and use." marks={['idea', 'open', 'use']} /></h2>
          <dl className="stack">
            {STACK.map(([k, v]) => <div key={k}><dt>{k}</dt>{v.map((s, i) => { const I = ICONS[s] ?? CodeXml; return <motion.dd key={s} translate="no" initial={{ clipPath: 'inset(0 100% 0 0)' }} whileInView={{ clipPath: 'inset(0 0% 0 0)' }} viewport={VIEW} transition={{ duration: 0.6, delay: i * i * 0.012 + i * 0.05, ease: EASE }}><I aria-hidden />{s}</motion.dd>; })}</div>)}
          </dl>
        </section>
        <Contact />
      </main>
      <AnimatePresence>{open && <Details open={open} close={() => setOpen(null)} />}</AnimatePresence>
    </MotionConfig>
  );
}
export default App;

