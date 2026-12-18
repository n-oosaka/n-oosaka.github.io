# n-oosaka Games

[ゲーム一覧を開く](https://n-oosaka.github.io/)

スマホやPCで遊べるブラウザゲームのリンク集です。ゲームはそれぞれ独立したサイトで公開しています。お気に入りは使っているブラウザに保存されます。

## ゲームを追加する

1. 公開したゲームをブラウザで開き、実際にプレイしている画面を撮影します。サムネイルは横4対縦5で表示されます。例えば800×1000ピクセルのJPEG画像を `assets` に保存します。
2. [apps.js](./apps.js) を開き、`const apps = [` の直後に以下の形式で1件追加します。
3. 画像と `apps.js` を一緒に `main` ブランチに保存します。GitHub Pages の更新後、一覧の画像とリンクを確認します。

```js
{
  name: 'ゲーム名',
  url: 'https://n-oosaka.github.io/example/',
  description: 'ゲームの紹介文',
  image: 'assets/example.jpg',
  keywords: '検索用の別名'
},
```

一覧には上から順に表示されます。件数は自動で変わります。検索用の別名は省略できます。

## 公開方法

GitHub Pages は `main` ブランチ直下の `index.html` を公開します。ビルドは不要です。
