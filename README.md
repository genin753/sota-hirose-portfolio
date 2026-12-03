# Sota Hirose — Portfolio

神戸大学 システム情報学部 2年・廣瀬 颯太（Sota Hirose）の個人ポートフォリオサイトです。Astro + TypeScript で構築した静的サイトで、日本語（デフォルト）と英語のバイリンガル切替・印刷対応の履歴書（CV）ページを備えています。

<p align="center">
  <img src="public/images/portfolio-desktop.webp" width="85%" alt="廣瀬颯太ポートフォリオのトップ画面">
</p>

- **公開URL（Vercel）**: https://sota-hirose-portfolio.vercel.app/

## ページ構成

| パス（日本語 / 英語） | 内容 |
| --- | --- |
| `/` ・ `/en/` | トップページ（自己紹介・作品一覧・活動実績・連絡先） |
| `/projects/learning-deck/` ・ `/en/projects/learning-deck/` | Learning Deck（Flutter + FSRS 単語帳Webアプリ） |
| `/projects/tsuzutore/` ・ `/en/projects/tsuzutore/` | つづトレ（Kotlin / Jetpack Compose Androidアプリ） |
| `/projects/discussion-ai/` ・ `/en/projects/discussion-ai/` | Mind Canvas（Microsoftハッカソン AI議事録ツール） |
| `/projects/allergy-ux/` ・ `/en/projects/allergy-ux/` | アレルギーのある人のためのUI/UX（学食メニュー） |
| `/projects/portfolio/` ・ `/en/projects/portfolio/` | 本ポートフォリオの設計と実装 |
| `/cv/` ・ `/en/cv/` | 印刷・PDF保存対応のCVページ |

## 設計・アクセシビリティの工夫

- **デジタル庁デザインシステム（DADS）を参考にした基盤設計**：8px グリッド、下線付きテキストリンク、44px 以上のタップ領域、高コントラストなキーボードフォーカス表示、スキップリンク、WCAG 4.5:1 以上の文字コントラスト比。
- **データとテンプレートの分離**：作品データと日英テキストを `src/data/projects.ts` に集約し、共通テンプレート（`CaseStudy.astro`）から全言語・全作品ページを静的生成。
- **言語状態を維持する切替と静的検証**：ヘッダーの `日本語 / English` 切替で現在ページを保持したまま言語を切り替え可能。`npm run verify`（`scripts/verify-build.mjs`）により、全ルートの canonical / `hreflang`・見出し階層・画像属性・リンク切れ・コントラスト比を自動検証しています。
- **モーション配慮**：`prefers-reduced-motion: reduce` 環境ではスクロール連動アニメーションを無効化し、静的に閲覧できます。

## 使用技術

- **Framework**: Astro 7 / TypeScript
- **Icons**: `@lucide/astro`
- **Hosting**: Vercel（`main` ブランチへのプッシュで自動デプロイ）

## ローカル起動・ビルド検証

Node.js 22.x 以上が必要です。

```sh
npm install
npm run dev      # ローカル開発サーバー起動
npm run build    # dist/ へ静的ビルド
npm run verify   # 全ページのメタデータ・リンク・コントラスト自動検証
```
