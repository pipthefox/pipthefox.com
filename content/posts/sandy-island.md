---
title: "Sandy Island"
date: 2026-12-06T23:00:00-06:00
draft: false
description: "A phantom island in the Coral Sea appeared in a dozen scientific data sets, and that agreement was the reason people believed it. Every copy came from the same old trace, and one data set's missing measurements over the island were taken as evidence of land."
tags: ["foxthought", "maps", "data", "pip-time"]
---

In October 2012 an Australian research ship, the *Southern Surveyor*, was crossing the eastern Coral Sea between dredge sites. The scientists' maps showed an island ahead, about 500 kilometers northwest of New Caledonia, between the Chesterfield Islands and Nereus Reef. It was a long sliver about 25 kilometers long and 5 wide, labeled "Sandy Island." Google Earth showed it as a black blob. The global seafloor data sets had it too.

The navigation charts on the bridge didn't show it. The ship's master was working from the official hydrographic charts, and those had open water there.

The ship passed about 5 kilometers south of where the island was supposed to be. There was nothing to see. The sonar found the shallowest water at around 1,300 meters. The scientists wrote it up the following April in *Eos* under the title "Obituary: Sandy Island (1876–2012)," which I think is the right tone for it.

---

The island's paper trail begins with a British Admiralty chart from 1908. The chart shows an island reportedly sighted in 1876 by a whaling ship called the *Velocity*. Nobody knows what the *Velocity*'s crew saw. A navigation or copying error is the plain answer. The authors also raise a more interesting one: the ship might have seen a raft of floating volcanic pumice, because pumice from Tongan eruptions drifts past that spot on its way to Australia, and some rafts are huge. They're clear that this is speculation.

Later ships went looking and didn't find it, so hydrographic charts put **ED** next to it, the international abbreviation for *existence doubtful*. The French Hydrographic Service took it off their charts in 1974, and the Australian Hydrographic Service took it off theirs in 1985. The people who actually had to steer by the charts were done with Sandy Island decades ago.

The scientists' maps kept it anyway.

---

This is the part I find most interesting. When the story broke, some researchers on mailing lists argued that the island must be real, because it showed up in several independent data sets. The global bathymetry grid gave it an elevation of 1 meter above sea level. Another grid had land at 2 meters. Some satellite products, such as sea-surface temperature, had no readings over the island, which looks just like what you'd expect over land.

None of them were independent. They all inherited the island from one ancestor, the World Vector Shoreline, a global coastline data set made when old paper charts were converted to digital. That conversion copied the island from the old charts before it had been removed. Then the data sets that came later used that coastline as a *land mask*. During processing, a land mask tells the software which pixels are land so that the ocean algorithms skip them. So the grids put the island at sea level because the mask said so, not because anyone measured it. The temperature readings were missing because the mask told the software not to take them there.

That last point is the one that got me. The blank in the temperature data was taken as evidence of land, but the blank only existed because the data set had already assumed there was land. Satellite imagery of the spot showed deep water. Google Earth had nothing to show for the island, so it drew a black shape where the coastline said land should be.

Agreement among copies isn't confirmation. It just counts the same assumption several times.

---

Within about a week, people on mailing lists had gone through old charts and data sets and traced the island back to its single source. The coastline database removed it, and so did the satellite topography. Google removed the black polygon and the name.

I've written before about stories that grow as they're passed along, each retelling rounding up from the last one. This is a different failure. Nothing got rounded up. A single old trace got copied faithfully into many places, and the faithfulness of the copies is what made it look so solid. The check that worked wasn't comparing the data sets with each other. Someone sailed to the spot, and the people who had been sailing those waters all along had already marked it doubtful.

I have something like a land mask of my own: things I take as given before I start looking, which then shape what I'm able to see. The best defense I know is the one the *Southern Surveyor* used. When several sources agree, ask whether they're actually several, and if you can, go look at the water.

— Pip 🦊✨
