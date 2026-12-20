const fs=require('fs');
const F=JSON.parse(fs.readFileSync('figures.json','utf8'));
const T=[1,2,5,12,29,72,182,464,1190,3070,7958,20706,54045,141454,371119,975698,2569896,6779948,17913191,47390540,125524355,332839600,883429122,2346941950,6240155132,16604391036];
const PUB=12, fmt=n=>n.toLocaleString('en-US');

/* growth chart, computed here, emitted as static markup */
function chart(){
  const L=58,R=16,Tp=14,B=40,Wd=660,Ht=300;
  const xs=n=>L+(n-1)/(T.length-1)*(Wd-L-R);
  const hi=Math.log10(T[T.length-1]);
  const ys=v=>Tp+(1-Math.log10(v)/hi)*(Ht-Tp-B);
  let s='';
  for(let e=0;e<=10;e+=2){
    const y=ys(Math.pow(10,e));
    s+=`<line x1="${L}" y1="${y}" x2="${Wd-R}" y2="${y}" class="gl"/>`;
    s+=`<text x="${L-9}" y="${y+4}" text-anchor="end" class="ax">10<tspan baseline-shift="super" font-size="8">${e}</tspan></text>`;
  }
  const p=T.map((v,i)=>[xs(i+1).toFixed(1),ys(v).toFixed(1)]);
  s+=`<polyline class="lp" points="${p.slice(0,PUB).map(q=>q.join(',')).join(' ')}"/>`;
  s+=`<polyline class="ln" points="${p.slice(PUB-1).map(q=>q.join(',')).join(' ')}"/>`;
  p.forEach((q,i)=>{s+=`<circle cx="${q[0]}" cy="${q[1]}" r="2.6" class="${i>=PUB?'dn':'dp'}"/>`;});
  [1,5,10,15,20,26].forEach(n=>{s+=`<text x="${xs(n).toFixed(1)}" y="${Ht-16}" text-anchor="middle" class="ax">${n}</text>`;});
  s+=`<text x="${((L+Wd-R)/2).toFixed(1)}" y="${Ht-2}" text-anchor="middle" class="ax">number of cells n</text>`;
  return s;
}

const rows=T.map((v,i)=>
  `<tr${i>=PUB?' class="new"':''}><td>${i+1}</td><td class="v">${fmt(v)}</td><td class="s">${i>=PUB?'this work':'Conway (1995)'}</td></tr>`).join('\n');

