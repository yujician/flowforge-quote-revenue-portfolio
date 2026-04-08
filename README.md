# FlowForge Business Studio — ポートフォリオ版

## 概要

実務で開発した**業務用受発注システム**の「見積管理」と「売上管理」を抽出・匿名化した、ブラウザ完結のデモアプリです。

実案件では Azure / Supabase バックエンド・認証・外部 API と連携していますが、本リポジトリでは接続情報をすべて除外し、ローカルストレージのみで一覧 / 詳細 / 編集 / 見積→売上変換の業務フローを確認できるようにしています。

## 背景 — バイブコーディングとドキュメント駆動の取り組み

本プロジェクトは **AI（Claude）との対話で実装を進めるバイブコーディング**を採用しています。
ただし AI に正しい業務仕様を伝えなければ的外れなコードが生成されるため、次の工夫を行いました。

| ドキュメント種別 | 用途 |
|---|---|
| `work-memo/` | 画面仕様・実装方針・ポリシーを自分で記述し、AI への文脈として渡す |
| `table-definition/` | テーブル定義（カラム名・型・ステータス値）を明示し、型ずれを防ぐ |
| `data-model/` | フロントエンド向けのデータ構造を整理し、API 連携との乖離を最小化 |
| `openapi/` | エンドポイント仕様を定義し、モックデータの形式を統一 |

これらを**作業前に自分で用意してから** AI に実装を依頼することで、業務ルール（削除制御・ステータス遷移・変換ロジック等）を正確に再現できました。

## 含めた機能

- **見積管理**: 一覧 / 詳細 / 作成・編集 / 明細編集 / 状況フィルタ
- **売上管理**: 一覧 / 詳細 / 作成・編集 / 明細編集 / 納品・請求状況管理
- **見積→売上変換**: 関連売上のない見積から売上を生成するシミュレーション
- **削除制御**: 未納品の売上のみ削除可（業務ルールをそのまま反映）
- **ダッシュボード**: 見積・売上の集計サマリ

## 匿名化方針

- 実在の会社名・担当者名・注文番号・環境変数・認証情報は含めていません
- ドメイン固有の名称は `FlowForge Business Studio` / `販売パートナー` / `案件名` / `依頼部門` などの汎用表現へ置換しています
- 電子サイン画像アップロード等、再現困難な機能は状態フラグへ簡略化しています
- データはすべてデモ用モックです

## 技術スタック

| カテゴリ | 採用技術 |
|---|---|
| UI フレームワーク | React 18 + TypeScript |
| ルーティング | React Router v6 |
| スタイリング | Tailwind CSS |
| ビルド | Vite |
| データ永続化 | localStorage（ポートフォリオ版のみ） |

## 起動

```bash
npm install
npm run dev
```

## ドキュメント構成

```
docs/reference/
├── work-memo/               # 画面仕様・実装方針（AI への文脈共有用に自作）
│   ├── 見積管理/
│   │   ├── 見積管理画面仕様.md
│   │   └── 見積管理画面_実装プラン.md
│   ├── 売上管理/
│   │   ├── 売上管理画面仕様.md
│   │   └── 売上管理画面_実装プラン.md
├── table-definition/        # テーブル定義（カラム・型・制約）
│   ├── revenue-header-table.md
│   └── revenue-line-items-table.md
├── data-model/              # フロントエンド向けデータ構造
│   ├── revenue-header.md
│   └── revenue-line-items.md
└── openapi/                 # エンドポイント仕様（モック形式統一用）
    ├── quotes.openapi.json
    ├── quote-line-items.openapi.json
    ├── revenue.openapi.json
    └── revenue-line-items.openapi.json
```

## 参考リンク

- [見積管理画面仕様](./docs/reference/work-memo/見積管理/見積管理画面仕様.md)
- [見積管理画面実装プラン](./docs/reference/work-memo/見積管理/見積管理画面_実装プラン.md)
- [売上管理画面仕様](./docs/reference/work-memo/売上管理/売上管理画面仕様.md)
- [売上管理画面実装プラン](./docs/reference/work-memo/売上管理/売上管理画面_実装プラン.md)
- [売上ヘッダーテーブル定義](./docs/reference/table-definition/revenue-header-table.md)
- [売上明細テーブル定義](./docs/reference/table-definition/revenue-line-items-table.md)
