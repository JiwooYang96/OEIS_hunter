/* Independent enumerator for A010374 -- directed site animals with no loops.
 *
 * Deliberately a DIFFERENT ALGORITHM from the Python verifier:
 *   Python: level-by-level growth, every animal stored in a hash set, dedup by
 *           set identity.
 *   This:   Redelmeier-style canonical DFS. Nothing is ever stored. Duplicates
 *           are impossible by construction, because once a frontier cell has
 *           been tried at a given frame it is withheld from every later branch
 *           of that frame.
 *
 * A directed site animal: (0,0) is occupied, and every other occupied cell
 * (x,y) has (x-1,y) or (x,y-1) occupied. Growth therefore only ever moves east
 * or north, so all coordinates stay non-negative.
 *
 * "No loops": the orthogonal adjacency graph on the cells is acyclic. With L
 * independent loops, P adjacent pairs and N cells, L = P - N + 1, so loopless
 * means P = N - 1. A cell may therefore be added only when it touches exactly
 * ONE cell already present. If it touches two, a loop is closed, and no
 * superset can ever be loopless -- so that whole branch is pruned.
 *
 * Build: gcc -O3 -march=native -o dsa_trees dsa_trees.c
 * Usage: ./dsa_trees NMAX [--all]      (--all drops the loop constraint,
 *                                       which must then reproduce A005773)
 */
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

enum { FREE = 0, IN = 1, UNTRIED = 2 };

static int NMAX, W, ALL;
static unsigned char *st;
static long long *cnt;

static inline int touching(int p)
{
    int x = p % W, k = 0;
    if (x > 0     && st[p - 1] == IN) k++;
    if (x < W - 1 && st[p + 1] == IN) k++;
    if (p >= W    && st[p - W] == IN) k++;
    if (p + W < W * W && st[p + W] == IN) k++;
    return k;
}

static void rec(int size, const int *cands, int ncands)
{
    cnt[size]++;
    if (size == NMAX) return;

    int next[128];
    for (int i = 0; i < ncands; i++) {
        int c = cands[i];
        if (st[c] != UNTRIED) continue;
        if (!ALL && touching(c) != 1) continue;   /* would close a loop */

        st[c] = IN;

        int nn = 0;
        for (int j = i + 1; j < ncands; j++) next[nn++] = cands[j];

        int added[2], na = 0;
        int x = c % W, y = c / W;
        if (x + 1 < W && st[c + 1] == FREE) { st[c + 1] = UNTRIED; next[nn++] = c + 1; added[na++] = c + 1; }
        if (y + 1 < W && st[c + W] == FREE) { st[c + W] = UNTRIED; next[nn++] = c + W; added[na++] = c + W; }

        rec(size + 1, next, nn);

        for (int k = 0; k < na; k++) st[added[k]] = FREE;
        st[c] = UNTRIED;
    }
}

int main(int argc, char **argv)
{
    if (argc < 2) { fprintf(stderr, "usage: %s NMAX [--all]\n", argv[0]); return 1; }
    NMAX = atoi(argv[1]);
    ALL  = (argc > 2 && strcmp(argv[2], "--all") == 0);
    if (NMAX < 1 || NMAX > 40) { fprintf(stderr, "NMAX out of range\n"); return 1; }

    W  = NMAX + 2;
    st = calloc((size_t)W * W, 1);
    cnt = calloc(NMAX + 2, sizeof(long long));
    if (!st || !cnt) { fprintf(stderr, "oom\n"); return 1; }

    int origin = 0;                 /* (0,0) */
    st[origin] = IN;
    int cands[128], nc = 0;
    st[origin + 1] = UNTRIED; cands[nc++] = origin + 1;   /* east  */
    st[origin + W] = UNTRIED; cands[nc++] = origin + W;   /* north */

    rec(1, cands, nc);

    printf("%s\n", ALL ? "# all directed site animals (expect A005773)"
                       : "# loopless directed site animals (expect A010374)");
    for (int k = 1; k <= NMAX; k++) printf("a(%d) = %lld\n", k, cnt[k]);
    free(st); free(cnt);
    return 0;
}
