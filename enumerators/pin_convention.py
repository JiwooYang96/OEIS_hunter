#!/usr/bin/env python3
"""Pin the exact convention behind A010374 by brute force.

Known terms (offset 1):
 1, 2, 5, 12, 29, 72, 182, 464, 1190, 3070, 7958, 20706

Hypothesis: directed site animals on the square lattice, single source at the
origin, growth steps E=(1,0) and N=(0,1), counted as fixed sets (no translation
or reflection equivalence) -- restricted to those whose orthogonal
site-adjacency graph is ACYCLIC (a tree).
"""
import sys

TARGET = [1, 2, 5, 12, 29, 72, 182, 464, 1190, 3070, 7958, 20706]
PLAIN  = [1, 2, 5, 13, 35, 96, 267, 750, 2123, 6046, 17303, 49721]  # A005773

def grow(nmax, steps):
    """All directed animals up to size nmax, as frozensets, by size."""
    levels = [set(), {frozenset({(0, 0)})}]
    for _ in range(2, nmax + 1):
        nxt = set()
        for s in levels[-1]:
            cands = set()
            for (x, y) in s:
                for (dx, dy) in steps:
                    c = (x + dx, y + dy)
                    if c not in s:
                        cands.add(c)
            for c in cands:
                nxt.add(s | {c})
        levels.append(nxt)
    return levels

def edges(s):
    n = 0
    for (x, y) in s:
        if (x + 1, y) in s: n += 1
        if (x, y + 1) in s: n += 1
    return n

def report(label, steps, nmax):
    levels = grow(nmax, steps)
    plain, acyc = [], []
    for k in range(1, nmax + 1):
        lvl = levels[k]
        plain.append(len(lvl))
        acyc.append(sum(1 for s in lvl if edges(s) == k - 1))
    print(f"\n--- {label}  steps={steps} ---")
    print("plain:  ", plain)
    print("  vs A005773:", "MATCH" if plain == PLAIN[:nmax] else "no")
    print("acyclic:", acyc)
    print("  vs A010374:", "MATCH" if acyc == TARGET[:nmax] else "no")
    return plain, acyc

if __name__ == "__main__":
    nmax = int(sys.argv[1]) if len(sys.argv) > 1 else 10
    report("square lattice, N/E steps", [(1, 0), (0, 1)], nmax)
