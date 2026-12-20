# Target selected: A010374

**"Number of directed site animals with no loops enumerated by area (or number
of sites)."** — https://oeis.org/A010374

Known terms (offset 1), 12 of them:

    1, 2, 5, 12, 29, 72, 182, 464, 1190, 3070, 7958, 20706

Keywords: `nonn,more`. Last touched **22 September 2004**.

## Why this one

**Nobody is competing.** Twenty-two years untouched — the longest silence of
all 84 confirmed candidates. No b-file, no program, no example, no comment.
The entry has a bare reference to two Conway papers and nothing else.

**It fits the compute we actually have.** a(12) = 20706 and growth is ~2.6, so
a(13) is around 54,000 objects. That is nothing. This is the only finalist
where the next term is cheap enough that we can likely add *several* terms on
two CPU cores, rather than fighting for one.

**Twelve known terms is a strong correctness oracle.** Any misreading of the
definition shows up immediately as a mismatch, so a wrong interpretation costs
hours, not weeks, and cannot lead to publishing a wrong number.

## The definition, decoded

The name is terse and "no loops" is not standard terminology. Checking against
plain directed animals (A005773 = 1, 1, 2, 5, 13, 35, 96, 267, 750, ...)
resolves it:

| sites | plain (A005773) | ours (A010374) | difference |
|---|---|---|---|
| 2 | 2 | 2 | 0 |
| 3 | 5 | 5 | 0 |
| 4 | 13 | 12 | **1** |
| 5 | 35 | 29 | 6 |
| 6 | 96 | 72 | 24 |

The sequences agree exactly until **4 sites** - which is precisely the size of a
2x2 block, the smallest configuration whose site-adjacency graph contains a
cycle. Exactly one animal is excluded there, and it is that block. So:

> "no loops" = the animal's site-adjacency graph is **acyclic** (a tree).

This is a falsifiable reading, and matching all 12 published terms is the test.

## Why the others were dropped

| A-number | reason |
|---|---|
| A221840 | A comment already conjectures a(11)=16, a(12)=30 — originality compromised. Also continuous geometry (squares of arbitrary real size), much harder than the name suggests. |
| A243720 | Entry carries an asymptotic polynomial formula; extending may be arithmetic rather than discovery. |
| A339848 | Polyominoes tilted at an angle inside the square — geometric, not purely combinatorial. Other people's programs already linked. |
| A057422 | Oliveira e Silva's polyomino enumeration page likely already holds this data. |
| A055919 | Updated Nov 2026, and the linked Guttmann & Conway paper is specifically about this problem. Active expert territory. |
| A309746 | Beautiful (hexagonal chess) and the strongest visual, but a(16) means counting 31 nonattacking queens on 721 cells. Too expensive for two cores, and Kotesovec already pushed it as far as he could in 2019. **Kept as fallback if the visual matters more than the result.** |
| A192097 | Clear definition and renders well, but siblings in the tatami family were updated as recently as Dec 2026 — active neighbourhood. **Primary fallback.** |

## Plan

1. Pin the directed-animal convention (source site, allowed steps, equivalence)
   by brute force on small sizes until all 12 known terms reproduce.
2. Write the enumerator in C with pruning; target a(13) and beyond.
3. Render: directed animals are branching lattice clusters, and the acyclic
   constraint is visible in the picture. The page shows the objects being
   counted, not just the count.

## Honest statement of the claim

If this works, the claim is: *we computed terms of this sequence that had not
been computed before, and confirmed the twelve that had.* Not that the problem
was unsolvable before. The method is Conway's; what was missing was someone
applying it here.
