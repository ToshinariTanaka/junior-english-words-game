# Project Status

- アプリ名: 中学英単語トレーニングRPG
- バージョン: v0.9.7-junior
- 直近対応: 手元CSVと内蔵単語帳の読み込み元を明確化し、管理列付きCSVの読み込みを改善
- 既存機能影響: 最小限（内蔵サンプル15語の読み込み、日本語訳・英英辞典・チャンク各モード、復習ロジックは維持）
- 現在の内蔵データ: `data/junior_english_sample.csv`（15語）、`data/english_words_game_100.csv`、`data/important_5000_master.csv`
- 対応CSV: `word` / `meaning` / `level` / `chunk` / `chunk_meaning` / `chunk1` / `chunk1_meaning` / `definition` / `definition_meaning`。`row_number` / `status` / `note` / `checked_at` などの管理列は無視
- 対応レベル: 従来の `A1`〜`C2` と、中学生向け `中1基本` / `中2基本` / `中3基本` / `入試標準`
- 次の重点: 実ブラウザでの手元CSV読み込み確認、公開環境での内蔵単語帳fetch確認、必要に応じたファイル名表示
- UpTra学習メニュー連携: 現リポジトリには `dashboard.html` が存在しないため未実装。UpTra本体リポジトリで対応が必要。
