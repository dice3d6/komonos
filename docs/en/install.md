# Getting started

[日本語](../install.md)

How to put the tool on your computer and open the sample page. You get the files with Git and open them in a browser.

Open a terminal (PowerShell on Windows) and follow the steps in order.

## 1. Install Git

First check whether it is already installed.

```sh
git --version
```

If you see something like `git version 2.…`, go on to “2. Get the files”. Otherwise, install it for your system.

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

When it is done, reopen the terminal and check that `git --version` shows a version.

## 2. Get the files

```sh
git clone https://github.com/dice3d6/tournament.git
cd tournament
```

This creates a `tournament` folder in the current location and moves into it. You do not need a GitHub account.

## 3. Open the sample page

| System | Command |
|---|---|
| Mac | `open sample.html` |
| Windows | `start sample.html` |
| Linux | `xdg-open sample.html` |

You can also double-click `sample.html` in the `tournament` folder. Use Chrome or Edge if you want to make videos.

If the page opens in Japanese, press “English” at the top of the panel on the right.

Default names are already filled in, so you can try it right away.

1. Press “Add sample images” to give the players pictures
2. Press “Spin the drum” to start the draw

## 4. Use it for real

For real use, open `index.html` in the same way. The only difference from the sample page is that it has no “Add sample images” button.

See the [Manual](manual.md) for how to use it.

## Update to a new version

Run this inside the `tournament` folder.

```sh
git pull
```
