import { writeFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname } from "node:path";

const USER = process.env.GH_USER || process.env.GITHUB_REPOSITORY_OWNER || "v1raeth";
const TOKEN = process.env.GH_TOKEN || process.env.GITHUB_TOKEN;
const MOCK = !!process.env.MOCK;
const SNAKE_ON = process.env.NOSNAKE !== "1";
const OUT = process.env.OUT || "src/activity.svg";
let FONT_B64 = "";
try {
  FONT_B64 = readFileSync(new URL("./BLUUXART.woff2", import.meta.url)).toString("base64");
} catch {
  console.warn("! BLUUXART.woff2 not found — using the system font");
}

const PURPLE = "#7A6AFB";
const BLUE = "#4A71B8";
const SAND = "#E3E3F0";
const DIM = "#ADADBF";
const SNAKE = { speed: 300, padX: 45, bodyN: 9, spacing: 8.5, fade: 0.25, wave: 0.03 };
const LEVEL_CUTS = [5, 9, 17];

const LOGO = `<path d="M5.54559 2.51404C8.05811 3.82098 15.8971 7.33972 23.1331 10.3558C30.2687 13.2713 39.6152 17.2927 43.7357 19.2028C54.1877 24.129 67.8558 30.4627 77.4033 35.0873C81.8253 37.1985 89.9659 41.0189 95.4934 43.7333C109.563 50.3686 163.532 77.312 183.431 87.5665C270.464 132.506 311.569 157.137 362.221 194.737C421.617 238.771 466.34 281.599 498.5 325.13C530.961 368.963 555.483 422.75 565.835 472.615C566.639 476.837 564.428 473.821 560.91 466.08C556.086 455.524 542.016 430.893 532.569 416.617C510.459 383.139 469.556 338.803 435.184 311.055C399.406 282.101 375.688 267.524 338.202 251.237C311.871 239.776 280.916 230.125 270.766 230.125C266.344 230.125 265.741 230.426 264.133 233.342C260.716 239.575 262.123 257.772 267.55 278.884C274.585 306.23 288.353 334.581 308.655 363.535C316.695 374.995 332.674 393.594 339.106 399.224C341.116 400.933 345.237 404.653 348.252 407.468C360.211 418.628 390.663 440.846 404.532 448.486C407.044 449.894 411.366 452.407 414.18 454.016C444.229 471.911 485.435 487.695 521.112 495.235C522.921 495.637 518.801 497.346 505.736 501.569C456.089 517.855 425.436 545.704 416.592 582.801C412.572 599.59 415.486 620.602 422.823 628.142C430.762 636.285 448.25 634.275 467.345 623.015C483.023 613.766 503.324 591.648 518.7 567.218C521.615 562.392 524.127 558.874 524.127 559.276C524.127 563.498 515.987 590.039 510.258 604.114C495.183 641.815 466.842 686.352 437.295 718.724C420.511 737.222 392.472 764.97 375.889 779.548C364.633 789.5 350.563 802.067 338.101 813.227C316.293 832.831 280.213 862.288 261.922 875.558C244.334 888.226 226.144 900.793 219.913 904.311C215.893 906.624 211.772 909.036 210.868 909.841C208.154 911.851 226.747 894.258 232.375 889.432C239.812 882.897 269.861 852.737 275.992 845.398C288.554 830.519 308.454 802.168 318.403 785.077C337.498 752.102 352.071 710.782 358.905 670.467C361.015 658.001 361.518 651.667 361.518 638.698C361.417 621.306 360.412 613.364 356.995 603.109C348.654 578.377 317.097 576.266 282.725 598.082C278.102 600.998 271.972 605.421 269.057 607.935C266.243 610.347 263.831 612.057 263.831 611.654C263.831 611.252 266.947 604.516 270.866 596.675C286.846 564.101 305.941 542.889 339.81 520.067C363.829 503.982 398.502 489.706 423.627 485.483C427.245 484.88 431.164 484.176 432.37 483.975C434.883 483.372 435.586 481.462 433.275 481.462C432.471 481.462 425.134 479.25 416.893 476.536C400.713 471.207 387.346 467.286 357.297 459.344C301.72 444.465 276.695 434.814 259.309 421.543C238.807 405.96 233.681 395.806 207.049 319.098C185.542 257.068 168.959 218.463 148.759 182.873C140.417 168.296 117.402 132.908 108.156 120.542C86.4483 91.3868 58.4088 59.6178 22.3292 23.2242C9.56561 10.4563 -0.484436 -0.0998535 0.0180664 0.000671387C0.621033 0.000671387 3.03308 1.20709 5.54559 2.51404Z" fill="#4A71B8"/><path d="M1158.45 2.51404C1155.94 3.82098 1148.1 7.33972 1140.87 10.3558C1133.73 13.2713 1124.38 17.2927 1120.26 19.2028C1109.81 24.129 1096.14 30.4627 1086.6 35.0873C1082.17 37.1985 1074.03 41.0189 1068.51 43.7333C1054.44 50.3686 1000.47 77.312 980.569 87.5665C893.536 132.506 852.431 157.137 801.779 194.737C742.383 238.771 697.66 281.599 665.5 325.13C633.039 368.963 608.517 422.75 598.165 472.615C597.361 476.837 599.572 473.821 603.09 466.08C607.914 455.524 621.984 430.893 631.431 416.617C653.541 383.139 694.444 338.803 728.816 311.055C764.594 282.101 788.312 267.524 825.798 251.237C852.129 239.776 883.084 230.125 893.234 230.125C897.656 230.125 898.259 230.426 899.867 233.342C903.284 239.575 901.877 257.772 896.45 278.884C889.415 306.23 875.647 334.581 855.345 363.535C847.305 374.995 831.326 393.594 824.894 399.224C822.884 400.933 818.763 404.653 815.748 407.468C803.789 418.628 773.337 440.846 759.468 448.486C756.956 449.894 752.634 452.407 749.82 454.016C719.771 471.911 678.565 487.695 642.888 495.235C641.079 495.637 645.199 497.346 658.264 501.569C707.911 517.855 738.564 545.704 747.408 582.801C751.428 599.59 748.514 620.602 741.177 628.142C733.238 636.285 715.75 634.275 696.655 623.015C680.977 613.766 660.676 591.648 645.3 567.218C642.385 562.392 639.873 558.874 639.873 559.276C639.873 563.498 648.013 590.039 653.742 604.114C668.817 641.815 697.158 686.352 726.705 718.724C743.489 737.222 771.528 764.97 788.111 779.548C799.367 789.5 813.437 802.067 825.899 813.227C847.707 832.831 883.787 862.288 902.078 875.558C919.666 888.226 937.856 900.793 944.087 904.311C948.107 906.624 952.228 909.036 953.132 909.841C955.846 911.851 937.253 894.258 931.625 889.432C924.188 882.897 894.139 852.737 888.008 845.398C875.446 830.519 855.546 802.168 845.597 785.077C826.502 752.102 811.929 710.782 805.095 670.467C802.985 658.001 802.482 651.667 802.482 638.698C802.583 621.306 803.588 613.364 807.005 603.109C815.346 578.377 846.903 576.266 881.275 598.082C885.898 600.998 892.028 605.421 894.943 607.935C897.757 610.347 900.169 612.057 900.169 611.654C900.169 611.252 897.053 604.516 893.134 596.675C877.154 564.101 858.059 542.889 824.19 520.067C800.171 503.982 765.498 489.706 740.373 485.483C736.755 484.88 732.836 484.176 731.63 483.975C729.117 483.372 728.414 481.462 730.725 481.462C731.529 481.462 738.866 479.25 747.107 476.536C763.287 471.207 776.654 467.286 806.703 459.344C862.28 444.465 887.305 434.814 904.691 421.543C925.193 405.96 930.319 395.806 956.951 319.098C978.458 257.068 995.041 218.463 1015.24 182.873C1023.58 168.296 1046.6 132.908 1055.84 120.542C1077.55 91.3868 1105.59 59.6178 1141.67 23.2242C1154.43 10.4563 1164.48 -0.0998535 1163.98 0.000671387C1163.38 0.000671387 1160.97 1.20709 1158.45 2.51404Z" fill="#4A71B8"/><path d="M460.994 111.344C475.119 124.119 487.942 138.906 498.961 155.201C510.181 171.899 516.292 183.266 528.314 209.62C537.931 230.543 551.054 270.779 558.768 302.565C570.589 351.552 575.598 388.972 576.499 434.338L577 462L572.893 446.912C567.984 428.705 564.177 412.208 555.362 372.475C529.816 255.892 511.884 197.248 489.645 156.71C483.133 144.841 475.42 133.172 462.797 116.173C458.49 110.137 457.788 108.528 460.994 111.344Z" fill="#4A71B8"/><path d="M703.006 111.344C688.881 124.119 676.058 138.906 665.039 155.201C653.819 171.899 647.708 183.266 635.686 209.62C626.069 230.543 612.946 270.779 605.232 302.565C593.411 351.552 588.402 388.972 587.501 434.338L587 462L591.107 446.912C596.016 428.705 599.823 412.208 608.638 372.475C634.184 255.892 652.116 197.248 674.355 156.71C680.867 144.841 688.58 133.172 701.203 116.173C705.51 110.137 706.212 108.528 703.006 111.344Z" fill="#4A71B8"/><path d="M580.594 488.627C579.889 490.436 579.386 492.647 579.386 493.552C579.386 496.064 565.693 537.371 558.747 555.561C553.109 570.536 544.752 588.928 539.014 599.079L537 602.697L539.92 609.129C545.558 621.089 552.907 642.194 555.726 654.656C565.593 697.269 570.526 730.435 575.862 788.324C576.667 797.671 578.278 815.56 579.386 828.022C581.601 851.942 582.406 859.479 583.01 858.977C583.212 858.776 584.017 849.53 584.923 838.575C585.829 827.52 586.735 817.771 586.937 816.967C587.138 816.163 588.044 805.007 588.95 792.344C594.89 707.219 605.965 649.129 623.684 609.33L626 604.204L618.852 589.732C614.925 581.792 610.495 572.044 609.086 568.225C600.327 545.009 591.165 516.768 585.225 494.356C584.118 490.235 582.91 486.517 582.507 486.115C582.104 485.612 581.299 486.818 580.594 488.627Z" fill="#4A71B8"/>`;

