---
name: Todōfuken Atlas
description: A bilingual atlas of Japan's 47 prefectures, where the map is the page and the chosen place speaks from where it lies.
colors:
  ai-indigo: "#223f6b"
  ai-soft: "#dce2ea"
  ai-ink: "#ffffff"
  shu-vermilion: "#c23b22"
  washi-ground: "#ebe4d4"
  paper-surface: "#f8f4ea"
  sea: "#cad8d5"
  graticule: "#a9bcb8"
  quiz-land: "#f4efe2"
  border-edge: "#7c7364"
  region-separator: "#6e6455"
  sumi-ink: "#2a251f"
  muted-ink: "#675e51"
  rule: "#d9cfbc"
  label-halo: "#f8f4ea"
  ok: "#3d6b35"
  bad: "#a8322a"
  ok-fill: "#b8cf9c"
  late-fill: "#e6cd86"
  bad-fill: "#d88a75"
  region-hokkaido: "#9cc4bf"
  region-tohoku: "#c0c788"
  region-kanto: "#e3c27b"
  region-chubu: "#bcb0d2"
  region-kansai: "#e8b4ae"
  region-chugoku: "#e8b68b"
  region-shikoku: "#a9c8a2"
  region-kyushu: "#dc9c88"
  dark-ground: "#13100d"
  dark-surface: "#1c1814"
  dark-sea: "#121a1e"
  dark-graticule: "#24323a"
  dark-land: "#2e2823"
  dark-edge: "#8e8370"
  dark-ink: "#ece3d2"
  dark-muted: "#a99d89"
  dark-rule: "#322b24"
  dark-ai: "#a7bbdf"
  dark-ai-soft: "#252a36"
  dark-shu: "#e5603f"
typography:
  display:
    fontFamily: "Shippori Mincho B1, Hiragino Mincho ProN, Yu Mincho, Noto Serif JP, serif"
    fontSize: "48px"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "0.04em"
  score:
    fontFamily: "Shippori Mincho B1, Hiragino Mincho ProN, Yu Mincho, Noto Serif JP, serif"
    fontSize: "54px"
    fontWeight: 800
    lineHeight: 1
    fontFeature: "tnum"
  wordmark:
    fontFamily: "Shippori Mincho B1, Hiragino Mincho ProN, Yu Mincho, Noto Serif JP, serif"
    fontSize: "26px"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "0.06em"
  headline:
    fontFamily: "Shippori Mincho B1, Hiragino Mincho ProN, Yu Mincho, Noto Serif JP, serif"
    fontSize: "24px"
    fontWeight: 800
    lineHeight: 1.25
  title:
    fontFamily: "Zen Kaku Gothic New, Hiragino Sans, Yu Gothic, Segoe UI, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 700
    lineHeight: 1.3
  figure:
    fontFamily: "Zen Kaku Gothic New, Hiragino Sans, Yu Gothic, Segoe UI, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 700
    lineHeight: 1.25
    fontFeature: "tnum"
  body:
    fontFamily: "Zen Kaku Gothic New, Hiragino Sans, Yu Gothic, Segoe UI, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.6
  control:
    fontFamily: "Zen Kaku Gothic New, Hiragino Sans, Yu Gothic, Segoe UI, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 500
    lineHeight: 1.4
  label:
    fontFamily: "Zen Kaku Gothic New, Hiragino Sans, Yu Gothic, Segoe UI, system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 500
    lineHeight: 1.4
rounded:
  swatch: "2px"
  sm: "4px"
  lg: "6px"
  sheet: "8px"
  pill: "999px"
spacing:
  xs: "6px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "24px"
