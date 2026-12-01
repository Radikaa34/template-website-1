"use client";

import { useEffect, useRef } from "react";

const SENTENCE = "FASHION THAT SPEAKS BEFORE YOU DO  •  ";

const ORBITS = [
  { tilt: 30, dir: 1, color: "#d9362b" },
  { tilt: -30, dir: -1, color: "#111111" },
];

const SPEED = 40;
const SAMPLES = 720;

type Letter = { el: HTMLElement; orbit: number; index: number };

export default function OrbitWords() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    let raf = 0;
    let letters: Letter[] = [];
    let geo = {
      a: 0,
      b: 0,
      cx: 0,
      cy: 0,
      P: 1,
      slot: 1,
      table: [0] as number[],
    };

    const build = () => {
      root.innerHTML = "";
      letters = [];

      const w = root.clientWidth;
      const h = root.clientHeight;

      const a = w * 0.6;
      const b = w * 0.25;
      const fontSize = Math.max(14, Math.min(22, w * 0.05));
      const slotWanted = fontSize * 0.85;

      const table = [0];
      let px = a;
      let py = 0;
      for (let i = 1; i <= SAMPLES; i++) {
        const th = (i / SAMPLES) * 2 * Math.PI;
        const x = a * Math.cos(th);
        const y = b * Math.sin(th);
        table.push(table[i - 1] + Math.hypot(x - px, y - py));
        px = x;
        py = y;
      }

      const P = table[SAMPLES];
      const repeats = Math.max(
        1,
        Math.round(P / (SENTENCE.length * slotWanted))
      );
      const count = SENTENCE.length * repeats;
      geo = { a, b, cx: w * 0.5, cy: h * 0.44, P, slot: P / count, table };

      ORBITS.forEach((orbit, o) => {
        for (let j = 0; j < count; j++) {
          const ch = SENTENCE[j % SENTENCE.length];
          const el = document.createElement("span");
          el.textContent = ch === " " ? "\u00A0" : ch;
          Object.assign(el.style, {
            position: "absolute",
            left: "0",
            top: "0",
            lineHeight: "1",
            whiteSpace: "pre",
            fontFamily: "ui-monospace, Menlo, Consolas, monospace",
            fontSize: `${fontSize}px`,
            fontWeight: "800",
            color: orbit.color,
            willChange: "transform, opacity",
          });
          root.appendChild(el);
          letters.push({ el, orbit: o, index: j });
        }
      });
    };

    const start = performance.now();

    const frame = (now: number) => {
      const t = (now - start) / 1000;
      const { a, b, cx, cy, P, slot, table } = geo;

      for (const { el, orbit, index } of letters) {
        const o = ORBITS[orbit];
        let s = (index * slot + o.dir * SPEED * t) % P;
        if (s < 0) s += P;

        let lo = 0;
        let hi = SAMPLES;
        while (hi - lo > 1) {
          const mid = (lo + hi) >> 1;
          if (table[mid] <= s) lo = mid;
          else hi = mid;
        }
        const f = (s - table[lo]) / (table[lo + 1] - table[lo]);
        const th = ((lo + f) / SAMPLES) * 2 * Math.PI;

        const x = a * Math.cos(th);
        const y = b * Math.sin(th);
        const phi = (o.tilt * Math.PI) / 180;

        const X = cx + x * Math.cos(phi) - y * Math.sin(phi);
        const Y = cy + x * Math.sin(phi) + y * Math.cos(phi);
        const ang = Math.atan2(b * Math.cos(th), -a * Math.sin(th)) + phi;

        const depth = -Math.sin(th);
        const front = depth > 0;
        const scale = 0.78 + 0.34 * ((depth + 1) / 2);

        el.style.transform = `translate(${X}px, ${Y}px) translate(-50%, -50%) rotate(${ang}rad) scale(${scale})`;
        el.style.zIndex = front ? "2" : "-1";
        el.style.opacity = front ? "1" : String(0.25 + 0.2 * (depth + 1));
      }

      raf = requestAnimationFrame(frame);
    };

    build();
    const ro = new ResizeObserver(build);
    ro.observe(root);
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, []);

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
    />
  );
}