# Collections physical iPhone sign-off

**Gate:** build containing git `1c15979` or later (image normalize + prefetch).

No USB iPhone was attached to the agent host at packaging time, so Collections is **not signed off** until you complete this checklist on device.

## Setup

1. Install / run an INTERTEXE build that includes `1c15979` or later.
2. Use a normal cellular or Wi‑Fi connection (not lab-only LAN).
3. Force-quit the app before the cold load.

## Protocol

Use a stopwatch (or Screen Recording + timestamps).

### A — Small collection (≤ ~8 pieces)

| Step | Record |
| --- | --- |
| Cold: tap Collections → first list/canvas content visible | ___ s |
| Cold: all on-screen card images hydrated (no grey/empty tiles) | ___ s |
| Any permanent placeholders after 5s? | Y / N |
| Leave Collections, return (warm/second load): first content | ___ s |
| Warm: all visible images hydrated | ___ s |

### B — Larger collection (≥ ~20 pieces, or scroll one screen of tiles)

| Step | Record |
| --- | --- |
| Cold: first visible content | ___ s |
| Cold: all *currently visible* tiles hydrated | ___ s |
| Scroll one screen: new tiles hydrate without stuck placeholders | Y / N |
| Warm/second open: first content | ___ s |

## Sign-off rule

Pass if:

- First visible content ≤ **~1.5s** on a normal connection (cold or warm acceptable for “usable”; prefer both)
- No placeholders remain stuck after images finish (or fail with a real empty/error state)
- Small and large collections both usable

**Signed off by:** _____________ **Date:** _____________  
**Build / commit:** _____________  
**Device:** _____________  
**Result:** PASS / FAIL
