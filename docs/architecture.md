# Architecture Notes

- `index.html`: 画面構成（home/battle/result/gameclear/gameover）。ホーム画面に手元CSV用のファイル選択欄と「手元CSVを読み込む」ボタン、内蔵単語帳用のカテゴリ・単語帳選択と「内蔵単語帳を読み込む」ボタンを置く。
- `script.js`: ゲームロジック本体（出題、判定、Gold計算、復習モード、自動遷移、CSV読み込み）。CSV読み込みは `loadWordsFromCsv(csvText, { sourceLabel })` に集約し、読み込み元ラベルを画面メッセージへ反映する。
- `style.css`: 共通UI。主要ボタン色の対象に `#load-csv-btn` を追加。
- `data/junior_english_sample.csv`: 中学生向けの内蔵サンプル単語データ（15語）。
- `tests_parseCsv.js`: CSV読み込み仕様の回帰テスト。管理用CSV列を含むマスターCSVの読み込みも確認する。
- `tests_loadSources.js`: モックDOMで、内蔵単語帳と手元CSVの表示文言、および日本語訳モード開始を確認する。

今回の設計変更:
- 手元CSV読み込みと内蔵単語帳読み込みの入口をUI文言・ボタン名・メッセージで分離した。
- ファイル選択時の自動読み込みは維持しつつ、同じファイルを再読み込みできる明示ボタンを追加した。
- CSVパーサーは `word` / `meaning` / `level` / `gold` / `chunk` / `chunk_meaning` / `chunk1` / `chunk1_meaning` / `chunk2` / `chunk2_meaning` / `chunk3` / `chunk3_meaning` / `definition` / `definition_meaning` をヘッダー名で読み取り、管理列は必要な情報以外ゲームデータとして使わない。
- 日本語見出しCSVの既存位置ベース読み込みは維持し、既存データ互換性を優先している。
