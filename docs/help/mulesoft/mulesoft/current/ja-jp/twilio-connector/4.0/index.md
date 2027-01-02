---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 6cb6e528fe0f83f486c293058f5e5a9e328afbf2a471cbb3401e7cd9f140aedb
title: Twilio Connector 4.0 - Mule 4
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/twilio-connector/4.0/index.md
canonical_url: https://docs.mulesoft.com/jp/twilio-connector/4.0/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: b3014d6ee2c60cf4f5ff0f93ffd8104bcf1a8fb48fc9a7dea2248b9be7e57233
description: MuleSoft Documentation Site
products:
  - Twilio Connector
release: "4.0"
latest: false
---
# Twilio Connector 4.0 - Mule 4

サポートカテゴリ: [選択](https://www.mulesoft.com/legal/versioning-back-support-policy#anypoint-connectors)

Twilio は、ビジネス全体のモバイルデバイス、アプリケーション、サービス、システム間の堅牢な通信を実現し、従来の通信間のギャップを埋めるのに役立つクラウドベースのサービスです。

Twilio 用 Anypoint Connector (Twilio Connector) には Twilio REST API に対するインターフェースが用意されており、これを使用して Twilio とサードパーティ SaaS アプリケーション、CRM ソリューションなどの間の接続を確立できます。

互換性と解決された問題に関する情報は、「Twilio Connector リリースノート」を参照してください。

## [](#前提条件)前提条件

このコネクタを使用するには、以下に精通している必要があります。

- Twilio メッセージング API
- Anypoint Connector
- Mule Runtime Engine (Mule)
- Mule フローの要素とグローバル要素
- Anypoint Studio (Studio) を使用した Mule アプリケーションの作成

アプリケーションを作成する前に、以下が必要です。

- 有効な Twilio トライアルまたは有料アカウント
- Twilio の対象リソースにアクセスするためのログイン情報

## [](#create-twilio-account)新しい Twilio アカウントの作成

Twilio アカウントを新規作成するには、 [Try Twilio (Twilio を試す)](https://www.twilio.com/try-twilio)​ の Web サイトにアクセスし、手順に従ってください。

Twilio Connector 設定で使用するために \[Account SID (アカウント SID)\] と \[Auth Token (認証トークン)\] の値をコピーしておきます。Twilio の Web サイトから Anypoint Studio Connector 設定にこれらの値をコピーする際には、前後にある余計な文字やスペースも一緒にコピーしてしまわないように注意してください。余計な文字やスペースも一緒にコピーしてしまうと、Twilio SMS API に対する認証に失敗します。

## [](#次のステップ)次のステップ

前提条件を満たしたら、​[Anypoint Studio](https://docs.mulesoft.com/jp/twilio-connector/4.0/twilio-connector-studio)​ で独自のアプリケーションを作成してコネクタを設定できます。

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [Exchange を使用したコネクタ、テンプレート、およびサンプルの検出](https://docs.mulesoft.com/connectors/introduction/intro-use-exchange)
- [Twilio の REST API](https://www.twilio.com/docs/api/rest)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)