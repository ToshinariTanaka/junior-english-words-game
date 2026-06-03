## 今回やったこと
- 手元CSVと内蔵単語帳の読み込み元が画面メッセージで区別できるようにした。
- ファイル選択時の自動読み込みは残しつつ、手元CSV欄の近くに「手元CSVを読み込む」ボタンを追加した。
- 既存の「選択した単語帳を読み込む」ボタンを「内蔵単語帳を読み込む」に変更した。
- `row_number` / `status` / `note` / `checked_at` などを含む管理用CSVでも、`word` / `meaning` / `level` / `chunk1` / `chunk1_meaning` / `definition` / `definition_meaning` を読み込めるようにCSVパースを見直した。
- 内蔵サンプル15語の読み込み機能は維持した。
- UI変更のためスクリーンショット取得を試みたが、環境のnpmレジストリアクセス制限でPlaywrightを取得できず、画像取得は未完了。

## 変更ファイル
- `index.html`
- `script.js`
- `style.css`
- `tests_parseCsv.js`
- `tests_loadSources.js`
- `README.md`
- `docs/codex_report.md`
- `docs/project_status.md`
- `docs/architecture.md`
- `docs/next_tasks.md`

## テスト結果
- `node --check script.js` : PASS（主要JavaScriptの構文チェック）
- `node tests_parseCsv.js` : PASS（CSVパース回帰テスト。内蔵サンプル15語と管理列付き `important_5000_master.csv` 7371語の読み込みを確認）
- `node tests_loadSources.js` : PASS（内蔵単語帳は「内蔵単語帳から15語」、手元CSVは「CSVファイルから7371語」と表示され、日本語訳モードでゲーム開始できることをモックDOMで確認）
- `curl -I http://127.0.0.1:8000/` : PASS（ローカルHTTP配信でトップページが200応答することを確認）
- `npx -y playwright@1.53.0 screenshot --browser=chromium http://127.0.0.1:8000/ /tmp/junior-english-words-game-home.png` : WARN（npmレジストリが403 Forbiddenのため、スクリーンショット取得ツールをインストールできなかった）

## 注意点
- 手元CSVはファイル選択時に自動読み込みされる。追加した「手元CSVを読み込む」ボタンは、同じファイルを明示的に再読み込みするための補助ボタン。
- ブラウザ実機のスクリーンショット確認は、現在の実行環境ではPlaywrightの取得制限により未実施。
- 内蔵単語帳のうち `重要英単語5000` は既存設定どおり `data/important_5000_master.csv` を参照するため、内蔵として読み込むと7371語になる。

## 次にやるべきこと
- 実ブラウザで手元の `important_1700_master.csv` を選択し、「CSVファイルから○語を読み込みました」と表示されることを確認する。
- GitHub Pagesなど公開環境でも、内蔵単語帳と手元CSVの表示文言が混同しないことを確認する。
- 必要に応じて、読み込んだファイル名または単語帳名もメッセージに追加する。

## チャッピーに相談すべき点
- 手元CSV読み込み時に「CSVファイルから○語」に加えてファイル名（例: `important_1700_master.csv`）も表示するべきか。
- 管理用CSVで `chunk2` / `chunk3` も積極的に出題対象にするUIが必要か。
