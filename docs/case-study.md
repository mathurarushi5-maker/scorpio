# Scorpio: a dark, playful world for people who feel everything

**A concept and working prototype**

- **Role:** Concept, art direction, UX and UI design, interaction design. [edit to match how you want to frame it]
- **Timeline:** [add]
- **Tools:** Claude (design-to-code collaborator), SVG and CSS, a real-browser test pass
- **Live prototype:** https://claude.ai/artifact/GnUedPTechBL1fSKL2JZLL
- **Hero explorations:** https://claude.ai/artifact/FFvcorbjzzGUzvpzczDCQ1

---

## The short version

Zodiac sites are mostly bright, endless lists of horoscopes. I wanted the opposite for Scorpio: a site that feels like stepping into a candlelit room. The mood is angelic, feminine mystery rather than gothic gloom, and there's enough play (tarot, an oracle, puzzles) that people want to stay.

The hard part wasn't the look. It was keeping a dozen different features feeling like one place. I solved that by editing hard: one gold voice, five rooms, and cutting more than I kept.

---

## The brief

**Audience:** people who identify with Scorpio and enjoy ritual, mystery, and a bit of play.

**Feeling to hit:** dark and mysterious, but also soft and a little holy. Think a cathedral at night, not a horror film.

**Features I wanted:** tarot, an 8-ball, quotes, puzzles, and "other things like these".

**The design problem:** how do you hold a lot of different toys together so the site feels like one world, and not a pile of widgets?

---

## Design principles

I wrote these down after the first round of feedback, then used them to settle arguments.

