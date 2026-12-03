#!/usr/bin/env node
/**
 * Draws the hand-designed (non-data) artwork of the profile README:
 *
 *   assets/header.svg     hero: one signal that starts as a digital square wave
 *                         and leaves as an analog waveform, with a typed role line
 *   assets/footer.svg     the same signal, ringing out
 *   assets/stack.svg      tech stack as grouped chips
 *   assets/link-*.svg     the link pills under the hero
 *
 * Everything is a file in this repo on purpose: no badge service, no icon CDN,
 * no typing-animation endpoint that can go dark and leave a broken image.
 *
 *   node scripts/build-art.mjs            # writes to assets/
 *   node scripts/build-art.mjs --out D    # writes somewhere else, for eyeballing
 *
 * Edit ROLES, STACK and LINKS below, re-run, commit the SVGs.
 */

import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const argv = process.argv.slice(2);
const OUT = argv.includes("--out") ? argv[argv.indexOf("--out") + 1] : "assets";

// ---- content ---------------------------------------------------------------
const NAME = "Tobias Wagner";

/** Typed one after another under the name. `world` picks the colour. */
const ROLES = [
  { text: "Software Engineer", world: "engineer" },
  { text: "Oracle Database Specialist", world: "engineer" },
  { text: "Audio & DSP Developer", world: "both" },
  { text: "EDM Producer as L0wFl0w", world: "producer" },
];

/** Rows run from the engineer end of the palette to the producer end. */
const STACK = [
  ["ORACLE", ["Oracle DBA", "PL/SQL", "Oracle APEX", "Oracle ORDS"]],
  ["LANGUAGES", ["Python", "C++", "C#", "TypeScript", "JavaScript", "Java", "Kotlin", "Perl", "Pascal", "Delphi"]],
  ["WEB", ["React", "Next.js", "Node.js", "Django", "Flask", "FastAPI", "MongoDB"]],
  ["DESKTOP & MOBILE", ["Qt", ".NET", "ASP.NET Core", "Electron", "Jetpack Compose", "Windows", "Linux"]],
  ["AUDIO", ["JUCE", "VST3", "Web Audio API", "Ableton Live", "Native Instruments"]],
];

const LINKS = [
  { file: "link-web.svg", text: "twgnr.de", glyph: "dot", color: "accent", arrow: true },
  { file: "link-music.svg", text: "L0wFl0w on Spotify", glyph: "eq", color: "pink", arrow: true },
  { file: "link-location.svg", text: "Andernach / Cologne, Germany", glyph: "pin", color: "indigo", arrow: false },
  { file: "link-sponsor.svg", text: "Sponsor", glyph: "heart", color: "pink", arrow: true },
];

// ---- design tokens (same palette as build-stats.mjs / twgnr.de) -------------
const C = {
  panel: "#0A101D",
  deep: "#05080F",
  line: "#94B4DC",
  text: "#FFFFFF",
  muted: "#9AA4B2",
  accent: "#47C2FF", // engineer world
  indigo: "#7D8CFF",
  pink: "#FF4D9D", // producer world
};
const MONO = "ui-monospace, 'Cascadia Code', Consolas, 'DejaVu Sans Mono', monospace";
const SANS = "'Segoe UI', Helvetica, Arial, sans-serif";
/** Advance of one monospace glyph in em. Text gets an explicit textLength, so
 *  layout holds even where the fallback font is a little wider or narrower. */
const CH = 0.6;