const DAY = 86400000;
const iso = (d) => d.toISOString().slice(0, 10);

async function gql(query, variables) {
  const res = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: {
      Authorization: `bearer ${TOKEN}`,
      "Content-Type": "application/json",
      "User-Agent": "readme-activity-card",
    },
    body: JSON.stringify({ query, variables }),
  });
  const json = await res.json();
  if (!res.ok || json.errors) throw new Error(JSON.stringify(json.errors || json));
  return json.data;
}

async function fetchDays() {
  const q = `query($login:String!,$from:DateTime!,$to:DateTime!){
    user(login:$login){ createdAt
      contributionsCollection(from:$from,to:$to){
        contributionCalendar{ weeks{ contributionDays{ date contributionCount } } } } } }`;
  const first = await gql(`query($l:String!){user(login:$l){createdAt}}`, { l: USER });
  const created = new Date(first.user.createdAt);
  const now = new Date();
  const days = new Map();
  for (let y = created.getUTCFullYear(); y <= now.getUTCFullYear(); y++) {
    const from = new Date(Math.max(Date.UTC(y, 0, 1), created.getTime()));
    const to = new Date(Math.min(Date.UTC(y, 11, 31, 23, 59, 59), now.getTime()));
    const data = await gql(q, { login: USER, from: from.toISOString(), to: to.toISOString() });
    for (const w of data.user.contributionsCollection.contributionCalendar.weeks)
      for (const d of w.contributionDays) days.set(d.date, d.contributionCount);
  }
  return days;
}

