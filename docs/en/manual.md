# Manual

[日本語](../manual.md)

How to use “Tournament Draw”, “Group Box Draw”, “Topic Picker”, “Dice” and “Clock & Timer”.

- **Tournament Draw** — Draws a knockout tournament for 2 to 512 players and records the results
- **Group Box Draw** — Splits players into groups ([Group Box Draw](#group-box-draw))
- **Topic Picker** — Spins the drum to pick one item ([Topic Picker](#topic-picker))
- **Dice** — Rolls dice with words or numbers ([Dice](#dice))
- **Clock & Timer** — Shows the time or the time left in large digits ([Clock & Timer](#clock--timer))

- Just open it in a browser (to get the files, see [Getting started](install.md))
- Choose one on the contents page (`index.html`) and press “Open”. “← Contents” in the control panel takes you back
- Switch the language with “日本語” / “English” on the contents page or in the control panel
  - Settings and names are kept. Default names such as “Player 1” change to the chosen language
  - The draw, results and images are cleared. Save them to a file first if you need them

## Basic steps

1. **Enter the players** — Write one name per line in “Names” under “Players”
2. **Draw** — Press “Spin the drum”. Whoever is drawn turns into a ball and drops into a slot. Repeat for everyone
3. **Record the results** — Close the matchup overview and click each winner
4. **Crown the champion** — Choose the winner of the final

![The screen right after opening](images/start.png)

- Left: the view for the audience. Right: the control panel
- In a hurry, “Draw the rest at once” skips the animation

[Video: drawing the matchups (20 s)](videos/draw.mp4 ':include :type=video controls width=100%')

## Entering players

### By name

- Open “Names (one per line, up to 512)” and edit the list
- The number of lines is the number of players (empty lines are ignored)
- Changing “Number” makes the list longer or shorter. Names are removed from the end

### With images

- Press “Add images”, or drag image files onto the screen (many at once is fine)
- The file name becomes the player's name (see “Naming the files”)
- Default names are replaced by the players from the images
- Images are processed only in your browser and never sent anywhere
- “Remove all images” removes only the images. Names are kept

No images at hand? Open it with “Try with sample images” on the contents page.

- “Add sample images” gives a picture to every player without one
- The pictures are listed in [Sample image credits](../samples.md)

### Which part of the image becomes the ball

- A circle in the image is found automatically and becomes the ball. The number found is shown in the message
- Without a circle, a round area near the center is used
- To choose it yourself, press “Ball area” for that player under “Player images”

[Video: choosing the ball area (10 s)](videos/crop.mp4 ':include :type=video controls width=100%')

| Action | Effect |
|---|---|
| Click or drag on the image | Uses that position |
| Size (or scroll on the image) | Changes how much of the image is used |
| Find a circle | Fits the area to a circle in the image |
| Center | Returns to the area near the center, as before the automatic search |
| Same area for all images | Uses the current position and size for everyone (handy when all images share one layout) |

Circles that may not be found automatically:

- Faint outlines
- Ellipses, or partly hidden circles
- Smaller than one sixth of the image's shorter side

### Naming the files

**Use the name you want on screen as the file name.** Example: `Tanaka.png`

| File name | Player name | Rule |
|---|---|---|
| `Tanaka.png` | Tanaka | The extension is removed |
| `v1.2 Suzuki.png` | v1.2 Suzuki | Only the part after the last “.” is removed |
| `02_Sato.png` | 02_Sato | Numbers and symbols are shown. Do not add numbers for sorting |
| Two `Tanaka.png` from different folders | Tanaka, Tanaka 2 | Repeated names are numbered 2, 3… |

- Spaces at the start and end are removed
- You can still edit a name in the field below its image
- Any image your browser can display works (PNG, JPEG, WebP, GIF and so on)
- The number of images that could not be loaded is shown at the top of the control panel
- Images beyond 512 players are left out

**To add images to names you have already written**

- Make the file name match the name list (`Sato.png` for “Sato”)
- Files that do not match become new players
- Upper and lower case, full-width and half-width characters, and spaces inside a name must match (`tanaka.png` does not match “Tanaka”)

### Changing players after the draw has started

- Changes take effect when you press “Start over”
- The draw and results so far are erased

## Splitting into blocks

- Before drawing, choose “Split by” under “Blocks”
- The winner of each block goes on to the finals

![Split into four blocks](images/block.png)

| Split by | What it does |
|---|---|
| Number of blocks | Splits into that many blocks, as evenly as possible |
| Players per block | Splits as evenly as possible without exceeding that number (default 16) |
| Set each block | Sets each size one by one, such as 8 in A and 5 in B. The neighboring block makes up the difference |

| Assign players | What it does |
|---|---|
| By draw | Draws both the block and the position in it |
| In name-list order | Splits into A, B… from the top of the list. Draws only the position within the block |

- A block needs at least 2 players
- When players do not divide evenly, seeded slots (no opponent in round 1) are added starting from A. Example: 23 players in 3 blocks gives A 7, B 8, C 8
- With “Set each block”, the sizes are exactly what you set
- Unless there are 2, 4, 8 or 16 blocks, block winners without an opponent get a bye in the first match of the finals

### One block at a time (65 players or more)

Set “Run” to “One block at a time” to open and play the blocks one by one.

- 65 or more players: always this way
- 64 or fewer: “All blocks together” (up to 26 blocks) is also available

Steps:

1. Click a block in the overview (start anywhere)
2. Draw and play it
3. Move with “Next: Block B” or “To the blocks”. You can leave partway and continue later
4. When every block has a winner, the finals open

Good to know:

- **Limits** — 512 players, 64 blocks, 64 players per block. If your setting needs more than 64 blocks, blocks are made larger to fit
- **Who is in the drum** — “By draw”: everyone not yet placed. “In name-list order”: only that block's players
- **Draw all remaining blocks** — In the overview, draws every block at once. Results are not filled in
- **Starting again** — “Restart this block” resets only that block. “Start over” in the overview resets the whole tournament
- **Changing a winner** — If the finals have started, they are reset
- **Videos and screenshots** — For the open block or the finals. A video can also cover the whole tournament (see “Making videos”)
- **Swapping by hand** — Only within the open block. Players placed in other blocks cannot be chosen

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

- A random number decides who is drawn at every spin
- All remaining players have the same chance. The order on the drum and shuffling do not matter
- The order of slots is also decided at random in advance. The ball's movement never changes where it goes
- Unless there are 2, 4, 8, 16, 32 or 64 players, players without an opponent get a bye and start in round 2. Who gets one is also drawn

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

- **Reverse draw** — Choose the slot first, then let the drum decide who goes into it
  - Plain draw: which slot does this player get?
  - Reverse draw: who gets this slot?
- **Place by hand** — Choose the player yourself, without a draw. For example, to place seeded players apart first

![The picker opened by clicking a slot](images/pick.png)

[Video: reverse draw and placing by hand (15 s)](videos/slot.mp4 ':include :type=video controls width=100%')

Available:

- Before the draw, and while waiting for the next spin
- After the draw is set (until the first result). Press “Edit the draw”, click the slots, then press “Confirm the draw”

| Action | Effect |
|---|---|
| Reverse draw | Draws who goes into the slot |
| Redraw this slot | Puts the player back in the drum and draws again. The same player may be drawn again |
| Choose a player from the list (place by hand) | Puts that player in the slot. If they already have a slot, the two are swapped |
| Remove and put back in the drum | Empties the slot and returns the player to the draw |
| Redo the draw (keep players placed by hand) | A button in the control panel. Puts everyone else back in the drum |

- The destination is already known, so the ball flies straight to the slot
- The remaining players are drawn for the remaining slots with equal chances
- Clicking a slot while the drum keeps spinning stops it after the current ball lands. It continues once you decide or close the picker
- With “In name-list order”, only players of that slot's block can be chosen

### Marks for placing by hand and redraws

These marks appear on screen, in videos and in screenshots. **They cannot be hidden.**

| Mark | Meaning |
|---|---|
| ＊ | Placed by hand. When two players are swapped, both are marked |
| Redraws: 2 (↻2 on small cards) | How many times a drawn player was removed from that slot |

- Totals are shown too (not when both are 0)
- A video of one block shows that block's totals. A video of the finals shows those of the whole tournament
- “Start over” clears them along with the draw

### Draw settings

| Setting | What it does |
|---|---|
| Drum | Slides sideways, or rolls vertically |
| Lanes | Number of lanes (1, 3 or 5). Only the player in the gold frame of the middle lane is drawn. Neighboring lanes move in opposite directions. Reduced automatically when few players remain |
| Players shown | Roughly how many are visible at once in the middle lane (3, 5 or 7). Set separately for sideways and vertical. Vertical with 3 lanes and 3 players gives 3×3 |
| Frame ratio | Auto, 1:1, 4:3, 3:2, 16:9, 2:1, 3:1, or Custom (width 0.4 to 5 times the height). Images are fitted without cropping |
| Auto shuffle | Keeps shuffling while waiting for the next spin |
| Shuffle the drum | Shuffles once when pressed (when “Auto shuffle” is off) |
| Shuffle before each spin | Shuffles every time before spinning |
| Close-up when a match is set | How long the large “A VS B” is shown. Only with “Follow one by one”. “Hold (until clicked)” waits for “Next”, which gives you time to introduce the players |
| Speed, Sound | Animation speed, and sound effects on or off |

## Group Box Draw

Open “Group Box Draw” from the contents page. There are no matches; it is complete when everyone has a group.

1. **Set the players and groups** — Number or names under “Players”, and number of groups or players per group under “Groups”
2. **Draw** — Press “Spin the drum”. Whoever is drawn goes into the group where the light stops. “Draw the rest at once” works too
3. **Show the overview** — It fills the screen when everyone is placed. Screenshots and videos are available

- **Limits** — 512 players, 64 groups
- **When it does not divide evenly** — Groups get one extra player starting from A. Example: 10 players in 3 groups gives A 4, B 3, C 3
- **How it is decided** — The group is decided fairly before the ball appears. The moving light does not matter. Within a group, slots fill from the top
- **Placing and editing by hand** — Click a slot below for a reverse draw or to place by hand. After everyone is placed, use “Edit the groups”. ＊ and redraws are shown too
- **Moving to Tournament Draw** — Open it from “← Contents”. Names, settings and colors carry over. What has been decided is erased (you are asked first once a draw has started)
- **Shared features** — The drum, colors, images and saving work as in a tournament. Files are named `group_(date and time).json`. Loading a tournament file switches to Tournament Draw, and vice versa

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

Moves only the top players of each group on. Example: top 2 of A to D → next, the 4 players of A+B and the 4 of C+D

1. Set how many advance with “Top … of each group” under “Advancing”
2. In the overview, click the advancing players in order from 1st (click again to remove; the lower places move up)
3. Press “Next groups with … (merge)”. Repeat as needed
4. When few players remain, it changes to “To the podium with …”. Press it to put everyone in one group

| Next groups | What happens |
|---|---|
| Merge neighboring groups (default) | Merges A+B, C+D and so on, without a draw. “Merge … groups at a time” can be 3 or more. Leftovers join the last one (5 groups: A+B, C+D+E) |
| Draw again with everyone | Draws new groups with all advancing players. You can change the number of groups before the draw |

#### Ranking everyone on the podium

![Everyone ranked on the podium](images/podium.png)

Places 1 to 3 stand on the podium. 4th place down are lined up below.

When the podium appears:

- The remaining players are no more than “players advancing per group × groups merged”. Example: top 2 advancing and 2 groups merged, 4 players or fewer
- If merging leaves just one group, it appears even with more players
- With “Draw again with everyone”, the guide is twice the number advancing per group. There is no final draw

| Rank from | How it works |
|---|---|
| 1st place down (default) | Click in order from 1st. The last player left automatically takes last place |
| Last place up (reveal 1st at the end) | Click in order from last place. Even the last player waits for your click. Good for award ceremonies |

- **Correcting** — Click again to remove a player; the gap closes. “Choose again” removes everyone
- **Changing the order** — Not possible partway. Remove everyone with “Choose again” first
- **Keeping it** — Included in screenshots and saved files. Videos are not available

#### Good to know

- **You decide the places** — Matches and scores within a group are not recorded
- **Previous stage** — Go back to review; later stages are kept. If you change who advances or how groups are made and go on, later stages are made again (you are asked first if they were already drawn)
- **Restart this stage** — Restarts only the open stage
- **Saving** — All stages and advancing players go into one file
- **Videos and screenshots** — For the open stage. A stage that only merged groups has no draw, so screenshots only
- **＊ and redraws** — Only those of the open stage

## Topic Picker

Spins the drum to pick one item and shows it across the whole screen. It starts with 100 conversation topics.

1. Press “Spin the drum” or the space bar
2. Click the screen or press Esc to close the enlarged item. You can also just spin again

![The Topic Picker screen](images/drum_pickup.jpg)

- Rewrite the contents under “Items” (one per line, 2 to 512). Topics, names, anything works
- Your items are still there the next time. To get the topics back, press “Load the 100 topics” (hidden while they are already loaded)
- Long text wraps between words
- By default every spin picks from all items, so the same one can come up again
- With “Remove picked items” on, an item leaves the drum when you close the result or spin again
  - “Put everything back”, turning the setting off, or reopening the page returns them
- There is no list of past results and no video export
- “Save to a file” keeps the items, images, removed items and settings in `drum-pickup_(date).json`
  - Choose it with “Load from a file” or drag it onto the page. It replaces what is there now
  - The file contains your items and images as they are, so take care when sharing it
- An image goes to the item with the same name as its file; if there is none, an item is added
- Direction, lanes, items shown, frame ratio and shuffling work as in Tournament Draw
- **Colors** — Choose one of 39 presets, or set the background and text colors. The presets are the same as in the draws and Clock & Timer. The text color is used for the name under an image
- Items and settings are remembered separately from Tournament Draw and Group Box Draw. Images are not remembered
- Press P to hide the control panel

## Dice

Rolls dice. Write names or topics on the faces, or use number dice.

1. Choose the kind under “Dice” and how many under “Number”
2. Press “Roll”, click the table, or press the space bar or Enter

![The Dice screen](images/dice.jpg)

- **Words (6 or 12 sides)** — Write the words for the faces in the box below, one per line
  - You can have more words than faces. The words on the faces change with each roll, and every word has the same chance
  - With “No repeats” on, dice rolled together never show the same word (unless there are more dice than words)
- **Numbers (d4, d6, d8, d10, d12, d20)** — Shows the total and each die
  - The d4 comes in two styles: read the top corner, or read the bottom edge. Either way the result turns red
- **d100** — The yellow d10 is the tens and the white d10 is the ones. “00” and “0” count as 100. Up to 3 pairs
- The result is decided before the roll by the browser's cryptographic random numbers. The tumbling does not affect it
- “Pop out” moves the controls to a small separate window, leaving only the dice and the result on the main screen
- The last 12 results are listed below. They are cleared when you change the kind or number, or reopen the page
- The kind, number, words and sound setting are remembered in this browser

## Clock & Timer

Shows the time or the time left in large digits, for breaks, waiting screens and streams.

![The Clock & Timer screen](images/clock.jpg)

- **Clock** — The current time and date. You can use the 12-hour format or leave out the seconds
- **Countdown** — The 1 to 30 min buttons start right away. For other lengths, enter hours, minutes and seconds and press “Start”
  - “+1 min” and “−1 min” work while it is running
- **Until a time** — Enter a time and press “Start”. A time that has already passed means tomorrow
- **Stopwatch** — Counts up from 0
- “Text above” puts words such as “On a break” above the digits. The current time can be shown below a timer
- At 0 it blinks or throws confetti, with a chime. With “Keep counting (+)”, it shows how far over you are, such as “+01:12”
- Timers carry on after you reopen the page, and keep running when you switch to another kind
  - You are alerted at 0 only while that kind is on the screen
- The time follows the clock of your computer

Choosing a design:

![Combinations of colors, digits and progress](images/clock_designs.jpg)

- **Colors** — 39 sets. The background and text colors are the same as in the draws and Topic Picker. The colors for 1 min and 10 s left change with the set
  - “Copy these colors and edit” makes your own named set (up to 20). You are warned about colors that are hard to read
- **Digits** — Standard, rounded, serif, cards or 7-segment. Rounded and serif digits look different from computer to computer
- **Progress** — A ring around the digits or a bar at the edge. It shows the share of time left for a countdown or a target time, and the seconds within the minute for the clock and the stopwatch
  - In a wide area, the ring becomes a bar
- **Background image** — Choose an image or drop one onto the page. The background color is laid over it to keep the digits readable (you can change how strongly)
- **Add images and text** — Add up to 20 logos, texts and clocks. Drag them on the screen to move them. The digits can be moved too
  - Nothing moves while the panel is hidden
- “Green screen” is for removing the background in OBS. It does not show the background image
- Images stay in your browser and are never uploaded. Images over 5 MB are made smaller (animations stop)

Saving and loading:

- “Save everything” keeps the settings, design, tiles and images in `clock-timer_(date).json`
- “Save the design only” keeps just the design and its images in `clock-look_(date).json`, including the text on the screen
- Choose a file with “Load from a file” or drop it onto the page. A design-only file does not stop running timers
- Running time is not saved. After loading, timers are ready to start
- The file contains your text, tile names and images as they are, so take care when sharing it

To line up clocks and several timers (tiles):

![Tiles with the time and three timers](images/clock_tiles.jpg)

1. Press “Show tiles” in the panel. The tiles appear at the bottom of the page
2. Press “＋ Add a tile” and choose the kind, name, length and color. Up to 12 tiles, with as many of the same kind as you like

- Change the width of the window and the tiles rearrange so the digits are as large as possible
- Click the digits to start and pause. “Reset” and “…” (edit and delete) appear when you point at a tile
- Drag a tile to move it, or use “Move back” and “Move forward” under “…”
- At 0 a tile blinks with a chime, and stays in a different color until you click it
- Tiles run separately from the timers on the main screen. They share the settings for stopping at 0 or counting on, the chime, the 12-hour format and clock seconds
- Closing the tiles or the page does not stop the timers. They carry on when you open them again
- If the page is behind another tab, the alert at 0 may come late
- “Colors” next to the button switches the tiles between dark and light

Keys: Space starts and pauses, R resets, P hides the panel (click the screen to bring it back).

With OBS and other streaming tools:

- The controls never overlap the display area. Crop to that area
- With a green background, you can key it out and lay the digits over other video
- If other windows cover the browser window completely, the display may stop updating. Keep part of it visible

## Matchup overview

When the draw is complete, every matchup appears automatically in an “A VS B” box (also after “Draw the rest at once”).

![Matchups laid out by block](images/board.png)

- No effects. Players with images have their name below the image
- With blocks, there are pages for “All”, “Block A” and so on. Slide sideways to switch
- One “All” page holds up to 64 players. With 65 or more: “All 1 / 2”, “All 2 / 2”… A block is never split over two pages
- If every page would hold only one block, there is no “All” page

| Action | Effect |
|---|---|
| Drag sideways, ← → keys, or ◀ ▶ in the control panel | Previous or next page |
| Click a block's box on an “All” page | That block's page |
| “Back to all” in the control panel | The “All” page that contains the block |
| “Close the overview”, Space, or Esc | Closes it and starts the matches |

- **First page** — All blocks together: “All”. One block at a time: the block just drawn (others show “Not drawn yet”)
- **Opening it again** — Press “Matchup overview” at any time (also in the preview). It always shows the original matchups, even after results
- **Videos** — With “Draw and results” and “Draw only”, it is shown for a few seconds after the draw. With all blocks together, only “All”

## Recording results

![The match screen](images/match.png)

[Video: recording results and showing the preview (22 s)](videos/match.mp4 ':include :type=video controls width=100%')

- **Choosing the winner** — Click the winner of the two players at the top. ← for the left, → for the right
- **Changing the order** — Click a small player in the bracket to bring their match to the top
- **Mistakes** — “Undo result” takes back results, starting with the latest
- **Pick a winner at random** — Decides every match whose two players are known

## Showing the bracket (preview)

Once the draw is set, you can switch between “Matches” and “Preview”. The preview is only for showing; results never change.

![The preview screen](images/preview.png)

1. Choose a round, such as “Round 1” or “Semifinal”
2. Choose how to show it

| View | What it shows |
|---|---|
| Close-up tour | Matches one after another, up close. “Show” ranges from 1 player at a time to 16-player sections. With 4 or more, “Layout” (Box or Bracket) is also available |
| List | 1, 2, 4 or 8 matches per screen |
| Whole bracket | The entire bracket |

- Drag to move, scroll to zoom
- Click an image or a name to focus on that player

## Changing the look

- **Matchup effects** — Sparks, Clash, Fire, Slash and Speed lines. They can be combined. “Take turns within a block” plays them on one matchup at a time
- **Colors** — Choose one of 39 presets, or set the background and text colors. “Swap” exchanges the two
- **Background image** — “Use an image as background” puts any image behind the screen. The higher “Image fade”, the easier the text is to read
- Colors and the background image are used in videos and screenshots too

## Screenshots

Press “Capture the current view” under “Screenshot”, check the image below, and press “Download”.

- PNG image (1920×1080). The control panel is not included
- Works during a draw and in the preview too

With blocks, you can choose the “Range”.

| Range | What you get |
|---|---|
| One block | That block's bracket, enlarged |
| Every block, one by one | One image per block |
| Finals | The bracket from the block winners onward |

## Making videos

After the draw is finished, you can make an MP4 with sound (1920×1080). Use Chrome or Edge.

1. Press “Make a video” under “Video”
2. Choose the “Content” and other options
3. Check it with “Preview on screen”
4. Press “Make the video”, then “Download”

![Video options](images/movie.png)

| Content | What is included |
|---|---|
| Close-up tour | Matches one after another, up close |
| Draw and results | The draw and all recorded results |
| Draw only | The draw from start to finish |
| Results only | The recorded results |
| Matchups in order | The list of matches, round by round |

| Option (depends on the content) | Choices |
|---|---|
| Show, Layout | Same as “Close-up tour” in the preview |
| Draw style | Follow one by one, Rapid-fire |
| Speed | 1×, 1.5×, 2× |
| Smoothness | 60 fps, 30 fps |

- Replays the draw and results exactly as decided. Making it again does not change them
- For a video without sound, turn off “Sound” first

### If you stop it or an error occurs

- The part made so far is kept as a video. `_part` is added to the end of the file name
- The message shows how much was kept and, after an error, what went wrong
- Nothing is kept if it is under 1 second, or if you close the page while it is being made
- If adding the sound fails, the picture is complete and the sound is partial or missing
- You cannot continue from where it stopped
- With “Every block, one by one”, an error moves on to the remaining blocks; “Stop” ends it there

### Range (with blocks)

| Range | What you get |
|---|---|
| One block | That block's draw and matches |
| Every block, one by one | One video per block |
| Finals | The matches after the block winners are decided (no draw). Available once at least one block has a winner |
| Whole tournament in one video | All blocks and the finals (only when running one block at a time) |

About “Whole tournament in one video”:

- Blocks are in order from A, whatever order you played them in, with the finals last
- The block overview appears in between, filling up with winners as blocks finish
- Blocks not drawn yet are left out. The finals are included once every block has a winner
- Up to 30 minutes (15 minutes at 60 fps). If it would be longer, set “Draw style” to Rapid-fire or raise “Speed”
- Guide: the draw and results of 512 players in 32 blocks (Rapid-fire, 2×, 30 fps) take about 8 minutes, about 350 MB

## Using the site

- **Use** — The public pages are free to use, for personal or commercial purposes. No notice or credit needed
- **What you make** — You are free to publish, stream, and monetize your videos and screenshots, except for any third-party content shown in them
- **Third-party content** — Images, videos, audio, names, and logos you add, and videos from outside services such as YouTube, are subject to their own rights and terms of service. It is up to you to check that you may use, publish, or stream them
- **Warranty** — Provided without warranty. The author is not liable for any damage arising from draw results, defects, third-party content, outside services, or other causes
- **Files** — To modify or redistribute the tool's files, follow the [MIT License](../../LICENSE-MIT) or the [Apache License 2.0](../../LICENSE-APACHE)

## Telling people the draw is fair

Stating the tool, its license, and that you have not modified it helps people see the draw as fair. The source code is public, so anyone can check how it works.

Example for an announcement or stream description:

> Matchups are drawn with “Komonos” (by dice3d6, MIT License / Apache License 2.0), used without modification.
> Source code: https://github.com/dice3d6/komonos

- **If you modified it** — Write “with some modifications” and say what you changed. Changing the settings on screen does not count
- **If you placed players by hand or redrew** — A person influenced the result, so say how many and why. Example: “the 2 seeded players were placed by hand”
- **Explaining the marks** — Add “＊ marks players placed by hand”. ＊ and the redraw count always appear

This is your own statement and does not prove fairness. These steps make it more convincing.

- Announce the list of players, and the rules for placing by hand and redrawing, before the draw
- Show, or record or stream without a break, everything from opening the public page until the draw is set (starting over cannot be seen in a video made afterwards)

Is it required?

- Not just to use the tool
- If you distribute the tool's files, follow the terms of the license you chose (such as including the license text)

## Showing it on a venue screen

- **Fullscreen** — “Fullscreen” or the F key fills the screen with the bracket. Esc to return
- **Hide** — “Hide” or the P key hides the control panel. P again to show it
- **Pop out** — Moves the control panel to a separate window. Press “Dock” or close the window to put it back
  - You can show the bracket on a projector and operate it on your own screen
  - Confirmation messages also appear in the small window, where the audience cannot see them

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

- **Save** — “Save to a file” under “Save / Load”. Saved as `tournament_(date and time).json`
- **Load** — Choose it with “Load from a file”, or drag it onto the screen. The current players, draw and settings are replaced
- **What is included** — Player names and images, blocks, the draw, results, settings, colors and the background image
- **Save at any time** — From before the draw to after the champion is decided. A ball still moving is saved as having arrived
- **Continuing a draw** — Filled slots stay as they are. Where the remaining players go is drawn anew
- **Continuing the matches** — Results from before saving can also be taken back with “Undo result”
- **Giving the file to others** — Be careful: it contains player names and images as they are

## What is remembered

> **Closing or reloading the page erases the draw and results.** After a draw has started you are asked first; choose “Cancel” to stay. To keep them, use “Save to a file”.

| Item | Next time you open the page |
|---|---|
| Player names, settings, colors, language | Kept (in the same browser) |
| Player images, background image | Not kept |
| Draw and results | Not kept |

- Names, settings and colors are remembered separately for “Open” and “Try with sample images”, and shared between Tournament Draw and Group Box Draw. The language is shared everywhere
- “Reset settings” — Restores settings, colors and effects, and removes the background image
- “Reset to default names” — Restores the names and removes player images (only before the draw starts)

## Troubleshooting

| Problem | What to do |
|---|---|
| Cannot make a video | Use a recent version of Chrome or Edge |
| “Make the video” cannot be pressed | Finish the draw first (“Draw the rest at once” is fine) |
| Clicking a slot does nothing | Wait until the ball stops. After the draw is set, press “Edit the draw” first. After results, take them all back with “Undo result” |
| “Edit the draw” is missing | It disappears once any result is recorded. In the preview, switch back to “Matches” |
| “Add sample images” is missing | It appears only when opened with “Try with sample images” on the contents page |
| An image is added as a new player | Make the file name match the name list (see “Naming the files”) |
| “Shuffle the drum” cannot be pressed | Turn off “Auto shuffle” |
| The pop-out window does not open | Allow pop-ups in your browser |
| Cannot go fullscreen from the pop-out window | Click the main view once, then press F |
| No sound | Check that “Sound” is on, then click the screen once |

## Using it offline

- Runs from `draw.html` with `drum.js` and `colors.js` in the same folder (opened directly, `draw.html` is Tournament Draw). Topic Picker needs `drum-pickup.html`, `drum.js` and `colors.js`. Dice needs only `dice.html`. Clock & Timer needs `clock-timer.html`, `clock-designs.js` and `colors.js`. Everything works without the internet, including video export
- To use the contents page and Group Box Draw as well, keep the whole folder
- Designed for computers. Smartphones are not supported
