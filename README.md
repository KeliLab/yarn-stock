# Yarn Stock — React Native + Expo PWA

## 目的
React Native（Expo）で実装し、Web向けに静的出力してGitHub Pagesで配信する構成です。GitHub Pagesへ公開後、ホーム画面へインストールすれば、通常利用時にMacのターミナルを起動し続ける必要はありません。

## ローカル開発
```bash
npm install
npx expo start --web
```

## PWA用ビルド
```bash
npm run export
node scripts-post-export.js
```
生成物は `dist/` です。GitHub Actionsのdeployワークフローはリポジトリ名を自動でベースパスに設定して `gh-pages` ブランチへ公開します。

## GitHub Pages
- HTTPSで配信してください（GitHub PagesはHTTPS対応）。
- GitHub Actionsを有効にし、リポジトリの Settings → Pages で公開元を `gh-pages` ブランチ / `/(root)` に設定します。
- `main` へのpushまたはActionsの手動実行で公開します。
- 公開URLをChrome/Edge等で開き、インストール操作を行います。

## 保存とバックアップ
- Web: IndexedDB（idb-keyval）に保存。写真を含む複数データをLocalStorageより余裕をもって保持できます。旧試作版の同一ブラウザ内データは初回起動時に読み込みを試みます。
- iOS/Android: AsyncStorage
- 写真: 最大幅1600px・JPEG圧縮してアプリ内に保存
- JSONバックアップ/復元を実装

## 注意点
- GitHub Pagesは配信専用です。データ同期やアカウント機能はありません。
- ブラウザのサイトデータ削除、端末変更、ブラウザ仕様によってデータが失われる可能性があるため、JSONバックアップを定期的に作成してください。
- Expo Webの画像選択/ローカルURI挙動はブラウザに依存します。公開前にChromeとSafariの実機確認が必要です。
- 旧版を localhost など別の配信元で使っていた場合、ブラウザの保存領域は共有されません。旧版からJSONを書き出し、新版へ読み込んでください。

## GitHubへの初回登録
このフォルダの中で実行します。Git identity は既存のグローバル設定を変更せず、このリポジトリだけに設定してください。


```bash
git init -b main
git config user.name "あなたのGitHub表示名"
git config user.email "GitHubに登録したメールアドレス"
git add .
git commit -m "Initial Expo PWA project"
git remote add origin git@github.com:KeliLab/yarn-stock.git
git push -u origin main
```


push後、GitHub Actions の `Deploy Expo web to GitHub Pages` が実行されます。初回のみリポジトリの **Settings → Pages** で公開元を `Deploy from a branch`、ブランチを `gh-pages`、フォルダを `/(root)` に設定してください。公開URLは `https://kelilab.github.io/yarn-stock/` です。
