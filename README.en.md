# Tournament & Group Draw Tool

[日本語](README.md)

A browser tool that draws the matchups for a tournament and records the results on the bracket. It can also switch to a “Group draw”, which simply splits players into groups.

## Screens

**Draw** — Whoever is drawn from the drum turns into a ball and drops into a slot on the bracket.

![A draw in progress](docs/en/images/draw.png)

**Matchup overview** — Once the draw is complete, every matchup is laid out in boxes. With blocks, slide sideways to switch between them.

![Matchups laid out by block](docs/en/images/board.png)

**Matches** — Click the winner to record the result.

![The match screen](docs/en/images/match.png)

**Group draw** — Splits players into groups. Choose the top players of each group and they move on to the next groups.

**Podium** — When few players remain in a group draw, you can rank all of them. Start from 1st place, or start from last place and reveal 1st at the end.

![Everyone ranked on the podium](docs/en/images/podium.png)

**Videos** — These show the Japanese interface.

[Video: drawing the matchups (22 s)](docs/videos/draw.mp4 ':include :type=video controls width=100%')

[Video: recording results and showing the preview (22 s)](docs/videos/match.mp4 ':include :type=video controls width=100%')

[Video: from groups to the podium (38 s)](docs/videos/group.mp4 ':include :type=video controls width=100%')

## How to use

Open it in a browser. There is nothing to install for the tool itself. See [Getting started](docs/en/install.md) for how to get the files with Git and open the sample page, and the [Manual](docs/en/manual.md) for how to use it.

| Page | Purpose |
|---|---|
| `index.html` | For real use |
| `sample.html` | For trying things out. It has an “Add sample images” button; everything else is the same |

The tool opens in Japanese if your browser is set to Japanese, and in English otherwise. Use the “日本語” / “English” button at the top of the control panel to switch. To link to the English version directly, add `?lang=en` to the address.

## Fairness

- **Everyone has the same chance** — Both the player drawn and the slot they go to are decided by the browser's cryptographic random numbers (`crypto.getRandomValues`). The order on the drum and the movement of the ball do not affect the result
- **Manual changes are visible** — Players put in a slot without a draw (placed by hand) are marked with ＊, in videos and screenshots too. If a drawn player is removed, the number of redraws is shown in the same way. Neither can be hidden
- **Anyone can check how it works** — The source code is public, so anyone can read how the draw is done

When you use the tool for an event, telling participants the tool name, its license, and that you use it unmodified helps them see the draw as fair. This is only your own statement, however, and does not prove fairness. For sample wording and other useful steps, see “Telling people the draw is fair” in the [Manual](docs/en/manual.md).

## License

Licensed under either of the following, at your option (`MIT OR Apache-2.0`).

- [MIT License](LICENSE-MIT)
- [Apache License, Version 2.0](LICENSE-APACHE)

Unless you explicitly state otherwise, any contribution intentionally submitted for inclusion in this repository, as defined in the Apache-2.0 license, shall be dual licensed as above, without any additional terms or conditions.

### Bundled component

`index.html` includes the following component, unmodified, for exporting videos. It is covered by its own license (the full text is in `index.html`).

- [mp4-muxer](https://github.com/Vanilagy/mp4-muxer) 5.2.2 — MIT License, Copyright (c) 2023 Vanilagy

### Sample images

The pictures in `samples.js` are cropped from images of works that the Cleveland Museum of Art has released under CC0 (public domain). They are not covered by the licenses above and are free to use. The works are listed in [Sample image credits](docs/samples.md) (Japanese page; titles and artists are in English).
