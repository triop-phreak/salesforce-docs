---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: ebf1b9c3f38b2eac45e12b9e002cf57cbe036a35f260d0a9b2f18ab382a87eb0
title: Gmail Connector 1.1
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/gmail-connector/latest/index.md
canonical_url: https://docs.mulesoft.com/jp/gmail-connector/latest/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 40a590985187073aa729a3cc5d8962906e90bc9324b3500489985b39fdeca031
description: MuleSoft Documentation Site
products:
  - Gmail Connector
release: "1.1"
latest: true
---
# Gmail Connector 1.1

Gmail 用 Anypoint Connector (Gmail Connector) を使用すると、メールの送受信や受信したメールへの対応など、Gmail アカウントの管理を行うことができます。

互換性と修正された問題については、「Gmail Connector リリースノート」を参照してください。

## [](#始める前に)始める前に

このコネクタを使用するには、以下に精通している必要があります。

- Gmail Connector の API
- Anypoint Connector
- Mule Runtime Engine (Mule)
- Mule フローの要素とグローバル要素
- Anypoint Studio を使用した Mule アプリケーションの作成方法

アプリケーションを作成する前に、以下が必要です。

- Gmail の対象リソースにアクセスするためのログイン情報
- Anypoint Platform
- Anypoint Studio バージョン 7.0 以降

## [](#コネクタの一般的なユースケース)コネクタの一般的なユースケース

このコネクタのいくつかの使用例を次に挙げます。

- 新規購入についてお客様に感謝の意を伝えるためにメールを送信する。
- イベントに関連するすべてのメールを整理する。
- ID を確認するためにメールを通じて添付ファイルを受信する。

## [](#接続種別)接続種別

Gmail 接続では Oauth2c 認証種別を使用し、この認証種別では保護されたデータにアクセスするために認証サーバーによって提供されたアクセストークンが使用されます。

認証種別の設定についての詳細は、​[「Anypoint Studio を使用した Gmail Connector の設定」](https://docs.mulesoft.com/jp/gmail-connector/latest/gmail-connector-studio)​を参照してください。

## [](#次のステップ)次のステップ

前提条件を満たしたら、​[Anypoint Studio](https://docs.mulesoft.com/jp/gmail-connector/latest/gmail-connector-studio)​ でアプリケーションを作成してコネクタを設定できます。

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [Exchange を使用したコネクタ、テンプレート、およびサンプルの検出](https://docs.mulesoft.com/connectors/introduction/intro-use-exchange)
- [Gmail Connector リファレンス](https://docs.mulesoft.com/jp/gmail-connector/latest/gmail-connector-reference)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)