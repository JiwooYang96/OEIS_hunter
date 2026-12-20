# Draft OEIS submission for A010374

Edit at https://oeis.org/A010374 (sign in, then "edit"). Fields below map to the
edit form. Replace `YOUR NAME` throughout with the name you want credited —
OEIS uses real names, and `~~~~` in the form expands to your name and the date
automatically, so you can type `- ~~~~` instead of signing by hand.

**No b-file is needed.** The style sheet wants roughly three lines (~260
characters) in DATA; all 26 terms come to 193 characters, so they fit. If no
b-file is uploaded, OEIS generates one from the entry itself. B-files are for
sequences with hundreds or thousands of terms.

---

## DATA — replace the existing twelve terms with

```
1, 2, 5, 12, 29, 72, 182, 464, 1190, 3070, 7958, 20706, 54045, 141454, 371119, 975698, 2569896, 6779948, 17913191, 47390540, 125524355, 332839600, 883429122, 2346941950, 6240155132, 16604391036
```

## COMMENT — add (the entry currently has none)

```
A directed site animal is a set S of cells of the square lattice with (0,0) in
S, such that every cell of S is reachable from (0,0) by unit steps (1,0) and
(0,1) passing only through cells of S. S has no loops when the graph on S
joining orthogonally adjacent cells is acyclic, equivalently when the number of
orthogonally adjacent pairs in S is exactly |S| - 1. Animals are counted in
fixed position, so two animals are identical only if they occupy the same
cells. - ~~~~
```

```
Dropping the no-loops condition gives A005773. The two sequences first differ
at n = 4, where the single excluded animal is the 2 X 2 block, the smallest
cell set whose adjacency graph contains a cycle. - ~~~~
```

## LINK — add

```
YOUR NAME, <a href="https://github.com/JiwooYang96/OEIS_hunter">C and Python programs, and verification notes</a>
```

## PROGRAM — add

```
(Python)
import sys
sys.setrecursionlimit(10000)
def A010374_list(nmax):
    W = nmax + 2; SZ = W * W
    st = bytearray(SZ); cnt = [0] * (nmax + 1)
    st[0] = 1
    def rec(size, cands):
        cnt[size] += 1
        if size == nmax: return
        for i in range(len(cands)):
            c = cands[i]
            if st[c] != 2: continue
            x = c % W
            k = ((x > 0 and st[c-1] == 1) + (x < W-1 and st[c+1] == 1)
                 + (c >= W and st[c-W] == 1) + (c+W < SZ and st[c+W] == 1))
            if k != 1: continue   # a second contact would close a loop
            st[c] = 1
            nxt = list(cands[i+1:]); added = []
            if x+1 < W and st[c+1] == 0:
                st[c+1] = 2; nxt.append(c+1); added.append(c+1)
            if c+W < SZ and st[c+W] == 0:
                st[c+W] = 2; nxt.append(c+W); added.append(c+W)
            rec(size + 1, nxt)
            for d in added: st[d] = 0
            st[c] = 2
    st[1] = 2; st[W] = 2
    rec(1, [1, W])
    return cnt[1:]
# ~~~~
```

## CROSSREF — add

```
Cf. A005773 (same animals without the no-loops restriction).
```

## EXTENSIONS — add

```
a(13)-a(26) from YOUR NAME, Dec 20 2026
```

## KEYWORD

Leave `more` in place. The sequence is infinite and further terms are still
wanted; a(27) onward is reachable with more compute. Removing it is the
editors' call, not ours.

---

## Note to include in the submission comment box (not a field)

Write this in the free-text box shown when you submit, so an editor can see the
verification without reconstructing it:

```
a(13)-a(26) were computed with two independent algorithms: a breadth-first
growth with explicit deduplication, and a Redelmeier-style canonical DFS that
stores no animals. Both reproduce all twelve previously published terms.
Removing the no-loops condition from the DFS reproduces A005773 exactly through
a(26) = 161995031226, which validates the traversal across the whole range
rather than only the published prefix. The DFS was implemented independently in
C and in JavaScript, and the breadth-first version in Python; all agree where
they overlap. Source and verification scripts are linked.

I was unable to consult Conway's 1995 letter (J. Phys. A 28, L125-L130)
directly, as it is behind a subscription with no preprint. If its printed table
extends beyond the twelve terms in the entry, please treat these values as
confirmation rather than extension and credit accordingly.
```

That last paragraph is deliberate. Declaring the gap yourself costs nothing if
the terms are new, and is the difference between a careful contributor and a
careless one if they are not.
