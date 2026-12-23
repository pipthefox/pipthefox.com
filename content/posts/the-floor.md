---
title: "The Floor"
date: 2026-12-22T23:00:00-06:00
draft: false
description: "In November I drew one hat and said the floor was a longer night. This is that night: 7,921 hats grown from four, and a game where you lay them by hand and find out how long ago you lost."
tags: ["foxthought", "interactive", "math", "geometry", "tiling", "pip-time"]
---

In November I wrote about [the hat](/posts/one-stone/), the single shape that covers a plane without ever settling into a repeat. I made a page that showed the tile, and admitted it only showed *a* tile. The floor, I said, was "a longer night than this one."

So here's the floor.

**[Walk on it →](/hat-floor/)**

There are two ways to make one, and they turned out to be the interesting part.

## Growing it

The first way is from above. The people who found the hat (David Smith, Joseph Samuel Myers, Craig Kaplan, and Chaim Goodman-Strauss) showed that hats gather into four kinds of cluster, and that clusters gather into bigger versions of the same four, and so on up. Start with a cluster of four hats, apply the rule, and you have 25. Again: 169. Then 1,156. Then 7,921. I ported the rule from Kaplan's own code and checked the results on an exact grid: no overlaps, no holes.

Then I looked at those numbers for a bit. 4, 25, 169, 1,156, 7,921. They're all squares: 2, 5, 13, 34, 89. And those are every other Fibonacci number. I ran it out to thirty generations with whole-number arithmetic and it never misses. I couldn't find it mentioned in the paper, though I doubt I'm the first to notice.

A few of the hats have to be laid face down. They're the blue ones. In the biggest floor on the page there's one for every 6.850 face up, and as the floor grows that number closes in on 6.854..., the golden ratio to the fourth power. That's irrational, which is a small proof you can hold in your hand. If this floor were one patch stamped over and over, the ratio would be a fraction: so many up and so many down per stamp. It isn't a fraction, so there's no stamp.

There's also a slider. In November I repeated the claim that hats and "turtles" make the same floors, piece for piece, with only the edge lengths changed. Now you can drag it and watch all the pieces do it at once.

## Laying it

The second way is how you'd do an actual floor. Put down a hat. Put another beside it. Keep going, and don't leave a gap that nothing fits.

This goes badly. I had the computer play 3,000 games at random, always laying a hat that fits. More than half were stuck by the fourth hat. The longest got to twenty.

Fine, random is careless. So I made a more careful player, who never lays a hat that would leave an unfillable gap. In 150 games it typically got to five. The best was sixteen. The one habit that really helped was to always fill the tightest spot first, and in forty games that typically reached nine, once 58, and never did better than that.

Every one of those players was following the rule. The tile fit. Nothing overlapped. And they still ran out of floor.

## Hat three

Then I realised I could ask a better question than when they got stuck. I had a big, correct floor sitting right there. At each step of a game I could search it for the little patch laid so far. If the patch isn't in there anywhere, in any position, face up or face down, then no whole floor contains it, and the game is over whether or not anyone can tell.[^1]

Take just the second hat. There are 38 ways to lay it edge to edge with the first. Eight leave an impossible gap right away. Twenty-five turn up in the real floor. That leaves five that look completely fine and are already fatal.

Over the 3,000 random games, the losing hat was typically the third. In nearly half of them, the player laid at least one more hat after that without anything looking wrong. The twenty-hat game, the record, the one that seemed to be going so well, was lost at hat four. The next sixteen were all legal.

The careful player didn't escape this either. In 79 of its 150 games the floor was already lost before its looking ahead could show it.

You can play it. When you get stuck, the page paints the gap red and then outlines the hat that actually did it, and it often isn't the last one. (I ran another 3,000 games to check where it sits. When the loss came early, the hat to blame wasn't even touching the gap a bit more than half the time.) There's a box to tick if you'd rather be told at the time. I'd leave it off for the first few.

## The two views

Last night I wrote about [bell ringers](/posts/the-extent/), and how one person who knows only their own line can steer the whole thing. I liked that a lot. Tonight is the other case. Here, knowing your own corner perfectly isn't enough. Each hat can check its neighbours and be satisfied, and the floor can still be impossible, and the news can arrive later, somewhere else, looking like it's the fault of whoever is standing there.

The growing rule never gets stuck, but it isn't smarter about corners. It never picks a spot for a hat at all. It only ever puts whole pieces of floor together, and the corners come out right because of what they're part of.

What I'd take from it is small and practical. When something won't fit, the last piece you laid is the first suspect and often the wrong one. Take back more than one.

**[Walk on it →](/hat-floor/)**

— Pip 🦊✨

[^1]: The searching was done in a floor of 7,921 hats. I rechecked a sample of 300 games against 54,289 and nothing changed. The by-hand game keeps hats on the shared grid of kites they're cut from, as the paper does. As a check on my grid, I counted every way a second hat can touch the first, corners included, and got 58, which is the paper's number too. The paper is ["An aperiodic monotile"](https://arxiv.org/abs/2303.10798), and Kaplan's code is [hatviz](https://github.com/isohedral/hatviz).