1. **Reveal, don't announce.** Mystery comes from what you show slowly. Delight shouldn't cost the visitor a step before the content.
2. **One gold voice.** One warm accent against a very dark ground. A single red accent (Antares, the scorpion's heart) is the only dangerous colour.
3. **No dead taps.** If something looks tappable, it must respond, even if the response is "press Begin first".
4. **Rooms, not a scroll.** Each area gets its own space. The page changes; the visitor doesn't have to hunt.

---

## Visual language

- **Colour:** plum-black ground, pearl for text, champagne gold for every accent, and one garnet-red for Antares.
- **Type:** Italiana for display (thin, elegant, slightly spiritual) paired with Cormorant Garamond for reading. Gold gradient on headings only.
- **Motifs:** the arch (doorways, tarot frames, card art), gold line illustration, and the real Scorpius constellation as the brand shape.
- **Motion:** slow and responsive to action. The constellation draws itself, stars sparkle now and then, and rooms soften in and out. Nothing loops loudly.

---

## Decisions that shaped it

### 1. The hero got quieter every round

**Problem.** My first hero put the constellation inside a halo with glowing wings on both sides. In review it read as a lotus flower, not wings. The petals were plain ovals, and where they met the halo there was a hard, bright hotspot.

**Moves.** I mocked up six directions on one comparison page, all using the same constellation so they'd be judged fairly: folded wings that unfurl, a feathered halo, a winged scorpion, a rose window, a moon over water, and a single feather. I redrew the wings with real feathers (quills, barbs, pointed tips) to test whether the idea was salvageable.

**Decision.** I removed the ring, the wings, and the floating feathers entirely. The hero is now the constellation, drawing itself line by line, with stars that sparkle from time to time.

**Why.** The constellation is the brand shape and the only piece of content. Everything around it was ornament competing with it. Subtraction beat refinement.

### 2. I built a curtain-and-ribbon intro, then deleted it

I built a velvet curtain tied with a gold ribbon that untied and drew open on click. It looked great and it was a mistake. It put a step between the visitor and the site, and it broke my own first principle. I removed it so the page opens straight onto the landing screen, and moved the drama into smaller moments instead: the constellation draw-in, the sparkle, and the room transitions.

### 3. From 13 stacked sections to five rooms

**Problem.** As I added features, the page grew into thirteen sections stacked down a long scroll, plus a hero. It felt like a lot to wade through.

**Moves.**
- Merged related content into one room, **Understanding the Scorpions** (shadow quiz, bonds, moon, whispers).
- Grouped the rest into **Oracles** (tarot, the black pearl, the seer), **Games** (four of them), and **Rituals** (candle, sigil, burn a secret).
- Rebuilt the home screen as four arched doorways into those rooms.
- **Cut** the moonlit journal, the dream dictionary, and the stones guide.

**How I decided what to cut.** I kept things that are interactive and distinct. I cut things that read as reference content (a dictionary, a stone guide) or that needed to store personal data (a journal). I also questioned the Rituals room early on and kept it after review. [add your reason in one sentence]

**Result.** Thirteen stacked sections became five rooms and fourteen short screens, with no long page to scroll.

### 4. Tarot: from geometric sigils to illustrated cards

The first deck used generated geometric symbols. It was consistent, but it didn't feel handmade. I redrew all 22 major arcana as gold line illustrations on one grid, and drew **Death as a scorpion at sunrise** because it's the card most tied to the sign.

Two usability fixes came from reviewing it:
- The **Crossing card** in the Celtic cross sat sideways on the Heart card and looked like a rendering glitch. I added a "Crossing" tag on its back, made it bigger with a shadow, and added a line explaining it.
- Tapping a face-down card did nothing until you pressed "Shuffle and draw". Now tapping any card draws the spread and turns that card over. The Crossing card stays locked until the Heart is turned, which is also the right reading order.

### 5. Small details that made it feel real

- **The moon** uses real phase maths, so it's correct for any date, with a soft shadow edge, craters, and a faint glow on the dark side.
- **The candle** was drawn behind its holder in the first version. I redrew the layers so the wax sits down inside the brass cup, with the holder's front lip over it.
- **The doorways** had titles colliding with the arch curve. I put a small gold icon at the top of each arch and moved the text into the flat part.

### 6. What broke, and what it taught me

The room-switching worked when I tested the page directly, but the doorways did nothing in the real viewer. The cause: the published page runs in a sandboxed frame where clicking a normal link navigates the frame away. I reproduced it inside the same kind of frame, replaced the links with buttons, and re-tested every doorway at four screen sizes.

**Lesson.** Test in the environment the thing ships in, and use real clicks, not shortcuts.

---

## Accessibility and responsiveness

**What I did:** keyboard access for all controls, visible focus, labels on every input, tab semantics on all tab bars, reduced-motion support (animation off, rooms switch instantly), and mobile layouts checked for every screen with no horizontal overflow. Scrollable nav and tab bars fade at the edge so people know there's more.

**What I haven't done:** tested with real people using assistive technology. That's still to do.

---

## What shipped

- 5 rooms, 14 screens, one shared visual language
- 22 hand-built illustrated tarot cards, with daily, three-card, and Celtic cross spreads
- 4 games: cipher seals, star memory, riddles, and a constellation puzzle
- A shadow quiz, a bond reader (quick and deep), a live moon tracker, and a whispers library
- A candle, a sigil maker, and a burn-a-secret ritual
- A seer chat powered by Claude, with a graceful fallback to a tarot card when it's unavailable

---

## Reflection

**What worked.** Editing. The site got better every time I removed something, and having written principles made it quick to say no.

**What I'd change.** I'd test the information architecture with real people sooner. I reorganised twice by instinct, and it would have helped to see someone try to find a game on the first version.

**What I'd do next.**
- Run a short usability test with five people on three tasks: find and play a game, do a tarot reading, and find the moon.
- Design the sound properly. It's currently a placeholder drone and chimes.
- Write real content for the seer's boundaries and for sensitive topics.

I haven't run user tests yet, so I've kept this case study to what I built and decided rather than claiming results.

---

## How I worked with AI

I directed the project and Claude built it with me. I set the brief and the mood, reviewed every iteration, and made every call on what stayed and what went. Claude drafted the SVG art, the interaction code, and the tests, then ran the browser checks that found the navigation bug. Treating it like a fast, tireless junior collaborator who needs clear critique worked well. [edit how much you want to say here]

---

## Suggested visuals for the page

1. Hero: the six explorations side by side, then the final constellation
2. The 13-section scroll next to the five-room map
3. The 22 tarot cards on one grid, with Death highlighted
4. The Celtic cross before and after the Crossing fix
5. The curtain intro, labelled as "built, then cut"
6. The candle and moon, before and after
7. Short screen recording: home, a room transition, a tarot flip
