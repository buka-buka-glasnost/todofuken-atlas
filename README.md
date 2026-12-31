# Todōfuken Atlas

**[Open the atlas](https://buka-buka-glasnost.github.io/todofuken-atlas/)**

[![A map of Japan with its 47 prefectures coloured by region](docs/preview.png)](https://buka-buka-glasnost.github.io/todofuken-atlas/)

A single-page web app for learning Japan's 47 prefectures (都道府県).

- **Explore** – click any prefecture for its capital, population, area, density, age structure, climate, history, landmarks, local food and omiyage. The chosen prefecture is drawn in its own prefectural flag. Region chips zoom to a region and fade the rest (choosing a prefecture or place outside it lets the region go); the Names toggle shows romaji or kanji labels.
  - **Search** – the box above the map finds any region, prefecture, capital or landmark by English name, romaji (long vowels optional, so "senso" or "sensouji" finds Sensō-ji), kanji or kana, and forgives a small typo in a prefecture name ("Hokaido"). Several words work in any order and can name the prefecture ("nagano castle", "mount fuji"), and "temple", "shrine" and "hot spring" find places whose names only say so in Japanese (-ji, -dera, Jingū, Onsen). As a last resort it looks in each landmark's short note, so "miyajima", "deer" or "snow monkey" still lead somewhere. Choosing a result zooms the map there and opens its card. Left empty, the box lists all 47 prefectures by region.
  - **Places** – every capital (◎) and 281 landmarks (six per prefecture; Tokyo's Ogasawara Islands lie outside the map) are marked on the map. Click one (or a capital link, or "Show on map" in the Sights tab) for its own card: Japanese and English name, a short note, the opening of its Wikipedia article, and the city population for capitals.
- **Quiz** – three games, each playable for all of Japan or one region, and each asking about either the prefectures or their capitals:
  - *Find it*: a prefecture (or a capital) is named, click the prefecture on the map (3 tries).
  - *Name it*: a prefecture is highlighted, pick from 4 or type its name (or its capital).
  - *Name them all*: type every prefecture (or capital) you can against the clock.

  Answers accept romaji with or without long vowels (Kyoto / Kyōto / Kyouto, and passport-style Kyohto or Ohsaka), with or without -ken/-fu, kanji (京都府 / 京都) and kana; capitals likewise, with or without -shi or "city" (Kōfu, Kofu-shi, 甲府市, 甲府, こうふ). For capitals, *Tricky ones only* narrows every game to the 17 capitals not named like their prefecture (Sapporo, Sendai, Matsuyama, Naha…). After a round you can practise just the ones you missed.

  *Practice weak spots* remembers misses across rounds: any prefecture or capital you miss, or find only after a wrong click, joins a list kept in this browser (localStorage `todofuken.weak.pref` and `todofuken.weak.cap`), and leaves it after two first-try answers in a row, in any game. The button under Start asks only those, in the chosen game and region, and the setup map hatches them. In Name them all, giving up adds the unnamed ones only if you had named at least half. Practice rounds never count for best scores.

  Best scores are kept in localStorage and shown in a record table (every game × every region, kept apart for prefectures, capitals and tricky capitals) under the game choices; a round you give up is not saved.

No framework and no runtime dependencies: plain HTML, CSS and JavaScript, with the map drawn as inline SVG and all data inlined into the page. The only thing loaded from elsewhere is the two typefaces (Shippori Mincho B1 and Zen Kaku Gothic New, from Google Fonts). The page waits for them before it first appears (at most 1.2 s), so it never flashes in system fonts; offline it shows at once in the system fonts.

The look follows a traditional Japanese woodblock-printed map rather than modern app styling: washi paper and sumi ink, regions coloured in traditional mineral-pigment tones, a sea drawn in 青海波 (seigaiha) waves, a double border round the map and nearly square corners. The dark theme is black lacquer (urushi) with ivory ink. Colours, type and components are documented in `DESIGN.md`.

The interface comes in English or Japanese (the EN | 日本語 switch in the top bar; a first visit follows the browser's language). Every button, label, hint and quiz message is translated; the written descriptions (taglines, climate, history, landmark notes and Wikipedia summaries) are in English only.

Phones get their own layout: the card docks under the map with its buttons kept on screen, the reading panel is a bottom sheet you can swipe away (its topic tabs stay at the top as you read), the quiz map stays in view while you answer, and every control is at least 44px tall.

## Controls

| | Mouse / trackpad | Touch | Keyboard |
| --- | --- | --- | --- |
| Pan | drag | drag | |
| Zoom | wheel, double-click, + / − buttons | pinch, double-tap | `+` / `−` |
| Choose a prefecture | click | tap | arrow keys move between prefectures, `Enter` chooses |
| Search | click the search box, hover a result, × clears | tap the search box, × clears | `/` jumps to it; `↑` / `↓` move through the results, `Enter` opens one (an `Enter` that confirms Japanese input is left to the input method), `Esc` closes the list, then clears the text |
| Close a card or the reading panel | ×, or click a chosen prefecture again | ×, swipe the sheet down, tap above it | `Esc` |
| Answer *Name it* (multiple choice) | click | tap | `1`–`4` |

A capital's ◎ becomes clickable once its prefecture is chosen or the map is zoomed in; zoomed out, a click goes to the prefecture under it.

`Tab` moves in screen order: the tool strip, the map, the card, then the reading panel, so after choosing a prefecture with `Enter` one `Tab` reaches its card.

## Project layout

```
src/app.html          the app: markup, styles and all logic (template)
src/prefectures.js    the content for all 47 prefectures
src/shapes.json       pre-projected SVG paths, label points, graticule, scale, and the projection itself
src/flags/            the 47 prefectural flags (NN.svg) and their credits (credits.json)
src/places.json       each capital and landmark: lat/lon, Japanese name, Wikipedia article and summary
tools/build-map.mjs   turns boundary data into src/shapes.json
tools/build-app.mjs   inlines everything into the template -> dist/ and docs/
tools/build-preview.mjs  draws docs/preview.png (the picture shown when the link is shared) and docs/icon.png
dist/                 the built, self-contained page
docs/index.html       the same page with a fuller <head>, served by GitHub Pages
docs/preview.png      the link preview, 1200x630
docs/icon.png         the icon when the page is added to a phone's home screen, 180x180
```

## Building

```bash
node tools/build-app.mjs           # rebuild dist/ and docs/index.html after editing src/
node tools/build-preview.mjs       # redraw docs/preview.png and docs/icon.png (then open http://localhost:8420), only if the map or colours change
```

The build inlines the prefecture data, the map, the flags (as data URIs) and the places, which it projects onto the map with the projection stored in `src/shapes.json`. It stops with an error if a flag file is missing or if `src/places.json` and `src/prefectures.js` disagree.

Regenerating the map (only needed to change projection, simplification or the inset):

```bash
npm i jpn-atlas mapshaper d3-geo polylabel
npx mapshaper node_modules/jpn-atlas/build/polbnda_jpn.shp \
  -each 'pref=adm_code.substr(0,2)' -dissolve pref -filter-islands min-area=4km2 \
  -simplify 6% keep-shapes -o format=geojson prefs.json
npx mapshaper node_modules/jpn-atlas/build/polbnda_jpn.shp \
  -each 'pref=adm_code.substr(0,2)' -dissolve pref -filter-islands min-area=4km2 \
  -explode -simplify interval=600m keep-shapes -o format=geojson islands.json
node tools/build-map.mjs prefs.json src/shapes.json islands.json
```

The map uses a conformal conic projection centred on 136°E. Okinawa and the Amami islands are moved into an inset; Tokyo's far-south islands (Ogasawara) and the southern Tokara islands are left out. The 6% simplification deletes many small islands, so the second pass simplifies each island on its own and `build-map.mjs` adds back every island of 4 km² or more that the first pass lost (the Kerama Islands, Naoshima, Ōge at Naruto, Hateruma and about a hundred more). `build-map.mjs` also writes the projection settings into `src/shapes.json`, so places stay aligned with a regenerated map.

## Editing content

- **Prefecture text and figures** live in `src/prefectures.js`. Each prefecture has six `sights` as `[name, note]`.
- **Places** in `src/places.json` follow those sights in the same order, and each repeats its sight's `name`; rename or reorder a sight in both files. A place has `lat`/`lon` (WGS84), and optionally `ja` (its Japanese name), `wiki` (the English Wikipedia article title) and `summary`. `wikiBroader: true` marks a link that goes to the surrounding town rather than the landmark (the card then shows no summary), and `offmap: true` a place outside the map's frame (Ogasawara), which gets no marker. Each prefecture's `capital` has `lat`/`lon`, `wiki`, `summary`, `pop`, `popYear` and a one-line `note` (its name, kanji and kana reading come from `prefectures.js`: `cap`, `capJa`, `capKana`; the capitals quiz matches answers against all three).
- **Flags** are `src/flags/NN.svg`, with their source and licence in `src/flags/credits.json`.

Run the build after any of these.

## How the map works (worth reading in app.html)

- Zoom and pan change the SVG `viewBox`; strokes use `vector-effect: non-scaling-stroke` so borders stay thin at any zoom, and place markers keep their size through a CSS variable set on every zoom.
- Animated zooms and flights do not redraw the map every frame: the map is drawn once at a view wide enough for the next part of the flight, and that drawing is slid and scaled with a CSS transform (moved by the GPU) until it would be enlarged more than 1.6×, when it is drawn again; the last frame is always a fresh drawing. While it scales, names and markers briefly grow or shrink with it. Everything that needs screen positions (the card, clicks, framing) works them out from the view itself (`viewMatrix`), not from the transformed element.
- A click is only treated as a click if the pointer moved less than 6px, so dragging never selects a prefecture. A second click on the same spot within 400ms zooms in instead of selecting again.
- The six smallest prefectures and the inset islands have a wider invisible click edge, drawn beneath all the land so it catches clicks in the sea but never takes them from a neighbour.
- Labels are culled at each zoom level: bigger prefectures win, overlapping smaller labels are hidden until you zoom in.
- `paint()` derives every prefecture's and place's CSS classes from app state, so switching modes or resuming a quiz always redraws correctly.
- The chosen prefecture's flag is a picture clipped to its outline (not an SVG pattern, which browsers do not repaint when the picture loads late).

## Data sources

- Population: 2025 Population Census, preliminary counts (Statistics Bureau of Japan, May 2026); 2020 Census for change.
- Age shares: Population Estimates, 1 October 2024 (Statistics Bureau of Japan).
- Area: Geospatial Information Authority of Japan (GSI).
- Boundaries: GSI Global Map Japan, via the `jpn-atlas` npm package (BSD-3-Clause).
- Forecast links: Japan Meteorological Agency.
- Places: coordinates, Japanese names and capital populations from Wikidata (CC0) and Wikipedia; each place card links its article. The short summaries on place cards are the opening sentences of those English Wikipedia articles, used under CC BY-SA 4.0 and credited on each card.
- Flags: Wikimedia Commons (public domain), linked per prefecture in `src/flags/credits.json`. Kagawa and Hiroshima are redrawn for this project from the prefectures' own specifications, so their files carry no third-party licence.

This atlas is not affiliated with or endorsed by any prefecture. Prefectural flags are official insignia: they are shown here only to identify each prefecture.

This project is still a work in progress, I will update it with more info and quizzes in the future.
