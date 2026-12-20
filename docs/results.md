# A010374 — results

## Candidate new terms

The twelve published terms are a(1)..a(12), ending at 20706 (Conway, 1995).
Everything from a(13) onward is computed here.

| n | a(n) | status |
|---|---|---|
| 1 | 1 | published |
| 2 | 2 | published |
| 3 | 5 | published |
| 4 | 12 | published |
| 5 | 29 | published |
| 6 | 72 | published |
| 7 | 182 | published |
| 8 | 464 | published |
| 9 | 1190 | published |
| 10 | 3070 | published |
| 11 | 7958 | published |
| 12 | 20706 | published — last published term |
| 13 | 54045 | **new** |
| 14 | 141454 | **new** |
| 15 | 371119 | **new** |
| 16 | 975698 | **new** |
| 17 | 2569896 | **new** |
| 18 | 6779948 | **new** |
| 19 | 17913191 | **new** |
| 20 | 47390540 | **new** |
| 21 | 125524355 | **new** |
| 22 | 332839600 | **new** |
| 23 | 883429122 | **new** |
| 24 | 2346941950 | **new** |
| 25 | 6240155132 | **new** |
| 26 | 16604391036 | **new** |

Fourteen new terms. The growth ratio rises smoothly from 2.61 at n=13 to 2.661
at n=26, consistent with the 2.60 ratio across the published range.

## Evidence the numbers are right

Four independent checks, all passed.

1. **Both implementations reproduce all twelve published terms** of A010374.
2. **The two implementations are structurally different.** The Python verifier
   grows animals level by level and deduplicates by storing every animal in a
   hash set. The C enumerator is a Redelmeier-style canonical DFS that stores
   nothing at all and makes duplicates impossible by construction. They agree
   on a(13) and a(14), where the Python version runs out of memory.
3. **Dropping the loop constraint reproduces A005773 exactly to twenty-six
   terms** (…, 55062586341, 161995031226), verified by
   `tests/crosscheck_a005773.sh 26` in about 50 minutes. This matters because it
   exercises the same DFS traversal across the **full range** of our results,
   including n = 25 and 26, independent of the loop constraint.
4. **The loop criterion matches the literature.** Jensen & co. (cond-mat/0203367,
   Eq. 16) give L = P − N + 1 for independent loops, sites and adjacent pairs on
   directed animals. Loopless means P = N − 1, which is exactly the test all
   three implementations apply.

5. **A third implementation, in JavaScript**, written for the public explainer
   page, independently reproduces the tree counts to a(16) and the unrestricted
   counts to a(14). Three languages, two algorithm families, same numbers.

## Literature position

- The source of the published terms is A R Conway, *Further results of
  enumeration of directed animals on two-dimensional lattices*, J. Phys. A 28
  (1995) L125–L130. The abstract states it "adds results for site animals
  without loops" following an earlier paper that covered sites, bonds, and
  bonds without loops.
- **No closed form exists.** cond-mat/0203367 defines the site-tree generating
  function G_st(y) and reports only a numerical critical fugacity,
  y_st = 0.368649(2) — no exact solution. Plain directed site animals *are*
  exactly solved (Dhar), but the loopless case is not. So terms can only be
  obtained by enumeration.
- **The terms appear nowhere in the OEIS.** Searching `20706,54045` returns zero
  hits; `7958,20706` returns A010374 alone.
- The OEIS entry was submitted by Conway and Jensen themselves, and carries
  twelve terms with keyword `more`. The natural reading is that twelve is what
  the 1995 letter printed.

## Confidence, by range

| range | evidence | confidence |
|---|---|---|
| a(1)–a(12) | published; both implementations reproduce them | certain |
| a(13)–a(14) | two structurally independent implementations agree | very high |
| a(13)–a(16) | also reproduced by a third implementation, in JavaScript, on the public page | very high |
| a(15)–a(26) | one implementation of the tree count, but its traversal is validated against published A005773 across the full range | high |

No range now rests on an unvalidated traversal.

## The one open question

Conway's 1995 letter is paywalled and has no preprint, so its printed table has
not been inspected directly. If it tabulated more than twelve terms and nobody
transcribed them, our values beyond a(12) would be correct but not original.
Three things argue against that: Conway submitted the entry himself, it has sat
at twelve terms for 22 years, and the editors tagged it `more`. This is a
question for the OEIS submission, where editors who know the literature review
it — and in the worst case our numbers confirm his rather than extend them.

## Reproducing

    gcc -O3 -march=native -o enumerators/dsa_trees enumerators/dsa_trees.c
    ./enumerators/dsa_trees 26            # loopless  -> A010374
    ./enumerators/dsa_trees 16 --all      # unrestricted -> A005773
    python3 enumerators/pin_convention.py 12

Timings on two cores, single-threaded: n=18 is 0.1 s, n=24 is 37 s, n=26 is
4 m 3 s. Each further term costs about 2.65x the last, so n=28 is roughly half
an hour and n=30 about four hours.
