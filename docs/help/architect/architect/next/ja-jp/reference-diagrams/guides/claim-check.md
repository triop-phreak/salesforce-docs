---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: 195c70f0f2ff7692f25a548abe75c17eefb978eec427e16345e447f1e0bf8fce
title: 請求チェック
collection: architect
version: next
locale: ja-jp
portal_url: https://docs.salesforce.com/architect/next/ja-jp/reference-diagrams/guides/claim-check.md
canonical_url: https://staging.architect.salesforce.com/docs/architect/ja-jp/reference-diagrams/guide/claim-check.html
source_site: staging.architect.salesforce.com
content_type: documentation
content_hash: 55713ede622b7f15dae284a6d538747b48827f72dea3b96e9cec05b887b288a8
products:
  - 参照図
  - Architect Site Content Repo
---
# 請求チェック

<img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://architect.salesforce.com/ns-assets/reference-architectures/claim-check.webp" alt="請求チェック - レコードが変更されたときに公開されるイベントを表示します。イベントのメッセージ本文は別のデータ ストアに保存され、請求チェックが含まれるヘッダーは登録者に渡されます。登録者は、必要に応じて請求チェックを使用して情報を処理します。">

## 説明

次の図は、請求チェックパターンを示しています。このパターンでは、レコードが変更されたときにイベントバスにイベントを公開します。イベントのメッセージボディは別のデータストアに保存され、請求チェックが含まれるヘッダーは登録者に渡されます。その後、登録者は請求チェックを使用して、情報を処理する準備が整ったらメッセージ本文を取得します。

## ダウンロード可能なリンク

- [Lucid](https://lucid.app/lucidchart/editNewOrRegister/0699a470-11ca-4291-88d6-a6399142a1ca)
- [画像](https://architect.salesforce.com/ns-assets/reference-architectures/claim-check.webp)
