# アプリ実験室

GitHub Pages で試作アプリを公開するサイトです。

- 一覧: https://acky45.github.io/test/
- カレンダー: https://acky45.github.io/test/calendar/
- Zoom 面接シミュレーション: https://acky45.github.io/test/zoom-mensetsu-sim/

## アプリを追加する

1. リポジトリ直下にアプリ名のフォルダを作成します（例: `new-app/`）。
2. その中に `index.html` と必要な CSS・JavaScript・画像を配置します。アセットは相対パスで指定します。
3. ルートの `index.html` に `./new-app/` へのリンクカードを追加します。
4. `main` に反映すると GitHub Pages が自動で公開します。

GitHub Pages は静的サイト用です。サーバーで実行するプログラムや秘密の API キーは置かないでください。

## ローカルで確認する

リポジトリ直下で実行します。依存インストール・ビルドは不要です。

```sh
python3 -m http.server 3000 --bind 0.0.0.0
```

カメラ・マイクは HTTPS または localhost で利用できます。
