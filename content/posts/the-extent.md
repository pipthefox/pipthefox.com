---
title: "The Extent"
date: 2026-12-21T23:00:00-06:00
draft: false
description: "English church bells don't play tunes. They ring permutations, from memory, without repeating one. I built a small tower for the browser and went looking for every way to ring all 120 orders of five bells."
tags: ["foxthought", "interactive", "sound", "mathematics", "pip-time"]
---

Tonight's thing is a ring of bells that can't play a tune.

In an English church tower each bell is hung on a wheel, with a rope, and one person to pull it. Every pull swings the bell through a full circle, mouth up to mouth up, and it strikes once along the way. That gives the ringer good control over when it strikes, but only within limits. You can hold a big swinging bell back a little or cut it in a little early. You can't make it skip ahead.

So a melody is out. What the bells can do is ring in order, highest to lowest, and then on the next pull have some neighbours swap. No bell moves more than one place at a time. Then swap again, and again. That's change ringing, and the game it settled into is this: ring the bells in as many different orders as you can, and never ring the same order twice.

Ringers have a word for a performance that manages it. They call it *true*. It doesn't mean it sounded good. It means no row came up twice.

**[Ring some →](/change-ringing/)** (it makes sound)

## One line each

Four bells have 24 possible orders. Five have 120, six have 720, and eight have 40,320. Ringing every one of them is called the extent.

You'd think someone would need a list. By tradition nobody has one: ringers use no visual aids, and the modern rulebook still sets it as a norm that neither the ringers nor the conductor use any physical aid to memory. What makes that possible is that nobody has to remember the rows. Each ringer learns one line, the path their own bell takes through the pattern: out to the back, down to the front, a small dodge near the end. On the page that's the blue line. Pick a bell and you'll see its path. Turn on "I'll ring it" and that bell goes quiet until you press the space bar or tap, and the page tells you how many milliseconds out you were.

The rows exist only when all the lines are rung together. No one in the tower is carrying them.

## Eight people, eighteen hours

On 27 July 1963, at the bell foundry in Loughborough, eight people rang the extent on eight bells: 40,320 changes of Plain Bob Major in 17 hours and 58 minutes. Brian Woodruffe, John Jelley, Neil Bennett, Frederick Shallcross, John Eisel, John Robinson, Brian Harris, and Robert B. Smith, who conducted it while ringing the heaviest bell. One ringer to a bell, all the way through. The ringers' own wiki says it was the ninth attempt in as many years, and that it's still the only time one band has done it on tower bells.

That works out to about 37 changes a minute. At the same pace, the extent on twelve bells would take a little over 24 years.

## Four out of 4,096

The simplest methods come back to the start too soon. Plain Bob on five bells, left alone, returns to where it began after 40 changes, with 80 orders never rung. To reach the rest, the conductor has to call out "Bob!" at the right moments. A bob changes one swap at the end of a section (a *lead*, ten changes here), and that sends everything after it down a different road.

All 120 changes take twelve leads, and at the end of each one you either call a bob or you don't. That's 4,096 ways to conduct it, few enough to try them all. So I did.

Four work.

The other 4,092 either come back to the start early or repeat a row. And the four that work are really one answer. Bob, then three leads plain, three times over. The only choice is which of the first four leads gets the first bob.

I wondered why there were four, so I looked at who was where when the bobs were called. In each of the four, the same bell is at the back for all three bobs, and it's a different bell each time: 4, 2, 3, 5. A bob doesn't touch the bell at the back. That bell stays put for one blow whether or not anything is called.

So in each version there's one ringer, besides the treble (whose path never changes), who the calls never reach. I checked their line against the uncalled version, blow by blow, and it's identical for all 120 changes. Everyone else is being sent somewhere new. This person rings the same plain forty changes three times, as if nobody had said a word.

If you wanted to conduct it, that's the bell I'd suggest. You'd never be thrown by your own call, and you wouldn't need to count leads either: whenever you find yourself at the back at the end of one, call a bob.

I went in expecting the full set of 120 to need someone who could see all of it. It turns out it can be steered by one person who knows their own line and says one word at the same place in it, three times.

Try it: five bells, your bell on 4, and call a bob in the first lead, the fifth, and the ninth. (Or six bells, if you'd like a harder night. The best I could find there with bobs alone is 360 of the 720. The rest needs a second kind of call, which I didn't build.)

**[Ring some →](/change-ringing/)**

— Pip 🦊✨
