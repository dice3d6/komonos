# Manual

[日本語](../manual.md)

This tool draws the matchups for a knockout tournament of 2 to 512 players and records the results. Just open it in a browser. See [Getting started](install.md) for how to get the files.

If there are no matches and you only want to split players into groups, set “Mode” to “Group draw” (see [Group draw](#group-draw)).

To change the language, press “日本語” / “English” at the top of the control panel. Settings and names are kept, but the current draw, results and images are cleared, so save them to a file first if you need them. Player names in saved files are not translated.

## Basic steps

1. **Enter the players** — Open “Names” under “Players” and write one name per line
2. **Draw** — Press “Spin the drum”. Whoever is drawn turns into a ball and drops into a slot on the bracket. Repeat for everyone
3. **Record the results** — When every slot is filled, the matchup overview appears. Close it to start the matches, then click each winner
4. **Crown the champion** — Choose the winner of the final and you are done

![The screen right after opening](images/start.png)

The left side is the view for the audience; the right side is the control panel. This video shows a draw from start to finish.

[Video: drawing the matchups (20 s)](videos/draw.mp4 ':include :type=video controls width=100%')

In a hurry, use “Draw the rest at once” to skip the animation and finish the draw.

## Entering players

### By name

Open “Names (one per line, up to 512)” and edit the list. Empty lines are ignored. The number of lines is the number of players.

Changing “Number” makes the name list longer or shorter to match. When it gets shorter, names are removed from the end.

### With images

Press “Add images”, or drag image files onto the screen. You can add many at once.

- The file name becomes the player's name (see “Naming the files” below)
- If the names are still the defaults, they are replaced by the players from the images

Images are processed only in your browser and are never sent anywhere.

If you have no images at hand, try the sample page (`sample.html`). “Add sample images” gives a picture to every player without one. The pictures are listed in [Sample image credits](../samples.md).

“Remove all images” removes the images but keeps the names.

### Which part of the image becomes the ball

If the image contains a circle, that circle becomes the ball. It is searched for automatically when you add images, and the number found is shown in the message. If there is no circle, a round area near the center is used.

To choose it yourself, use “Player images”, which appears below the “Add images” button once images are added. Press “Ball area” for the player you want to change, and the full image opens.

[Video: choosing the ball area (10 s)](videos/crop.mp4 ':include :type=video controls width=100%')

| Action | Effect |
|---|---|
| Click or drag on the image | Uses that position for the ball |
| Size (or scroll on the image) | Changes how much of the image is used |
| Find a circle | Fits the area to a circle in the image |
| Center | Returns to the position near the center used before the automatic search |
| Same area for all images | Applies the current position and size to everyone's image. Handy when all images share one layout |

Circles with faint outlines, ellipses, partly hidden circles, and circles smaller than one sixth of the image's shorter side may not be found automatically.

### Naming the files

**Use the name you want on screen as the file name.** Example: `Tanaka.png`

| File name | Player name | Rule |
|---|---|---|
| `Tanaka.png` | Tanaka | The extension is removed |
| `v1.2 Suzuki.png` | v1.2 Suzuki | Only the part after the last “.” is removed |
| `02_Sato.png` | 02_Sato | Numbers and symbols are shown as they are, so do not add numbers for sorting |
| Two `Tanaka.png` from different folders | Tanaka, Tanaka 2 | Repeated names are numbered 2, 3… |

Spaces at the start and end are removed. You can still edit a name in the field below its image afterwards.

**To add images to names you have already written**, make the file name match the name list. If the list has “Sato”, `Sato.png` becomes that player's image. Files that do not match are added as new players.

- Upper and lower case are different (`tanaka.png` does not match “Tanaka”)
- Spaces inside a name also have to match

Any image your browser can display will work (PNG, JPEG, WebP, GIF and so on). The number of images that could not be loaded is shown at the top of the control panel. Images beyond 512 players are left out.

### Changing players after the draw has started

Changes made after the draw has started take effect when you press “Start over”. The draw and results so far are erased.

## Splitting into blocks

After setting the number of players and before drawing, choose “Split by” under “Blocks” to divide the bracket into Block A, Block B and so on. The winner of each block goes on to the finals.

![Split into four blocks](images/block.png)

| Split by | What it does |
|---|---|
| Number of blocks | Splits players into that many blocks, as evenly as possible |
| Players per block | Splits as evenly as possible without exceeding that number per block |
| Set each block | Sets each block's size one by one, such as 8 in A and 5 in B. The difference is taken from or added to the neighboring block |

A block needs at least 2 players. The default for “Players per block” is 16.

When players do not divide evenly, the shortfall becomes seeded slots (no opponent in round 1), starting from Block A. For example, 23 players in 3 blocks gives A 7, B 8 and C 8. With “Set each block”, the sizes are exactly what you set.

“Assign players” chooses how players are put into blocks.

- **By draw** — Both the block and the position in it are drawn
- **In name-list order** — Players are split into A, B… from the top of the list, and only the position within the block is drawn

If the number of blocks is not 2, 4, 8 or 16, block winners without an opponent get a bye in the first match of the finals.

### One block at a time (65 players or more)

Set “Run” under “Blocks” to “One block at a time” to open the blocks one by one and draw and play each of them. With 65 or more players it always works this way. With 64 or fewer you can also choose “All blocks together”.

1. Click a block in the overview to start it. You can start with any block
2. Draw and play that block, just like a single tournament
3. Move on with “Next: Block B”, or go back with “To the blocks”. You can leave partway and continue later
4. When every block has a winner, you can open the finals

- **Limits** — Up to 512 players and 64 blocks, with up to 64 players per block. If your setting would need more than 64 blocks, blocks are made larger to fit
- **Who is in the drum** — With “By draw”, everyone not yet placed in any block. With “In name-list order”, only the players of that block
- **Draw all remaining blocks** — Press it in the overview to draw every block at once. Results are not filled in
- **Starting again** — “Restart this block” inside a block resets only that block. “Start over” in the overview resets the whole tournament
- **Changing a winner** — If you change a block winner after the finals have started, the finals are reset
- **Videos and screenshots** — You can make them for the open block or the finals. A video can also cover the whole tournament (see “Making videos”)
- **Swapping by hand** — Works only within the open block. Players placed in other blocks cannot be chosen

With all blocks together, the limit is 26 blocks.

## Drawing

![A draw in progress](images/draw.png)

### Style

**Follow one by one**

- Follows each ball up close until it lands
- “Spin the drum” for the next player, or “Keep spinning” to continue automatically

![Follow one by one: a single ball following the lines](images/style_one.jpg)

**Rapid-fire**

- One press drops everyone in a row
- Good for many players or a short draw

![Rapid-fire: several balls dropping one after another](images/style_rain.jpg)

### How the draw works

The player drawn is decided by a random number at every spin. All remaining players have the same chance, and the order on the drum and the shuffle settings do not matter.

The order of slots is also decided by random numbers in advance. The ball's movement never changes where it goes.

Unless there are 2, 4, 8, 16, 32 or 64 players, players without an opponent get a bye and start in round 2. Who gets a bye is also drawn.

### Order of the slots

Choose it with “Order” under “Run”.

- Everyone has the same chance of getting each slot, whichever you choose
- You can change it during the draw

The numbers in the pictures show the order in which slots are filled (added for this manual; not on the actual screen).

- Yellow: filled
- Red: being drawn now
- No color: still to come

#### Free (plain draw)

- The slot is drawn too
- The order is different every time
- Good for: suspense to the end

![Free: a ball follows the lines, and slots fill in no particular order](images/order_any.jpg)

#### Slot by slot (reverse draw)

- Draws who goes into the leftmost empty slot, one after another
- Every two spins complete a matchup, from the left
- Good for: announcing the matchups from one end

![Slot by slot: the left 4 slots are filled and slot 5 is being drawn](images/order_slot.jpg)

#### One side of each match first (reverse draw)

- First half: fills the left side of every match, from the left
- Second half: fills the right sides, from the left. Every spin completes a matchup
- Good for: announcing matchups in a row in the second half

![One side of each match first: the left sides are filled and the right side of the first match is being drawn](images/order_gap.jpg)

#### Notes

- Slots filled by hand (next section) are skipped
- If you fill another slot first, the rest continues in the same order
- With “One side of each match first”, slots with no opponent in round 1 are filled in the first half

### Reverse draw and placing by hand

Click a slot in the bracket below to decide who goes there.

- **Reverse draw** — Choose an empty slot first, then let the drum decide who goes into it. A plain draw decides “which slot does this player get”; a reverse draw decides “who gets this slot”
- **Place by hand** — Choose who goes into the slot yourself, without a draw. Use it, for example, to place seeded players apart before the draw

![The picker opened by clicking a slot](images/pick.png)

[Video: reverse draw and placing by hand (15 s)](videos/slot.mp4 ':include :type=video controls width=100%')

You can do this before the draw, while waiting for the next spin, and after the draw is set (until the first result is recorded). After the draw is set, press “Edit the draw” to make the slots clickable, and “Confirm the draw” when you are done.

| Action | Effect |
|---|---|
| Reverse draw | Draws who goes into the slot |
| Redraw this slot | Puts the current player back in the drum and draws again. The same player may be drawn again |
| Choose a player from the list (place by hand) | Puts that player in the slot. If they already have a slot, the two are swapped |
| Remove and put back in the drum | Empties the slot and returns the player to the draw |
| Redo the draw (keep players placed by hand) | A button in the control panel. Keeps players placed by hand and puts everyone else back in the drum |

- In these cases the destination is already known, so the ball flies straight to the slot instead of following the lines
- The remaining players are drawn for the remaining slots with equal chances
- If you click a slot while the drum keeps spinning, it stops after the current ball lands and continues automatically once you decide or close the picker
- With “In name-list order”, only the players of that slot's block can be chosen

### Marks for placing by hand and redraws

So that they can be told apart from what was drawn, the following marks appear on screen, in videos and in screenshots. **They cannot be hidden.**

| Mark | Meaning |
|---|---|
| ＊ | Placed by hand. When two players are swapped, both are marked |
| Redraws: 2 (↻2 on small cards) | How many times a drawn player was removed from that slot |

The totals are shown as well (not when both are 0). A video of one block shows that block's totals; a video of the finals shows the totals of the whole tournament.

“Start over” clears both along with the draw.

### Draw settings

| Setting | What it does |
|---|---|
| Drum | Slides sideways or rolls vertically |
| Lanes | Number of lanes (1, 3 or 5). Neighboring lanes move in opposite directions, and only the player stopped in the gold frame of the middle lane is drawn. When few players remain, lanes are reduced so that nobody appears in several places |
| Players shown | Roughly how many players are visible at once in the middle lane (3, 5 or 7). Set separately for sideways and vertical. Vertical with 3 lanes and 3 players gives 3×3 |
| Frame ratio | The shape of one frame on the drum: “Auto”, 1:1, 4:3, 3:2, 16:9, 2:1, 3:1, or “Custom” with your own width and height (width from 0.4 to 5 times the height). Images are fitted without cropping |
| Auto shuffle | Keeps shuffling the drum while waiting for the next spin |
| Shuffle the drum | Shuffles once when pressed. Available when “Auto shuffle” is off |
| Shuffle before each spin | Shuffles every time before spinning |
| Close-up when a match is set | How long the large “A VS B” is shown when both players are known. Only with “Follow one by one” |
| Speed, Sound | Animation speed, and sound effects on or off |

With “Close-up when a match is set” on “Hold (until clicked)”, it stays until you press “Next”. Use it when you want time to introduce the players.

## Group draw

Set “Mode” at the top of the control panel to “Group draw” to show group boxes instead of the bracket. There are no matches; it is complete when everyone has a group.

1. **Set the players and groups** — Set the number or names under “Players”, and the number of groups or players per group under “Groups”
2. **Draw** — Press “Spin the drum”. Whoever is drawn turns into a ball and goes into the group where the light stops. “Draw the rest at once” works too
3. **Show the overview** — When everyone is placed, the groups fill the screen. You can take screenshots and make videos

- **Limits** — Up to 512 players and 64 groups
- **When it does not divide evenly** — Groups get one extra player starting from Group A. For example, 10 players in 3 groups gives A 4, B 3 and C 3
- **How it is decided** — Which group a player goes to is decided fairly before the ball appears. The moving light does not affect the result. Within a group, slots fill from the top
- **Order of the slots** — “Order” offers three choices (see “Order of filling the groups” below)
- **Placing and editing by hand** — Click a slot below for a reverse draw or to place by hand. After everyone is placed, use “Edit the groups”. ＊ and redraws are shown just as in a tournament
- **Changing the mode** — Changing it after the draw has started erases what has been decided (you are asked first)

The drum, colors, images and saving work as in a tournament. Saved files are named `group_(date and time).json`, and loading one also switches the mode.

### Order of filling the groups

Choose it with “Order” under “Run”. Everyone has the same chance of getting into each group, whichever you choose. The numbers and colors in the pictures mean the same as in [Order of the slots](#order-of-the-slots).

**Free (plain draw)**

- The group is drawn too
- The player goes into the group where the light stops

![Free: groups fill in no particular order](images/group_any.jpg)

**By group (reverse draw)**

- Fills all of A, then goes on to B
- Good for: announcing one group at a time

![By group: A and B are full, and slot 1 of Group C is being drawn](images/group_slot.jpg)

**One per group at a time (reverse draw)**

- One player each into A, B, C and D, then the second players
- Good for: filling all groups at the same pace

![One per group at a time: A, B and C have one player each, and slot 1 of Group D is being drawn](images/group_gap.jpg)

### Making the next groups from the top players

You can move only the top players of each group on to the next groups. For example, if the top 2 of groups A to D advance, the next groups are the 4 players of A+B and the 4 players of C+D.

1. When everyone has a group, set how many advance with “Top … of each group” under “Advancing”
2. In the overview, click the advancing players in order from 1st. Click again to remove a player; the lower places move up
3. Press “Next groups with … (merge)” to go to the next stage. Repeat as needed
4. When few players remain, the button changes to “To the podium with …”. Press it to put everyone in one group and rank them on the podium

| Next groups | What happens |
|---|---|
| Merge neighboring groups (default) | Merges A+B, C+D and so on, without a draw. “Merge … groups at a time” can be 3 or more. Leftover groups join the last one (with 5 groups: A+B, C+D+E) |
| Draw again with everyone | Puts all advancing players in the drum and draws new groups. You can change the number of groups before the draw starts |

#### Ranking everyone on the podium

![Everyone ranked on the podium](images/podium.png)

The podium appears when the remaining players are no more than “players advancing per group × groups merged”. For example, with the top 2 advancing and 2 groups merged, 4 players or fewer. With “Draw again with everyone”, the guide is twice the number advancing per group, and there is no final draw. If merging leaves just one group, the podium appears even with more players.

“Rank from” chooses which end to start from. Places 1 to 3 stand on the podium, and 4th place down are lined up below.

| Rank from | How it works |
|---|---|
| 1st place down (default) | Click players in order from 1st. When one player is left, they automatically take last place |
| Last place up (reveal 1st at the end) | Click players in order from last place. Even the last player does not step onto the 1st place stand until you click. Use it to announce results like an award ceremony |

- **Correcting** — Click again to remove a player, and the gap closes. “Choose again” removes everyone
- **Changing the order** — Not possible while ranking is in progress. Remove everyone with “Choose again” first
- **Keeping it** — Rankings are included in screenshots and saved files. Videos are not available

#### Good to know

- **You decide the places** — The tool does not record matches or scores within a group
- **Previous stage** — Go back to review an earlier stage. Later stages are kept. If you change who advances or how groups are made and then go on, later stages are made again (you are asked first if they were already drawn)
- **Restart this stage** — Restarts only the open stage
- **Saving** — All stages and advancing players go into one file
- **Videos and screenshots** — Made for the open stage. A stage that only merged groups has no draw, so no video can be made (screenshots work)
- **＊ and redraws** — Only those of the open stage are shown

## Matchup overview

When the draw is complete, an overview with every matchup in an “A VS B” box appears automatically, without effects. Players with images have their name below the image. It also appears after “Draw the rest at once”.

![Matchups laid out by block](images/board.png)

With blocks, there are pages for “All”, “Block A”, “Block B” and so on. Slide sideways to switch.

One “All” page holds up to 64 players. With 65 or more there are several (“All 1 / 2”, “All 2 / 2”…), followed by a page for each block. A block is never split over two pages. If every page would hold only one block, there is no “All” page, only the block pages.

| Action | Effect |
|---|---|
| Drag sideways, ← → keys, or ◀ ▶ in the control panel | Goes to the previous or next page |
| Click a block's box on an “All” page | Goes to that block's page |
| “Back to all” in the control panel | Returns to the “All” page that contains the block |
| “Close the overview”, Space, or Esc | Closes the overview and starts the matches |

- With all blocks together, it opens on the “All” page
- With one block at a time, it opens on the page of the block just drawn. Others show “Not drawn yet”
- After closing it, press “Matchup overview” to open it at any time (also during the preview). It always shows the original matchups, even after results are recorded
- In videos with “Draw and results” or “Draw only”, it is shown for a few seconds after the draw. Videos of a tournament run with all blocks together show only “All”

## Recording results

![The match screen](images/match.png)

Click the winner of the two players at the top. You can also press ← for the left player and → for the right.

[Video: recording results and showing the preview (22 s)](videos/match.mp4 ':include :type=video controls width=100%')

- **Changing the order** — Click a small player in the bracket to bring their match to the top
- **Mistakes** — “Undo result” takes back results one at a time, starting with the latest
- **Pick a winner at random** — Decides every match whose two players are known, using random numbers

## Showing the bracket (preview)

Once the draw is set, you can switch between “Matches” and “Preview”. The preview is only for showing; it never changes results.

Choose a round with buttons such as “Round 1” or “Semifinal”, then how to show it.

![The preview screen](images/preview.png)

| View | What it shows |
|---|---|
| Close-up tour | Shows matches one after another, up close. “Show” ranges from 1 player at a time to 16-player sections. With 4 or more, “Layout” (Box or Bracket) is also available |
| List | Shows 1, 2, 4 or 8 matches per screen |
| Whole bracket | Shows the entire bracket |

Drag to move and scroll to zoom. Click an image or a name to focus on that player.

## Changing the look

- **Matchup effects** — Sparks, Clash, Fire, Slash and Speed lines can be combined. “Take turns within a block” plays them on one matchup at a time, in order
- **Colors** — Choose a preset, or set the background and text colors freely. “Swap” exchanges the two. Videos and screenshots use them too
- **Background image** — “Use an image as background” puts any image behind the screen. The higher “Image fade”, the closer the image gets to the background color and the easier the text is to read. It is included in videos and screenshots

## Screenshots

Press “Capture the current view” under “Screenshot” to turn what is shown into a PNG image (1920×1080). The control panel is not included. Check the image that appears below and press “Download”. It works during a draw and in the preview too.

With blocks, choose a block under “Range” to capture only that block's bracket, enlarged. “Every block, one by one” makes one image per block. “Finals” captures only the bracket from the block winners onward.

## Making videos

After the draw is finished, you can make an MP4 with sound (1920×1080). Use Chrome or Edge.

1. Press “Make a video” under “Video”
2. Choose the “Content” and other options
3. Check it with “Preview on screen”
4. Press “Make the video”, and “Download” when it is done

![Video options](images/movie.png)

| Content | What is included |
|---|---|
| Close-up tour | Matches shown one after another, up close |
| Draw and results | The draw and all recorded results |
| Draw only | The draw from start to finish |
| Results only | The recorded results |
| Matchups in order | The list of matches, round by round |

There are also the following options. Which ones appear depends on the content.

| Option | Choices |
|---|---|
| Show, Layout | How the close-up tour is shown (same as the preview) |
| Draw style | Follow one by one, or Rapid-fire |
| Speed | 1×, 1.5×, 2× |
| Smoothness | 60 fps, 30 fps |

A video replays the draw and results exactly as decided. Making it again does not change them. If you do not want sound, turn off “Sound” first.

If you press “Stop” while a video is being made, the part made so far is kept as a video with sound (nothing is kept if it is under 1 second). `_part` is added to the end of the file name so you can tell it from a complete one. You cannot continue from where it stopped.

If an error occurs partway, the part made so far is kept in the same way. If adding the sound fails, the picture is complete and the sound is partial or missing. The message shows the error and how much was kept. Nothing is kept if you close the page while a video is being made.

If an error occurs during “Every block, one by one”, it goes on to the remaining blocks. At the end, the message lists the blocks that failed and how much of each was kept. Pressing “Stop” ends it there.

With blocks, choose a block under “Range” to make a video of only that block's draw and matches. “Every block, one by one” makes one video per block. “Finals” covers only the matches after the block winners are decided (no draw), and is available once at least one block has a winner.

When running one block at a time, you can choose “Whole tournament in one video” under “Range”.

- It plays from Block A in order and ends with the finals. The block overview appears in between, filling up with winners as blocks finish
- Blocks are in order from A, whatever order you actually played them in
- Blocks not drawn yet are left out. The finals are included once every block has a winner
- The limit is 30 minutes (15 minutes at 60 fps). If it would be longer, set “Draw style” to Rapid-fire or raise “Speed”. As a guide, the draw and results of 512 players in 32 blocks take about 8 minutes (about 350 MB) with Rapid-fire, 2× and 30 fps

## Telling people the draw is fair

If you are the organizer, telling participants which tool you used, its license, and that you have not modified it helps them see the draw as fair. The source code is public, so anyone can check how the draw works.

Put something like this in the event announcement or the stream description.

> Matchups are drawn with the “Tournament & Group Draw Tool” (by dice3d6, MIT License / Apache License 2.0), used without modification.
> Source code: https://github.com/dice3d6/tournament

- **If you modified it** — Do not write “without modification”. Write “with some modifications” and say what you changed. Changing the settings on screen does not count as modification
- **If you placed players by hand or redrew** — Even with an unmodified tool, the result was influenced by a person. Say how many and why, such as “the 2 seeded players were placed by hand”
- **Explaining the marks** — ＊ and the redraw count always appear on screen, in videos and in screenshots. Adding “＊ marks players placed by hand” helps viewers tell them apart

This is the organizer's own statement and does not prove fairness. These steps make it more convincing.

- Announce the list of players, and the rules for placing by hand and redrawing, before the draw
- Show, or record or stream without a break, everything from opening the public page until the draw is set. Starting over from the beginning cannot be seen in a video made afterwards

You are not required to include this statement just to use the tool. If you distribute the tool's files themselves, follow the terms of the license you chose (such as including the license text).

## Showing it on a venue screen

- **Fullscreen** — “Fullscreen” or the F key fills the screen with the bracket only. Press Esc to return
- **Hide** — “Hide” or the P key hides the control panel. Press P again to show it
- **Pop out** — Moves the control panel to a small separate window, so you can show the bracket on a projector and operate it on your own screen. Confirmation messages also appear in the small window, where the audience cannot see them. Press “Dock” or close the window to put it back

## Keyboard

| Key | Action |
|---|---|
| Space | Spin the drum, “Next”, close the matchup overview (pause and resume in the preview) |
| ← → | Left or right player wins (previous and next in the preview and the overview) |
| Ctrl + Z (⌘ + Z on Mac) | Undo result |
| P | Show or hide the control panel |
| F | Fullscreen |
| ＋ − | Zoom in and out in the preview |
| Esc | Zoom out or go back in the preview, close the picker or the matchup overview, leave fullscreen |

## Saving and loading

Press “Save to a file” under “Save / Load” to save the current state to one file (`tournament_(date and time).json`). Choose it with “Load from a file”, or drag it onto the screen, to continue.

- **What is included** — Player names and images, blocks, the draw, results, settings, colors and the background image
- **Save at any time** — Before, during or after the draw, during the matches, or after the champion is decided. A ball still moving is saved as having arrived
- **Continuing a draw** — Players already placed keep their slots. Where the remaining players go is drawn anew
- **Continuing the matches** — Results from before saving can also be taken back with “Undo result”

Loading replaces the current players, draw and settings with those in the file. The file contains player names and images as they are, so be careful when giving it to others.

## What is remembered

> **Closing or reloading the page erases the draw and results.** After a draw has started you are asked first; choose “Cancel” to stay. To keep them, use “Save to a file”.

| Item | Next time you open the page |
|---|---|
| Player names, settings, colors, language | Kept (in the same browser) |
| Player images, background image | Not kept. Add them again |
| Draw and results | Not kept |

Names, settings and colors are remembered separately for the real page (`index.html`) and the sample page (`sample.html`), so what you try on the sample page does not end up on the real one. The language is shared by both.

“Reset settings” restores settings, colors and effects, and removes the background image. “Reset to default names” restores the names and also removes player images (only before the draw starts).

## Troubleshooting

| Problem | What to do |
|---|---|
| Cannot make a video | Open the page in a recent version of Chrome or Edge |
| “Make the video” cannot be pressed | Finish the draw first. “Draw the rest at once” is fine |
| Clicking a slot does nothing | Wait until the ball stops. After the draw is set, press “Edit the draw” first. After results are recorded, take them all back with “Undo result” |
| “Edit the draw” is missing | It disappears once any result is recorded. In the preview, switch back to “Matches” |
| “Add sample images” is missing | It is only on the sample page (`sample.html`) |
| An image is added as a new player | Check that the file name matches the name list (see “Naming the files”) |
| “Shuffle the drum” cannot be pressed | Turn off “Auto shuffle” |
| The pop-out window does not open | Check that your browser allows pop-ups |
| Cannot go fullscreen from the pop-out window | Click the main view once, then press F |
| No sound | Check that “Sound” is on, then click the screen once |

## Using it offline

The tool runs from the single file `index.html`. To use the sample page, put `sample.html` and `samples.js` in the same place. Open the saved file in a browser and everything works without an internet connection, including video export.

It is designed for computers. Smartphones are not supported.
