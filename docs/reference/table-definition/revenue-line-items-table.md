# テーブル定義

## テーブル論理名

売上明細

## テーブル物理名

revenue_line_items

## 目的・役割

売上の明細行を管理する。

## カラム定義

| No | 論理名 | 物理名 | データ型 | 桁数 | PK | FK | NOT NULL | 備考 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 売上明細ID | `id` | VARCHAR | 30 | ○ |  | ○ | 公開デモ用識別子 |
| 2 | 売上ID | `revenue_id` | VARCHAR | 20 |  | ○ | ○ | `revenue_records.id` を参照 |
| 3 | 行番号 | `line_no` | INT |  |  |  |  | 表示順に利用可能 |
| 4 | 元見積明細ID | `source_quote_line_item_id` | VARCHAR | 30 |  | ○ |  | 見積由来の行であれば保持 |
| 5 | 品番 | `code` | VARCHAR | 50 |  |  | ○ | 明細表示用コード |
| 6 | 品名 | `name` | VARCHAR | 255 |  |  | ○ | 商品名 |
| 7 | 数量 | `quantity` | DECIMAL | 18,3 |  |  | ○ | 売上数量 |
| 8 | 単価 | `unit_price` | DECIMAL | 19,4 |  |  | ○ | 単価 |
| 9 | 金額 | `amount` | DECIMAL | 19,4 |  |  | ○ | 数量 × 単価 |
| 10 | 納期 | `delivery_date` | DATE |  |  |  |  | 明細単位の納期 |
| 11 | 直送フラグ | `is_direct_shipment` | BOOLEAN |  |  |  | ○ | 0=通常、1=直送 |

## 元資料との差分

- 実案件の型番、重量、分類、請求IDなどの細かい属性は公開用に削除
- 画面表示に必要な最小列へ整理
