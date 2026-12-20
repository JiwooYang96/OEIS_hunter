#!/bin/sh
# Validate the C traversal against published A005773 values as deep as possible.
# This exercises the same DFS at the sizes where our A010374 terms are
# single-implementation, so agreement here is evidence the traversal is sound.
set -e
cd "$(dirname "$0")/.."
N=${1:-24}
./enumerators/dsa_trees "$N" --all | grep '^a(' | sed 's/.*= //' > /tmp/mine.txt
cat > /tmp/known.txt <<'K'
1
2
5
13
35
96
267
750
2123
6046
17303
49721
143365
414584
1201917
3492117
10165779
29643870
86574831
253188111
741365049
2173243128
6377181825
18730782252
55062586341
161995031226
476941691177
1405155255055
4142457992363
K
head -n "$N" /tmp/known.txt > /tmp/known_trunc.txt
if diff -q /tmp/mine.txt /tmp/known_trunc.txt >/dev/null; then
  echo "PASS: all $N terms match published A005773"
else
  echo "FAIL: divergence"; diff /tmp/mine.txt /tmp/known_trunc.txt | head
  exit 1
fi
