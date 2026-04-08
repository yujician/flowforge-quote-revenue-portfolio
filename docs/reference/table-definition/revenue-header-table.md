# テーブル定義

## テーブル論理名

売上ヘッダー

## テーブル物理名

revenue_records

## 目的・役割

案件単位の売上親情報を管理する。

## カラム定義

| No | 論理名 | 物理名 | データ型 | 桁数 | PK | FK | NOT NULL | 備考 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 売上ID | `id` | VARCHAR | 20 | ○ |  | ○ | 公開デモ用識別子 |
| 2 | 元見積ID | `source_quote_id` | VARCHAR | 20 |  | ○ |  | 見積由来の売上であれば保持 |
| 3 | 案件名 | `project_name` | VARCHAR | 255 |  |  | ○ | 一覧と詳細の主表示名 |
| 4 | 販売パートナー名 | `partner_name` | VARCHAR | 255 |  |  | ○ | 取引先名 |
| 5 | 販売パートナー担当者名 | `partner_contact_name` | VARCHAR | 100 |  |  |  | 窓口担当 |
| 6 | 依頼部門 | `request_department` | VARCHAR | 100 |  |  |  | 依頼元組織 |
| 7 | 案件担当者名 | `owner_name` | VARCHAR | 100 |  |  |  | 社内担当 |
| 8 | 管理番号 | `reference_number` | VARCHAR | 100 |  |  | ○ | 外部共有用の管理番号 |
| 9 | 売上日 | `sales_date` | DATE |  |  |  | ○ | 起票日 |
| 10 | 出荷日 | `shipping_date` | DATE |  |  |  |  | 出荷予定日または実績日 |
| 11 | 納品希望日 | `delivery_requested_date` | DATE |  |  |  |  | 先方希望日 |
| 12 | 納品状況 | `delivery_status` | ENUM |  |  |  | ○ | `undelivered` `partial` `delivered` |
| 13 | 請求状況 | `billing_status` | ENUM |  |  |  | ○ | `not_billed` `partial` `billed` |
| 14 | 取引区分 | `transaction_category` | ENUM |  |  |  | ○ | `credit` `cash` `return` `adjustment` |
| 15 | 受領サイン済み | `receiving_signature_complete` | BOOLEAN |  |  |  | ○ | 0=未登録、1=登録済み |
| 16 | 受領サイン日 | `receiving_signature_date` | DATE |  |  |  |  | サイン登録日 |
| 17 | メモ | `notes` | VARCHAR | 1000 |  |  |  | 補足情報 |
| 18 | 登録日時 | `created_at` | TIMESTAMP |  |  |  |  | デモではローカル保存時に管理可能 |
| 19 | 更新日時 | `updated_at` | TIMESTAMP |  |  |  |  | デモではローカル保存時に管理可能 |

## 元資料との差分

- 実案件の `client_id` `salesperson_id` `electronic_sign_url` などの識別子 / 添付情報は公開用に削除
- 名称を `案件` `販売パートナー` などの汎用語へ置換
- 削除制御は画面側ルールとして `delivery_status = undelivered` のみ許可