const ENT = { "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;" };
const esc = (s) => String(s).replace(/[<>&"]/g, (c) => ENT[c]);
const r1 = (n) => Math.round(n * 10) / 10;
const smooth = (a, b, x) => {
  const t = Math.max(0, Math.min(1, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
function ramp(t) {
  const stops = [C.accent, C.indigo, C.pink].map((h) =>
    [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16))
  );
  const x = Math.max(0, Math.min(1, t)) * (stops.length - 1);
  const i = Math.min(Math.floor(x), stops.length - 2);
  const f = x - i;
  const c = stops[i].map((v, k) => Math.round(v + (stops[i + 1][k] - v) * f));
  return "#" + c.map((v) => v.toString(16).padStart(2, "0")).join("");
}
const mono = (x, y, size, str, attrs = "") =>
  `<text x="${r1(x)}" y="${r1(y)}" font-size="${size}" font-family="${MONO}" textLength="${r1(
    str.length * size * CH
  )}" lengthAdjust="spacingAndGlyphs" ${attrs}>${esc(str)}</text>`;

// ---- the signal ------------------------------------------------------------
/**
 * One trace across the full width. `mix(x)` says how analog it is at x:
 * 0 = hard square wave, 1 = sine (with a little second harmonic further on).
 * `env(x)` scales the amplitude. Edges of the square part are exact verticals.
 */
function signalPath({ x0, x1, yc, amp, period, mix, env }) {
  const half = period / 2;
  const at = (x, sign) => {
    const ph = (2 * Math.PI * x) / period;
    const m = mix(x);
    const rich = Math.sin(ph) + 0.32 * smooth(0.75, 1, m) * Math.sin(2 * ph + 0.6);
    return yc - amp * env(x) * ((1 - m) * sign + m * rich);
  };
  const pts = [];
  for (let k = Math.floor(x0 / half); k * half < x1; k++) {
    const a = Math.max(x0, k * half);
    const b = Math.min(x1, (k + 1) * half);
    const sign = k % 2 === 0 ? 1 : -1;
    for (let x = a; x < b; x += 2) pts.push([x, at(x, sign)]);
    pts.push([b, at(b, sign)]);
  }
  return "M" + pts.map(([x, y]) => `${r1(x)} ${r1(y)}`).join("L");
}

// ---- typed role line -------------------------------------------------------
function typedLine({ cx, y, size, slot }) {
  const total = slot * ROLES.length;
  const cw = size * CH;
  const kt = (t) => Math.min(1, t / total).toFixed(4);
  const colorOf = { engineer: C.accent, both: C.indigo, producer: C.pink };
  const defs = [];
  const body = [];

  ROLES.forEach((role, i) => {
    const n = role.text.length;
    const w = n * cw;
    const x0 = cx - w / 2;
    const t0 = i * slot;
    const typeStart = t0 + 0.35;
    const typeEnd = typeStart + n * 0.06;
    const delStart = t0 + slot - 0.25 - n * 0.022;

    // [time, visible characters]
    const steps = [[0, 0]];
    for (let c = 1; c <= n; c++) steps.push([typeStart + c * 0.06, c]);
    for (let c = n - 1; c >= 0; c--) steps.push([delStart + (n - c) * 0.022, c]);
    const times = steps.map(([t]) => kt(t)).join(";");
    const widths = steps.map(([, c]) => r1(c * cw + (c ? 1 : 0))).join(";");
    const cursorX = steps.map(([, c]) => r1(x0 + c * cw + 3)).join(";");

    // cursor: on while typing/deleting, blinking while the line rests
    const blink = [[0, 0]];
    if (t0 > 0) blink.push([t0, 1]);
    else blink[0][1] = 1;
    let on = true;
    for (let t = typeEnd + 0.45; t < delStart; t += 0.45) {
      on = !on;
      blink.push([t, on ? 1 : 0]);
    }
    blink.push([delStart, 1]);
    if (t0 + slot < total) blink.push([t0 + slot, 0]);

    const color = colorOf[role.world];
    // Role 0 is fully visible without animation, so a static renderer still
    // shows a complete line instead of an empty one.
    defs.push(
      `<clipPath id="ty${i}"><rect x="${r1(x0)}" y="${y - size}" width="${i === 0 ? r1(w + 1) : 0}" height="${r1(size * 1.5)}">` +
        `<animate attributeName="width" calcMode="discrete" dur="${total}s" repeatCount="indefinite" keyTimes="${times}" values="${widths}"/></rect></clipPath>`
    );
    body.push(
      `<g clip-path="url(#ty${i})">${mono(x0, y, size, role.text, `fill="${color}" font-weight="600"`)}</g>` +
        `<rect x="${r1(x0 + 3)}" y="${r1(y - size * 0.86)}" width="${r1(cw * 0.9)}" height="${r1(size * 1.08)}" rx="1.5" fill="${color}" opacity="0">` +
        `<animate attributeName="x" calcMode="discrete" dur="${total}s" repeatCount="indefinite" keyTimes="${times}" values="${cursorX}"/>` +
        `<animate attributeName="opacity" calcMode="discrete" dur="${total}s" repeatCount="indefinite" keyTimes="${blink
          .map(([t]) => kt(t))
          .join(";")}" values="${blink.map(([, v]) => v * 0.85).join(";")}"/></rect>`
    );
  });
  return { defs: defs.join("\n    "), body: body.join("\n  ") };
}

// ---- hero ------------------------------------------------------------------
function header() {
  const W = 1200;
  const H = 300;
  const YC = 226;
  const sig = signalPath({
    x0: -10,
    x1: W + 10,
    yc: YC,
    amp: 20,
    period: 80,
    mix: (x) => smooth(330, 870, x),
    env: (x) => 0.8 + 0.35 * smooth(500, 1150, x),
  });
  const typed = typedLine({ cx: W / 2, y: 152, size: 21, slot: 4.6 });

  // Wavetable stack (producer side): frames morph from sine towards saw.
  const frames = [];
  const N = 9;
  for (let k = 0; k < N; k++) {
    const bx = 842 + k * 13;
    const by = 152 - k * 11;
    const pts = [];
    for (let s = 0; s <= 60; s++) {
      const u = s / 60;
      let v = 0;
      let norm = 0;
      for (let h = 1; h <= 1 + k; h++) {
        v += Math.sin(2 * Math.PI * h * u) / h;
        norm += 1 / h;
      }
      v /= Math.sqrt(norm);
      pts.push(`${r1(bx + u * 230)} ${r1(by - v * 15)}`);
    }
    const o = r1(0.5 - (k / N) * 0.36);
    frames.push(`<path d="M${pts.join("L")}" stroke="${ramp(1 - (k / N) * 0.55)}" opacity="${o}"/>`);
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" fill="none" role="img" aria-label="${esc(NAME)}">
  <defs>
    <radialGradient id="hGlowC" cx="120" cy="0" r="560" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="${C.accent}" stop-opacity="0.22"/><stop offset="1" stop-color="${C.accent}" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="hGlowP" cx="${W - 60}" cy="${H}" r="620" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="${C.pink}" stop-opacity="0.20"/><stop offset="1" stop-color="${C.pink}" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="hVig" cx="${W / 2}" cy="${H / 2}" r="760" gradientUnits="userSpaceOnUse">
      <stop offset="0.5" stop-color="${C.deep}" stop-opacity="0"/><stop offset="1" stop-color="${C.deep}" stop-opacity="0.55"/>
    </radialGradient>
    <linearGradient id="hSig" x1="0" y1="0" x2="${W}" y2="0" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="${C.accent}"/><stop offset="0.5" stop-color="${C.indigo}"/><stop offset="1" stop-color="${C.pink}"/>
    </linearGradient>
    <linearGradient id="hGridFade" x1="0" y1="0" x2="${W}" y2="0" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#fff" stop-opacity="1"/><stop offset="0.62" stop-color="#fff" stop-opacity="0.15"/><stop offset="1" stop-color="#fff" stop-opacity="0"/>
    </linearGradient>
    <pattern id="hGrid" width="36" height="36" patternUnits="userSpaceOnUse">
      <path d="M36 0 H0 V36" fill="none" stroke="${C.line}" stroke-width="1" stroke-opacity="0.13"/>
    </pattern>
    <mask id="hGridMask"><rect width="${W}" height="${H}" fill="url(#hGridFade)"/></mask>
    <filter id="hBlur" x="-5%" y="-80%" width="110%" height="260%"><feGaussianBlur stdDeviation="5"/></filter>
    <filter id="hSoft" x="-5%" y="-80%" width="110%" height="260%">
      <feGaussianBlur stdDeviation="1.4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
    <clipPath id="hClip"><rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="17.5"/></clipPath>
    ${typed.defs}
  </defs>

  <rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="17.5" fill="${C.panel}" fill-opacity="0.95"/>
  <g clip-path="url(#hClip)">
    <rect width="${W}" height="${H}" fill="url(#hGlowC)"/>
    <rect width="${W}" height="${H}" fill="url(#hGlowP)"/>
    <!-- engineer side: the grid, fading out towards the analog half -->
    <rect width="${W}" height="${H}" fill="url(#hGrid)" mask="url(#hGridMask)"/>

    <!-- engineer side: board traces and pads -->
    <g stroke="${C.text}" stroke-width="2" opacity="0.17" stroke-linecap="square">
      <path d="M-10 54 H128 V90 H236"/>
      <path d="M-10 126 H72 V162 H190 V126 H300"/>
      <path d="M180 -10 V36 H318 V72"/>
    </g>
    <g stroke="${C.accent}" stroke-width="1.4">
      <rect x="232" y="86" width="8" height="8" rx="1.5"><animate attributeName="opacity" values="0.35;1;0.35" dur="2.6s" repeatCount="indefinite"/></rect>
      <rect x="296" y="122" width="8" height="8" rx="1.5"><animate attributeName="opacity" values="0.35;1;0.35" dur="3.1s" begin="0.6s" repeatCount="indefinite"/></rect>
      <rect x="314" y="68" width="8" height="8" rx="1.5"><animate attributeName="opacity" values="0.35;1;0.35" dur="2.9s" begin="1.1s" repeatCount="indefinite"/></rect>
    </g>

    <!-- producer side: a wavetable, frame by frame from sine towards saw -->
    <g stroke-width="1.5" stroke-linejoin="round">
      ${frames.join("\n      ")}
    </g>

    <!-- the signal: square wave in, waveform out -->
    <path d="${sig}" stroke="url(#hSig)" stroke-width="5" opacity="0.5" filter="url(#hBlur)"/>
    <path d="${sig}" stroke="url(#hSig)" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="${sig}" pathLength="1000" stroke="${C.text}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" filter="url(#hSoft)" stroke-dasharray="26 974" stroke-dashoffset="-80">
      <animate attributeName="stroke-dashoffset" values="26;-1000" dur="5.2s" repeatCount="indefinite"/>
    </path>

    <rect width="${W}" height="${H}" fill="url(#hVig)"/>
    <rect width="${W}" height="1.5" fill="${C.text}" opacity="0.10"/>
  </g>
  <rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="17.5" stroke="${C.line}" stroke-opacity="0.28"/>

  <text x="${W / 2}" y="112" text-anchor="middle" fill="${C.text}" font-size="62" font-weight="700" letter-spacing="0.5" font-family="${SANS}">${esc(NAME)}</text>
  ${typed.body}

  <g font-weight="600" letter-spacing="3">
    <text x="30" y="${H - 22}" fill="${C.accent}" font-size="13" font-family="${MONO}" opacity="0.9">ENGINEER</text>
    <text x="${W - 30}" y="${H - 22}" fill="${C.pink}" font-size="13" font-family="${MONO}" text-anchor="end" opacity="0.9">PRODUCER</text>
  </g>
</svg>
`;
}

// ---- footer ----------------------------------------------------------------
function footer() {
  const W = 1200;
  const H = 84;
  const sig = signalPath({
    x0: -10,
    x1: W + 10,
    yc: H / 2,
    amp: 17,
    period: 64,
    mix: () => 1,
    // a release tail: the note rings out towards the right
    env: (x) => Math.exp(-x / 300) * (1 - smooth(900, 1100, x)),
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" fill="none" role="img" aria-label="">
  <defs>
    <linearGradient id="fSig" x1="0" y1="0" x2="${W}" y2="0" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="${C.pink}"/><stop offset="0.45" stop-color="${C.indigo}"/><stop offset="1" stop-color="${C.accent}" stop-opacity="0.5"/>
    </linearGradient>
    <radialGradient id="fGlow" cx="60" cy="${H / 2}" r="520" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="${C.pink}" stop-opacity="0.20"/><stop offset="1" stop-color="${C.pink}" stop-opacity="0"/>
    </radialGradient>
    <filter id="fBlur" x="-5%" y="-80%" width="110%" height="260%"><feGaussianBlur stdDeviation="4"/></filter>
    <clipPath id="fClip"><rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="17.5"/></clipPath>
  </defs>
  <rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="17.5" fill="${C.panel}" fill-opacity="0.95"/>
  <g clip-path="url(#fClip)">
    <rect width="${W}" height="${H}" fill="url(#fGlow)"/>
    <path d="${sig}" stroke="url(#fSig)" stroke-width="5" opacity="0.5" filter="url(#fBlur)"/>
    <path d="${sig}" stroke="url(#fSig)" stroke-width="2" stroke-linejoin="round"/>
    <rect width="${W}" height="1.5" fill="${C.text}" opacity="0.10"/>
  </g>
  <rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="17.5" stroke="${C.line}" stroke-opacity="0.28"/>
  <text x="${W - 30}" y="${H / 2 - 9}" fill="${C.muted}" font-size="12" font-weight="600" letter-spacing="3" text-anchor="end" font-family="${MONO}">END OF SIGNAL</text>
</svg>
`;
}

// ---- tech stack ------------------------------------------------------------
function stack() {
  const W = 880;
  const PAD = 22;
  const LABEL_W = 168;
  const SIZE = 12;
  const CHIP_H = 26;
  const GAP = 6;
  const ROW_GAP = 16;

  let y = PAD;
  const out = [];
  STACK.forEach(([label, items], i) => {
    const color = ramp(i / (STACK.length - 1));
    const rowTop = y;
    let x = PAD + LABEL_W;
    const chips = [];
    for (const item of items) {
      const tw = item.length * SIZE * CH;
      const w = tw + 18;
      if (x + w > W - PAD) {
        x = PAD + LABEL_W;
        y += CHIP_H + GAP;
      }
      chips.push(
        `<rect x="${r1(x) + 0.5}" y="${y + 0.5}" width="${r1(w)}" height="${CHIP_H - 1}" rx="${(CHIP_H - 1) / 2}" fill="${color}" fill-opacity="0.09" stroke="${color}" stroke-opacity="0.45"/>` +
          mono(x + 9.5, y + 17, SIZE, item, `fill="${C.text}" fill-opacity="0.93"`)
      );
      x += w + GAP;
    }
    out.push(
      `<circle cx="${PAD + 4}" cy="${rowTop + 13}" r="3.2" fill="${color}"><animate attributeName="opacity" values="0.5;1;0.5" dur="3.6s" begin="${r1(i * 0.5)}s" repeatCount="indefinite"/></circle>` +
        `<text x="${PAD + 16}" y="${rowTop + 17}" fill="${color}" font-size="10.5" font-weight="600" letter-spacing="2.2" font-family="${MONO}">${esc(label)}</text>\n  ` +
        chips.join("\n  ")
    );
    y += CHIP_H + ROW_GAP;
  });
  const H = y - ROW_GAP + PAD;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" fill="none" role="img" aria-label="Tech stack">
  <defs>
    <radialGradient id="skG1" cx="40" cy="0" r="460" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="${C.accent}" stop-opacity="0.18"/><stop offset="1" stop-color="${C.accent}" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="skG2" cx="${W}" cy="${H}" r="480" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="${C.pink}" stop-opacity="0.16"/><stop offset="1" stop-color="${C.pink}" stop-opacity="0"/>
    </radialGradient>
    <pattern id="skGrid" width="36" height="36" patternUnits="userSpaceOnUse">
      <path d="M36 0 H0 V36" fill="none" stroke="${C.line}" stroke-width="1" stroke-opacity="0.10"/>
    </pattern>
    <clipPath id="skClip"><rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="13.5"/></clipPath>
  </defs>
  <rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="13.5" fill="${C.panel}" fill-opacity="0.95"/>
  <g clip-path="url(#skClip)">
    <rect width="${W}" height="${H}" fill="url(#skG1)"/>
    <rect width="${W}" height="${H}" fill="url(#skGrid)"/>
    <rect width="${W}" height="${H}" fill="url(#skG2)"/>
    <rect width="${W}" height="1.5" fill="${C.text}" opacity="0.10"/>
  </g>
  <rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="13.5" stroke="${C.line}" stroke-opacity="0.28"/>

  ${out.join("\n  ")}
</svg>
`;
}

// ---- link pills ------------------------------------------------------------
function pill({ text, glyph, color, arrow }) {
  const H = 36;
  const SIZE = 13;
  const col = C[color];
  const tw = text.length * SIZE * CH;
  const gx = 18;
  const tx = 34;
  const W = Math.ceil(tx + tw + (arrow ? 30 : 18));
  const cy = H / 2;

  const glyphs = {
    dot:
      `<circle cx="${gx}" cy="${cy}" r="3.6" fill="${col}"><animate attributeName="opacity" values="0.5;1;0.5" dur="3.2s" repeatCount="indefinite"/></circle>`,
    // four level-meter bars
    eq: [0, 1, 2, 3]
      .map((b) => {
        const hs = [[5, 13, 7], [12, 4, 10], [6, 14, 8], [10, 5, 12]][b];
        const x = gx - 7 + b * 4;
        return `<rect x="${x}" y="${cy + 7 - hs[0]}" width="2.4" height="${hs[0]}" rx="1" fill="${col}">` +
          `<animate attributeName="height" values="${hs.join(";")};${hs[0]}" dur="${r1(1 + b * 0.17)}s" repeatCount="indefinite"/>` +
          `<animate attributeName="y" values="${hs.map((h) => cy + 7 - h).join(";")};${cy + 7 - hs[0]}" dur="${r1(1 + b * 0.17)}s" repeatCount="indefinite"/></rect>`;
      })
      .join(""),
    heart:
      `<path d="M${gx} ${cy + 5.5} C${gx - 9} ${cy - 1} ${gx - 5} ${cy - 7} ${gx} ${cy - 3} C${gx + 5} ${cy - 7} ${gx + 9} ${cy - 1} ${gx} ${cy + 5.5}Z" fill="${col}"><animate attributeName="opacity" values="0.6;1;0.6" dur="1.6s" repeatCount="indefinite"/></path>`,
    pin:
      `<circle cx="${gx}" cy="${cy}" r="5.2" stroke="${col}" stroke-width="1.5"/><circle cx="${gx}" cy="${cy}" r="1.8" fill="${col}"/>`,
  };
  const ax = tx + tw + 9;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" fill="none" role="img" aria-label="${esc(text)}">
  <rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="${(H - 1) / 2}" fill="${C.panel}" fill-opacity="0.95" stroke="${col}" stroke-opacity="0.55"/>
  ${glyphs[glyph]}
  ${mono(tx, cy + 4.5, SIZE, text, `fill="${C.text}" fill-opacity="0.95" font-weight="600"`)}
${arrow ? `  <path d="M${r1(ax)} ${cy + 4} l8 -8 m-6 0 h6 v6" stroke="${col}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>\n` : ""}</svg>
`;
}

// ---- write -----------------------------------------------------------------
mkdirSync(OUT, { recursive: true });
const files = {
  "header.svg": header(),
  "footer.svg": footer(),
  "stack.svg": stack(),
  ...Object.fromEntries(LINKS.map((l) => [l.file, pill(l)])),
};
for (const [name, svg] of Object.entries(files)) {
  writeFileSync(join(OUT, name), svg);
  console.log(`${name.padEnd(20)} ${(svg.length / 1024).toFixed(1)} kB`);
}
