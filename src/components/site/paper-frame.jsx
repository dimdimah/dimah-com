import { useId } from "react";

/**
 * PaperFrame — bingkai gambar-tangan ala cityrt.com (.sk-frame).
 *
 * Menggambar rounded-rect "wobbly" (path jitter + Catmull-Rom) sebagai SVG:
 *   1. bayangan arsir diagonal (hatch) yang digester ke bawah-kanan
 *   2. isi kertas
 *   3. goresan tinta utama
 *   4. goresan kedua tipis (efek sketsa dua kali)
 *
 * Path dibangun sekali di module scope dengan seed tetap sehingga render
 * server dan client identik (tanpa hydration mismatch). `preserveAspectRatio
 * ="none"` + `vector-effect: non-scaling-stroke` menjaga ketebalan goresan
 * tetap konstan berapa pun rasio kartu.
 */

function mulberry32(seed) {
  let a = seed;
  return function () {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Closed Catmull-Rom → cubic bezier supaya tepinya organik, bukan kaku. */
function catmullRom(points) {
  const n = points.length;
  const f = (v) => v.toFixed(2);
  let d = `M ${f(points[0][0])} ${f(points[0][1])}`;
  for (let i = 0; i < n; i++) {
    const p0 = points[(i - 1 + n) % n];
    const p1 = points[i];
    const p2 = points[(i + 1) % n];
    const p3 = points[(i + 2) % n];
    const c1x = p1[0] + (p2[0] - p0[0]) / 6;
    const c1y = p1[1] + (p2[1] - p0[1]) / 6;
    const c2x = p2[0] - (p3[0] - p1[0]) / 6;
    const c2y = p2[1] - (p3[1] - p1[1]) / 6;
    d += ` C ${f(c1x)} ${f(c1y)}, ${f(c2x)} ${f(c2y)}, ${f(p2[0])} ${f(p2[1])}`;
  }
  return `${d} Z`;
}

function buildWobblyRect({
  w = 100,
  h = 100,
  r = 7,
  seed = 1,
  amp = 0.55,
  steps = 5,
} = {}) {
  const rand = mulberry32(seed);
  const raw = [];

  // Tepi lurus dengan normal keluar, lalu busur sudut (koordinat layar: y ke bawah)
  const edge = (x0, y0, x1, y1, nx, ny) => {
    for (let i = 0; i < steps; i++) {
      const t = i / steps;
      raw.push([x0 + (x1 - x0) * t, y0 + (y1 - y0) * t, nx, ny]);
    }
  };
  const arc = (cx, cy, a0, a1) => {
    for (let i = 0; i < steps; i++) {
      const a = a0 + ((a1 - a0) * i) / steps;
      const cxn = Math.cos(a);
      const cyn = Math.sin(a);
      raw.push([cx + cxn * r, cy + cyn * r, cxn, cyn]);
    }
  };

  // searah jarum jam: atas → kanan-atas → kanan → kanan-bawah → bawah →
  // kiri-bawah → kiri → kiri-atas
  edge(r, 0, w - r, 0, 0, -1);
  arc(w - r, r, -Math.PI / 2, 0);
  edge(w, r, w, h - r, 1, 0);
  arc(w - r, h - r, 0, Math.PI / 2);
  edge(w - r, h, r, h, 0, 1);
  arc(r, h - r, Math.PI / 2, Math.PI);
  edge(0, h - r, 0, r, -1, 0);
  arc(r, r, Math.PI, Math.PI * 1.5);

  return catmullRom(
    raw.map(([x, y, nx, ny]) => {
      const j = (rand() - 0.5) * 2 * amp;
      return [x + nx * j, y + ny * j];
    })
  );
}

// Seed tetap → markup stabil antara server & client.
const PATHS = [
  buildWobblyRect({ seed: 20261122, amp: 0.5 }),
  buildWobblyRect({ seed: 99173, amp: 0.68 }),
  buildWobblyRect({ seed: 4242, amp: 0.4 }),
];
const PATHS_ALT = [
  buildWobblyRect({ seed: 777, amp: 0.85, r: 8 }),
  buildWobblyRect({ seed: 31337, amp: 0.7, r: 6 }),
  buildWobblyRect({ seed: 5150, amp: 1, r: 7.5 }),
];

export default function PaperFrame({
  variant = 0,
  fill = "var(--paper)",
  shadow = true,
  className = "",
}) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const v = ((variant % PATHS.length) + PATHS.length) % PATHS.length;
  const d = PATHS[v];
  const d2 = PATHS_ALT[v];
  const hatchId = `pf-hatch-${uid}`;

  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      className={`pointer-events-none absolute inset-0 -z-10 h-full w-full overflow-visible ${className}`}
    >
      <defs>
        <pattern
          id={hatchId}
          width="4"
          height="4"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(-55)"
        >
          <line
            x1="0"
            y1="0"
            x2="0"
            y2="4"
            stroke="var(--ink)"
            strokeWidth="1.5"
            opacity="0.42"
          />
        </pattern>
      </defs>

      {shadow ? (
        <path
          d={d}
          transform="translate(0.9 1.6)"
          fill={`url(#${hatchId})`}
          opacity="0.8"
        />
      ) : null}

      <path d={d} fill={fill} />

      <path
        d={d}
        fill="none"
        stroke="var(--ink)"
        strokeWidth="1.8"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />
      {/* goresan kedua — efek sketsa digambar dua kali */}
      <path
        d={d2}
        fill="none"
        stroke="var(--ink)"
        strokeWidth="1"
        strokeLinejoin="round"
        opacity="0.26"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}
