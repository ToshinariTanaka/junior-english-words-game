## 今回やったこと
- UpTraの学習メニューに「中学英単語RPGを開く」ボタンを追加する依頼について、現リポジトリ内の対象ファイルを確認した。
- `dashboard.html` および既存メニュー文言（「英単語RPGを開く」「中学歴史一問一答基礎」「英文読解トレーニング」「小論文トレーニング」など）を検索したが、現リポジトリには対象のUpTraダッシュボード画面が含まれていないことを確認した。
- 対象ファイルが存在しないため、ログイン処理・既存アプリリンク・既存デザインを推測で変更することは避け、今回のコード変更は実施しなかった。

## 変更ファイル
- `docs/codex_report.md`
- `docs/project_status.md`

## テスト結果
- `rg --files -g '!*node_modules*'` : PASS（リポジトリ内ファイル一覧を確認）
- `rg -n "英単語RPG|dashboard|学習メニュー|英文読解|小論文|中学歴史" -S .` : PASS（対象メニュー・対象ファイルが現リポジトリに存在しないことを確認）
- `find /workspace -maxdepth 4 -name 'dashboard.html' -o -name 'AGENTS.md' | sort` : PASS（作業領域内に `dashboard.html` が存在しないことを確認）
- `node --check script.js` : PASS（既存アプリの主要JS構文チェック）
- `node tests_parseCsv.js` : PASS（既存CSVパース回帰テスト）

## 注意点
- 依頼された `dashboard.html` は、現在の `/workspace/junior-english-words-game` リポジトリには存在しない。
- このリポジトリは「中学英単語トレーニングRPG」本体であり、UpTra側の学習メニュー実装は別リポジトリまたは別ディレクトリにある可能性が高い。
- 既存のログイン処理や学習メニューのHTML/CSS/JavaScriptが確認できないため、推測で `dashboard.html` を新規作成すると既存デザイン・認証導線・リンク順を壊すリスクがある。
- UI変更は実施していないため、スクリーンショット取得は不要と判断した。

## 次にやるべきこと
- UpTra本体の `dashboard.html` を含むリポジトリまたはディレクトリで同じ依頼を実施する。
- 対象ファイルが提供されたら、既存の「英単語RPGを開く」ボタン付近に以下のリンクを最小差分で追加する。
  - ボタン名: `中学英単語RPGを開く`
  - リンク先: `https://toshinaritanaka.github.io/junior-english-words-game/`
- 指定順序（中学英単語RPG → 中学歴史基礎 → 中学歴史v2 → 英文読解 → 小論文 → 英単語RPG）に合わせて、既存ボタン幅・スマホ表示のスタイルを流用する。

## チャッピーに相談すべき点
- UpTra本体の正しいリポジトリ名、または `dashboard.html` の配置場所を確認したい。
- 既存の学習メニューが静的HTMLだけで構成されているか、JavaScriptで動的生成されているかを確認したい。
