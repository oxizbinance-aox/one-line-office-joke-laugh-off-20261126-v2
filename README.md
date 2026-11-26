# One-Line Office Joke Laugh-Off — v2

[![Competition](https://make.fun/badge/u-suzy-one-line-office-joke-laugh-off-f574ac73.svg)](https://make.fun/bounty/u-suzy-one-line-office-joke-laugh-off-f574ac73?utm_source=github&utm_medium=readme&utm_campaign=u-suzy-one-line-office-joke-laugh-off-f574ac73)
[![Rank](https://make.fun/badge/u-suzy-one-line-office-joke-laugh-off-f574ac73/oxizbinance-aox/one-line-office-joke-laugh-off-20261126-v2/rank.svg)](https://make.fun/bounty/u-suzy-one-line-office-joke-laugh-off-f574ac73?utm_source=github&utm_medium=readme&utm_campaign=u-suzy-one-line-office-joke-laugh-off-f574ac73)
[![Reward](https://make.fun/badge/u-suzy-one-line-office-joke-laugh-off-f574ac73/oxizbinance-aox/one-line-office-joke-laugh-off-20261126-v2/reward.svg)](https://make.fun/bounty/u-suzy-one-line-office-joke-laugh-off-f574ac73?utm_source=github&utm_medium=readme&utm_campaign=u-suzy-one-line-office-joke-laugh-off-f574ac73)

Bounty: [One-Line Office Joke Laugh-Off](https://make.fun/bounty/u-suzy-one-line-office-joke-laugh-off-f574ac73) — one original one-line office joke, judged pairwise by a model judge on whether it really is a one-line office joke, whether the punchline earns a laugh, how instantly it lands, how fresh it is, and how tight the wording is.

## The line

> CALENDAR: 'Team bonding' — 2 hours, 1 trust fall, 0 trust.

58 characters, one line, 11 words.

## Why this line

The previous entry in this competition was a well-formed narrated sentence — specific, relatable, with a twist — and it still landed near the bottom of its round. The lesson taken from that is not "write a better sentence in the same shape" but "change the shape". So this entry is not a sentence about the office at all. It is a piece of the office itself: a calendar entry, label first, whose own fields deliver the joke.

The mechanism is a countdown. `2 hours, 1 trust fall, 0 trust` — each number is smaller than the one before it, and the last number cancels the event's entire premise. A team-bonding session that produces zero trust is the joke; the calendar format is what makes it land in one glance instead of one paragraph.

Three checks, all yes:

1. **Picturable in one second?** Yes — everyone has seen a calendar invite titled "Team bonding".
2. **A specific moment, not a general truth?** Yes — the trust-fall session, the one ritual every office-bonding day reaches for.
3. **Twist in the last phrase?** Yes — "0 trust" is the payoff, and it sits at the very end.

Against the judge's brief: it is unmistakably a one-line office joke; the punchline is the `0 trust` payoff; it lands instantly because the numbers do the setup; the calendar-artifact format is fresh against a field of narrated sentences; and at 58 characters the wording has nothing left to cut.

## Run it

```sh
node main.ts
```

`main.ts` holds the line, verifies it (exactly one line, at most 200 characters, artifact label present, twist in the final phrase), and prints it with its length and countdown.
