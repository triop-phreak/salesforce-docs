---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: c11a86041a5ee08d0fb853224b313bc5c43984390e2537d15abb3554b70d0d99
title: Shopify Connector 1.1
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/shopify-connector/latest/index.md
canonical_url: https://docs.mulesoft.com/jp/shopify-connector/latest/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 1ec202a4a0e451dfa2da9562438c288e82b98b65222aa6d862adfa945f01eadf
description: MuleSoft Documentation Site
products:
  - Shopify Connector
release: "1.1"
latest: true
---
# Shopify Connector 1.1

Shopify 用 Anypoint Connector (Shopify Connector) により、Shopify プラットフォームにアクセスできます。このコネクタは、Shopify REST Admin API によって提供される操作を公開します。

互換性と修正された問題については、「Shopify Connector リリースノート」を参照してください。

## [](#始める前に)始める前に

このコネクタを使用するには、以下に精通している必要があります。

- Shopify Connector の API
- Anypoint Connector
- Mule Runtime Engine (Mule)
- Mule フローの要素とグローバル要素
- Anypoint Studio (Studio) を使用した Mule アプリケーションの作成

アプリケーションを作成する前に、以下が必要です。

- Shopify の対象リソースにアクセスするためのログイン情報
- Anypoint Platform
- Anypoint Studio バージョン 7.5.0 以降

## [](#コネクタの一般的なユースケース)コネクタの一般的なユースケース

Shopify Connector の一般的なユースケースのいくつかを次に挙げます。

- 新しい顧客が注文を実行したときに顧客の情報を同期する。
- 新しい注文がクライアントの Shopify ストアを通じて実行されたときに情報を保存する。
- Shopify で新しい商品が作成されたときに項目を管理する。

## [](#接続種別)接続種別

Shopify Connector では、次の認証方法を使用します。

- 基本認証  
    ユーザー名とパスワードを使用して認証を行います。
- OAuth2  
    ユーザーアカウントをホストするサービスにユーザー認証を委任します。

## [](#次のステップ)次のステップ

前提条件を満たしたら、Anypoint Studio でアプリケーションを作成してコネクタを設定できます。

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [Exchange を使用したコネクタ、テンプレート、およびサンプルの検出](https://docs.mulesoft.com/connectors/introduction/intro-use-exchange)
- [Shopify Connector リファレンス](https://docs.mulesoft.com/jp/shopify-connector/latest/shopify-connector-reference)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)