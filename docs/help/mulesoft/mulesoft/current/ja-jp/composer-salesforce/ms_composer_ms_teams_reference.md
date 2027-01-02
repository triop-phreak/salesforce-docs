---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: b64c6e3504a5a85927cb165b1c75cb787bd1f7445724ca9ad97fd9bb62a83767
title: Microsoft Teams Connector リファレンス
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/composer-salesforce/ms_composer_ms_teams_reference.md
canonical_url: https://docs.mulesoft.com/jp/composer-salesforce/ms_composer_ms_teams_reference
source_site: docs.mulesoft.com
content_type: documentation
content_hash: a872f15c615f0e064bace25d9f6034883c8703b60c08d1f1ed519157c7315069
description: MuleSoft Documentation Site
products:
  - Composer for Salesforce
latest: true
---
# Microsoft Teams Connector リファレンス

Microsoft Teams は、メッセージを組織内で送信したり、直接的な組織外の顧客に送信したりするために使用する SaaS エンタープライズ通信システムです。

MuleSoft Composer を使用して Microsoft Teams メッセージを送信するには、アクティブな Microsoft 365 Business ライセンス、Enterprise ライセンス、または Education ライセンスが必要です。

## [](#接続)接続

include:composer::\_partials/connection-definition.adoc\[\]

include:composer::\_partials/connection-name.adoc\[\]

Username (ユーザー名)

Microsoft 365 にログインするために使用するユーザー名。

Password (パスワード)

Microsoft 365 にログインするために使用するパスワード。

## [](#アクション)アクション

include:composer::\_partials/action-definition.adoc\[\]

Send message to channel (チャネルへのメッセージの送信)

特定の Microsoft Teams チャネルのメンバーであるすべてのユーザーにメッセージを送信します。次の項目は必須です。

- Team ID (チーム ID)
- Channel ID (チャネル ID)
- Message (メッセージ)

include:composer::\_partials/see-also.adoc\[\]