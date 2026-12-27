import { useEffect, useRef } from 'react';
import { Sparkle } from 'lucide-react';

/* Curved skills ticker. The entrance is a CSS transition on .tk-reveal; the marquee moves the items.
   Both the blue ribbon and the words are drawn from the same curve, so they always agree. */
export function Ticker({ skills, label, text }: { skills: string[]; label: string; text: (s: string) => string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = ref.current!;
    const items = [...root.querySelectorAll('li')];
    const paths = [...root.querySelectorAll('.tk-reveal>svg path')];
    let W = 0, H = 0, total = 0, lead = 0, offset = 0, start = 0, last = 0, frame = 0, seen = false;
    let widths: number[] = [], bases: number[] = [];

    const draw = (flex: number) => {
      const A = Math.min(42, Math.max(9, W * 0.028)) * flex;
      const T = Math.min(48, Math.max(8, W * 0.03)) * flex;
      const y = (x: number) => H / 2 + A * (0.6 - Math.sin((Math.PI * x) / W)) - T * (x / W - 0.5);
      const slope = (x: number) => -A * (Math.PI / W) * Math.cos((Math.PI * x) / W) - T / W;
      let d = '';
      for (let i = -2; i <= 34; i++) { const x = (W * i) / 32; d += `${i === -2 ? 'M' : 'L'}${x.toFixed(1)} ${y(x).toFixed(1)}`; }
      paths.forEach((p) => p.setAttribute('d', d));
      items.forEach((li, i) => {
        const x = ((((bases[i] - offset + lead) % total) + total) % total) - lead;
        const c = x + widths[i] / 2;
        li.style.transform = `translate3d(${x}px, ${y(c) - li.offsetHeight / 2}px, 0) rotate(${Math.atan(slope(c))}rad)`;
      });
    };
    const measure = () => {
      W = root.clientWidth; H = root.clientHeight;
      widths = items.map((li) => li.offsetWidth);
      total = 0; bases = widths.map((w) => { const b = total; total += w; return b; });
      lead = Math.max(...widths);
      draw(seen ? 1 : 2.4);
    };
    const tick = (now: number) => {
      const dt = Math.min(now - (last || now), 50) / 1000; last = now;
      const t = (now - start) / 1000;
      const settle = 1 - Math.pow(1 - Math.min(t / 2.1, 1), 4);
      const ramp = Math.min(Math.max(t - 2, 0) / 0.8, 1); // marquee starts after the entrance
      offset = (offset + (W < 700 ? 42 : 58) * ramp * dt) % total;
      draw(1 + 1.4 * (1 - settle));
      frame = requestAnimationFrame(tick); // never stops once revealed
    };
    const reveal = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      reveal.disconnect();
      seen = true; start = performance.now(); root.classList.add('is-in');
      frame = requestAnimationFrame(tick);
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.35 });
    reveal.observe(root);
    const size = new ResizeObserver(measure); size.observe(root); items.forEach((li) => size.observe(li)); // widths change with the language
    document.fonts.ready.then(measure); document.fonts.addEventListener('loadingdone', measure);
    return () => {
      reveal.disconnect(); size.disconnect(); cancelAnimationFrame(frame);
      document.fonts.removeEventListener('loadingdone', measure);
    };
  }, []);
  return (
    <div ref={ref} className="ticker">
      <div className="tk-reveal">
        <svg aria-hidden="true"><path className="tk-ribbon" /><path className="tk-echo" /></svg>
        <ul aria-label={label}>{skills.map((t) => <li key={t}>{text(t)}<Sparkle size={16} aria-hidden /></li>)}</ul>
      </div>
    </div>
  );
}

/* Small solid yellow dot. It lives in the top layer so it stays above the project dialog. */
export function Cursor() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current!;
    const html = document.documentElement;
    // any-pointer so touch laptops with a mouse still get the dot; touch input itself is filtered by pointerType
    const ok = matchMedia('(any-pointer: fine) and (forced-colors: none) and (not (prefers-contrast: more))');
    const calm = matchMedia('(prefers-reduced-motion: reduce)'); // reduced motion: no trailing, follow 1:1
    let x = 0, y = 0, cx = 0, cy = 0, last = 0, frame = 0, on = false;
    const raise = () => { if (!el.showPopover) return; if (el.matches(':popover-open')) el.hidePopover(); el.showPopover(); };
    const place = () => (el.style.transform = `translate3d(${cx}px, ${cy}px, 0)`);
    const tick = (now: number) => {
      const k = calm.matches ? 1 : 1 - Math.exp(-Math.min(now - last, 50) / 30); last = now;
      cx += (x - cx) * k; cy += (y - cy) * k; place();
      frame = Math.abs(x - cx) + Math.abs(y - cy) > 0.1 ? requestAnimationFrame(tick) : 0;
    };
    const over = (t: Element | null) => el.classList.toggle('over', !!t?.closest('a[href], button, [role=button], summary, label, input, select, textarea, [data-cursor]'));
    const off = () => { on = false; html.classList.remove('dot-on'); el.classList.remove('show', 'down'); };
    const move = (e: PointerEvent) => {
      if (!ok.matches || e.pointerType !== 'mouse') return off();
      x = e.clientX; y = e.clientY;
      if (!on) { on = true; cx = x; cy = y; place(); raise(); html.classList.add('dot-on'); el.classList.add('show'); }
      over(e.target as Element);
      if (!frame) { last = performance.now(); frame = requestAnimationFrame(tick); }
    };
    const down = (e: PointerEvent) => { if (e.pointerType !== 'mouse') off(); else el.classList.add('down'); };
    const up = () => el.classList.remove('down');
    const out = (e: PointerEvent) => { if (!e.relatedTarget) off(); };
    const scroll = () => { if (on) over(document.elementFromPoint(x, y)); };
    const dialogs = new MutationObserver(() => { if (on && document.querySelector('dialog[open]')) raise(); });
    dialogs.observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ['open'] });
    addEventListener('pointermove', move); addEventListener('pointerdown', down); addEventListener('pointerup', up);
    addEventListener('pointercancel', up); addEventListener('pointerout', out); addEventListener('blur', off);
    addEventListener('scroll', scroll, { capture: true, passive: true }); ok.addEventListener('change', off);
    return () => {
      off(); cancelAnimationFrame(frame); dialogs.disconnect();
      removeEventListener('pointermove', move); removeEventListener('pointerdown', down); removeEventListener('pointerup', up);
      removeEventListener('pointercancel', up); removeEventListener('pointerout', out); removeEventListener('blur', off);
      removeEventListener('scroll', scroll, { capture: true }); ok.removeEventListener('change', off);
    };
  }, []);
  return <div ref={ref} className="cursor" popover="manual" aria-hidden="true"><i /></div>;
}
