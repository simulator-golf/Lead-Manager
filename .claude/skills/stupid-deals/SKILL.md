---
name: stupid-deals
description: Hunt the web for STUPID-good deals on vintage and luxury watches (Rolex, Omega, Grand Seiko, King Seiko, Seiko, Oris and similar), including mislabeled listings that never say the brand or "luxury". Use when the user runs /stupid-deals or asks for steals, mispriced, sleeper or mislabeled watch listings.
---

# Stupid Deals

Find watch listings priced so far under market that the only reaction is "this is crazy that they're selling this." The seller clearly doesn't know what they have. A good deal, or even a great one, is not enough. Only report a listing that clears the bar below.

Optional argument: a brand, model or budget to focus on (for example `/stupid-deals grand seiko under 1000`). With no argument, cover every brand in the list.

## The bar

Report a listing only if **all** of these hold:

1. **Price is at most about one third of fair value.** Fair value is the median of recent sold prices for the same reference in similar condition: WatchCharts, eBay sold listings, Chrono24 and auction results. Use asking prices only when no sold data exists, and say so.
2. **The watch is probably real and probably complete.** The photos or description show the details that identify it (caliber, case reference, dial text, case-back medallion). If the listing hides them, it can still qualify as a "sleeper", but flag it as a gamble.
3. **The listing is live or ends in the future.** Drop anything marked sold, ended, or with no date and older than about 60 days.

Rank survivors by **Steal ratio = fair value ÷ (price + shipping + likely service cost)**. Service cost: about $150 for Seiko, $250 to $400 for King or Grand Seiko and Omega, and $500 to $800 for Rolex. A ratio of 3.0 or more is the minimum. 5.0 or more (a $3,000 watch for $600 all in) is the headline find. A dealer pricing a watch 30% under market is not a stupid deal, however good it is.

## Where the mispricing happens

Search these, not just the big dealer sites:

- **Estate and thrift sellers:** ShopGoodwill, CTBids, EstateSales.net, HiBid, LiveAuctioneers and Proxibid small-house lots, Catawiki and eBay no-reserve auctions ending soon with few bids.
- **Japan:** Yahoo Auctions Japan and Mercari Japan, through Buyee or ZenMarket. Grand Seiko and King Seiko are often listed there with Japanese-only titles.
- **Casual marketplaces:** Mercari US, Etsy vintage, OfferUp, Craigslist and pawn-shop eBay stores. Facebook Marketplace can't be searched from here, so suggest searches the user can run there.
- **Lots:** "watch lot", "estate jewelry lot", "vintage watches untested", "box of old watches".

## Finding listings that don't say the brand

Run searches that describe the watch instead of naming it:

- **Rolex:** "Superlative Chronometer Officially Certified", "Oyster Perpetual" without "Rolex", "Oysterdate Precision", "Swiss made crown logo", caliber numbers "1570", "1560", "1530", case references "1601", "1002", "6694", "1500". Misspellings: "Rolx", "Rollex", "Roelx".
- **Omega:** "Constellation" without "Omega", "Officially Certified Chronometre", "observatory medallion", "pie pan dial", calibers "561", "564", "551", "751", "1011". Misspellings: "Omgea", "Omeaga", "Constelation", "Seamastr".
- **Grand Seiko / King Seiko:** "GS", "Diashock 25 jewels", "Hi-Beat 36000", "Chronometer Seiko", case references "5722", "4420", "6146", "6145", "4522", "5626", "4502", "45-7001", "44-9990", Japanese titles "グランドセイコー" (Grand Seiko) and "キングセイコー" (King Seiko). Misspellings: "Sieko", "Siko", "Kingseiko", "Grand Sieko".
- **Oris:** "pointer date", "Big Crown", "Chronoris", calibers "645", "677", "704", "725". Misspellings: "Orris", "Oriss".
- **General:** "grandpa's watch", "dad's old watch", "old Swiss watch", "gold watch estate", "vintage automatic not working", "needs battery" (sellers who mistake an automatic for quartz), "costume watch" and "fashion watch" in the jewelry category.

Look for seller signals: the item is listed by weight as scrap gold, has blurry or few photos, uses a generic title, sits in the wrong category, is sold by an estate or thrift seller, or is an auction with no reserve and few watchers.

## Check every candidate

- **Fake checks:** a font or logo that doesn't match the reference, a quartz movement in a model that should be mechanical, a case back that doesn't match the reference, or a price that's too low for a seller who clearly knows what it is. Treat anything that looks like a "replica" or "homage" as out.
- **Frankenwatches:** a redialed dial, aftermarket hands, a wrong crown or a swapped movement. A Frankenwatch is worth 30% to 60% of the real thing, so recompute fair value before ranking it.
- **Gold-scrap pricing:** for a solid-gold watch, compare the price with the melt value too. A price under melt is a strong signal.
- If key details can't be checked from the listing, keep it only as a **sleeper** and list the questions to ask the seller.

## Output

Lead with the finds, best steal ratio first. For each one, give:

- What it actually is (brand, model, reference, year) and how the listing describes it
- Price plus shipping, fair value with its source, and the steal ratio
- Why it's mispriced (wrong title, wrong category, estate seller, ending soon with no bids)
- Red flags, and what to ask or check before buying
- The link, and when it ends, if it's an auction

Then give a short list of **searches to run yourself** on sites this session can't search (Facebook Marketplace, local estate sales, the apps), with exact search words.

If nothing clears the bar, say so plainly, list the near misses (a steal ratio of 2.0 to 3.0) with one line each, and stop. Don't pad the list with ordinary deals.

Be honest about what web search can't see. Marketplace pages often hide listing dates, and many listings sell within hours. Say which links you couldn't confirm are still live.

## Dashboard

The user keeps a Vintage Watch Deal Board artifact (claude.ai/artifact/9ZPKaNuKPov7szst8cAMy9). Its Sync button adds live listings itself; offer to add any STUPID deal you find. Don't change it without a yes.
