# Getting started

[日本語](../install.md)

How to get the files with Git and open the sample page in a browser.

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
git clone https://github.com/dice3d6/tournament.git
cd tournament
```

- Creates a `tournament` folder in the current location and moves into it
- No GitHub account needed

## 3. Open the sample page

| System | Command |
|---|---|
| Mac | `open sample.html` |
| Windows | `start sample.html` |
| Linux | `xdg-open sample.html` |

- You can also double-click `sample.html` in the `tournament` folder
- To make videos, use Chrome or Edge
- If it opens in Japanese, press “English” at the top of the panel on the right

Default names are filled in, so you can try it right away.

1. Press “Add sample images” to give the players pictures
2. Press “Spin the drum” to start the draw

## 4. Use it for real

- Open `index.html` in the same way
- The only difference from the sample page: no “Add sample images” button
- For how to use it, see the [Manual](manual.md)

## Update to a new version

Run this inside the `tournament` folder.

```sh
git pull
```