function mockDays() {
  let seed = 2024;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const today = new Date(iso(new Date()) + "T00:00:00Z");
  const days = new Map();
  for (let i = 3 * 365; i >= 0; i--) {
    const d = new Date(today.getTime() - i * DAY);
    const wk = Math.floor(i / 7);
    const season = 0.5 + 0.5 * Math.sin(wk / 5.5);
    const dow = d.getUTCDay();
    const weekend = dow === 0 || dow === 6 ? 0.45 : 1;
    const quiet = rnd() < 0.28 + (1 - season) * 0.25;
    days.set(iso(d), quiet ? 0 : Math.floor(Math.pow(rnd(), 2.2) * 26 * season * weekend + 1));
  }
  return days;
}

function compute(days) {
  const today = new Date(iso(new Date()) + "T00:00:00Z");
  const all = [...days.entries()].sort((a, b) => a[0].localeCompare(b[0]));

  const byYear = new Map();
  let total = 0;
  for (const [date, n] of all) {
    const y = date.slice(0, 4);
    byYear.set(y, (byYear.get(y) || 0) + n);
    total += n;
  }

  let longest = 0, run = 0;
  for (const [, n] of all) { run = n > 0 ? run + 1 : 0; longest = Math.max(longest, run); }
  let current = 0;
  for (let t = today.getTime(); ; t -= DAY) {
    const n = days.get(iso(new Date(t))) || 0;
    if (n > 0) current++;
    else if (t === today.getTime()) continue;
    else break;
  }

  const start = new Date(today.getTime() - 364 * DAY);
  start.setUTCDate(start.getUTCDate() - start.getUTCDay());
  const weeks = [];
  for (let t = start.getTime(); t <= today.getTime(); t += 7 * DAY) {
    const col = [];
    for (let r = 0; r < 7; r++) {
      const d = new Date(t + r * DAY);
      col.push(d > today ? null : { date: iso(d), n: days.get(iso(d)) || 0 });
    }
    weeks.push(col);
  }
  const yearDays = weeks.flat().filter(Boolean);
  const lastYear = yearDays.reduce((a, d) => a + d.n, 0);
  const best = yearDays.reduce((a, d) => (d.n > a.n ? d : a), { n: 0, date: "" });
  let cuts = LEVEL_CUTS;
  if (!cuts) {
    const mx = Math.max(1, best.n);
    cuts = [1, 2, 3].map((i) => Math.ceil((mx * i) / 4));
    for (let i = 1; i < cuts.length; i++) if (cuts[i] <= cuts[i - 1]) cuts[i] = cuts[i - 1] + 1;
  }
  const level = (n) => (n === 0 ? 0 : n <= cuts[0] ? 1 : n <= cuts[1] ? 2 : n <= cuts[2] ? 3 : 4);
  return { total, byYear: [...byYear.entries()], longest, current, weeks, lastYear, best, level, today };
}

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const num = (n) => n.toLocaleString("en-US").replace(/,/g, ".");
const fmtDate = (d) => d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });
const fmtShort = (s) => fmtDate(new Date(s + "T00:00:00Z")).replace(/, \d{4}$/, "");

