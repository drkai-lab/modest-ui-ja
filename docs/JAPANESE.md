# 日本語ウェブサイトのための設計メモ

modest-ui-ja が「日本語向け」として実際にやっていることと、使う側で
合わせてほしいことをまとめます。CSS で解決できるものは CSS に、
HTML の書き方でしか解決できないものは書き方として分けています。

## CSS がやること（base/ja.css）

| 課題 | 対応 |
|---|---|
| フォントが環境でばらつく | ヒラギノ → BIZ UD → 游ゴシック → Noto Sans JP の順のスタック。明朝は `--mdst-font-serif-ja` / `.mdst-serif` |
| 行間が詰まる | 本文の行間 1.8（`--mdst-line-height-ja`）、見出し 1.5 |
| 行頭に句読点が来る | `line-break: strict` による禁則処理（JIS X 4051 相当をブラウザに任せる） |
| 括弧・句読点の隙間が目立つ | `font-feature-settings: "palt"` でプロポーショナル字形 |
| 和文と英数字の間が詰まる | `text-autospace: normal`（対応ブラウザのみ、未対応では無視される） |
| 斜体が合成されて崩れる | 日本語の `em / i / cite` は直立にし、`em` は太字。傍点は `.mdst-bouten` |
| ルビで行間が崩れる | `ruby rt` を 0.5em・行間 1 に固定 |
| 縦書きができない | `.mdst-tategaki`（vertical-rl）、数字の縦中横は `.mdst-tatechuyoko` |
| iPhone で入力欄を押すと画面が拡大する | 日本語範囲の入力欄フォントを 16px 以上に |
| 数字の桁が揃わない | `.mdst-tnum` / 郵便番号などは `.mdst-input--digits` |

適用範囲は `:lang(ja)` と `.mdst-ui-ja` だけです。英語ページに
読み込んでも英語の文字組みは変わりません。

## HTML 側でやってほしいこと

- `<html lang="ja">` を必ず書く。これが全ての入口です。
- 郵便番号は `inputmode="numeric" autocomplete="postal-code"`、
  電話は `type="tel" autocomplete="tel"`、ふりがな欄は漢字氏名と分ける。
- 日付は「2026年12月8日（火）」のように曜日を添えると誤読が減ります。
  CSS では割らない指定（`.mdst-nowrap`）だけを提供します。
- 縦書きの中で 3 桁以上の数字は横倒しが読みにくいので、漢数字にするか
  `.mdst-tatechuyoko` は 1〜2 桁までにしてください。
- Web フォントを使う場合は Noto Sans JP を `display=swap` で読み、
  システムフォントのスタックを土台に残してください（このライブラリの
  既定スタックは Web フォントなしでも成立します）。

## やらないこと

- 和暦変換、住所の自動補完そのもの（JavaScript の仕事なので入れない）
- 縦書きを既定にすること（本文の既定は横書きのまま）
- 全文の両端揃えを既定にすること（`.mdst-justify` で選べます）
