# modest-ui-ja

日本語ウェブサイトのための [modest-ui](https://github.com/thisismodest/modest-ui) フォークです。

> **npm パッケージ名は `mdst-ui-ja` です**（公開予定）。
> 上流の npm パッケージは `mdst-ui` で、このフォークもその命名に合わせています。
> リポジトリ名・プロジェクト名は **modest-ui-ja** です。今すぐ使う場合は下の CDN（GitHub 経由）を使ってください。

modest-ui は、素の HTML にクラスをほぼ付けなくても見た目が整う、小さな CSS ライブラリです。ボタンも入力欄も表も、`<body class="mdst-ui">` と書くだけで整います。JavaScript はありません。

ただ、そのままでは日本語の文字組みで惜しいところがありました。フォントの指定が欧文中心で、行間は英語の本文向け、句読点の禁則やルビの扱いもありません。modest-ui-ja はそこを日本語向けに直したフォークです。上流の部品やクラス名はそのまま使えます。

## 上流との違い

日本語の調整はすべて `base/ja.css` の1ファイルにまとめてあり、`<html lang="ja">` のページ、または `.mdst-ui-ja` を付けた範囲にだけ効きます。英語のページに読み込んでも英語の表示は変わりません。

- フォント: ヒラギノ角ゴ → BIZ UDゴシック → 游ゴシック → Noto Sans JP の順。明朝用のスタック（`.mdst-serif`）も用意しました
- 行間: 本文 1.8、見出し 1.5。文字間は 0.02em
- 禁則処理: `line-break: strict` で、句読点や閉じ括弧が行頭に来ないようにします
- 括弧や句読点の隙間: `"palt"` で詰め、和文と英数字の間は `text-autospace` に対応します
- 強調: 日本語に斜体はないので、`em` は太字に。傍点は `.mdst-bouten`
- ルビ: `ruby / rt` の大きさと行間を固定し、本文の行間を崩しません
- 縦書き: `.mdst-tategaki`、数字の縦中横は `.mdst-tatechuyoko`
- フォーム: 日本語範囲の入力欄は 16px 以上にして iPhone の自動拡大を防ぎます。郵便番号などの数字欄用に `.mdst-input--digits` があります
- 一覧の記号: かたかな、いろは、ひらがな、漢数字のリストマーカー用クラス

詳しい設計判断は [docs/JAPANESE.md](docs/JAPANESE.md) にまとめました。

## 使い方

```html
<!doctype html>
<html lang="ja">
  <head>
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/drkai-lab/modest-ui-ja@main/dist/modest-ui.min.css" />
  </head>
  <body class="mdst-ui">
    <h1>こんにちは</h1>
    <p>素の HTML が、そのまま日本語の文字組みで整います。</p>
    <button>登録する</button>
    <input type="text" placeholder="お名前" />
  </body>
</html>
```

ポイントは `lang="ja"` です。これが日本語向け調整の入口になっています。

上流の CSS をすでに使っていて、日本語の調整だけ足したい場合は `ja.css` を後から読み込んでください。

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/mdst-ui@2/dist/modest-ui.min.css" />
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/drkai-lab/modest-ui-ja@main/ja.css" />
```

### テーマ

色や角丸は上流と同じ CSS 変数で変えられます。日本語側の値も変数です。

```css
:root {
  --mdst-line-height-ja: 1.9;        /* 本文の行間をもう少し広く */
  --mdst-font-text: var(--mdst-font-serif-ja); /* 本文を明朝に */
}
```

### 日本語の実例

- [日本語の記事](examples/ja-article.html) — ルビ、傍点、縦書きの引用
- [日本語のフォーム](examples/ja-form.html) — ふりがな、郵便番号、電話番号
- [日本語のランディングページ](examples/ja-landing.html) — 製品紹介と料金表

## 開発

```bash
npm run dev   # ビルドして http://localhost:8000 でドキュメントサイトを表示
npm run build # dist/ とサイトと llms.txt を再生成
npm run size  # 圧縮後サイズの予算チェック
```

部品の追加方法や決まりは上流の [CONVENTIONS.md](CONVENTIONS.md) の通りです。

## ライセンスとクレジット

MIT License です。

- 本家 modest-ui: Copyright (c) 2026 Marcus Michaels — [thisismodest/modest-ui](https://github.com/thisismodest/modest-ui)
- このフォークの追加・変更分: Copyright (c) 2026 AppWizz Kai

日本語固有でない改善は、できるだけ本家へ返す方針です。このフォークに残すのは、日本語固有のものだけにしています。

---

## English summary

**modest-ui-ja** is a fork of [modest-ui](https://github.com/thisismodest/modest-ui) for Japanese websites. All upstream components and class names work unchanged. The Japanese layer (`base/ja.css`, scoped to `:lang(ja)` / `.mdst-ui-ja`) adds a Japanese font stack (Hiragino, BIZ UD, Yu Gothic, Noto Sans JP), 1.8 line-height, kinsoku line-breaking (`line-break: strict`), proportional punctuation (`"palt"`), ruby/furigana sizing, vertical writing utilities, dot emphasis (bouten) instead of synthetic italics, and 16px form controls to prevent iOS zoom. See [docs/JAPANESE.md](docs/JAPANESE.md) for the full rationale. MIT License; original work © Marcus Michaels, fork additions © AppWizz Kai.
