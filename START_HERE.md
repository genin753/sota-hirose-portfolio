# ポートフォリオサイトの使い方

このフォルダには、編集用のAstroソースと、ビルド済みのサイトが入っています。

## 中に入っているもの

- `src/`：ページの文章・レイアウト・デザイン
- `public/`：画像とアイコン
- `dist/`：ビルド済みのHTML・CSS・JavaScript（静的ホスティング用）
- `package.json` と `package-lock.json`：開発に必要な設定
- `README.md`：構成と実装の詳細

## 編集しながら確認する

Node.js 22.12以降、npm 9.6以降が必要です。VS Codeでこのフォルダを開き、ターミナルで順に実行してください。

```sh
npm ci
npm run dev
```

ターミナルに表示されるローカルURLをブラウザで開いてください。終了するときはターミナルでCtrl+Cを押します。

## ビルドする

```sh
npm run build
npm run verify
```

更新したサイトが `dist/` に出力されます。

## ビルド済みのサイトを確認する

Pythonがインストールされている場合、このフォルダで以下を実行します。

```sh
python -m http.server 8000 --bind 127.0.0.1 --directory dist
```

ブラウザで http://localhost:8000/ を開きます。HTMLファイルのダブルクリックでは画像やリンクが正しく動かないため、ローカルサーバーを使ってください。

## 自分で公開する場合

静的ホスティングには `dist/` の中身を配置します。別のドメインで公開する際は、`astro.config.mjs` の `site` をその公開先URLに変更してからビルドし直してください。内部検証スクリプト `scripts/verify-build.mjs` の `origin` も同じURLに合わせてください。

公開中のサイトの設定や認証情報、開発用の依存パッケージ本体は、このZIPには含めていません。

## 今回の更新

Learning Deckを、作品一覧・日本語/英語の詳細ページ・CV・技術欄に追加しました。使用技術はFlutter / Dart / Firebase Hostingです。

既存のGitHubリポジトリを更新するときは、展開したフォルダの中の `src/`、`public/`、`scripts/` と `README.md` を、同じ場所に上書きしてコミットしてください。Vercelと連携済みなら、変更のコミット後に自動でビルドとデプロイが始まります。リポジトリのルートに `package.json` がある構成を維持してください。
