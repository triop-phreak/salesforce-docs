---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 3b9c7d09e7c79cf66a9e14e211422267c955ad0c793b9685da09fa55f1ec8877
title: Marketo Connector リファレンス
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/composer-salesforce/ms_composer_marketo_reference.md
canonical_url: https://docs.mulesoft.com/jp/composer-salesforce/ms_composer_marketo_reference
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 9fc5b01cb59bd1124c27182b9cdfce31573294322a53a11814b3ba45f9495240
description: MuleSoft Documentation Site
products:
  - Composer for Salesforce
latest: true
---
# Marketo Connector リファレンス

Marketo は、マーケティング担当者、役員、営業担当がリードを獲得、育成、理解するのに役立つマーケティングオートメーションソフトウェアです。Marketo は、マーケティングオートメーション、メールマーケティング、リード管理、収益属性をユーザーに提供します。

## [](#接続)接続

include:composer::\_partials/connection-definition.adoc\[\]

include:composer::\_partials/connection-name.adoc\[\]

Token URL (トークン URL)

Marketo のアクセストークンを提供するエンドポイントの URL。

Client ID (クライアント ID)

Marketo にログインするために使用する OAuth クライアント ID。

Client Secret (クライアントシークレット)

Marketo にログインするために使用する OAuth クライアントシークレット。

REST API Endpoint (REST API エンドポイント)

Marketo インスタンスのベース URL。

## [](#トリガー)トリガー

include:composer::\_partials/trigger-definition.adoc\[\]

New Lead (新規リード)

指定された日時以降の新しいリードの活動のリストを返します。

### [](#polling-frequency-ポーリング頻度)Polling Frequency (ポーリング頻度)

include:composer::\_partials/polling-frequency.adoc\[\]

## [](#アクション)アクション

include:composer::\_partials/action-definition.adoc\[\]

Create Lead

対象者に対するリードを作成します。​**\[Push Lead to Market to Request (マーケティング対象のリードのプッシュ要求)\]**​ の値を指定します。

Update Lead

対象者に対するリードを更新します。​**\[Push Lead to Market to Request (マーケティング対象のリードのプッシュ要求)\]**​ の値を指定します。

Get/Find Lead

Marketo ID を介して 1 つのリードレコードを取得します。

Add Lead to List

個人レコードを対象の静的リストに追加します。

Update Lead Program Status

対象プログラムでリードのプログラムメンバーの状況を変更します。​**\[Change Lead Program Status Request (リードプログラムの状況の変更要求)\]**​ の値を指定します。

Create Custom Object

対象者のカスタムオブジェクトレコードを作成します。​**\[Sync Custom Object Request (カスタムオブジェクトの同期要求)\]**​ の値を指定します。

Update Custom Object

対象者のカスタムオブジェクトレコードを更新します。​**\[Sync Custom Object Request (カスタムオブジェクトの同期要求)\]**​ の値を指定します。

include:composer::\_partials/see-also.adoc\[\]