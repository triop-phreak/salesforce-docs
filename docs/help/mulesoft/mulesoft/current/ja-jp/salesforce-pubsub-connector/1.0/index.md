---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: fa89525ed2cc5e00ec98aaa1639f02c849a33a9a1033d813f76cb852f66ba411
title: Salesforce Pub/Sub Connector
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/salesforce-pubsub-connector/1.0/index.md
canonical_url: https://docs.mulesoft.com/jp/salesforce-pubsub-connector/1.0/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: d3b1ca601155efc5bc07c64d161818a3d86e9eaf5f24814bfcb870303a0a5359
description: MuleSoft Documentation Site
products:
  - Salesforce Pub/Sub Connector
release: "1.0"
latest: true
---
# Salesforce Pub/Sub Connector

Salesforce Pub/Sub 用 Anypoint Connector (Salesforce Pub/Sub Connector) を使用すると、プラットフォームイベント (リアルタイムイベントモニタリングイベントや変更データキャプチャイベントなど) のパブリッシュおよびサブスクライブを行う 1 つのインターフェースを提供する Pub/Sub API に接続できます。このコネクタは、Anypoint Connector for Salesforce (Salesforce Connector) を補完し、Salesforce のエコシステムとのインターフェースを提供します。Salesforce Pub/Sub API を使用すると、1 つの API でイベントのパブリッシュとサブスクライブ、スキーマとトピック情報のリクエストが可能になります。

互換性と解決された問題に関する情報は、「Salesforce Pub/Sub Connector リリースノート」を参照してください。

## [](#始める前に)始める前に

このコネクタを使用するには、以下に精通している必要があります。

- Salesforce Pub/Sub Connector の API
- Anypoint Connector
- Mule Runtime Engine (Mule)
- Mule フローの要素とグローバル要素
- Anypoint Studio を使用した Mule アプリケーションの作成方法

アプリケーションを作成する前に、以下が必要です。

- Salesforce Pub/Sub の対象リソースにアクセスするためのログイン情報
- Anypoint Platform
- Anypoint Studio バージョン 7.3.5 以降

## [](#コネクタの一般的なユースケース)コネクタの一般的なユースケース

次に、Salesforce Pub/Sub Connector の一般的なユースケースを示します。

- イベントモニタリングのリアルタイムイベントをサブスクライブする
- 標準または大規模プラットフォームイベント (​`AppointmentSchedulingEvent`​ など) をサブスクライブする
- 勤務時間後に Salesforce にログインしたときにプラットフォームイベント (大規模プラットフォームイベントのみ) を Salesforce にパブリッシュして、ユーザーのプロファイルを制限する
- 変更データキャプチャイベントをサブスクライブして、外部在庫システムの注文データを同期する

これらのユースケースの例については、​[「Salesforce Pub/Sub Connector の例」](https://docs.mulesoft.com/jp/salesforce-pubsub-connector/1.0/salesforce-pubsub-connector-examples)​を参照してください。

## [](#接続種別)接続種別

Salesforce Pub/Sub 接続では、次の認証種別を使用します。

- 基本認証  
    ユーザー名とパスワードを使用して認証を行います。
- OAuth v2.0  
    ユーザーアカウントをホストするサービスにユーザー認証を委任します。
- OAuth JWT  
    JSON Web トークン (JWT) 要求を使用する OAuth 2.0 を使用してユーザー認証を行います。
- OAuth Username Password  
    ユーザーとパスワードを使用する OAuth 2.0 を使用して認証を行います。
- OAuth SAML  
    署名付き SAML 2.0 アサーションを使用する OAuth 2.0 を使用してアクセストークンを要求します。

認証種別の設定についての詳細は、​[「コネクタのグローバル要素の設定」](https://docs.mulesoft.com/jp/salesforce-pubsub-connector/1.0/salesforce-pubsub-connector-studio#configure-global-element)​を参照してください。

## [](#次のステップ)次のステップ

前提条件を満たしたら、​[Anypoint Studio](https://docs.mulesoft.com/jp/salesforce-pubsub-connector/1.0/salesforce-pubsub-connector-studio)​ でアプリケーションを作成してコネクタを設定できます。

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [Exchange を使用したコネクタ、テンプレート、およびサンプルの検出](https://docs.mulesoft.com/connectors/introduction/intro-use-exchange)
- [Salesforce Pub/Sub Connector リファレンス](https://docs.mulesoft.com/jp/salesforce-pubsub-connector/1.0/salesforce-pubsub-connector-reference)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)