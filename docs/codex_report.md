## 今回やったこと
- 既存の画面構成・ゲームロジック・CSV読み込みの基本仕様を維持したまま、アプリ名を「中学英単語トレーニングRPG」に変更した。
- ホーム画面の説明文を中学生向けに調整し、CSVの `level` 列で中学生向けレベル表記を使えることを明記した。
- 内蔵カテゴリに「中学英単語」を追加し、初期選択カテゴリを中学生用カテゴリに変更した。
- `data/junior_english_sample.csv` を追加し、「中1基本」「中2基本」「中3基本」「入試標準」のサンプル単語を読み込めるようにした。
- `level` の正規化とGold換算を拡張し、従来の `A1`〜`C2` に加えて中学生向けレベル表記へ対応した。
- READMEを中学生用アプリ向けに全面更新した。
- CSVパースの既存回帰テストに、中学生用サンプルCSVの読み込み確認を追加した。

## 変更ファイル
- `README.md`
- `index.html`
- `script.js`
- `data/junior_english_sample.csv`
- `tests_parseCsv.js`
- `docs/codex_report.md`
- `docs/project_status.md`
- `docs/architecture.md`
- `docs/next_tasks.md`

## テスト結果
- `node --check script.js` : PASS
- `node tests_parseCsv.js` : PASS
- `python3 -m http.server 8000` + Python HTTPスモーク確認 : PASS（HTMLに新タイトル、CSVに中学生向けレベル表記が含まれることを確認）
- `npx -y playwright@latest screenshot --browser=chromium http://127.0.0.1:8000/ docs/junior-home-screenshot.png` : WARNING（npm registry 403 によりPlaywrightを取得できず、スクリーンショット未取得）

## 注意点
- 今回は大幅なUI変更・ゲームロジック変更・ファイル構造変更は行っていない。
- 画面タイトル変更があるためスクリーンショット取得を試みたが、この環境ではPlaywright取得が npm registry 403 で失敗した。
- 既存の `standard` カテゴリや既存CSVは残しているため、従来データも引き続き選択可能。
- Gold保存キーを中学生用アプリ向けに `juniorEnglishWordsGameGold` へ変更したため、元アプリのローカル保存Goldとは分離される。
- 中学生用CSVはサンプル15語のみ。実運用には学年別・入試対策別の語彙追加が必要。

## 次にやるべきこと
- 中1・中2・中3・入試標準の本番用CSVを段階的に追加する。
- 学年別カテゴリや教科書別カテゴリが必要か検討する。
- 中学生向けに問題文・リザルト文言をさらに調整するか検討する。
- ブラウザ実機で日本語訳モード・英英辞典モード・チャンクモードを手動確認する。

## チャッピーに相談すべき点
- 中学生用レベル表記を「中1基本」「中2基本」「中3基本」「入試標準」で固定するか、「中1標準」「中2発展」などを増やすか。
- Gold・ダメージの難易度バランスを、中学生向けに今の `1/2/3/4` 程度でよいか。
- 英英辞典モードを中学生アプリの初期段階から使うか、将来の発展モードとして扱うか。
