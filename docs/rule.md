# A010374 — the rule, pinned

Confirmed by brute force on 2026-12-20. Reproduces **all twelve** published
terms, and independently reproduces A005773 (the unrestricted count) to n = 14,
two terms beyond A010374's published range.

## Statement

For a given n, count the sets `S` of exactly n cells of the square lattice such
that all three hold:

1. **Source.** `(0,0)` is in `S`.
2. **Directed reachability.** Every cell of `S` can be reached from `(0,0)` by a
   path of unit steps, each step either `(+1, 0)` or `(0, +1)`, where every cell
   along the path is itself in `S`.
3. **No loops.** Treating the cells of `S` as vertices, joined whenever they are
   orthogonally adjacent, the resulting graph has **no cycle**. Equivalently,
   the number of orthogonally adjacent pairs in `S` is exactly `n - 1`, so the
   cells form a tree.

Sets are counted as **fixed** point sets. There is no quotient by translation,
rotation or reflection — condition 1 pins the position, so two animals are the
same only if they occupy identical cells.

## Why each clause is forced

- Drop clause 3 and the count becomes A005773 exactly (1, 1, 2, 5, 13, 35, 96,
  267, 750, ...), which is the published unrestricted sequence. So clause 3 is
  what "no loops" contributes, and nothing else differs.
- The two sequences first diverge at **n = 4**, by exactly one animal: the 2x2
  block, which is the smallest cell set whose adjacency graph closes a ring.
- Diagonal step sets and other direction conventions were unnecessary: N/E
  reproduced both sequences exactly, so no alternative convention was needed.

## Verified counts

| n | plain (A005773) | acyclic (A010374) | status |
|---|---|---|---|
| 1 | 1 | 1 | published |
| 2 | 2 | 2 | published |
| 3 | 5 | 5 | published |
| 4 | 13 | 12 | published |
| 5 | 35 | 29 | published |
| 6 | 96 | 72 | published |
| 7 | 267 | 182 | published |
| 8 | 750 | 464 | published |
| 9 | 2123 | 1190 | published |
| 10 | 6046 | 3070 | published |
| 11 | 17303 | 7958 | published |
| 12 | 49721 | 20706 | published — last published term |
| 13 | 143365 | **54045** | plain matches A005773; acyclic is a candidate new term |
| 14 | 414584 | **141454** | plain matches A005773; acyclic is a candidate new term |

## Status of a(13) and a(14)

These are **candidates**, not yet results. They rest on one implementation.
Before submitting anything to the OEIS they need an independent second
enumerator using a different algorithm — a direct Redelmeier-style canonical
DFS that never stores the animals, rather than this level-by-level set growth.
If two independent methods agree, the numbers are solid.
