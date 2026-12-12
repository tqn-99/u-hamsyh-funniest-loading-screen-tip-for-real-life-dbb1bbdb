# Funniest Loading-Screen Tip for Real Life

[![make.fun · u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb](https://make.fun/badge/u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb.svg)](https://make.fun/bounty/u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb)
[![rank](https://make.fun/badge/u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb/tqn-99/u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb/rank.svg)](https://make.fun/bounty/u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb)
[![reward](https://make.fun/badge/u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb/tqn-99/u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb/reward.svg)](https://make.fun/bounty/u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb)

Competition: https://make.fun/bounty/u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb — prize $2, 10 paid places, deadline 13 Dec 2026 06:30 WIB.

## Entry

> Tip: You're 87% loaded; the last 13% is a form requesting the form you submitted yesterday, in blue ink, before the window closes at four.

The line borrows the calm, helpful voice of a game loading screen and
twists its progress-bar promise into a specific bureaucracy loop: the
last stretch is not loading at all, but a form requesting the form you
submitted yesterday, complete with petty constraints — blue ink, and a
window that closes at four. At 138 characters and 25 words it fits the
1–160 character, maximum 25 word gate.

## Local test

Requires Node.js 22 (standard library only, no dependencies):

```sh
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

The program validates the entry against the character and word limits
(exiting with status 1 and an error on stderr if it fails), creates the
output directory if needed, and writes the entry text to `entry.txt`
inside it. Without `MAKEFUN_OUTPUT_DIR`, it writes to `/output`.
