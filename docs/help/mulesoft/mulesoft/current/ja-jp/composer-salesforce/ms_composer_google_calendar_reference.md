---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: af00dd5f6fdc6440dc3019622041887bfb2913cd87885332245c9570e7d0d042
title: Google Calendar Connector リファレンス
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/composer-salesforce/ms_composer_google_calendar_reference.md
canonical_url: https://docs.mulesoft.com/jp/composer-salesforce/ms_composer_google_calendar_reference
source_site: docs.mulesoft.com
content_type: documentation
content_hash: e3307d83709d80b40b4733b219ce27534ae7e1618859dd290a6c4c9f51491223
description: MuleSoft Documentation Site
products:
  - Composer for Salesforce
latest: true
---
# Google Calendar Connector リファレンス

Google カレンダーは、個人およびチームの生産性向上に重点を置いたカレンダーおよびタスク計画アプリケーションです。Google カレンダーを使用すれば、個人は簡単にタスクやミーティングをスケジュールできます。また、使いやすいカレンダーインターフェースを使用してイベントを同僚と共有することもできます。

## [](#connections-接続)Connections (接続)

include:composer::\_partials/connection-definition.adoc\[\]

include:composer::\_partials/connection-name.adoc\[\]

Username (ユーザー名)

Google にログインするために使用する OAuth ユーザー名。

Password (パスワード)

Google にログインするために使用する OAuth パスワード。

## [](#アクション)アクション

include:composer::\_partials/action-definition.adoc\[\]

Create a new event

イベントを作成します。次の項目は必須です。

- Calendar ID (カレンダー ID)
- Start Time (開始時刻)
- End Time (終了時刻)

Update an event

イベントを更新します。次の項目は必須です。

- Calendar ID (カレンダー ID)
- Event ID (イベント ID)
- Start Time (開始時刻)
- End Time (終了時刻)

カスタム dateTime データピルを入力する場合、入力した時間で UTC +0 ("Zulu") タイムゾーンが使用されていることを確認します。 たとえば、太平洋標準時間 (UTC-7) の 2022 年 1 月 1 日午前 9 時は、​**「2022-01-01, 04:00pm」**​のように入力されます。

Google Calendar Connector による Google API から受信した情報の使用および他のアプリケーションへの転送には、 [「Google API サービスのユーザーデータに関するポリシー」](https://developers.google.com/terms/api-services-user-data-policy#additional_requirements_for_specific_api_scopes)​ (制限付き使用の要件を含む) が適用されます。

**Google カレンダー™ は Google LLC の商標です。**​

include:composer::\_partials/see-also.adoc\[\]