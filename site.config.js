import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const pkg = JSON.parse(readFileSync(join(__dirname, "package.json"), "utf-8"));

const version = pkg.version;

export default {
  url: "https://github.com/drkai-lab/modest-ui-ja",
  version,
  // Pinned to the major version, so copied markup gets 2.x fixes but never a
  // breaking change
  cdnUrl: `https://cdn.jsdelivr.net/gh/drkai-lab/modest-ui-ja@main/dist/modest-ui.min.css`,
  name: "modest-ui-ja",
  tagline: "日本語ウェブサイトのための、最小でテーマ可能な CSS コンポーネントライブラリ。",

  pages: {
    intro: {
      title: "はじめに",
      description:
        "日本語ウェブサイト向けの最小 CSS ライブラリ。素の HTML がそのまま整い、日本語フォント・禁則処理・ルビ・縦書きに対応。JavaScript 不要、CSS 変数でテーマ変更。"
    },
    examples: {
      title: "実例",
      description: "modest-ui-ja だけで組んだページ集。日本語の記事、フォーム、ランディングページなど。"
    },
    theme: {
      title: "テーマ調整",
      description: "デザイントークンを試して CSS 変数を生成できるテーマ調整ページ。"
    },
    // A working page: every HTML element, and whether modest-ui styles it.
    // Unlisted: no sidebar link, left out of the sitemap, and marked noindex.
    elements: {
      title: "HTML 要素一覧",
      description: "Every HTML element rendered inside .mdst-ui, marked with whether modest-ui styles it.",
      unlisted: true
    }
  }
};
