# Komonos

[日本語](README.md)

A collection of komono (small tools) that run in the browser.

- **Tournament Draw** — Draws the matchups and records the results on the bracket
- **Group Box Draw** — Splits players into groups

## Screens

**Draw** — Whoever is drawn turns into a ball and drops into a slot on the bracket

![A draw in progress](docs/en/images/draw.png)

[Video: drawing the matchups (20 s)](docs/en/videos/draw.mp4 ':include :type=video controls width=100%')

**Matchup overview** — Shows every matchup once the draw is complete. Slide sideways to switch blocks

![Matchups laid out by block](docs/en/images/board.png)

**Matches** — Click the winner to record the result

![The match screen](docs/en/images/match.png)

[Video: recording results and showing the preview (22 s)](docs/en/videos/match.mp4 ':include :type=video controls width=100%')

**Group Box Draw** — Choose the top players of each group to move them on to the next groups

[Video: from groups to the podium (39 s)](docs/en/videos/group.mp4 ':include :type=video controls width=100%')

**Podium** — When few players remain in a group draw, rank them all. You can start from last place and reveal 1st at the end

![Everyone ranked on the podium](docs/en/images/podium.png)

## How to use

Just open it in a browser. There is nothing to install for the tool itself.

- [Getting started](docs/en/install.md) — Using it in your browser, or downloading it
- [Manual](docs/en/manual.md) — How to use it

| Page | Purpose |
|---|---|
| `index.html` | Contents. Choose what to use here |
| `tournament-draw.html` | Tournament Draw |
| `group-box-draw.html` | Group Box Draw |
| `drum-pickup.html` | Topic Picker |
| `dice.html` | Dice |
| `clock-timer.html` | Clock & Timer (its designs are in `clock-designs.js`) |

- “Try with sample images” on the contents page adds an “Add sample images” button; otherwise the same as “Open”
- Tournament Draw and Group Box Draw share `draw.html`, which does the actual work
- Both draws and Topic Picker share the drum in `drum.js`
- Both draws, Topic Picker and Clock & Timer share the background and text color sets in `colors.js`

Language:

- Opens in Japanese if your browser is set to Japanese, otherwise in English
- Switch with “日本語” / “English” on the contents page or in the control panel
- To link directly to the English version, add `?lang=en` to the address

## Fairness

- **Everyone has the same chance** — Both the player drawn and the slot they go to are decided by the browser's cryptographic random numbers (`crypto.getRandomValues`). The order on the drum and the ball's movement do not matter
- **Manual changes are visible** — These marks also appear in videos and screenshots. Neither can be hidden
  - ＊: a player put in a slot without a draw (placed by hand)
  - Redraws: how many times a drawn player was removed
- **Anyone can check how it works** — The source code is public, so anyone can read how the draw is done

When you use it for an event:

- Telling participants the tool name, its license, and that you have not modified it helps them see the draw as fair
- This is only your own statement and does not prove fairness
- For sample wording and other useful steps, see “Telling people the draw is fair” in the [Manual](docs/en/manual.md)

## Using the site

- The public pages are free to use, for personal or commercial purposes. No notice or credit needed
- You are free to publish, stream, and monetize the videos and screenshots you make
- Material you add yourself, and third-party content such as YouTube videos, stay subject to their own rights and terms
- Provided without warranty. For details, see “Using the site” in the [Manual](docs/en/manual.md)

## License

Licensed under either of the following, at your option (`MIT OR Apache-2.0`).

- [MIT License](LICENSE-MIT)
- [Apache License, Version 2.0](LICENSE-APACHE)

Unless you explicitly state otherwise, any contribution intentionally submitted for inclusion in this repository, as defined in the Apache-2.0 license, shall be dual licensed as above, without any additional terms or conditions.

### Bundled component

`draw.html` includes this component, unmodified, for exporting videos.

- [mp4-muxer](https://github.com/Vanilagy/mp4-muxer) 5.2.2 — MIT License, Copyright (c) 2023 Vanilagy
  - Covered by its own license (full text in `draw.html`)

### Sample images

- The pictures in `samples.js` are cropped from images of works released under CC0 (public domain) by the Cleveland Museum of Art
- Not covered by the licenses above, and free to use
- The works are listed in [Sample image credits](docs/samples.md) (Japanese page; titles and artists are in English)
