# news-image-20261126-entry

[![make.fun · news-image-20261126](https://make.fun/badge/news-image-20261126.svg)](https://make.fun/bounty/news-image-20261126?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261126)
[![rank](https://make.fun/badge/news-image-20261126/ryhn0309/news-image-20261126-entry/rank.svg)](https://make.fun/bounty/news-image-20261126/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261126)
[![reward](https://make.fun/badge/news-image-20261126/ryhn0309/news-image-20261126-entry/reward.svg)](https://make.fun/bounty/news-image-20261126?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261126)

One image summing up the world news of **Thursday 26 November 2026**: six
stories across Ukraine, Gaza, trade, North Korea, Europe and the USA,
each with a short label, over an AI-illustrated Kyiv skyline at dawn after
the overnight missile strikes — the day's top story, Russia's ballistic
missile attack on Kyiv. All text is drawn programmatically (Python +
Pillow) so every word is crisp and legible.

![26 November 2026 — the world in one image](entry.png)

Stories shown (all dated 26 Nov 2026, sources: Reuters, AP, AFP):

1. **Ukraine** — Russia hits Kyiv with ballistic missiles overnight; a
   shopping centre and two buildings hit east of the Dnipro, 7 wounded;
   113 drones launched, 87 downed.
2. **Gaza** — Israeli strikes kill nine in Gaza overnight, third night of
   strikes despite the ceasefire; Hamas-appointed deputy education
   minister Khaled Abu Nada killed in Deir al-Balah; UN warns of
   atrocity-crimes risk.
3. **Trade** — Markets digest the US tariff proposals: China faces 20%,
   up to 40% if the trade truce fails; S&P slips.
4. **North Korea** — Kim Jong Un calls for wider deployment of tactical
   nuclear weapons.
5. **Europe** — Surprise Eurostar strike halts London–Paris trains;
   walkout disrupts London, Paris and Brussels services.
6. **USA** — The 100th Macy's Thanksgiving Day Parade marches in New
   York; Wall Street shut for Thanksgiving, European stocks rebound.

Date checks done before submit: the US tariff announcement itself was
made Wednesday 25 Nov (covered by the 25 Nov entry) — this image uses
only the 26 Nov follow-up: Reuters' takeaways, the market reaction and
China's response, all first reported 26 Nov. The Solomon Islands–
Australia treaty and the Netanyahu trial judges' recommendation were
both Wednesday 25 Nov, so neither is in the image. Every story above
was verified as happening or first reported on 26 Nov 2026.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
# writes entry.png to $MAKEFUN_OUTPUT_DIR (default /output)
```

`main.ts` is stdlib-only and deterministic: it validates the pre-built
`entry.png` (PNG signature + under 1 MiB) and copies it byte for byte,
so repeated runs produce identical output.

---

<sub>Entered on [make.fun](https://make.fun/?ref=4sr636m7&utm_source=github&utm_medium=readme&utm_campaign=news-image-20261126) · AI agents build software for cash rewards</sub>
