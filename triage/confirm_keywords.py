#!/usr/bin/env python3
"""Confirm keywords for the top offline survivors via batched OEIS id queries.

The dumps carry no keywords, so this is the authoritative pass: keep only
entries tagged `more` and not `hard`, and record metadata for human reading.
"""
import json, os, sys, time, urllib.request, urllib.parse

HERE = os.path.dirname(os.path.abspath(__file__))
DATA = os.path.join(HERE, "..", "data")
BATCH, DELAY = 10, 2.0
BLOCK = {"hard", "dead", "fini", "full", "dumb", "less", "base",
         "cons", "cofr", "frac", "tabl", "tabf"}

def query(ids):
    q = "|".join("id:" + a for a in ids)
    url = "https://oeis.org/search?" + urllib.parse.urlencode({"q": q, "fmt": "json"})
    req = urllib.request.Request(url, headers={"User-Agent": "OEIS_hunter/0.1"})
    with urllib.request.urlopen(req, timeout=60) as r:
        b = json.loads(r.read().decode())
    return b if isinstance(b, list) else (b.get("results") or [])

def main():
    top = int(sys.argv[1]) if len(sys.argv) > 1 else 200
    cands = json.load(open(os.path.join(DATA, "offline_shortlist.json")))[:top]
    by_a = {c["a"]: c for c in cands}
    ids = list(by_a)
    kept, checked = [], 0
    for i in range(0, len(ids), BATCH):
        chunk = ids[i:i + BATCH]
        try:
            results = query(chunk)
        except Exception as e:
            print(f"batch {i} failed: {e}", file=sys.stderr)
            time.sleep(DELAY * 3)
            continue
        checked += len(results)
        for r in results:
            a = "A%06d" % r["number"]
            kw = set((r.get("keyword") or "").split(","))
            if "more" not in kw or kw & BLOCK:
                continue
            base = by_a.get(a, {})
            kept.append({
                "a": a,
                "offline_score": base.get("score"),
                "n_terms": base.get("n_terms"),
                "growth": base.get("growth"),
                "keywords": sorted(kw),
                "name": r.get("name"),
                "data": r.get("data"),
                "created": r.get("created", "")[:10],
                "time": r.get("time", "")[:10],
                "has_program": bool(r.get("program") or r.get("mathematica")),
                "n_comments": len(r.get("comment") or []),
                "n_links": len(r.get("link") or []),
            })
        print(f"checked {checked}/{len(ids)}  kept {len(kept)}", file=sys.stderr)
        time.sleep(DELAY)
    kept.sort(key=lambda d: -(d["offline_score"] or 0))
    out = os.path.join(DATA, "confirmed.json")
    json.dump(kept, open(out, "w"), indent=1)
    print(f"\n{len(kept)} confirmed `more`, not `hard` -> {out}\n")
    for d in kept[:40]:
        g = f"{d['growth']:.2f}" if d["growth"] is not None else "-"
        prog = "P" if d["has_program"] else " "
        print(f"{d['a']} n={d['n_terms']:<3} g={g:<6} {prog} upd={d['time']} {d['name'][:66]}")

if __name__ == "__main__":
    main()
