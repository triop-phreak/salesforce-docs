---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 2e21c1c3f8a4a391547480183c91073499d4361352a40ca68b61c42b89d41b6c
title: Amazon SNS 4.5 の追加設定情報
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/amazon-sns-connector/4.5/amazon-sns-connector-config-topics.md
canonical_url: https://docs.mulesoft.com/jp/amazon-sns-connector/4.5/amazon-sns-connector-config-topics
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 71bb064e2f30a801bc67e87513c7e82288df5cc6702feeb49fdbd3afcda41e80
description: MuleSoft Documentation Site
products:
  - Amazon SNS Connector
release: "4.5"
latest: false
---
# Amazon SNS 4.5 の追加設定情報

## [](#iam-ユーザー権限)IAM ユーザー権限

AWS Identity and Access Management (IAM) ユーザーに Amazon SNS Connector を使用するには、そのユーザーが次の条件を満たしている必要があります。

- Amazon Security Token Service ​`AssumeRole`​ アクションを実行する権限を持つ特定のロールの信頼済みエンティティである。
- すべての SNS Connector の読み取り操作を実行するには、少なくとも ​`AmazonSNSReadOnlyAccess`​ ポリシーを用意する。
- すべての SNS Connector 操作を実行するには、​`AmazonSNSFullAccess`​ ポリシーを用意する。

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)