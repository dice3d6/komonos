# 導入方法

[English](en/install.md)

Git でファイル一式を受け取り、目次をブラウザで開くまでの手順です。

ターミナル（Windows は PowerShell）を開き、上から順に進めます。

## 1. Git を入れる

もう入っているか確かめます。

```sh
git --version
```

- `git version 2.…` のように出たら、「2. ファイル一式を受け取る」へ
- 出なければ、次のうち自分の環境の方法で入れる

**Mac**

```sh
xcode-select --install
```

出てきた画面で「インストール」を押し、終わるまで待つ。

**Windows**

```powershell
winget install --id Git.Git -e --source winget
```

`winget` が使えないときは、[Git の公式サイト](https://git-scm.com/downloads)から入れる。

**Linux（Ubuntu・Debian）**

```sh
sudo apt update
sudo apt install git
```

**入れ終わったら**

- ターミナルを開き直す
- もう一度 `git --version` を実行し、版が出ることを確かめる

## 2. ファイル一式を受け取る

```sh
git clone https://github.com/dice3d6/komonos.git
cd komonos
```

- 今いる場所に `komonos` フォルダができ、その中へ移る
- GitHub のアカウントは要らない

## 3. 見本の画像で試す

| 環境 | コマンド |
|---|---|
| Mac | `open index.html` |
| Windows | `start index.html` |
| Linux | `xdg-open index.html` |

- `komonos` フォルダの `index.html` をダブルクリックしても開ける
- 目次が開くので、使うものの「見本の画像で試す」を押す
- 動画も作るなら、Chrome か Edge で開く

見本の名前が入っているので、そのまま試せます。

1. 「見本の画像を付ける」を押す。参加者に絵が付く
2. 「ドラムを回す」を押す。抽選が始まる

## 4. 本番で使う

- 目次で「開く」を押す
- 「見本の画像で試す」との違いは、「見本の画像を付ける」ボタンがないことだけ
- 操作の説明は[使い方](manual.md)

## 新しい版にする

`komonos` フォルダの中で実行します。

```sh
git pull
```
