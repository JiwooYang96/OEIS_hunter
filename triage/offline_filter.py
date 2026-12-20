#!/usr/bin/env python3
"""Offline prefilter over the full OEIS dumps (names.gz + stripped.gz).

No keywords in the dumps, so this filters on two things we CAN see:
  * the name looks like a combinatorial enumeration ("number of X with n Y")
  * the term list is short, which is the gap signal we are hunting
Survivors get their keywords confirmed against the API later.
"""
import gzip, os, re, sys, json
from fractions import Fraction

HERE = os.path.dirname(os.path.abspath(__file__))
DATA = os.path.join(HERE, "..", "data")

# Vocabulary of things that get *enumerated* -- these are the problems where a
# better search program, not a new theorem, pushes the sequence forward.
TOPIC = re.compile(r"""\b(
 polyomino|polyominoes|polyiamond|polyhex|polycube|polyabolo|polyplet|
 animals?|tiling|tilings|tile[sd]?|tessellat\w+|
 lattice|self-avoiding|polygon|polyline|
 graphs?|digraphs?|multigraphs?|hypergraphs?|trees?|forests?|planar|
 triangulations?|dissections?|subdivisions?|
 packing|packings|covering|coverings|
 matroids?|posets?|lattices|semigroups?|quasigroups?|loops?|
 permutations?|involutions?|derangements?|
 partitions?|compositions?|
 necklaces?|bracelets?|
 polytopes?|simplicial|arrangements?|configurations?|
 matchings?|colou?rings?|
 latin\s+square|magic\s+square|queens?|knights?|
 labeled|labelled|unlabeled|unlabelled|non-isomorphic|nonisomorphic|
 knots?|links?|braids?|
 words?|strings?|sequences\s+of\s+length
)\b""", re.X | re.I)

# Things that are grinds or base-dependent, not enumeration.
REJECT = re.compile(r"""(
 \bis\s+prime\b|\bprimes?\b|semiprime|pseudoprime|
 decimal\s+expansion|continued\s+fraction|digits?\s+of|
 \bbase\s+\d|palindrom|repunit|repdigit|
 \bn-th\s+prime\b|factorial\s+base|
 smallest\s+number\s+such\s+that|least\s+number\s+such\s+that|
 numbers?\s+k\s+such\s+that
)""", re.X | re.I)

# Enumeration names almost always have this shape.
SHAPE = re.compile(r"^(number|total number|no\.)\s+of\b", re.I)

# Geometric / spatial enumeration -- these are the ones that can be DRAWN.
VISUAL = re.compile(r"""\b(
 polyomino|polyominoes|polyiamond|polyhex|polycube|polyabolo|polyplet|
 tiling|tilings|tile[sd]?|tessellat\w+|lattice|self-avoiding|
 packing|packings|covering|coverings|
 triangulations?|dissections?|polygons?|polytopes?|
 queens?|knights?|rooks?|magic\s+square|latin\s+square|
 knots?|links?|braids?|planar|animals?|arrangements?
)\b""", re.X | re.I)

# Abstract set/multiset bookkeeping -- valid targets, but nothing to look at.
ABSTRACT = re.compile(r"""\b(
 multiset\s+partitions?|set\s+systems?|antichains?|
 self-dual|T_0|weight-n|multisets?
)\b""", re.X | re.I)

def load_names():
    out = {}
    with gzip.open(os.path.join(DATA, "names.gz"), "rt", errors="replace") as f:
        for line in f:
            if line.startswith("A"):
                a, _, name = line.partition(" ")
                out[a] = name.strip()
    return out

def load_terms():
    out = {}
    with gzip.open(os.path.join(DATA, "stripped.gz"), "rt", errors="replace") as f:
        for line in f:
            if not line.startswith("A"):
                continue
            a, _, rest = line.partition(" ")
            ts = []
            for t in rest.strip().strip(",").split(","):
                t = t.strip()
                if not t:
                    continue
                try:
                    ts.append(int(t))
                except ValueError:
                    break
            out[a] = ts
    return out

def growth(ts):
    tail = [t for t in ts[-6:] if t > 0]
    if len(tail) < 3:
        return None
    rs = sorted(Fraction(b, a) for a, b in zip(tail, tail[1:]) if a > 0)
    return float(rs[len(rs) // 2]) if rs else None

def main():
    max_terms = int(sys.argv[1]) if len(sys.argv) > 1 else 18
    names, terms = load_names(), load_terms()
    print(f"loaded {len(names)} names, {len(terms)} term lists", file=sys.stderr)
    rows = []
    for a, name in names.items():
        ts = terms.get(a) or []
        if not (4 <= len(ts) <= max_terms):
            continue
        if REJECT.search(name) or not TOPIC.search(name):
            continue
        shape_bonus = 12 if SHAPE.match(name) else 0
        last = max(ts[-1], 1)
        g = growth(ts)
        s = shape_bonus
        s += 28 - abs(len(ts) - 11) * 2.0          # headroom sweet spot
        s += 22 - max(0, len(str(last)) - 10) * 3  # tail still tractable
        # Growth: we want steady exponential-ish, not flat and not explosive.
        if g is None:
            s -= 10
        elif g < 1.15:
            s -= 14                                # flat/irregular tail
        elif g <= 4.5:
            s += 20 - abs(g - 2.5) * 2.0
        else:
            s += max(-10.0, 20 - (g - 4.5) * 4.0)
        if VISUAL.search(name):
            s += 18                                # can be rendered
        if ABSTRACT.search(name):
            s -= 12
        rows.append((s, a, len(ts), last, g, name))
    rows.sort(reverse=True)
    out = os.path.join(DATA, "offline_shortlist.json")
    json.dump([{"a": r[1], "score": round(r[0], 1), "n_terms": r[2],
                "last": str(r[3]), "growth": r[4], "name": r[5]} for r in rows],
              open(out, "w"), indent=1)
    print(f"{len(rows)} survivors -> {out}", file=sys.stderr)
    for r in rows[:30]:
        g = f"{r[4]:.2f}" if r[4] is not None else "-"
        print(f"{r[0]:6.1f} {r[1]} n={r[2]:<3} g={g:<8} {r[5][:78]}")

if __name__ == "__main__":
    main()
