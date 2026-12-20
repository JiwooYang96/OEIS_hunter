#!/usr/bin/env python3
"""Harvest OEIS entries tagged `more` but not `hard`, caching raw JSON.

Needs network access to oeis.org. Run once; everything downstream is offline.
"""
import json, os, sys, time, urllib.request, urllib.parse

QUERY = "keyword:more -keyword:hard"
OUT = os.path.join(os.path.dirname(__file__), "..", "data", "candidates.json")
DELAY = 1.0          # be polite; OEIS is a volunteer-run service
MAX_PAGES = 400

def fetch(start):
    url = "https://oeis.org/search?" + urllib.parse.urlencode(
        {"q": QUERY, "fmt": "json", "start": start})
    req = urllib.request.Request(url, headers={"User-Agent": "OEIS_hunter/0.1"})
    with urllib.request.urlopen(req, timeout=60) as r:
        return json.loads(r.read().decode())

def main():
    seen, out, start = set(), [], 0
    for page in range(MAX_PAGES):
        try:
            blob = fetch(start)
        except Exception as e:
            print(f"stopped at start={start}: {e}", file=sys.stderr)
            break
        results = blob.get("results") or []
        if not results:
            break
        for r in results:
            if r["number"] not in seen:
                seen.add(r["number"])
                out.append(r)
        total = blob.get("count")
        print(f"start={start} got={len(results)} total={total} kept={len(out)}")
        start += len(results)
        if total is not None and start >= total:
            break
        time.sleep(DELAY)
    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    with open(OUT, "w") as f:
        json.dump(out, f)
    print(f"wrote {len(out)} entries -> {OUT}")

if __name__ == "__main__":
    main()
