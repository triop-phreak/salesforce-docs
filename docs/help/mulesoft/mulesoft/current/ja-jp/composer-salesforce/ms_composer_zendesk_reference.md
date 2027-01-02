---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: a7ecebe70eed9e98bdbf6c53d435498932c38add713018bb95c39138e17e2e21
title: Zendesk Connector リファレンス
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/composer-salesforce/ms_composer_zendesk_reference.md
canonical_url: https://docs.mulesoft.com/jp/composer-salesforce/ms_composer_zendesk_reference
source_site: docs.mulesoft.com
content_type: documentation
content_hash: c59d86f8a6b826b212604aed89315fa9d8599dd9b40bff96749a4bed10ac6b72
description: MuleSoft Documentation Site
products:
  - Composer for Salesforce
latest: true
---
# Zendesk Connector リファレンス

Zendesk は、カスタマーサービス用のツールを提供するヘルプデスク管理ソリューションです。

## [](#connections-接続)Connections (接続)

include:composer::\_partials/connection-definition.adoc\[\]

include:composer::\_partials/connection-name.adoc\[\]

Connection Display Name (接続表示名)

Zendesk にログインするために使用する接続表示名。

ベース URI

Zendesk にログインするために使用するベース URI。

## [](#トリガー)トリガー

include:composer::\_partials/trigger-definition.adoc\[\]

New/updated ticket

新規または更新済みチケットをチェックします。

New/updated organization

Zendesk で新しい組織が作成されるか既存の組織が更新されたときに起動します。

New/updated user

Zendesk で新しいユーザーが作成されるか既存のユーザーが更新されたときに起動します。

## [](#アクション)アクション

include:composer::\_partials/action-definition.adoc\[\]

Create a ticket

新しいチケットを作成します。次の項目の値を指定します。

- **Subject (件名)**​
- **Comment (コメント)**

Update a ticket

既存のチケットを更新します。次の項目の値を指定します。

- **Ticket ID (チケット ID)**​
- **Description (説明)**

Search tickets

指定された条件に基づいてチケットを検索します。

Create or update an organization

新しい組織を作成するか、既存の組織を更新します。

Create or update a user

新しいユーザーを作成するか、既存のユーザーを更新します。次の項目の値を指定します。

- **ID type (ID 種別)**​
- **Name (名前)**

Search organizations

指定された条件に基づいて組織を検索し、これらの条件に一致する組織のリストを返します。

Get Organization by ID

指定された ID 検索条件に基づいて組織を返します。

Search users

指定された条件に基づいてユーザーを検索し、これらの条件に一致するユーザーのリストを返します。

include:composer::\_partials/see-also.adoc\[\]