# 導入方法

[English](en/install.md)

使い方は 2 つあります。まずは、インストールの要らない「ブラウザで使う」がおすすめです。

| 方法 | 向いているとき |
|---|---|
| [ブラウザで使う](#ブラウザで使う) | すぐに使いたい |
| [ダウンロードして使う](#ダウンロードして使う) | ネットにつながらない所でも使いたい、同じ版を使い続けたい |

## ブラウザで使う

**[Komonos を開く](https://dice3d6.github.io/komonos/ ':ignore')** — これだけで使えます。登録もインストールも要りません。

- 動画も作るなら、Chrome か Edge で開く
- いつも最新の版が開く
- 抽選に入れた名前や画像は、外部に送らない

### 見本の画像で試す

見本の名前が入っているので、そのまま試せます。

1. 目次で、トーナメント抽選かグループ抽選の「見本の画像で試す」を押す
2. 「見本の画像を付ける」を押す。参加者に絵が付く
3. 「ドラムを回す」を押す。抽選が始まる

### 本番で使う

- 目次で「開く」を押す
- 「見本の画像で試す」との違いは、「見本の画像を付ける」ボタンがないことだけ
- 操作の説明は[使い方](manual.md)

## ダウンロードして使う

Git でファイル一式をこの PC に受け取ります。ターミナル（Windows は PowerShell）を開き、上から順に進めます。

### 1. Git を入れる

もう入っているか確かめます。

```sh
git --version
```

- `git version 2.…` のように出たら、「2. ダウンロードする」へ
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

### 2. ダウンロードする

```sh
git clone https://github.com/dice3d6/komonos.git
cd komonos
```

- 今いる場所に `komonos` フォルダができ、その中へ移る
- GitHub のアカウントは要らない

### 3. 開く

| 環境 | コマンド |
|---|---|
| Mac | `open index.html` |
| Windows | `start index.html` |
| Linux | `xdg-open index.html` |

- `komonos` フォルダの `index.html` をダブルクリックしても開ける
- 目次が開いたら、使い方は「ブラウザで使う」と同じ
- 名前や設定の記憶は、「ブラウザで使う」とは別になる。移すときは「ファイルにセーブ」と「ファイルからロード」を使う
- 動画スイッチャーの YouTube は、ダウンロードした版では再生できない。ブラウザで使う方を開く

### 4. 新しい版にする

`komonos` フォルダの中で実行します。

```sh
git pull
```
