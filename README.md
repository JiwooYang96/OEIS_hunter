# OEIS_hunter

Finding integer sequences in the [OEIS](https://oeis.org) that can be extended
by careful computation, computing the next term, and submitting it.

## The premise

The OEIS tags sequences with `more` ("More terms are needed! Would someone
please extend this sequence?") and, separately, with `hard`. The maintainers'
own guidance is that a sequence deserves `hard` when it can be extended *only
by new ideas, rather than more computation*.

So the target set is:

    keyword:more  AND NOT keyword:hard

These are entries the editors explicitly want extended and do not consider to
require new mathematics. Many have sat untouched for a decade or more, not
because the next term is unknowable, but because nobody wrote efficient code
and let it run.

## Method

1. **Harvest** — page the OEIS JSON search API for the target set, cache raw
   JSON locally (`triage/fetch_candidates.py`).
2. **Rank** — score candidates on how likely one more term is reachable
   (`triage/rank.py`).
3. **Select** — read the top entries by hand. Definitions are terse and
   misreading them is the main failure mode.
4. **Implement** — write an enumerator in C under `enumerators/`.
5. **Verify** — reproduce *every* already-published term exactly. This is the
   correctness proof. A program that misses one known term is a program that
   would have published a wrong number.
6. **Extend** — compute the new term(s).
7. **Submit** — through the OEIS editorial process.

## Status

Scaffolding. No candidate selected yet.

## Honest scope

The result here is a computed term, not a theorem. The claim is "nobody had
calculated this before", which is true and verifiable, and not "this was
previously unknowable". Those are different, and only the first is ours.