components:
  button-primary:
    backgroundColor: "{colors.ai-indigo}"
    textColor: "{colors.ai-ink}"
    rounded: "{rounded.sm}"
    padding: "8px 14px"
  button-secondary:
    backgroundColor: "{colors.paper-surface}"
    textColor: "{colors.sumi-ink}"
    rounded: "{rounded.sm}"
    padding: "8px 14px"
  button-ghost:
    textColor: "{colors.muted-ink}"
    rounded: "{rounded.sm}"
    padding: "8px 14px"
  button-confirm:
    backgroundColor: "{colors.paper-surface}"
    textColor: "{colors.bad}"
    rounded: "{rounded.sm}"
    padding: "8px 14px"
  mode-toggle:
    backgroundColor: "{colors.paper-surface}"
    textColor: "{colors.sumi-ink}"
    rounded: "{rounded.lg}"
    padding: "6px 18px"
  mode-toggle-active:
    backgroundColor: "{colors.ai-indigo}"
    textColor: "{colors.ai-ink}"
    rounded: "{rounded.sm}"
  tool-toggle:
    backgroundColor: "{colors.paper-surface}"
    textColor: "{colors.sumi-ink}"
    typography: "{typography.control}"
    rounded: "{rounded.sm}"
    padding: "5px 10px"
  tool-toggle-active:
    backgroundColor: "{colors.ai-soft}"
    textColor: "{colors.ai-indigo}"
  region-chip:
    backgroundColor: "{colors.paper-surface}"
    textColor: "{colors.sumi-ink}"
    rounded: "{rounded.sm}"
    padding: "3px 10px 3px 7px"
  region-chip-active:
    backgroundColor: "{colors.ai-soft}"
    textColor: "{colors.ai-indigo}"
  callout-card:
    backgroundColor: "{colors.paper-surface}"
    textColor: "{colors.sumi-ink}"
    rounded: "{rounded.lg}"
    padding: "16px 18px 14px"
    width: "336px"
  reading-drawer:
    backgroundColor: "{colors.paper-surface}"
    rounded: "{rounded.lg}"
    padding: "20px 22px 24px"
    width: "440px"
  map-frame:
    backgroundColor: "{colors.sea}"
    rounded: "{rounded.lg}"
  answer-choice:
    backgroundColor: "{colors.paper-surface}"
    rounded: "{rounded.lg}"
    padding: "10px 12px"
  answer-choice-right:
    backgroundColor: "{colors.ok-fill}"
  answer-choice-wrong:
    backgroundColor: "{colors.bad-fill}"
  input-typein:
    backgroundColor: "{colors.paper-surface}"
    rounded: "{rounded.sm}"
    padding: "10px 12px"
  seal:
    textColor: "{colors.shu-vermilion}"
    rounded: "{rounded.sm}"
    padding: "6px 7px 4px"
  hanko:
    textColor: "{colors.shu-vermilion}"
    rounded: "{rounded.pill}"
    size: "76px"
  map-tooltip:
    backgroundColor: "{colors.sumi-ink}"
    textColor: "{colors.paper-surface}"
    rounded: "{rounded.sm}"
    padding: "4px 10px"
---

# Design System: Todōfuken Atlas

## Overview

**Creative North Star: "The Woodblock Survey Sheet and Its Seal"**

The page is a survey sheet of Japan printed on unbleached washi, in the manner of an Edo or Meiji woodblock map: warm sumi ink, mineral-pigment colours, a sea drawn in 青海波 seigaiha waves and a double neat line round the sheet. It looks to classic Japanese print and craft, not to the glossy, gradient-heavy "modern Japan" of early-2000s web design. The map is not an illustration beside the content; it is the stage, framed edge to edge in a pale wave-patterned sea with a fine graticule, and everything else either sits on a thin paper strip above it (tools, regions) or speaks from inside it (the callout card, tied to its prefecture by an ink leader line). Reading in depth happens one step away, in a drawer that slides over the map's right edge rather than claiming a permanent column.

Colour is quiet and assigned by meaning. Indigo 藍 is the hand of the interface: controls, pressed states, focus, progress. Vermilion 朱 is the seal: it marks the one chosen place, the active reading tab, the prefecture code seal and the perfect-score hanko, and nothing else. Region pigments carry geography on the Explore map; on the Quiz map the land goes neutral so the learner's own marks (found, late, missed) carry the colour. Japanese is set as content, in a heavy Mincho, at the largest size on the screen.

The density is a field atlas's: compact controls, tabular figures, small sentence-case labels over large bold numbers, hairline rules between groups. Depth comes from paper on paper with thin borders; only floating things (the callout and the drawer) cast a soft ambient shadow.

**Key Characteristics:**
- The map owns the viewport; content floats over it or docks beneath it on phones.
- Two inks only: indigo for controls, vermilion for selection and seals.
- Kanji in Shippori Mincho B1 is the biggest type on any screen; UI is Zen Kaku Gothic New.
- Hairline borders and tonal paper, not shadows, separate surfaces.
- Light and dark themes are full token sets, switched by the system setting (`prefers-color-scheme`): washi and sumi by day, 漆 urushi lacquer by night (lacquer-black ground, ivory ink, pigments deepened as if under lacquer).
- Nearly square paper corners (6px frames and cards, 4px controls); no pills.

## Colors

A warm washi-and-sumi palette with a pale indigo-green sea, one indigo and one vermilion doing all the pointing, and eight mineral pigments (岩絵具) for geography.

### Primary
- **Ai Indigo 藍** (`ai-indigo`): the interface's hand. Primary buttons, the sliding mode thumb, pressed tool and region toggles (as text on `ai-soft`), quiz progress fill, checked quiz-type cards, links, the keyboard focus outline and the map focus ring. Dark theme lifts it to a pale 縹 hanada blue (#a7bbdf) with lacquer-black ink on top (#13100d).
- **Ai Soft** (`ai-soft`): the tint behind pressed segments, active region chips and the selected quiz type. Dark: #252a36.