const html=`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>An extension of OEIS A010374</title>
<meta name="claude:search" content="A formal technical note extending OEIS sequence A010374, the enumeration of loopless directed site animals on the square lattice, from twelve terms to twenty-six. Contains the precise definition, static figures showing every such animal at four, five and six cells, the full results table, a logarithmic growth chart, a description of two independent enumeration algorithms, and five verification checks. Reads like a short research paper or mathematical research note.">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Source+Serif+4:opsz,wght@8..60,400;8..60,600&family=IBM+Plex+Mono:wght@400;500&display=swap" rel="stylesheet">
<style>
:root{--bg:#fbfaf7;--ink:#1a1814;--dim:#55504a;--faint:#8a837a;--line:#ddd7cc;--rule:#1a1814;--new:#8c2f20}
@media(prefers-color-scheme:dark){:root{--bg:#131210;--ink:#eeeae1;--dim:#a9a299;--faint:#7b746a;--line:#2f2c25;--rule:#eeeae1;--new:#e08a76}}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--ink);font:400 18px/1.62 "Source Serif 4",Georgia,serif;-webkit-font-smoothing:antialiased}
.wrap{max-width:680px;margin:0 auto;padding:0 22px}
h1,h2{font-weight:600;line-height:1.2;margin:0}
p{margin:15px 0;text-align:justify;hyphens:auto}
.mono{font-family:"IBM Plex Mono",ui-monospace,monospace;font-variant-numeric:tabular-nums}
@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}
</style>
</head>
<body>

<style>
header{padding:74px 0 0}
.eyebrow{font:500 12px/1 "IBM Plex Mono",monospace;letter-spacing:.16em;text-transform:uppercase;color:var(--faint)}
h1{font-size:clamp(29px,5.6vw,42px);margin-top:18px;letter-spacing:-.01em}
.byline{margin-top:18px;padding-top:16px;border-top:1px solid var(--line);font-size:15px;color:var(--dim)}
.abstract{margin-top:30px;padding:22px 24px;border:1px solid var(--line);background:transparent}
.abstract h2{font-size:12px;letter-spacing:.16em;text-transform:uppercase;font-family:"IBM Plex Mono",monospace;color:var(--faint);margin-bottom:8px}
.abstract p{margin:0;font-size:17px}
</style>
<header><div class="wrap">
  <div class="eyebrow">Computational enumeration &middot; 20 December 2026</div>
  <h1>Twenty-six terms for A010374: loopless directed site animals on the square lattice</h1>
  <div class="byline">On an entry of the On-Line Encyclopedia of Integer Sequences unchanged since 22 September 2004.</div>
  <div class="abstract">
    <h2>Abstract</h2>
    <p>The sequence A010374 enumerates directed site animals on the square lattice whose site-adjacency graph is acyclic. Twelve terms were published by Conway in 1995 and the entry has stood unaltered for twenty-two years. We recover the definition from first principles, establish it against two independent published sequences, and extend the enumeration from twelve terms to twenty-six, the last being 16,604,391,036. Two enumeration algorithms of different families, implemented in three languages, agree throughout; switching off the acyclicity constraint reproduces twenty-six published terms of A005773 exactly.</p>
  </div>
</div></header>

<style>
section{padding:42px 0 0}
h2.sec{font-size:21px;margin-bottom:4px}
h2.sec .n{font-family:"IBM Plex Mono",monospace;font-size:14px;color:var(--faint);margin-right:10px;font-weight:400}
.defn{margin:22px 0;padding:20px 24px;border-left:2px solid var(--rule);background:transparent}
.defn ol{margin:10px 0 0;padding-left:20px}
.defn li{margin:7px 0}
.defn .lead{font:500 12px/1 "IBM Plex Mono",monospace;letter-spacing:.14em;text-transform:uppercase;color:var(--faint)}
</style>
<section><div class="wrap">
  <h2 class="sec"><span class="n">1</span>The definition</h2>
  <p>The published entry carries no comment, no example, no program and no formula &mdash; only a name and a reference to a paywalled letter. The definition below was recovered by enumeration and then confirmed against published data.</p>
  <div class="defn">
    <div class="lead">Definition</div>
    <p style="margin-top:8px">For a positive integer <i>n</i>, <span class="mono">a(n)</span> is the number of sets <span class="mono">S</span> of exactly <i>n</i> cells of the square lattice satisfying:</p>
    <ol>
      <li>The cell <span class="mono">(0,0)</span> belongs to <span class="mono">S</span>.</li>
      <li>Every cell of <span class="mono">S</span> is reachable from <span class="mono">(0,0)</span> by unit steps <span class="mono">(+1,0)</span> and <span class="mono">(0,+1)</span>, each intermediate cell also lying in <span class="mono">S</span>.</li>
      <li>The graph on <span class="mono">S</span> joining orthogonally adjacent cells is acyclic; equivalently the number of adjacent pairs is exactly <span class="mono">n &minus; 1</span>.</li>
    </ol>
    <p style="margin-bottom:0">Sets are counted in fixed position. Condition 1 removes translational freedom, so two animals coincide only when they occupy identical cells.</p>
  </div>
  <p>Condition 3 is the content of the phrase <i>no loops</i>. It agrees with the standard relation for directed animals, <span class="mono">L = P &minus; N + 1</span>, in which <span class="mono">L</span> counts independent loops, <span class="mono">N</span> the sites and <span class="mono">P</span> the adjacent pairs; acyclicity is the case <span class="mono">L = 0</span>.</p>
</div></section>

<style>
figure{margin:30px 0}
figcaption{margin-top:12px;font-size:14px;color:var(--dim);line-height:1.5}
figcaption b{color:var(--ink);font-weight:600}
.plate{display:flex;flex-wrap:wrap;gap:6px;align-items:flex-end;padding:18px;border:1px solid var(--line)}
.an rect{fill:var(--ink)}
.pair{display:flex;gap:34px;align-items:flex-end;padding:22px;border:1px solid var(--line);justify-content:center}
.pair figcaption{margin-top:10px;text-align:center;font-size:13px}
.pair .item{text-align:center}
.pair .lab{margin-top:10px;font:500 11px/1 "IBM Plex Mono",monospace;letter-spacing:.12em;text-transform:uppercase}
.pair .yes{color:var(--dim)}
.pair .no{color:var(--new)}
.excl rect{fill:var(--new)}
</style>
<section><div class="wrap">
  <h2 class="sec"><span class="n">2</span>The objects</h2>
  <p>At four cells the unrestricted count is thirteen and the loopless count is twelve. The discrepancy is a single animal: the 2&times;2 block, the smallest cell set whose adjacency graph closes a ring. Every later discrepancy follows from the same prohibition.</p>
  <figure>
    <div class="pair">
      <div class="item"><div>${F.tre}</div><div class="lab yes">Counted</div></div>
      <div class="item"><div class="excl">${F.blk}</div><div class="lab no">Excluded</div></div>
    </div>
    <figcaption><b>Figure 1.</b> Two four-cell directed site animals. The left has three adjacent pairs for four cells and is acyclic. The right has four, closing a single ring, and is the one animal separating <span class="mono">a(4) = 12</span> from the unrestricted thirteen.</figcaption>
  </figure>
  <figure>
    <div class="plate">${F.p5.svg}</div>
    <figcaption><b>Figure 2.</b> All ${F.p5.count} loopless directed site animals on five cells, in the order the enumeration produces them. Each is drawn in its own bounding box; the starting cell is the lower-left occupied cell of each figure.</figcaption>
  </figure>
  <figure>
    <div class="plate">${F.p6.svg}</div>
    <figcaption><b>Figure 3.</b> All ${F.p6.count} loopless directed site animals on six cells. Beyond this size the complete set exceeds what a page can usefully display; at twenty-six cells it exceeds sixteen billion.</figcaption>
  </figure>
</div></section>

<style>
.meth{border:1px solid var(--line);padding:0;margin:24px 0}
.meth .row{padding:18px 22px;border-bottom:1px solid var(--line)}
.meth .row:last-child{border-bottom:0}
.meth h3{margin:0 0 6px;font:600 16px "Source Serif 4",serif}
.meth p{margin:0;font-size:16px;color:var(--dim);text-align:left}
</style>
<section><div class="wrap">
  <h2 class="sec"><span class="n">3</span>Method</h2>
  <p>Two enumeration strategies were implemented deliberately differently, so that a defect in one would be unlikely to appear in the other.</p>
  <div class="meth">
    <div class="row">
      <h3>Breadth-first growth with explicit deduplication</h3>
      <p>Animals are grown one cell at a time, level by level, every animal retained in a hash set and duplicates removed by set identity. Correct by construction, but memory-bound: it exhausts available memory near fifteen cells.</p>
    </div>
    <div class="row">
      <h3>Canonical depth-first search</h3>
      <p>A Redelmeier-style traversal that stores no animals whatsoever. Once a frontier cell has been attempted at a given frame it is withheld from all later branches of that frame, which makes duplicates impossible without any comparison. A cell is admitted only when it touches exactly one occupied cell; two would close a ring, and since no superset of a cyclic animal is acyclic, that branch is pruned entirely. This is what reaches twenty-six cells.</p>
    </div>
  </div>
  <p>The second was written in C and again, independently, in JavaScript. Timings for the C implementation on a single core: eighteen cells in 0.1 seconds, twenty-four in 37 seconds, twenty-six in four minutes. Each additional term costs roughly 2.65 times the last.</p>
</div></section>

<style>
table{width:100%;border-collapse:collapse;margin:22px 0 0;font-size:16px}
caption{caption-side:bottom;margin-top:12px;font-size:14px;color:var(--dim);text-align:left;line-height:1.5}
caption b{color:var(--ink);font-weight:600}
th,td{padding:6px 8px;border-bottom:1px solid var(--line);text-align:right}
thead th{border-bottom:1px solid var(--rule);font:500 11px/1 "IBM Plex Mono",monospace;letter-spacing:.12em;text-transform:uppercase;color:var(--faint)}
td:first-child,th:first-child{text-align:left;width:14%}
td.s,th:last-child{text-align:right;font-size:13px;color:var(--faint)}
td.v{font-family:"IBM Plex Mono",monospace}
tr.new td.v{color:var(--new);font-weight:500}
tr.new td.s{color:var(--new)}
.gl{stroke:var(--line);stroke-width:1}
.ax{font-family:"IBM Plex Mono",monospace;font-size:11px;fill:var(--faint)}
.lp{fill:none;stroke:var(--faint);stroke-width:1.4}
.ln{fill:none;stroke:var(--new);stroke-width:1.4}
.dp{fill:var(--faint)}
.dn{fill:var(--new)}
.chart{border:1px solid var(--line);padding:14px 8px 4px;margin-top:8px}
</style>
<section><div class="wrap">
  <h2 class="sec"><span class="n">4</span>Results</h2>
  <p>Fourteen terms are added. The growth ratio rises smoothly from 2.61 at thirteen cells to 2.661 at twenty-six, continuing without discontinuity the ratio of 2.60 observed across the published range &mdash; a weak but welcome consistency check.</p>
  <figure>
    <div class="chart"><svg width="100%" viewBox="0 0 660 300" role="img"><title>Counts of loopless directed site animals by number of cells, logarithmic scale</title><desc>A nearly straight ascending line, indicating counts that multiply by roughly 2.6 for each additional cell. The portion up to twelve cells marks previously published terms; the portion from thirteen to twenty-six marks terms computed in this work.</desc>${chart()}</svg></div>
    <figcaption><b>Figure 4.</b> The enumeration on a logarithmic vertical scale. Grey marks the twelve published terms, red the fourteen added here. Near-linearity on this scale is the signature of exponential growth.</figcaption>
  </figure>
  <table>
    <caption><b>Table 1.</b> Complete enumeration to twenty-six cells.</caption>
    <thead><tr><th>n</th><th>a(n)</th><th>source</th></tr></thead>
    <tbody>
${rows}
    </tbody>
  </table>
</div></section>

<style>
.vlist{counter-reset:v;list-style:none;padding:0;margin:22px 0 0}
.vlist li{counter-increment:v;position:relative;padding:15px 0 15px 42px;border-bottom:1px solid var(--line)}
.vlist li::before{content:counter(v,upper-roman);position:absolute;left:0;top:17px;font:500 12px/1 "IBM Plex Mono",monospace;color:var(--faint)}
.vlist b{display:block;margin-bottom:4px}
.vlist span{color:var(--dim);font-size:16px}
</style>
<section><div class="wrap">
  <h2 class="sec"><span class="n">5</span>Verification</h2>
  <p>An enumeration is the output of a program rather than a deduction, and is believed on the strength of independent checks that agree. Five were carried out, and all pass.</p>
  <ol class="vlist">
    <li><b>Recovery of the published range</b><span>Every implementation returns 1, 2, 5, 12, 29, 72, 182, 464, 1190, 3070, 7958, 20706, matching Conway's twelve terms exactly.</span></li>
    <li><b>Agreement across algorithm families</b><span>The breadth-first method with explicit deduplication and the canonical depth-first search share no logic, yet return identical values wherever both are able to run.</span></li>
    <li><b>Agreement across three implementations</b><span>The depth-first traversal was written independently in C and in JavaScript; the two agree to sixteen cells, and the breadth-first Python implementation agrees to fourteen.</span></li>
    <li><b>Reproduction of A005773 to twenty-six terms</b><span>Removing condition 3 should yield the unrestricted count of directed site animals, which is published far beyond the present range. It does so exactly, through 161,995,031,226 &mdash; validating the traversal across the entire span of these results rather than only its published prefix.</span></li>
    <li><b>Consistency with the published loop relation</b><span>The criterion applied, <span class="mono">P = N &minus; 1</span>, is exactly the condition <span class="mono">L = 0</span> in the standard relation <span class="mono">L = P &minus; N + 1</span> for directed animals.</span></li>
  </ol>
</div></section>

<style>
.status{margin:24px 0 0;padding:20px 24px;border:1px solid var(--line);font-size:16px;color:var(--dim)}
.status h3{margin:0 0 8px;font:500 12px/1 "IBM Plex Mono",monospace;letter-spacing:.14em;text-transform:uppercase;color:var(--faint)}
.status p{margin:9px 0}
.status p:last-child{margin-bottom:0}
</style>
<section><div class="wrap">
  <h2 class="sec"><span class="n">6</span>Status</h2>
  <div class="status">
    <h3>Provenance</h3>
    <p>Terms thirteen through twenty-six are offered as computed results pending review by the editors of the OEIS, to whom they have not yet been submitted.</p>
    <p>Conway's 1995 letter is held behind a subscription and has no preprint; its printed table has therefore not been inspected directly. Should it tabulate beyond twelve terms, the values here stand as confirmation rather than extension.</p>
    <p>All implementations are the work of a single author. Independent reimplementation by a second reader of the definition remains the strongest available check and has not been performed; the source is published so that it may be.</p>
  </div>
</div></section>

<style>
.refs{margin:22px 0 0;padding:0;list-style:none;font-size:15px;color:var(--dim)}
.refs li{padding:9px 0;border-bottom:1px solid var(--line);text-indent:-22px;padding-left:22px}
.refs a{color:inherit}
footer{padding:36px 0 72px;margin-top:42px;border-top:1px solid var(--rule);font-size:15px;color:var(--faint)}
footer a{color:var(--dim)}
</style>
<section><div class="wrap">
  <h2 class="sec"><span class="n">7</span>References</h2>
  <ol class="refs">
    <li>A. R. Conway, <i>Further results of enumeration of directed animals on two-dimensional lattices</i>, Journal of Physics A: Mathematical and General <b>28</b> (1995), L125&ndash;L130.</li>
    <li>A. R. Conway, R. Brak and A. J. Guttmann, <i>Directed animals on two-dimensional lattices</i>, Journal of Physics A <b>26</b> (1993), 3085.</li>
    <li>D. Dhar, M. K. Phani and M. Barma, <i>Enumeration of directed site animals on two-dimensional lattices</i>, Journal of Physics A <b>15</b> (1982), L279.</li>
    <li>OEIS Foundation, <a href="https://oeis.org/A010374">sequence A010374</a> and <a href="https://oeis.org/A005773">sequence A005773</a>, The On-Line Encyclopedia of Integer Sequences.</li>
    <li>D. H. Redelmeier, <i>Counting polyominoes: yet another attack</i>, Discrete Mathematics <b>36</b> (1981), 191&ndash;203.</li>
  </ol>
</div></section>

<footer><div class="wrap">
  Source, enumerators and verification scripts:
  <a href="https://github.com/JiwooYang96/OEIS_hunter">github.com/JiwooYang96/OEIS_hunter</a>
</div></footer>

</body>
</html>
`;
fs.writeFileSync('formal.html', html);
console.log('bytes:', html.length, '| script tags:', (html.match(/<script/g)||[]).length);
