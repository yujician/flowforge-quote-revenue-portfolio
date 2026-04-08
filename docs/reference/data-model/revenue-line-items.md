# Revenue Line Items Data Model

## 論理名

売上明細

## 目的

売上の明細行を保持する。

## 主要カラム

| 論理名 | 物理名 | 型 | 説明 |
| --- | --- | --- | --- |
| 明細ID | `id` | string | 明細識別子 |
| 品番 | `code` | string | ポートフォリオ用の品番 |
| 品名 | `name` | string | 表示名 |
| 数量 | `quantity` | number | 売上数量 |
| 単価 | `unitPrice` | number | 単価 |
| 金額 | `amount` | number | 数量 × 単価 |
| 納期 | `deliveryDate` | date string | 明細単位の納期 |
| 直送 | `isDirectShipment` | boolean | 直送フラグ |

## 補足

- 実案件の細かい商品属性は公開用に削除
- 一覧 / 詳細 / 編集に必要な最小項目へ絞る
