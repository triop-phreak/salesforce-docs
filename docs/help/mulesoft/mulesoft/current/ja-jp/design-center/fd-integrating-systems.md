---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: a52671486777c67ece8efc2c79f3c7e395fcb22323362ef307f670f2cdd299f1
title: "Mule アプリケーションへのシステムの統合:page-support-status: eolScheduled"
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/design-center/fd-integrating-systems.md
canonical_url: https://docs.mulesoft.com/jp/design-center/fd-integrating-systems
source_site: docs.mulesoft.com
content_type: documentation
content_hash: b53b9ab153c7b9dce8b592e81978bf708e68247a5ac1d841dbf50a3c55236585
description: MuleSoft Documentation Site
products:
  - Design Center
latest: true
---
# Mule アプリケーションへのシステムの統合:page-support-status: eolScheduled

Mule アプリケーションを作成する目的は、自動化されたワークフロー内でさまざまなシステムを統合し、結果を達成することです。たとえば、Flow Designer テンプレート「Slack message to Twilio (Twilio への Slack メッセージ)」は、Slack と Twilio の両方を統合し、特定の Slack チャネルに新しいメッセージがある場合にテキストメッセージを送信します。

Flow Designer では、多種多様なシステムの統合と、各システム内での複数の操作がサポートされています。たとえば、Slack Connector では次の操作がサポートされます。

- On New Message
- Channels - Info
- Channels - INvite
- Channels - List
- Channels - Rename
- Channels - Set Purpose
- Channels - Set Topic
- Chat - Post Message
- Chat - Update Message
- Dialog - Open
- File - Upload
- Groups - Info
- Groups - List
- Groups - Rename
- Groups - Set Purpose
- Groups - Set Topic
- IM - List
- IM - Open
- Unauthorize
- User - Info
- User - List

一部のコネクタでは 100 を超える操作がサポートされています。つまり、Flow Designer で作成した Mule アプリケーションを使用して自動化できるタスクの数はほぼ無制限です。

Mule アプリケーションでコネクタを使用する場合にコネクタに提供する必要がある情報の種類を理解するために必要な情報を含め、コネクタとその操作に関するドキュメントは、​[「コネクタとモジュール (Mule 4) について」](https://docs.mulesoft.com/connectors/)​を参照してください。

コネクタに関するドキュメントは、Flow Designer と Anypoint Studio の両方のユーザー向けに記述されています。Studio でのコネクタの使用に関する情報は無視してください。また、XML を使用する例についても無視して構いません。XML を形式として使用するカスタムデータ型を定義していない限り、Flow Designer を使用しているときに、XML 形式で記述する必要はありません。