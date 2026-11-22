/**
 * Doodle bergambar-tangan + efek "boil" (garis mendidih 3 frame),
 * meniru animasi gambar tangan cityrt.com (.sk-boil).
 *
 * Setiap doodle punya 3 path dengan seed berbeda; CSS menggilir visibilitas
 * ketiganya pada interval 0.54s step-end sehingga garisnya "mendidih".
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

function catmullRom(points, closed = true) {
  const n = points.length;
  const f = (v) => v.toFixed(2);
  let d = `M ${f(points[0][0])} ${f(points[0][1])}`;
  const last = closed ? n : n - 1;
  for (let i = 0; i < last; i++) {
    const p0 = points[closed ? (i - 1 + n) % n : Math.max(i - 1, 0)];
    const p1 = points[i];
    const p2 = points[closed ? (i + 1) % n : Math.min(i + 1, n - 1)];
    const p3 = points[closed ? (i + 2) % n : Math.min(i + 2, n - 1)];
    d += ` C ${f(p1[0] + (p2[0] - p0[0]) / 6)} ${f(p1[1] + (p2[1] - p0[1]) / 6)},`;
    d += ` ${f(p2[0] - (p3[0] - p1[0]) / 6)} ${f(p2[1] - (p3[1] - p1[1]) / 6)},`;
    d += ` ${f(p2[0])} ${f(p2[1])}`;
  }
  return d + (closed ? " Z" : "");
}

const circle = (seed) => {
  const rand = mulberry32(seed);
  const pts = [];
  const n = 18;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    const j = (rand() - 0.5) * 7;
    pts.push([50 + Math.cos(a) * (38 + j), 50 + Math.sin(a) * (36 + j)]);
  }
  return catmullRom(pts);
};

const squiggle = (seed) => {
  const rand = mulberry32(seed);
  const pts = [];
  const n = 26;
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    pts.push([
      5 + t * 90,
      50 + Math.sin(t * Math.PI * 2 * 2.5) * 16 + (rand() - 0.5) * 5,
    ]);
  }
  return catmullRom(pts, false);
};

const asterisk = (seed) => {
  const rand = mulberry32(seed);
  const f = (v) => v.toFixed(1);
  let d = "";
  const rays = 6;
  for (let i = 0; i < rays; i++) {
    const a = (i / rays) * Math.PI * 2;
    const r0 = 8 + (rand() - 0.5) * 6;
    const r1 = 42 + (rand() - 0.5) * 8;
    d += `M ${f(50 + Math.cos(a) * r0)} ${f(50 + Math.sin(a) * r0)} `;
    d += `L ${f(50 + Math.cos(a) * r1)} ${f(50 + Math.sin(a) * r1)} `;
  }
  return d.trim();
};

const arrow = (seed) => {
  const rand = mulberry32(seed);
  const p = (x, y) =>
    `${(x + (rand() - 0.5) * 5).toFixed(1)} ${(y + (rand() - 0.5) * 5).toFixed(1)}`;
  return [
    `M ${p(6, 74)} Q ${p(38, 70)} ${p(80, 30)}`,
    `M ${p(80, 30)} L ${p(56, 34)}`,
    `M ${p(80, 30)} L ${p(76, 56)}`,
  ].join(" ");
};

const underline = (seed) => {
  const rand = mulberry32(seed);
  const pts = [];
  const n = 16;
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    pts.push([4 + t * 92, 50 + Math.sin(t * Math.PI) * -6 + (rand() - 0.5) * 7]);
  }
  return catmullRom(pts, false);
};

const GENERATORS = { circle, squiggle, asterisk, arrow, underline };

// 3 seed per doodle → 3 frame boil
const CACHE = {};
function variants(name) {
  if (!CACHE[name]) {
    const gen = GENERATORS[name];
    CACHE[name] = [gen(1013), gen(5501), gen(9021)];
  }
  return CACHE[name];
}

const BOIL = ["boil-0", "boil-1", "boil-2"];

export default function Doodle({
  name = "asterisk",
  className = "",
  strokeWidth = 3,
  animate = true,
}) {
  const paths = variants(name);

  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 100 100"
      className={`overflow-visible ${className}`}
    >
      {paths.map((d, i) => (
        <path
          key={i}
          d={d}
          fill="none"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
          className={animate ? BOIL[i] : i === 0 ? "" : "hidden"}
        />
      ))}
    </svg>
  );
}

/** Layer doodle dekoratif untuk hero — posisi bebas, non-interaktif. */
export function HeroDoodles() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      <Doodle
        name="asterisk"
        className="absolute left-[7%] top-[18%] size-14 text-clay/70 sm:size-20"
        strokeWidth={4}
      />
      <Doodle
        name="circle"
        className="absolute right-[9%] top-[24%] size-24 text-kraft/80 sm:size-32"
        strokeWidth={3}
      />
      <Doodle
        name="squiggle"
        className="absolute bottom-[26%] left-[12%] h-12 w-40 text-olive/70 sm:w-56"
        strokeWidth={4}
      />
      <Doodle
        name="arrow"
        className="absolute bottom-[30%] right-[13%] size-24 text-clay/70 sm:size-32"
        strokeWidth={4}
      />
      <Doodle
        name="underline"
        className="absolute left-1/2 top-[64%] h-10 w-56 -translate-x-1/2 text-clay/55 sm:w-72"
        strokeWidth={4}
      />
      <Doodle
        name="asterisk"
        className="absolute bottom-[14%] left-[46%] size-10 text-kraft/70"
        strokeWidth={5}
      />
    </div>
  );
}
