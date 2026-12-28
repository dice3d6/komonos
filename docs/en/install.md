# Getting started

[日本語](../install.md)

How to get the files with Git and open the contents page in a browser.

Open a terminal (PowerShell on Windows) and follow the steps in order.

## 1. Install Git

Check whether it is already installed.

```sh
git --version
```

- If you see something like `git version 2.…`, go to “2. Get the files”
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

## 2. Get the files

```sh
git clone https://github.com/dice3d6/komonos.git
cd komonos
```

- Creates a `komonos` folder in the current location and moves into it
- No GitHub account needed

## 3. Try it with sample images

| System | Command |
|---|---|
| Mac | `open index.html` |
| Windows | `start index.html` |
| Linux | `xdg-open index.html` |

- You can also double-click `index.html` in the `komonos` folder
- The contents page opens. Press “Try with sample images” for the one you want
- To make videos, use Chrome or Edge
- If it opens in Japanese, press “English” at the top

Default names are filled in, so you can try it right away.

1. Press “Add sample images” to give the players pictures
2. Press “Spin the drum” to start the draw

## 4. Use it for real

- Press “Open” on the contents page
- The only difference from “Try with sample images”: no “Add sample images” button
- For how to use it, see the [Manual](manual.md)

## Update to a new version

Run this inside the `komonos` folder.

```sh
git pull
```
