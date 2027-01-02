---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: fbb6ff11fd0ef59d67dbe3cde85ae89b524494a90b274af3d0b6da1741db86d6
title: Gmail Connector リファレンス
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/composer-salesforce/ms_composer_gmail_reference.md
canonical_url: https://docs.mulesoft.com/jp/composer-salesforce/ms_composer_gmail_reference
source_site: docs.mulesoft.com
content_type: documentation
content_hash: bda066a520664cec413eb7c7e7953b5b26af7b9f8daf9599374c8417e6454f55
description: MuleSoft Documentation Site
products:
  - Composer for Salesforce
latest: true
---
# Gmail Connector リファレンス

Gmail は、多くのコミュニケーションの目的に対応する最も一般的なメールサービスです。このコネクタでは、ユーザーの受信箱を他のシステム (Google スプレッドシート、Salesforce、Slack など) に接続することで生産性を向上させることができます。

## [](#始める前に)始める前に

Gmail Connector では、Google の制限されたデータにアクセスするために、サードパーティアプリケーションのアクセス権が必要です。コネクタを使用する前に、Google ワークスペース管理者は、 [設定されたアプリケーションのリストに次のいずれかのクライアント ID を追加](https://support.google.com/a/answer/7281227#trustorlimit&zippy=%2Cmanage-access-to-apps-trusted-limited-or-blocked)​して、コンポーザーとの OAuth 接続を作成する必要があります。

- 米国の本番環境: `14294369739-rn5ftpjat2mnofvp3gevkvmik0roioe7.apps.googleusercontent.com`
- 欧州の本番環境: `14294369739-028kk1tl316tgo3a59rtpl6qq6u22d25.apps.googleusercontent.com`

## [](#connections-接続)Connections (接続)

include:composer::\_partials/connection-definition.adoc\[\]

include:composer::\_partials/connection-name.adoc\[\]

Username (ユーザー名)

Google にログインするために使用する OAuth ユーザー名。

Password (パスワード)

Google にログインするために使用する OAuth パスワード。

## [](#トリガー)トリガー

include:composer::\_partials/trigger-definition.adoc\[\]

On New Email (新規メール)

[検索条件](https://developers.google.com/gmail/api/guides/labels)​を指定しない場合、このトリガーはすべてのメールで起動されます (受信、送信済み、ドラフト)。検索条件を指定する場合は、次の項目が必要です。

- Filter Criteria (検索条件)
    
    たとえば、​`in:inbox`​ を指定することで、トリガーを受信ボックスの新規メッセージに限定できます。

### [](#polling-frequency-ポーリング頻度)Polling Frequency (ポーリング頻度)

include:composer::\_partials/polling-frequency.adoc\[\]

## [](#アクション)アクション

include:composer::\_partials/action-definition.adoc\[\]

Send email

メールを送信します。次の項目は必須です。

- To (宛先)
- Subject (件名)
- Body (本文)

添付ファイル付きのメールを送信する場合は、次の追加項目が必要です。

- Attachment content (添付ファイルのコンテンツ)
- Attachment name (添付ファイル名)

Get Attachments (添付ファイルを取得)

メールからすべての添付ファイルを取得します。クリップアイコンを使用してメールに添付されているすべての画像は添付ファイルであるとみなされますが、メールの本文にドラッグした画像は、添付ファイルではなく埋め込み画像であるとみなされます。次の項目は必須です。

- Message Id (メッセージ ID)

Google Gmail Connector による Google API から受信した情報の使用および他のアプリケーションへの転送には、 [「Google API サービスのユーザーデータに関するポリシー」](https://developers.google.com/terms/api-services-user-data-policy#additional_requirements_for_specific_api_scopes)​ (制限付き使用の要件を含む) が適用されます。

**Gmail™ は Google LLC の商標です。**

include:composer::\_partials/see-also.adoc\[\]