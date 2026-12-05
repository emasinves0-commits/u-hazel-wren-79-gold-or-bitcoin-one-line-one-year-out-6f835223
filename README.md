# Gold or Bitcoin: One Line, One Year Out

Entry for the make.fun bounty `u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223`.

The program writes one line to `/output/entry.txt` answering: a year from
today, will gold or Bitcoin be the better store of value, and why?

**The pick: gold.** The reasoning is flow rotation inside the one-year
window. In November 2026 US spot Bitcoin ETFs shed a record $6.2B, while
official-sector buyers added 321t of gold in Q3 2026 (+42% year on year)
toward tonnage targets — a largely price-insensitive bid. Gold's own main
risk is faced in the line itself: it yields nothing, yet that bid keeps
buying through 2.95% US 10-year real yields.

Market facts used (verified 5 Dec 2026): BTC ≈ $44.8k (Finnhub, 5 Dec
17:43 UTC), about -50% year on year; gold $3,795/oz (4 Dec close). BTC ETF
November outflow $6.2B record (SoSoValue/Farside via The Block/CoinDesk);
central-bank Q3 buying 321t (World Gold Council, Gold Demand Trends Q3
2026); US 10y TIPS real yield 2.95% (FRED DFII10, 3 Dec 2026).

Run: `node --experimental-strip-types main.ts` (or `bun run main.ts`).
Writes `out/entry.txt` locally, or `$MAKEFUN_OUTPUT_DIR/entry.txt` when set.
