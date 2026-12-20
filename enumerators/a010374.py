import sys
sys.setrecursionlimit(10000)

def A010374_list(nmax):
    W = nmax + 2
    SZ = W * W
    st = bytearray(SZ)          # 0 free, 1 occupied, 2 tried/frontier
    cnt = [0] * (nmax + 1)
    st[0] = 1
    def rec(size, cands):
        cnt[size] += 1
        if size == nmax:
            return
        for i in range(len(cands)):
            c = cands[i]
            if st[c] != 2:
                continue
            x = c % W
            k = ((x > 0 and st[c-1] == 1) + (x < W-1 and st[c+1] == 1)
                 + (c >= W and st[c-W] == 1) + (c+W < SZ and st[c+W] == 1))
            if k != 1:          # a second contact would close a loop
                continue
            st[c] = 1
            nxt = list(cands[i+1:])
            added = []
            if x+1 < W and st[c+1] == 0:
                st[c+1] = 2; nxt.append(c+1); added.append(c+1)
            if c+W < SZ and st[c+W] == 0:
                st[c+W] = 2; nxt.append(c+W); added.append(c+W)
            rec(size + 1, nxt)
            for d in added:
                st[d] = 0
            st[c] = 2
    st[1] = 2; st[W] = 2
    rec(1, [1, W])
    return cnt[1:]

if __name__ == "__main__":
    n = int(sys.argv[1]) if len(sys.argv) > 1 else 14
    print(", ".join(map(str, A010374_list(n))))
