# Getting started

[日本語](../install.md)

There are two ways to use Komonos. Start with “Use it in your browser”: there is nothing to install.

| Way | Good for |
|---|---|
| [Use it in your browser](#use-it-in-your-browser) | Getting started right away |
| [Download it](#download-it) | Using it offline, or staying on the same version |

## Use it in your browser

**[Open Komonos](https://dice3d6.github.io/komonos/?lang=en ':ignore')** — that is all. No sign-up, nothing to install.

- To make videos, use Chrome or Edge
- You always get the latest version
- Names and pictures you enter for a draw are not sent anywhere
- If it opens in Japanese, press “English” at the top

### Try it with sample images

Default names are filled in, so you can try it right away.

1. On the contents page, press “Try with sample images” for Tournament Draw or Group Box Draw
2. Press “Add sample images” to give the players pictures
3. Press “Spin the drum” to start the draw

### Use it for real

- Press “Open” on the contents page
- The only difference from “Try with sample images”: no “Add sample images” button
- For how to use it, see the [Manual](manual.md)

## Download it

Use Git to get the files onto your computer. Open a terminal (PowerShell on Windows) and follow the steps in order.

### 1. Install Git

Check whether it is already installed.

```sh
git --version
```

- If you see something like `git version 2.…`, go to “2. Download”
- Otherwise, install it for your system as below

**Mac**

```sh
xcode-select --install
```

Press “Install” in the window that appears and wait until it finishes.

**Windows**

```powershell
winget install --id Git.Git -e --source winget
```

If `winget` is not available, install Git from the [official site](https://git-scm.com/downloads).

**Linux (Ubuntu, Debian)**

```sh
sudo apt update
sudo apt install git
```

**When it is done**

- Reopen the terminal
- Run `git --version` again and check that a version is shown

### 2. Download

```sh
git clone https://github.com/dice3d6/komonos.git
cd komonos
```

- Creates a `komonos` folder in the current location and moves into it
- No GitHub account needed

### 3. Open it

| System | Command |
|---|---|
| Mac | `open index.html` |
| Windows | `start index.html` |
| Linux | `xdg-open index.html` |

- You can also double-click `index.html` in the `komonos` folder
- Once the contents page opens, everything works as in “Use it in your browser”
- Names and settings are remembered separately from the browser version. To move them, save to a file and load it on the other side
- YouTube videos in the Video Switcher do not play in the downloaded version. Open the browser version for those

### 4. Update to a new version

Run this inside the `komonos` folder.

```sh
git pull
```
