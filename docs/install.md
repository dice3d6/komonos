# 導入方法

[English](en/install.md)

ツールを自分のパソコンに入れて、サンプルページを開くまでの手順です。Git でファイル一式を受け取り、ブラウザで開きます。

ターミナル（Windows は PowerShell）を開き、上から順に進めてください。

## 1. Git を入れる

先に、もう入っているか確かめます。

```sh
git --version
```

`git version 2.…` のように出たら、「2. ファイル一式を受け取る」へ進みます。出なければ、お使いの環境に合わせて入れます。

**Mac**

```sh
xcode-select --install
```

出てきた画面で「インストール」を押し、終わるまで待ちます。

**Windows**

```powershell
winget install --id Git.Git -e --source winget
```

`winget` が使えないときは、[Git の公式サイト](https://git-scm.com/downloads)から入れてください。

**Linux（Ubuntu・Debian）**

```sh
sudo apt update
sudo apt install git
```

終わったらターミナルを開き直し、もう一度 `git --version` で版が出ることを確かめます。

## 2. ファイル一式を受け取る

```sh
git clone https://github.com/dice3d6/tournament.git
cd tournament
```

今いる場所に `tournament` フォルダができ、その中へ移ります。GitHub のアカウントは要りません。

## 3. サンプルページを開く

| 環境 | コマンド |
|---|---|
| Mac | `open sample.html` |
| Windows | `start sample.html` |
| Linux | `xdg-open sample.html` |

`tournament` フォルダの `sample.html` をダブルクリックしても開けます。動画も作るときは、Chrome か Edge で開いてください。

開いた直後は、見本の名前が入っています。そのまま試せます。

1. 「見本の画像を付ける」を押すと、参加者に絵が付きます
2. 「ドラムを回す」を押すと、抽選が始まります

## 4. 本番で使う

本番では `index.html` を同じように開きます。サンプルページとの違いは、「見本の画像を付ける」ボタンがないことだけです。

操作は、[使い方](manual.md)を見てください。

## 新しい版にする

`tournament` フォルダの中で、次を実行します。

```sh
git pull
```
