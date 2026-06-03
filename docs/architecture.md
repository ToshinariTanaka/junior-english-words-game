# Architecture Notes

- `index.html`: 画面構成（home/battle/result/gameclear/gameover）。今回、アプリ名とホーム画面説明のみ中学生向けに調整。
- `script.js`: ゲームロジック本体（出題、判定、Gold計算、復習モード、自動遷移、CSV読み込み）。今回、内蔵単語帳カテゴリとレベル正規化のみ拡張。
- `style.css`: 共通UI。今回変更なし。
- `data/junior_english_sample.csv`: 中学生向けの内蔵サンプル単語データ。
- `tests_parseCsv.js`: CSV読み込み仕様の回帰テスト。

今回の設計変更:
- 既存構造を維持し、`BUILTIN_WORDBOOKS` に中学生用サンプル単語帳を追加した。
- `WORDBOOK_CATEGORIES` に `junior` カテゴリを追加し、初期表示を中学生用カテゴリにした。
- `LEVEL_ALIASES` と `LEVEL_TO_GOLD` を使い、従来CEFRレベルと中学生向けレベルを同じCSV読み込みフローで扱う。
- CSVパース後の単語オブジェクト構造は変更していないため、出題・判定・復習ロジックへの影響を避けている。
