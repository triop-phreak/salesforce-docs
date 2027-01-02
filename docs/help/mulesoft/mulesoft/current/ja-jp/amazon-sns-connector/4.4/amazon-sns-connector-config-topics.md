---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 32018e0ddc6b6fada0c9eef2ef43ead49daffee92fae4dbfa1fdbef9eda2ea9a
title: Amazon SNS の追加設定情報
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/amazon-sns-connector/4.4/amazon-sns-connector-config-topics.md
canonical_url: https://docs.mulesoft.com/jp/amazon-sns-connector/4.4/amazon-sns-connector-config-topics
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 524f01186acf1201a2a75dff6d78aaa137a41968ed8f3279e535e5c1ffacbe5f
description: MuleSoft Documentation Site
products:
  - Amazon SNS Connector
release: "4.4"
latest: false
---
# Amazon SNS の追加設定情報

## [](#iam-ユーザー権限)IAM ユーザー権限

AWS Identity and Access Management (IAM) ユーザーに Amazon SNS Connector を使用するには、そのユーザーが次の条件を満たしている必要があります。

- Amazon Security Token Service ​`AssumeRole`​ アクションを実行する権限を持つ特定のロールの信頼済みエンティティである。
- すべての SNS Connector の読み取り操作を実行するには、少なくとも ​`AmazonSNSReadOnlyAccess`​ ポリシーを用意する。
- すべての SNS Connector 操作を実行するには、​`AmazonSNSFullAccess`​ ポリシーを用意する。

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)