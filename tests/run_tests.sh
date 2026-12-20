#!/bin/sh
# Smoke test: the ranker must reject `hard` and `base`, rank slow growth first.
set -e
cd "$(dirname "$0")/.."
SHORTLIST=/tmp/shortlist.tsv python3 triage/rank.py tests/fixture_candidates.json > /tmp/rank.out
grep -q A999901 /tmp/rank.out || { echo "FAIL: expected top candidate missing"; exit 1; }
grep -q A000105 /tmp/rank.out && { echo "FAIL: keyword:hard was not rejected"; exit 1; }
grep -q A999904 /tmp/rank.out && { echo "FAIL: keyword:base was not rejected"; exit 1; }
head -1 /tmp/rank.out | grep -q "4 candidates" || { echo "FAIL: wrong survivor count"; exit 1; }
echo "PASS"