function rangeLabel(weeks) {
  const days = weeks.flat().filter(Boolean);
  const f = (iso) => {
    const d = new Date(iso + "T00:00:00Z");
    return `${d.toLocaleDateString("en-US", { month: "short", timeZone: "UTC" })} ${d.getUTCFullYear()}`;
  };
  return `${f(days[0].date)} \u2192 ${f(days[days.length - 1].date)}`;
}

function rngSeed(seed) {
  let s = (Math.abs(Math.floor(seed)) % 2147483646) + 1;
  return () => ((s = (s * 16807) % 2147483647) / 2147483647);
}

function smil(D, pts) {
  const P = pts.map(([t, v]) => [Math.max(0, Math.min(D, t)), v]);
  if (P[0][0] > 0) P.unshift([0, P[0][1]]);
  if (P[P.length - 1][0] < D) P.push([D, P[P.length - 1][1]]);
  for (let i = 1; i < P.length; i++) if (P[i][0] <= P[i - 1][0]) P[i][0] = P[i - 1][0] + 0.001;
  const v = P.map(([, x]) => x).join(";");
  const kt = P.map(([t]) => Math.min(1, t / D).toFixed(5)).join(";");
  return `<animate attributeName="opacity" values="${v}" keyTimes="${kt}" dur="${D}s" repeatCount="indefinite"/>`;
}

const win = (a, b, f = 0.25) => {
  const ff = Math.max(0.02, Math.min(f, (b - a) / 3));
  return [[a, 0], [a + ff, 1], [b - ff, 1], [b, 0]];
};

function eatingPlan(S, { gx, gy, pitch, cell, gridW }, rnd) {
  const { speed, padX, wave } = SNAKE;
  const half = cell / 2;
  const cx = (c) => gx + c * pitch + half;
  const cy = (r) => gy + r * pitch + half;
  const nW = S.weeks.length, lw = nW - 1;
  const lr = S.weeks[lw].map(Boolean).lastIndexOf(true);
  const DC = [1, 0, -1, 0], DR = [0, 1, 0, -1];
  const SI = (c, r, d) => (c * 7 + r) * 4 + d;
  const key = (c, r) => c * 7 + r;
  const valid = (c, r) => c >= 0 && c < nW && r >= 0 && r < 7 && !!S.weeks[c][r];
  const shuffle = (a) => {
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  };

  const bfs = (c0, r0, d0) => {
    const dist = new Int32Array(nW * 7 * 4).fill(-1), par = new Int32Array(nW * 7 * 4).fill(-1);
    const q = [SI(c0, r0, d0)];
    dist[q[0]] = 0;
    for (let h = 0; h < q.length; h++) {
      const s = q[h], d = s % 4, cr = (s - d) / 4, r = cr % 7, c = (cr - r) / 7;
      let moves = shuffle([0, 1, 2, 3]).filter((nd) => nd !== (d + 2) % 4 && valid(c + DC[nd], r + DR[nd]));
      if (!moves.length && valid(c + DC[(d + 2) % 4], r + DR[(d + 2) % 4])) moves = [(d + 2) % 4];
      for (const nd of moves) {
        const ns = SI(c + DC[nd], r + DR[nd], nd);
        if (dist[ns] >= 0) continue;
        dist[ns] = dist[s] + 1;
        par[ns] = s;
        q.push(ns);
      }
    }
    return { dist, par };
  };

  const pts = [];
  let dist = 0;
  const add = (x, y) => {
    if (pts.length) { const p = pts[pts.length - 1]; dist += Math.abs(x - p[0]) + Math.abs(y - p[1]); }
    pts.push([x, y]);
  };

  const ec = lr >= 1 ? lw : lw - 1;
  let c = ec, r = ec === lw ? Math.min(3, lr) : 3, dir = 0;
  add(gx - padX, cy(r));
  add(cx(c), cy(r));
  const entryT = dist / speed;

  const byLevel = new Map();
  S.weeks.forEach((col, cc) => col.forEach((d, rr) => {
    if (!d || d.n === 0) return;
    const l = S.level(d.n);
    if (!byLevel.has(l)) byLevel.set(l, []);
    byLevel.get(l).push([cc, rr]);
  }));
  const levels = [...byLevel.keys()].sort((a, b) => a - b);

  const eat = new Map(), phases = [];
  let left = new Map(), lastEatT = entryT;
  const tryEat = () => {
    if (left.delete(key(c, r))) { eat.set(key(c, r), dist / speed); lastEatT = dist / speed; }
  };
  const step = (s) => {
    dir = s % 4;
    const cr = (s - dir) / 4;
    r = cr % 7;
    c = (cr - r) / 7;
    add(cx(c), cy(r));
    tryEat();
  };
  const route = (par, s1) => {
    const s0 = SI(c, r, dir), seq = [];
    for (let s = s1; s !== s0; s = par[s]) seq.push(s);
    seq.reverse().forEach(step);
  };

  levels.forEach((lv) => {
    left = new Map(byLevel.get(lv).map(([cc, rr]) => [key(cc, rr), [cc, rr]]));
    const count = left.size, start = dist / speed, sweep = c < nW / 2 ? 1 : -1;
    lastEatT = start;
    tryEat();
    while (left.size) {
      const { dist: bd, par } = bfs(c, r, dir);
      let best = null, bestCost = Infinity;
      for (const [, [tc, tr]] of left) {
        let dm = -1, dd = 0;
        for (let d = 0; d < 4; d++) { const v = bd[SI(tc, tr, d)]; if (v >= 0 && (dm < 0 || v < dm)) { dm = v; dd = d; } }
        if (dm < 0) continue;
        const behind = sweep > 0 ? c - tc : tc - c;
        const cost = dm + (behind > 2 ? 6 + behind * 0.8 : 0) + rnd() * 2.5;
        if (cost < bestCost) { bestCost = cost; best = SI(tc, tr, dd); }
      }
      if (best === null) break;
      route(par, best);
    }
    phases.push({ level: lv, start, end: lastEatT, count });
  });

  const exitDir = c < nW / 2 ? 2 : 0, edge = exitDir === 2 ? 0 : lw;
  {
    const { dist: bd, par } = bfs(c, r, dir);
    let bs = -1, bm = Infinity;
    for (let rr = 0; rr < 7; rr++) {
      if (!valid(edge, rr)) continue;
      for (let d = 0; d < 4; d++) {
        if (d === (exitDir + 2) % 4) continue;
        const v = bd[SI(edge, rr, d)];
        if (v >= 0 && v < bm) { bm = v; bs = SI(edge, rr, d); }
      }
    }
    if (bs >= 0) route(par, bs);
    add(exitDir === 2 ? gx - padX : gx + gridW + padX, cy(r));
  }

  const T = dist / speed;
  const D = T + 0.3 + (nW - 1) * wave + 0.9 + 0.6;
  const slim = pts.filter((p, i) => {
    if (i === 0 || i === pts.length - 1) return true;
    const a = pts[i - 1], b = pts[i + 1];
    return !(((a[0] === p[0] && p[0] === b[0]) || (a[1] === p[1] && p[1] === b[1])) && (p[0] - a[0]) * (b[0] - p[0]) + (p[1] - a[1]) * (b[1] - p[1]) > 0);
  });
  return { pts: slim, T, D, eat, phases, entryT, lastEatT, levels };
}

