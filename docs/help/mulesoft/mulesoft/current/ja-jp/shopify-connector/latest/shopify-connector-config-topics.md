---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: f49554c293c3b7e2f741813a866c9c0eeef7a9fe6a727693009f8e5ff62bdb6d
title: Shopify Connector - 追加設定情報
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/shopify-connector/latest/shopify-connector-config-topics.md
canonical_url: https://docs.mulesoft.com/jp/shopify-connector/latest/shopify-connector-config-topics
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 3b3f15d0d31d39134863e63da91b3f2383070f68b73db42e359f551018235650
description: MuleSoft Documentation Site
products:
  - Shopify Connector
release: "1.1"
latest: true
---
# Shopify Connector - 追加設定情報

Shopify Connector の基本設定を完了したら、追加の設定タスクを実行できます。

## [](#shopify-のメタフィールド値を設定する)Shopify のメタフィールド値を設定する

Shopify Connector を使用して Shopify のメタフィールド値を設定するには、操作にカスタムクエリパラメーターを追加します。Shopify Connector では新しいメタフィールドの作成はサポートされませんが、サポートする定義済みの操作を使用して既存のメタフィールドを変更することはできます。

たとえば、Shopify メタフィールド値を取得して更新するには ​**Product Update**​ 操作を使用します。

1. **Product Update**​ 操作の設定の ​**\[Advanced (詳細)\]**​ タブの ​**\[Query Parameters (クエリパラメーター)\]**​ 項目で、​`[Edit inline (インライン編集)]`​ を選択します。
2. **\[Key (キー)\]**​ 項目と、​**\[Value (値)\]**​ 項目の [\[API details (API の詳細)](https://shopify.dev/docs/api/admin-rest/2024-10/resources/order#put-orders-order-id)\]​ でメタフィールドを追加します。

![Shopify のメタフィールド値を取得して更新するための設定が入力されているグローバル要素プロパティウィンドウ](/mulesoft/current/ja-jp/shopify-connector/latest/_images/get-update.png)

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)