### Secondary
- **Shu Vermilion 朱** (`shu-vermilion`): the seal colour. The selected prefecture's fill on the Explore map for the moment before its flag fades in, and the quiz target, the underline of the active reading tab, the prefecture-code seal border and the 全問正解 hanko. Selected shapes take a stroke mixed 55% vermilion with ink. Dark: #e5603f.

### Tertiary (region pigments)
- **Region pigments** (`region-hokkaido` 白群 byakugun, `region-tohoku` 萌黄 moegi, `region-kanto` 黄土 ōdo, `region-chubu` 藤 fuji, `region-kansai` 薄紅 usubeni, `region-chugoku` 洗柿 araigaki, `region-shikoku` 青磁 seiji, `region-kyushu` 珊瑚 sango): softened traditional colour names, as on a hand-coloured print. They fill the Explore map by region and appear as 12px swatches in region chips, the callout's region line and the reading drawer. Two of them double as the youth and elderly segments of the age bar. Dark theme uses deeper, mid-value versions (for example Kantō #a0803a, Chūbu #6b6392).

### Neutral
- **Washi Ground** (`washi-ground`): 生成 kinari, the page behind everything. Dark: #13100d, urushi black.
- **Paper Surface** (`paper-surface`): every card, strip, drawer and control face. Dark: #1c1814.
- **Sea** (`sea`) and **Waves** (`--waves`): the map frame's background is the sea colour under a 青海波 seigaiha pattern (a 48 × 24 SVG tile drawn at 40 × 20px, its rings one step darker than the sea; in dark one step lighter). The waves belong to the frame, not the map, so they stay still while the map pans and cost nothing per frame. The Okinawa inset is plain sea, a cartouche on the waves. Dark: #121a1e.
- **Graticule** (`graticule`): the 0.8px latitude/longitude lines. Dark: #24323a.
- **Quiz Land** (`quiz-land`): neutral land on the Quiz map. Dark: #2e2823.
- **Border Edge** (`border-edge`): prefecture borders on neutral land (3:1 against it), the inset frame, hover borders on controls, the type-in field's 1.5px stroke. Dark: #8e8370.
- **Region Separator** (`region-separator`): prefecture borders on the coloured Explore map. Dark: #13100d, so borders read as cuts into the lacquer.
- **Sumi Ink** (`sumi-ink`): text, the leader line and dot outline, the quiz target ring, the scale bar, the tooltip ground. Dark: #ece3d2.
- **Muted Ink** (`muted-ink`): kana readings, secondary lines, labels, captions. Dark: #a99d89.
- **Rule** (`rule`): every hairline: card borders, dividers between fact groups, segment separators, the progress track. Dark: #322b24.
- **Label Halo** (`label-halo`): the paint-order stroke behind map names. Tracks the surface in each theme.

### Feedback
- **OK / Bad** (`ok`, `bad`): answer feedback text, the population change arrows, the arm-to-confirm button. Dark: #86c08a / #f07a64.
- **Fills** (`ok-fill`, `late-fill`, `bad-fill`): found, found-late and missed prefectures on the Quiz map, and the right/wrong answer cards. Missed prefectures are hatched: `bad` lines over `bad-fill` at 45°, so a miss reads without relying on hue. Dark: #3b6340 / #7a6530 / #9c4a3c.

### Named Rules
**The Two Inks Rule.** Indigo points at what you can do; vermilion marks what is chosen or sealed. Never use vermilion for a control or indigo for a selection.

**The One Red Place Rule.** On any map state, at most one prefecture is filled vermilion. Region views highlight with fades, not more red.

**The Flag Rule.** In Explore the chosen prefecture wears its own flag: the vermilion fill comes first, then the flag fades in over it (420ms, out-curve) and keeps the prefecture's outline in a 1.5px ink stroke. The flag covers the prefecture's mainland box at its own proportions, centred, so the emblem sits near the middle of the land; inset islands (Amami, Okinawa) get their own copy. It is drawn as plain images clipped to the outline, not an SVG pattern, because browsers do not repaint a pattern whose picture finishes loading after the first paint. Only one prefecture wears a flag at a time, and never on the Quiz map, where the learner's colours rule.

**The Learner's Colour Rule.** On the Quiz map the land is neutral; only the learner's results (found, late, missed) and the single target carry colour.

## Typography

**Display Font:** Shippori Mincho B1 (with Hiragino Mincho ProN, Yu Mincho, Noto Serif JP, serif), weights 700 and 800
**Body Font:** Zen Kaku Gothic New (with Hiragino Sans, Yu Gothic, Segoe UI, system-ui), weights 400, 500, 700

**Character:** A heavy brush-like Mincho for the Japanese that is being learned, set against a clean Japanese gothic for everything operational. The serif is the printed voice: kanji, the wordmark, headings, place names, fact figures, map labels and the score. It never sets UI copy (buttons, chips, labels, body text), which stays in the gothic.