function render(S) {
  const W = 900, PAD = 32, INNER = W - PAD * 2;
  const H = 584;
  const o = [];

  const HS = 30, CAP = 22, TOP = 18, HY = TOP + CAP;
  const IW = 32, IG = 8;
  const eq = [[16, 1.1, -0.2], [22, 0.8, -0.6], [12, 1.3, -0.4], [19, 0.9, -0.9]]
    .map(([h, p, d], i) => `<rect class="eq" style="--p:${p}s;--d:${d}s" x="${i * 9}" y="${CAP - h}" width="5" height="${h}" rx="2.5" fill="${PURPLE}"/>`).join("");
  o.push(`<g class="rise" style="animation-delay:.05s" transform="translate(${PAD} ${HY - CAP})">${eq}</g>`);
  o.push(`<text class="rise" style="animation-delay:.1s" x="${PAD + IW + IG}" y="${HY}" font-size="${HS}" font-weight="800" fill="${SAND}">Activity</text>`);
  o.push(`<text class="rise" style="animation-delay:.2s" x="${W - PAD}" y="${HY}" text-anchor="end" font-size="${HS}" font-weight="800" fill="url(#gText)" letter-spacing="-1">${num(S.total)}</text>`);
  o.push(`<text class="rise sys" style="animation-delay:.3s" x="${W - PAD}" y="${HY + 17}" text-anchor="end" font-size="10.5" fill="var(--mut)">all-time</text>`);

  const tiles = [
    [num(S.lastYear), "last 12 months"],
    [`${S.current} ${S.current === 1 ? "day" : "days"}`, "current streak"],
    [`${S.longest} ${S.longest === 1 ? "day" : "days"}`, "longest streak"],
    [S.best.n ? `${num(S.best.n)}` : "0", S.best.n ? `${fmtShort(S.best.date)} - best day` : "best day"],
  ];
  const tw = (INNER - 3 * 12) / 4;
  tiles.forEach(([v, l], i) => {
    const x = PAD + i * (tw + 12);
    o.push(`<g class="rise" style="animation-delay:${0.35 + i * 0.07}s">
      <rect x="${x}" y="${HY + 34}" width="${tw}" height="62" rx="12" fill="var(--tile)" stroke="var(--line)"/>
      <rect x="${x + 14}" y="${HY + 48}" width="3" height="34" rx="1.5" fill="${i % 2 ? BLUE : PURPLE}"/>
      <text x="${x + 28}" y="${HY + 66}" font-size="20" font-weight="700" fill="var(--fg)">${esc(v)}</text>
      <text x="${x + 28}" y="${HY + 84}" font-size="11.5" fill="var(--mut)">${esc(l)}</text></g>`);
  });

  const base = 330, maxH = 100;
  o.push(`<text class="rise" style="animation-delay:.6s" x="${PAD}" y="172" font-size="14" font-weight="600" fill="var(--fg)">Contributions by year</text>`);
  o.push(`<line x1="${PAD}" x2="${W - PAD}" y1="${base}" y2="${base}" stroke="var(--line)"/>`);
  o.push(`<line x1="${PAD}" x2="${W - PAD}" y1="${base - maxH / 2}" y2="${base - maxH / 2}" stroke="var(--line)" stroke-dasharray="2 6"/>`);
  const years = S.byYear;
  const maxV = Math.max(1, ...years.map(([, v]) => v));
  const slot = INNER / years.length;
  const bw = Math.min(64, slot * 0.56);
  const pts = [];
  years.forEach(([y, v], i) => {
    const cx = PAD + slot * (i + 0.5);
    const h = Math.max(5, (v / maxV) * maxH);
    const top = base - h;
    const last = i === years.length - 1;
    pts.push([cx, top]);
    o.push(`<rect class="bar" style="animation-delay:${0.8 + i * 0.1}s" x="${(cx - bw / 2).toFixed(1)}" y="${top.toFixed(1)}" width="${bw.toFixed(1)}" height="${h.toFixed(1)}" rx="7" fill="url(#${last ? "gBarHot" : "gBar"})"/>`);
    o.push(`<text class="fade sys" style="animation-delay:${1.2 + i * 0.1}s" x="${cx.toFixed(1)}" y="${(top - 22).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="${last ? 700 : 500}" fill="${last ? "var(--fg)" : "var(--mut)"}">${num(v)}</text>`);
    o.push(`<text class="sys" x="${cx.toFixed(1)}" y="${base + 18}" text-anchor="middle" font-size="12" fill="var(--mut)">${y}</text>`);
  });
  if (pts.length > 1) {
    const d = pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)},${(y - 10).toFixed(1)}`).join(" ");
    o.push(`<path class="draw" pathLength="1" d="${d}" fill="none" stroke="url(#gLine)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`);
    pts.forEach(([x, y], i) => o.push(`<circle class="fade" style="animation-delay:${1.4 + i * 0.1}s" cx="${x.toFixed(1)}" cy="${(y - 10).toFixed(1)}" r="3.5" fill="var(--bg)" stroke="${PURPLE}" stroke-width="2"/>`));
  }

  const gx = PAD + 30, gy = 408, pitch = 15, cell = 12;
  const gridW = S.weeks.length * pitch;
  const rnd = rngSeed(process.env.SEED ? +process.env.SEED : Math.floor(Date.now() / DAY));
  const plan = SNAKE_ON ? eatingPlan(S, { gx, gy, pitch, cell, gridW }, rnd) : { pts: [], T: 0, D: 1, eat: new Map(), phases: [], levels: [] };
  const Dr = +plan.D.toFixed(3);

  o.push(`<text class="rise" style="animation-delay:.7s" x="${PAD}" y="386" font-size="14" font-weight="600" fill="var(--fg)">${rangeLabel(S.weeks)}</text>`);
  ["Mon", "Wed", "Fri"].forEach((t, i) => o.push(`<text class="sys" x="${PAD}" y="${gy + (1 + i * 2) * pitch + 10}" font-size="10" fill="var(--mut)">${t}</text>`));
  let lastMonth = -1, lastLabelCol = -9;
  S.weeks.forEach((col, w) => {
    const first = col.find(Boolean);
    if (!first) return;
    const m = new Date(first.date + "T00:00:00Z").getUTCMonth();
    if (m !== lastMonth && w - lastLabelCol >= 3) {
      o.push(`<text class="sys" x="${gx + w * pitch}" y="${gy - 8}" font-size="10" fill="var(--mut)">${new Date(first.date + "T00:00:00Z").toLocaleDateString("en-US", { month: "short", timeZone: "UTC" })}</text>`);
      lastLabelCol = w;
    }
    lastMonth = m;
  });
  let cells = "";
  S.weeks.forEach((col, w) =>
    col.forEach((d, r) => {
      if (!d) return;
      const l = S.level(d.n);
      const rect = `<rect class="c l${l}" style="--f:${(0.7 + w * 0.012 + r * 0.01).toFixed(2)}s" x="${gx + w * pitch}" y="${gy + r * pitch}" width="${cell}" height="${cell}" rx="3"/>`;
      const e = plan.eat.get(w * 7 + r);
      if (e === undefined) {
        cells += rect;
      } else {
        const R = plan.T + 0.3 + w * SNAKE.wave;
        const under = `<rect class="c l0" style="--f:${(0.7 + w * 0.012 + r * 0.01).toFixed(2)}s" x="${gx + w * pitch}" y="${gy + r * pitch}" width="${cell}" height="${cell}" rx="3"/>`;
        cells += `${under}<g class="eatfx">${smil(Dr, [[0, 1], [e, 1], [e + SNAKE.fade, 0], [R, 0], [R + 0.9, 1]])}${rect}</g>`;
      }
    })
  );
  o.push(`<g>${cells}</g>`);
  const lw = S.weeks.length - 1;
  const lr = S.weeks[lw].map(Boolean).lastIndexOf(true);
  let snakeDef = "";
  if (SNAKE_ON) {
    const d = plan.pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join("");
    snakeDef = `<path id="snakePath" d="${d}" fill="none"/>`;
    const lag = SNAKE.spacing / SNAKE.speed;
    const kt = `0;${(plan.T / Dr).toFixed(5)};1`;
    const anim = (i, rot) => `<animateMotion dur="${Dr}s" repeatCount="indefinite" begin="${(i * lag).toFixed(3)}s" keyPoints="0;1;1" keyTimes="${kt}" calcMode="linear"${rot ? ' rotate="auto"' : ""}><mpath href="#snakePath" xlink:href="#snakePath"/></animateMotion>`;
    let body = "";
    for (let i = SNAKE.bodyN; i >= 1; i--) {
      const r = (3.6 - (i / SNAKE.bodyN) * 1.6).toFixed(2);
      body += `<circle r="${r}" fill="${PURPLE}" fill-opacity="${(0.9 - i * 0.08).toFixed(2)}">${anim(i, false)}</circle>`;
    }
    const head = `<g>${anim(0, true)}<circle r="4.3" fill="${DIM}" stroke="${DIM}" stroke-opacity=".45" stroke-width=".8"/><circle cx="1.9" cy="-1.6" r=".7" fill="#0F0F0F"/><circle cx="1.9" cy="1.6" r=".7" fill="#0F0F0F"/></g>`;
    o.push(`<clipPath id="gridClip"><rect x="${gx - 1}" y="${gy - 1}" width="${gridW + 2}" height="${7 * pitch}"/></clipPath>`);
    o.push(`<g class="snake" clip-path="url(#gridClip)">${body}${head}</g>`);
  }
  o.push(`<rect class="today" x="${gx + lw * pitch - 2}" y="${gy + lr * pitch - 2}" width="${cell + 4}" height="${cell + 4}" rx="4.5" fill="none" stroke="${DIM}" stroke-width="1.5"/>`);

  const lx = W - PAD - 5 * pitch - 70;
  o.push(`<text class="sys" x="${lx}" y="${gy + 7 * pitch + 22}" font-size="10" fill="var(--mut)">Less</text>`);
  for (let i = 0; i < 5; i++) o.push(`<rect class="l${i}" x="${lx + 28 + i * pitch}" y="${gy + 7 * pitch + 13}" width="${cell}" height="${cell}" rx="3"/>`);
  o.push(`<text class="sys" x="${lx + 28 + 5 * pitch + 4}" y="${gy + 7 * pitch + 22}" font-size="10" fill="var(--mut)">More</text>`);
  o.push(`<rect x="${PAD + 30 + 1}" y="${gy + 7 * pitch + 14}" width="10" height="10" rx="3" fill="none" stroke="${DIM}" stroke-width="1.5"/>`);
  o.push(`<text class="sys" x="${PAD + 30 + 18}" y="${gy + 7 * pitch + 22}" font-size="10" fill="var(--mut)">today</text>`);

  plan.phases.forEach((ph) => {
    const rx = lx + 28 + ph.level * pitch, ry = gy + 7 * pitch + 13;
    o.push(`<g opacity="0">${smil(Dr, win(ph.start, ph.end))}<rect class="ring" x="${rx - 2.5}" y="${ry - 2.5}" width="${cell + 5}" height="${cell + 5}" rx="5" fill="none" stroke="${SAND}" stroke-width="1.4"/></g>`);
  });

  if (SNAKE_ON) o.push(`<text class="sys stat" x="${W - PAD}" y="380" text-anchor="end" font-size="10.5" fill="var(--mut)">snake eating contributions</text>`);

  o.push(`<line x1="${PAD}" x2="${W - PAD}" y1="${H - 40}" y2="${H - 40}" stroke="var(--line)"/>`);
  o.push(`<text class="sys" x="${PAD}" y="${H - 18}" font-size="10.5" fill="var(--mut)">${fmtDate(new Date())} · Refreshed daily</text>`);
  o.push(`<text class="sys" x="${W - PAD}" y="${H - 18}" text-anchor="end" font-size="10.5" fill="var(--mut)">${gridW ? S.weeks.flat().filter(Boolean).length : 0} days shown</text>`);
  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="GitHub activity of ${esc(USER)}: ${num(S.total)} contributions in total">
