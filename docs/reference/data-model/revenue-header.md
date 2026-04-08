# Revenue Header Data Model

## 論理名

売上ヘッダー

## 目的

案件単位の売上親情報を保持する。

## 主要カラム

| 論理名 | 物理名 | 型 | 説明 |
| --- | --- | --- | --- |
| 売上ID | `id` | string | 公開デモ用の識別子 |
| 元見積ID | `sourceQuoteId` | string? | 見積由来の売上であれば保持 |
| 案件名 | `projectName` | string | 表示単位の案件名 |
| 販売パートナー | `partnerName` | string | 取引先名称 |
| 窓口担当 | `partnerContactName` | string | 取引先窓口 |
| 依頼部門 | `requestDepartment` | string | 依頼元の組織 |
| 案件担当 | `ownerName` | string | 社内担当 |
| 管理番号 | `referenceNumber` | string | 外部共有用番号 |
| 売上日 | `salesDate` | date string | 起票日 |
| 出荷日 | `shippingDate` | date string | 出荷予定日または実績日 |
| 納品希望日 | `deliveryRequestedDate` | date string | 配送先希望日 |
| 納品状況 | `deliveryStatus` | enum | 未納品 / 一部納品 / 納品済み |
| 請求状況 | `billingStatus` | enum | 未請求 / 一部請求 / 請求済み |
| 取引区分 | `transactionCategory` | enum | 掛取引 / 現金 / 返品 / 調整 |
| 受領サイン済み | `receivingSignatureComplete` | boolean | 受領確認状態 |
| 受領サイン日 | `receivingSignatureDate` | date string? | サイン登録日 |
| メモ | `notes` | string | 補足情報 |
