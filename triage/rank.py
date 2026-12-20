#!/usr/bin/env python3
"""Score harvested OEIS candidates for 'one more term looks reachable'.

Reads data/candidates.json (from fetch_candidates.py), writes a ranked table.
Heuristics only -- the shortlist still has to be read by a human.
"""
import json, os, sys
from fractions import Fraction

HERE = os.path.dirname(__file__)
IN  = sys.argv[1] if len(sys.argv) > 1 else os.path.join(HERE, "..", "data", "candidates.json")
OUT = os.environ.get("SHORTLIST", os.path.join(HERE, "..", "data", "shortlist.tsv"))

# Keywords that disqualify outright.
BLOCK = {
    "hard",   # editors say it needs new ideas, not compute
    "dead",   # withdrawn
    "fini",   # proven finite; may already be complete
    "full",   # all terms present by definition
    "dumb", "less",   # flagged uninteresting
    "base",   # base-dependent; usually trivial-but-dull to extend
    "cons", "cofr", "frac",  # digit/continued-fraction expansions
}

def terms(entry):
    raw = (entry.get("data") or "").split(",")
    out = []
    for t in raw:
        t = t.strip()
        if not t:
            continue
        try:
            out.append(int(t))
        except ValueError:
            return out
    return out

def growth(ts):
    """Median ratio between consecutive late terms; None if not meaningful."""
    tail = [t for t in ts[-6:] if t > 0]
    if len(tail) < 3:
        return None
    ratios = sorted(Fraction(b, a) for a, b in zip(tail, tail[1:]) if a > 0)
    if not ratios:
        return None
    return float(ratios[len(ratios) // 2])

def score(entry):
    kw = set((entry.get("keyword") or "").split(","))
    if "more" not in kw or kw & BLOCK:
        return None
    ts = terms(entry)
    n = len(ts)
    if n < 5 or n > 40:
        return None
    last = max(ts[-1], 1)
    g = growth(ts)

    s = 0.0
    # Sweet spot: enough terms to verify against, few enough to leave headroom.
    s += 30 - abs(n - 12) * 1.8
    # Next term should plausibly fit in reach. Penalise astronomical tails.
    digits = len(str(last))
    s += 25 - max(0, digits - 12) * 2.5
    # Slow growth means the next term is a modest multiple of the last.
    if g is not None:
        s += 20 - min(20, max(0, (g - 2) * 3))
    else:
        s -= 5
    # Counting problems are what we want.
    if "nonn" in kw:
        s += 8
    if "easy" in kw:
        s += 6           # editors think terms are cheap to produce
    if "nice" in kw:
        s += 4
    if "tabl" in kw or "tabf" in kw:
        s -= 10          # tables: "next term" is ambiguous
    if "walk" in kw or "look" in kw:
        s -= 5
    return s

def main():
    if not os.path.exists(IN):
        sys.exit(f"missing {IN} -- run fetch_candidates.py first")
    entries = json.load(open(IN))
    rows = []
    for e in entries:
        s = score(e)
        if s is None:
            continue
        ts = terms(e)
        rows.append((s, e["number"], len(ts), ts[-1] if ts else 0,
                     growth(ts), e.get("keyword", ""), (e.get("name") or "")[:90]))
    rows.sort(reverse=True)
    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    with open(OUT, "w") as f:
        f.write("score\tA\tterms\tlast\tgrowth\tkeywords\tname\n")
        for r in rows:
            g = f"{r[4]:.2f}" if r[4] is not None else ""
            f.write(f"{r[0]:.1f}\tA{r[1]:06d}\t{r[2]}\t{r[3]}\t{g}\t{r[5]}\t{r[6]}\n")
    print(f"{len(rows)} candidates survived filtering -> {OUT}")
    for r in rows[:25]:
        g = f"{r[4]:.2f}" if r[4] is not None else "-"
        print(f"{r[0]:6.1f}  A{r[1]:06d}  n={r[2]:<3} growth={g:<7} {r[6]}")

if __name__ == "__main__":
    main()