<title>${esc(USER)}: ${num(S.total)} contributions</title>
<defs>
  <linearGradient id="gBar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${BLUE}"/><stop offset="1" stop-color="${BLUE}" stop-opacity=".35"/></linearGradient>
  <linearGradient id="gBarHot" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${PURPLE}"/><stop offset="1" stop-color="${PURPLE}" stop-opacity=".4"/></linearGradient>
  <linearGradient id="gLine" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${BLUE}"/><stop offset="1" stop-color="${PURPLE}"/></linearGradient>
  <linearGradient id="gText" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="var(--t1)"/><stop offset="1" stop-color="var(--t2)"/></linearGradient>
  <clipPath id="card"><rect width="${W}" height="${H}" rx="22"/></clipPath>
  ${snakeDef}
</defs>
<style>
  :root{--bg:#0F0F0F;--tile:#161616;--line:#262626;--fg:${DIM};--mut:#8F8D9C;--t1:${DIM};--t2:#B7AEFF;
        --l0:#1C1C1C;--l1:#324D7E;--l2:${BLUE};--l3:#5549B2;--l4:${PURPLE}}
  ${FONT_B64 ? `@font-face{font-family:"BLUUXART";src:url(data:font/woff2;base64,${FONT_B64}) format("woff2");font-weight:400;font-style:normal}` : ""}
  text{font-family:"BLUUXART",-apple-system,"Segoe UI",Helvetica,Arial,sans-serif}
  text:not(.sys){font-weight:400!important;font-synthesis:none}
  text.sys{font-family:-apple-system,"Segoe UI",Helvetica,Arial,sans-serif}
  .l0{fill:var(--l0)}.l1{fill:var(--l1)}.l2{fill:var(--l2)}.l3{fill:var(--l3)}.l4{fill:var(--l4)}
  .c{animation:appear .5s ease-out backwards var(--f)}
  .c{transform-box:fill-box;transform-origin:center}
  .logo{opacity:.020}.logo path{fill:${DIM}}
  .bar{transform-box:fill-box;transform-origin:50% 100%;animation:grow .9s cubic-bezier(.2,.8,.2,1) backwards}
  .rise{animation:rise .7s ease-out backwards}
  .fade{animation:fade .6s ease-out backwards}
  .draw{stroke-dasharray:1;animation:draw 1.4s ease-out 1.1s backwards}
  .eq{transform-box:fill-box;transform-origin:50% 100%;animation:eq var(--p) ease-in-out infinite var(--d)}
  .star{animation:twinkle var(--p) ease-in-out infinite var(--s)}
  .heart{animation:beat 3.4s ease-in-out infinite var(--s)}
  .snake{opacity:.5}
  .ring{animation:ringp 1.2s ease-in-out infinite}
  .today{animation:fade .6s ease-out 2s backwards}
  @keyframes eq{0%,100%{transform:scaleY(.35)}50%{transform:scaleY(1)}}
  @keyframes appear{from{opacity:0}}
  @keyframes ringp{0%,100%{stroke-opacity:.5}50%{stroke-opacity:1}}
  @keyframes twinkle{0%,100%{opacity:.08}50%{opacity:.75}}
  @keyframes beat{0%,100%{opacity:0}40%{opacity:.55}60%{opacity:.35}}
  @keyframes grow{from{transform:scaleY(0)}}
  @keyframes rise{from{opacity:0;transform:translateY(8px)}}
  @keyframes fade{from{opacity:0}}
  @keyframes draw{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}
  @media (prefers-reduced-motion: reduce){*{animation:none!important}.snake,.ring,.stat{display:none}.eatfx{opacity:1!important}.star{opacity:.35}}
</style>
<g clip-path="url(#card)">
  <rect width="${W}" height="${H}" fill="var(--bg)"/>
  <g class="logo" transform="translate(${(W - 440) / 2} ${(H - 344) / 2 - 6}) scale(${440 / 1164})">${LOGO}</g>
  ${sky(W, H)}
  ${o.join("\n  ")}
</g>
</svg>
`;
}

function sky(W, H) {
  let seed = 42;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const out = [];
  for (let i = 0; i < 90; i++) {
    const r = (0.5 + rnd() * 0.8).toFixed(2);
    out.push(`<circle class="star" style="--p:${(2.5 + rnd() * 4).toFixed(1)}s;--s:-${(rnd() * 6).toFixed(1)}s" cx="${(rnd() * W).toFixed(0)}" cy="${(rnd() * H).toFixed(0)}" r="${r}" fill="${DIM}"/>`);
  }
  for (let i = 0; i < 7; i++) {
    const x = 40 + rnd() * (W - 80), y = 20 + rnd() * (H - 60), k = (0.7 + rnd() * 0.5).toFixed(2);
    out.push(`<g transform="translate(${x.toFixed(0)} ${y.toFixed(0)}) scale(${k})"><path class="heart" style="--s:-${(rnd() * 3.4).toFixed(1)}s" d="M0 2.4C-4.2-.8-2.6-3.9 0-1.8 2.6-3.9 4.2-.8 0 2.4Z" fill="${PURPLE}"/></g>`);
  }
  return out.join("\n  ");
}

if (!TOKEN && !MOCK) {
  console.error("Set GH_TOKEN (and GH_USER), or run with MOCK=1 for a preview with fake data.");
  process.exit(1);
}
const days = MOCK ? mockDays() : await fetchDays();
const svg = render(compute(days));
mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, svg);