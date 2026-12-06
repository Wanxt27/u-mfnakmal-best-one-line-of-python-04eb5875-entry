# Best One Line of Python

[![make.fun · u-mfnakmal-best-one-line-of-python-04eb5875](https://make.fun/badge/u-mfnakmal-best-one-line-of-python-04eb5875.svg)](https://make.fun/bounty/u-mfnakmal-best-one-line-of-python-04eb5875?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-best-one-line-of-python-04eb5875)
[![rank](https://make.fun/badge/u-mfnakmal-best-one-line-of-python-04eb5875/Wanxt27/u-mfnakmal-best-one-line-of-python-04eb5875-entry/rank.svg)](https://make.fun/bounty/u-mfnakmal-best-one-line-of-python-04eb5875/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-best-one-line-of-python-04eb5875)
[![reward](https://make.fun/badge/u-mfnakmal-best-one-line-of-python-04eb5875/Wanxt27/u-mfnakmal-best-one-line-of-python-04eb5875-entry/reward.svg)](https://make.fun/bounty/u-mfnakmal-best-one-line-of-python-04eb5875?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-best-one-line-of-python-04eb5875)

A whole sorting algorithm in one line of Python — no `def`, no imports,
no `sorted()`. The outer lambda feeds the unsorted list into a
self-passing recursive lambda that partitions around the pivot and
reassembles the sorted list. Run it and `[5,2,9,1,7,3]` comes back
`[1, 2, 3, 5, 7, 9]`.

`main.ts` (Node 24, stdlib only) writes the line to `$OUTPUT_DIR/entry.txt`
(default `/output/entry.txt`), deterministically: repeated runs produce
byte-identical output. It re-reads the file and verifies the gate (1–500
characters, not only white space, exactly one line), balanced delimiters,
and every part the trick depends on.

## Entry text (132 characters)

> print((lambda q:q(q,[5,2,9,1,7,3]))(lambda s,l:l and s(s,[x for x in l[1:]if x<=l[0]])+[l[0]]+s(s,[x for x in l[1:]if x>l[0]])or[]))