**Loading:** the fonts come from Google Fonts (`display=swap`). The first paint waits for them, so the page never flashes in system fonts: the app stays transparent over the page ground until the five faces have loaded (with the first-screen kanji, since Google serves Japanese fonts in slices by character), then fades in over 160ms, and the map labels, the card and the tab underline are measured again. The wait is capped at 1.2s; on a slow or offline connection the page shows in the fallback fonts and swaps when the webfonts arrive.

### Hierarchy
- **Display** (800, 48px, 1.05, +0.04em): the prefecture or region kanji in the callout card, the reading drawer and the quiz prompt, on every screen size; region names of five characters or more (九州・沖縄) drop to 40px, place names to 34px from five characters and 26px from eight.
- **Score** (800, 54px, 1, tabular): the quiz result number, with its denominator at 24px muted.
- **Wordmark** (800, 26px, 1, +0.06em): 都道府県 in the top bar, after a 30px vermilion seal with 都 in paper colour (the favicon's mark).
- **Headline** (800, 24px, 1.25, balanced wrap): headings in the reading drawer and quiz panel. Section headings inside tabs are Mincho at 17px/800.
- **Title** (Mincho 700, 19px, 1.3): the romaji name under the kanji, in the card and the drawer, with kana beside it at 400 muted (13px in the card, 15px in the drawer).
- **Figure** (Mincho 700, 17px, 1.25, tabular): fact values (capital, population, area, density), 18px in the drawer, each with a 12px muted rank line beneath.
- **Body** (400, 15px, 1.6): running text; the tagline is 15px in the card and 17px in the drawer.
- **Control** (500, 13px): tool toggles, region chips, selects, small buttons. Buttons proper inherit 15px.
- **Label** (500, 12px, sentence case, muted): term labels over fact figures, form field labels, the tool-strip group label. Labels name a value directly beneath them; they are never placed above a heading. No tracked uppercase anywhere: the kanji carries the character, the labels stay quiet.

### Named Rules
**The Kanji Is Largest Rule.** On any screen the largest text is Japanese in Mincho (or the score). English never outranks the kanji it translates.

**The Tabular Figures Rule.** Every number that can be compared (population, area, ranks, timers, scores, scale) uses tabular numerals.

## Layout

A single full-height grid: a top bar (wordmark left; the EN | 日本語 language switch and the Explore/Quiz toggle right, on a row of their own under the wordmark on phones) over a stage, with 16px side gutters and 12px between rows.

- **Explore:** the map frame takes the full width. Its first row is the tool strip (search, Names Off/ABC/漢字, zoom, scale bar) with the region chips as a second, horizontally scrolling line (with a mouse, a thin scrollbar appears when they overflow and the wheel scrolls them sideways); its second row is the map. The callout card (336px) is positioned in map space and tied to its prefecture, region or place by the leader line. It weighs a few spots (48px beside the prefecture, east first; the same height or the top or bottom of the map; or out at the left or right edge) and takes the one that covers the least land, never the chosen place itself, with distance counted against far spots (so zoomed in it stays beside its prefecture unless open sea nearby saves a lot of land, and zoomed out to all of Japan it moves out over the Pacific instead of sitting on Honshū). As the map moves the card keeps the same kind of spot unless another is clearly better, so it never hops between near-equal ones; it docks to the bottom-right (16px inset, over open Pacific) when there is no selection box. The reading drawer (up to 440px) slides over the right edge.
- **Quiz:** the map frame plus a 320–420px panel column, 16px gap. The setup panel ends with the learner's record, so the column is never half empty.
- **Phones (≤860px):** everything stacks; the tool strip runs in three rows (the search; names and zoom; the region chips, scrolling sideways); the map is capped at 50svh with a 1 : 0.8 aspect; the callout becomes an in-flow strip docked under the map (top hairline, no radius, no shadow) that scrolls with the page, never on its own, so a swipe on the card scrolls the page, and its button row (step, Read more, Wikipedia, Back) sticks to the bottom edge of the screen while any of the card shows; the drawer becomes a bottom sheet (max 85dvh, 8px top corners, a grabber, a dimming scrim that closes it, and swipe-down to dismiss: a flick faster than 0.11px/ms or a drag past a quarter of its height); quiz setup and results come before the map, with only the chosen game card keeping its description so Start fits on the first screen (the typing note sits under Start at every size), and during play the map sticks to the top of the screen (42svh) above the question. At ≤420px panel padding tightens to 16px and the English subtitle of the wordmark hides.
- **Touch:** under `pointer: coarse` every control is at least 44px tall (map tools, chips, card buttons, drawer tabs, Show on map, record cells, Answer by, the search field and its results, quiz selects); the capital link keeps its inline layout with an invisible larger hit area. Markers take a 40px target (a capital only takes taps once its prefecture is chosen or the map is zoomed in, so it never swallows taps meant for a small prefecture). Fields, the search and selects are 16px so iOS never zooms into them. No tap highlight, `touch-action: manipulation` on controls (no double-tap zoom), control labels are not selectable on long press, content text is. The phone map uses `svh` and the sheet `dvh` plus the home-indicator inset; the page sides clear a landscape notch; `theme-color` matches the ground in each theme.
- **Rhythm:** 6 / 8 / 12 / 16 / 24px. Card internals use 10–14px gaps; fact grids are always two columns.

## Elevation & Depth

Flat paper on paper. Surfaces are separated by a 1px `rule` border and a tonal step (ground, surface, sea), not by shadow. Two things float above the map and only they cast shadow, an ambient, warm (sumi-brown), unoffset blur.

### Shadow Vocabulary
- **Callout float** (`box-shadow: 0 10px 28px rgb(52 38 22 / .16), 0 1px 2px rgb(52 38 22 / .08)`): the callout card over the map. Removed when docked on phones.
- **Drawer float** (`box-shadow: 0 18px 48px rgb(52 38 22 / .22)`): the reading drawer over the map.
- **Swatch keyline** (`box-shadow: inset 0 0 0 1px rgb(0 0 0 / .12)`): keeps pale region swatches visible on paper.

### Named Rules
**The Only Floating Things Cast Shadow Rule.** A surface gets a shadow only if it hovers over the map. Strips, chips, panels and buttons stay flat.

## Shapes

Nearly square, like cut paper: 6px (`--radius`) for frames, floating cards, quiz cards and answers and the mode track; 4px (`--r-ctl`) for buttons, inputs, selects, segmented groups, chips and the mode thumb; 6px for the seal and tooltip, 4px for the age bar, 2px for swatches; 8px for the phone sheet's top corners. No pills. Segmented groups clip their children and separate them with a 1px rule. The map frame has a 3px double border (two 1px lines, `border-edge` mixed 75% into `rule`), the neat line of a printed map sheet; the Okinawa inset is a solid 1px frame.

The seals are the one exception to the upright grid: the prefecture-code seal is rotated −3° and the hanko is a 76px circle with a 3px vermilion ring rotated −8°, as if stamped. Map strokes use `vector-effect: non-scaling-stroke` so borders stay hairline at every zoom.

## Components

### Buttons
Calm, paper-faced, and they give way slightly when pressed.
- **Shape:** 4px corners, 1px border, 8px × 14px padding, 6px icon gap; small variant 4px × 10px at 13px.
- **Primary:** indigo face, white text, 700. One per group (Read more, Start, Check, Play again).
- **Secondary:** paper face, rule border, ink text, 500.
- **Ghost:** no border or fill, muted text (Close, I don't know, Change game).
- **Confirm (armed):** a destructive action's first press turns it into a red-bordered, red-text button for 3 seconds; a second press commits.
- **Hover / Active:** on fine pointers the border darkens to `border-edge`; on press the button scales to 0.97 over 160ms with the out-curve. Focus is a 2px indigo outline, 2px offset.

### Chips
- **Region chips:** 4px corners, paper face, 13px text with a 12px region swatch; pressed state is indigo text on `ai-soft` with an indigo border. Selecting one zooms the map to the region and lists its prefectures in the callout. Choosing a prefecture or place inside the region keeps it chosen; choosing one outside it (on the map, by search or by stepping) releases the chip and the fades, so the pick is never shown dimmed.
- **Callout list chips:** 4px corners, 13px, English name with muted kanji after it.
- **Drawer chips:** static 4px-cornered tags for region and suffix (県/府/都/道), 13px.

### Segmented toggles
- **Language switch:** a two-segment tool group, EN | 日本語, beside the mode toggle and as tall as it; the pressed segment is indigo-on-`ai-soft` like every tool toggle. It switches every interface word (buttons, labels, hints, quiz feedback, announcements, credits) between English and Japanese; the written content (taglines, climate, history, notes, Wikipedia summaries) is English only and is marked `lang="en"`. Lists keep both scripts (romaji with kanji); sentences use the interface's own (「正解！京都府です。」). In Japanese the capital is named for its suffix (県庁所在地, 都庁所在地, 府庁所在地, 道庁所在地) and ranks read 全国16位. A first visit starts in Japanese when the browser prefers it; the choice is kept in localStorage. Switching never moves the map.
- **Mode toggle:** a 6px-cornered track on paper with an indigo thumb that slides 250ms (in-out curve) between Explore and Quiz. The thumb is an indigo copy of both labels clipped to one half, so the text turns white exactly where the indigo arrives.
- **Segment presses:** segments inside clipped groups (map tools, Answer by, drawer tabs) and the record's cells darken on press instead of scaling; the press lands instantly and the release fades over 150ms.
- **Tool groups:** 4px-cornered segments with rule dividers; the pressed segment is indigo-on-`ai-soft`, 700, the same as in the quiz's Answer by toggle. Icons are drawn 16px stroke SVGs (1.75 stroke, round caps); the arrow on links that leave the app is 14px.

### Callout card (signature)
The selected prefecture speaks from where it lies.
- **Body:** 336px paper card, 6px radius, rule border, callout float shadow, 16/18/14px padding, 12px gaps.
- **Head:** kanji at display size on one line (40px for a five-character region name such as 九州・沖縄) with only a ghost close (×) button beside it, the romaji title with kana under it, and the region swatch and name on a muted 13px line of their own, so a long region never squeezes the kanji.
- **Closing:** the ×, Escape (when the drawer is shut), or a second click on the chosen prefecture clears the selection, region and drawer and leaves the map bare. The second click also eases the map back to the view it had before the first pick (moving between prefectures in the meantime doesn't change that view); the × and Escape leave the map where it is. The card stays away until something is picked again; focus returns to that prefecture on the map.
- **Facts:** a two-column definition grid (Capital, Population, Area, Density), sentence-case labels over bold tabular figures, a muted "#n of 47" rank beneath each, separated from the head by a hairline.
- **Foot:** previous/next icon buttons and the primary Read more, behind a hairline.
- **Beside the drawer:** while the drawer is open the card drops its tagline and facts (the drawer shows them) and Read more becomes Close details, so the card is only the name and the way to step on.
- **Leader:** a 1.25px ink line from card to prefecture ending in a 3.5px paper dot with an ink ring. It follows the prefecture through pan and zoom; the card swaps sides near an edge.
- **Getting started:** with nothing chosen on a first visit, the card docks bottom-right as "Pick a prefecture" with one muted line: "Click (Tap on touch) any prefecture on the map, choose a region above, or search for a prefecture or place", plus a `/` keycap for the search with a mouse.
- **Phone:** docked strip under the map, kanji at the same 48px.

### Place card
The same card, speaking from a capital or landmark instead of the whole prefecture: clicking a marker (or a capital link, or "Show on map" in the drawer's Sights tab) chooses its prefecture too, so the flag stays on. Head: the Japanese name in Mincho (34px from five characters, 26px and allowed two lines from eight; a place with no Japanese name shows its English name as a 20px title instead), the English name, and a muted line with the map symbol, "Prefectural capital" or "Landmark", and the prefecture. Body: the place's note (15px, 500), then a two-or-three-sentence summary from the place's English Wikipedia article (14px, at most about 360 characters, with Japanese script, pronunciations and romanisations removed) and a 12px muted credit line, "From Wikipedia, CC BY-SA 4.0"; capitals add the city population with its year. When the only article is about the town around a landmark, the card links it as "Wikipedia: <town>" and shows no summary, so it never describes the wrong place. Foot: previous/next through that prefecture's capital and landmarks, a ghost Wikipedia link, and the primary "Back to <prefecture>". The ×, Escape and Back all return to the prefecture card. The leader line ends on the marker itself. Opened from the map or the drawer, the map pans, never zooms, to keep the place beside its card; opened from search, it flies to the prefecture's framing centred on the place.

### Reading drawer
Paper panel up to 440px over the map's right edge, sliding in 300ms and out 200ms with the out-curve. Opening it reframes the map when needed so the chosen prefecture and its card sit in the strip left of the drawer, never underneath it. Holds the full prefecture page: kanji head with the code seal, chips, tagline, a facts grid between hairlines, the age-structure bar with a national marker, and tabs whose active tab carries a 2px vermilion underline that slides 200ms to a clicked tab (arrow keys move it instantly). The tab bar sticks to the top of the panel while a long topic scrolls under it, and picking another topic from there starts it at its first line; stepping to the next prefecture while partway through a topic opens that topic from its start. On phones it is a bottom sheet.

### Map
- **Frame:** seigaiha sea, 6px radius, a 3px double neat line, 0.8px graticule, a solid inset box for Okinawa. Map labels are Mincho 800 with a paper halo.
- **Explore fills:** region pastels with `region-separator` borders; the selection in its prefectural flag (vermilion until the flag fades in); non-region prefectures fade to 0.35 when a region is chosen.
- **Quiz fills:** neutral land with `border-edge` borders; prefectures outside the round's region fade to 0.28 and take no clicks (in setup too, as a preview of the chosen region); found, late and hatched-missed fills; a pulsing 2.5px ink ring around the target; a 0.6s bad-red flash on a wrong tap; a green-to-ink pop on a newly named label.
- **Labels:** 700 gothic in ink with a surface-coloured halo stroke; colliding labels are culled.
- **Click edges:** the six smallest prefectures and every inset island have an invisible 14px edge so they are easier to hit; the edges are drawn beneath all the land, so they catch clicks in the sea around a prefecture and never over a neighbour (on top, Kanagawa's edge used to take clicks aimed at Tōkyō).
- **Hover:** fine pointers only, a brightness filter (0.92 light, 1.25 dark).
- **Zooming:** wheel or pinch at the cursor, the +/− buttons and keys (Ctrl/⌘ with them stays the browser's zoom), and a double click or double tap, which zooms in 2× where it lands; its second click selects nothing, so it never deselects or opens what slid under the cursor.
- **Focus:** a 3px indigo outline path drawn above all prefectures.
- **Tooltip:** ink tag (6px) with paper text, the name in 700 and its kanji at 75% opacity. Places use the same tooltip.
- **Places:** every prefectural capital is a ◎ (an 11px ink ring with a dot, the symbol Japanese maps use for prefectural capitals) and always shows in Explore. Each landmark is a 9px indigo dot with a paper ring; landmarks show for the chosen prefecture, and for all prefectures once the map is zoomed in past a sixth of its full width. Markers keep their screen size at every zoom (`--u`, one pixel in map units) and have a 24px hit area (their own `phit` circle; never the prefectures' `.hit` class, whose stroke edge would widen it). A capital's ◎ takes clicks only once its prefecture is chosen or the map is zoomed in past a third of its width; zoomed out it is a symbol and clicks go to the prefecture under it, which it would otherwise cover on most small prefectures. The open place turns vermilion (ring and dot for a capital). Places are hidden on the Quiz map, except in the capitals quiz: there a capital's ◎ appears once it is asked (Name it) or answered, and the target ring is drawn round the ◎ instead of the prefecture's label point. Markers never take clicks in a quiz.

### Inputs / Fields
- **Selects:** paper face, rule border, 8px radius.
- **Search:** the first item in the Explore tool strip (up to 260px; its own full-width row on phones), a 13px field (16px under touch) with a muted magnifier, the placeholder "Search prefectures and places", a small "/" keycap on the right while it is idle (mouse and keyboard only) and a × that clears it once there is text (a 40px target under touch); focus turns its border indigo; hidden in Quiz, where it would give answers away. Results drop below it in a floating paper list (6px radius, `shadow-float`, up to 380px or 60vh, 45svh on phones), each row a region swatch for a prefecture or the map's own ◎ / dot for a capital or landmark, then the name, its Japanese in muted text, and a 12px line saying what it is ("Landmark · Kyōto"). The highlighted row takes `ai-soft`, and under touch a tapped row takes it at once, before the map moves. The list fades in with a 4px drop (140ms opacity, 180ms slide) and leaves in 90ms; both are opacity and translate only, so they never compete with the map. Empty, the list shows the 47 by region under 12px bold muted region headings (sentence case, kanji beside); with no hit it says what can be searched. Matching uses the quiz's spelling rules (`norm()`): exact, then start of the name or a whole word, then start of a word, then inside the name or its kanji (four letters or more in romaji, so short queries stay clean), then several words in any order, which may name the prefecture or region, and last the words of a landmark's short note ("miyajima", "deer", "snow monkey"), whose note then replaces its second line so the reason shows; "temple", "shrine" and "hot spring" are hidden words for names that only say so in Japanese; prefectures rank before regions, capitals and landmarks; the pointer moves the highlight as the arrow keys do; with no hit, a prefecture within the quiz's typo distance is offered. A result zooms to its prefecture's framing, centred on the place, and moves focus into the card.
- **Type-in:** 17px text, 1.5px `border-edge` stroke, 8px radius; focus turns the border indigo instead of drawing an outline.
- **Ask about:** a two-segment toggle at the top of the setup, Prefectures | Capitals (都道府県 | 県庁所在地), styled like Answer by. It changes what all three games ask: Find it names a capital (kanji over romaji, like a prefecture prompt) and the learner clicks its prefecture; Name it lights a prefecture, circles its ◎ and shows its name, asking for the capital; Name them all takes capitals. Answers accept romaji with or without long vowels, -shi or "city", kanji with or without 市, and kana; a prefecture's name typed instead gets a neutral nudge, not a miss. Under the toggle, for capitals only, a 13px checkbox (indigo accent, 44px tall under touch) reads "Tricky ones only · the 17 not named like their prefecture": it narrows every game to the capitals whose romaji differs from the prefecture's (Sendai, Matsuyama, Naha…). The region counts, the map preview's dimming and the decoys in Name it follow it (a decoy is never an easy capital); a correct but untricky capital typed in Name them all gets a neutral note, not a miss. The game descriptions, prompts, feedback and the context line ("Find it · Capitals · Shikoku") follow the choice.
- **Quiz type cards:** 10px cards with a radio; the checked card turns indigo-bordered on `ai-soft`. On phones the unchecked cards show their title only.

### Your record (quiz setup)
The learner's ledger under the game choices: one row per scope (All Japan and the eight regions, each with its swatch and kanji) and one column per game, holding the best score kept in this browser. A ruled table in 13px with right-aligned tabular figures, a muted dash for a game not yet played, and a "n of 27 played" count in the summary. Prefectures and capitals keep separate records: the table shows the one chosen under Ask about, and its summary reads "Your record · Capitals" for the capitals ("· Tricky capitals" with the checkbox ticked, a third record of its own). The chosen game's column header and the chosen scope's row turn indigo, their shared cell sits on `ai-soft`, and every cell is a button that picks that game in that scope. A 100% cell carries a 17px vermilion 全 seal, the hanko in miniature. It is a `<details>`, open on desktop and folded on phones so the map stays near the top.

### Weak spots (quiz setup)
Under the Start row, a secondary button "Practice weak spots (n)" with a 13px note; with none in the chosen region, only a muted line saying so. The setup map previews them with the missed hatch, inside the chosen region. Practice rounds (weak spots or a round's misses) ask only those names but keep the whole region lit and clickable in Find it, so the answer is never given away; decoys in Name it come from the region too. The result line says how many were cleared and how many are left, and the primary button becomes "Practice the n left" while any remain.

### Quiz feedback
- **Answer cards:** two-column 10px cards with a key hint, bold name and muted reading; right answers fill `ok-fill` with an `ok` border, wrong ones `bad-fill` with a `bad` border.
- **Progress:** a 6px rule track with an indigo fill that grows 300ms.
- **Result:** the Mincho score, missed names grouped as chips bordered in `bad-fill`, and for a perfect round the 全問正解 hanko, stamped in over 320ms (scale 1.35 to 1).

### Motion
Two curves: `cubic-bezier(0.23, 1, 0.32, 1)` for responses (press, enter, drawer, progress, stamp) and `cubic-bezier(0.77, 0, 0.175, 1)` for things travelling across the screen (the mode thumb). The map view tweens 380ms with a quintic ease-out; framing a prefecture or a searched place lengthens the tween with the jump (by how many view-widths it travels and how far it zooms) up to 700ms, so Sapporo to Naha reads as one flight rather than a cut; on such a long flight (over 480ms) the floating desktop card and its leader wait out the first half, since the card is pinned to a place that starts the flight off-screen, then fade in over 200ms as the map settles (the docked phone card stays put); mouse-wheel notches tween 240ms and stack on the pending target, trackpads zoom directly. A tween does not redraw the map each frame: the map is drawn once at a view wide enough for the next stretch of the flight, and that drawing slides and scales as one GPU-moved picture (clipped by the map frame) until it would be scaled up more than 1.6×, when it is drawn afresh; the last frame is always a fresh drawing. A button zoom is drawn twice, a long flight a few times. While the picture scales, names and markers grow or shrink with it (at most 1.6×) and snap back to their size when it is redrawn. Cards, clicks and framing follow the view on screen throughout; touching the map mid-tween stops it and draws what is shown. A released pan glides on with 0.95-per-frame friction, a held map pulled past its limits gives with rubber-band resistance and eases back in 300ms. The phone sheet uses `cubic-bezier(0.32, 0.72, 0, 1)`, 360ms in and 240ms out. Colour changes run 150–200ms ease. Under `prefers-reduced-motion: reduce` the drawer, thumb, progress, tab underline and map tween are instant, the search results fade without sliding, pan momentum and press-scaling are off, and the hanko fades in without the stamp; colour and opacity changes that carry meaning remain.

## Do's and Don'ts

### Do:
- **Do** let the map take the full width in Explore and bring content to it (callout, drawer) instead of giving content a permanent column.
- **Do** keep indigo for controls and vermilion for the single selection, the active tab underline and the seals (The Two Inks Rule).
- **Do** set every prefecture and region name in kanji, kana and romaji together, with the kanji in Shippori Mincho B1 as the largest text.
- **Do** separate surfaces with a 1px `rule` hairline and a tonal step; reserve shadow for cards floating over the map.
- **Do** use tabular numerals and an "#n of 47" rank for every comparable figure.
- **Do** mark quiz misses with the hatch as well as the colour, so state never depends on hue alone.
- **Do** draw icons as 16px stroke SVGs (1.75 stroke, round caps) through `icon()` in app.html, and give touch targets 44px under coarse pointers.
- **Do** send every link that leaves the app through `extLink()`, so it opens in a new tab and tells screen readers so.
- **Do** define every new colour in both light and dark token sets.

### Don't:
- **Don't** split Explore into a map on the left and a card column on the right; the reading panel is a drawer.
- **Don't** fill more than one prefecture vermilion, or use vermilion on a button.
- **Don't** colour quiz land by region; the learner's results are the only colour there.
- **Don't** use tracked uppercase labels; labels are 12px sentence case and only name the value directly beneath them.
- **Don't** set UI copy or English body text in the Mincho.
- **Don't** add hover effects that fire on touch; hover rules live behind `(hover: hover) and (pointer: fine)`.
