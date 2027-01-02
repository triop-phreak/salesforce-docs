---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 700ef27699b1f7534839be09f5090c03145033501bbba0c9a22b7caa94c81d12
title: Salesforce CDP Connector 1.0
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/salesforce-data-cloud-connector/1.0/index.md
canonical_url: https://docs.mulesoft.com/jp/salesforce-data-cloud-connector/1.0/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 10dc629530e1e79604f3a4080fd7fcbb54c53f3323ee6c727398c80f6f24a6ad
description: MuleSoft Documentation Site
products:
  - Salesforce Data Cloud Connector
release: "1.0"
latest: false
---
# Salesforce CDP Connector 1.0

Salesforce CDP 用 Anypoint Connector (Salesforce CDP Connector) では、データを Salesforce 以外のプロパティと Salesforce プロパティの両方から Salesforce CDP に同様に送信するためのパイプラインがユーザーに提供されます。

このコネクタは、設定する操作に応じて、Salesforce CDP Bulk API およびストリーミング API で動作します。API コールごとに HTTPS 接続経由の要求/応答パターンを使用します。必要なすべてのリクエストヘッダー、エラー処理、および HTTPS 接続設定は、コネクタに組み込まれています。 互換性と解決された問題に関する情報は、「Salesforce CDP Connector リリースノート」を参照してください。

## [](#始める前に)始める前に

このコネクタを使用するには、以下に精通している必要があります。

- Salesforce CDP API
- Anypoint Connector
- Mule Runtime Engine (Mule)
- Mule フローの要素とグローバル要素
- Anypoint Studio を使用した Mule アプリケーションの作成方法

アプリケーションを作成する前に、以下が必要です。

- [取り込み API のセットアップ](#set-up-the-ingestion-api)
- Salesforce CDP の対象リソースにアクセスするためのログイン情報
- Anypoint Platform
- Anypoint Studio バージョン 7.3.x 以降

## [](#set-up-the-ingestion-api)取り込み API のセットアップ

Salesforce CDP Connector を使用するには、まず取り込み API をセットアップする必要があります。詳細は、 [「MuleSoft と Data Cloud の接続」](https://developer.salesforce.com/docs/atlas.en-us.c360a_api.meta/c360a_api/c360a_api_mulesoft.htm?_ga=2.167255478.925669352.1676304856-540573202.1655924724)​を参照してください。

取り込み API をセットアップしたら、​[次のステップ](#next-step)​を参照してコネクタを設定します。

## [](#コネクタの一般的なユースケース)コネクタの一般的なユースケース

次に、Salesforce CDP Connector の一般的なユースケースを示します。

- 取り込み API Connector の upsert および delete オブジェクトエンドポイントを介してデータをストリーミングする
- CDP オブジェクトを照会する
- 一括ジョブの作成、ジョブデータのアップロード、ジョブの終了/中止、ジョブの状況の取得、ジョブの削除を行う

例については、​[「Salesforce CDP Connector の例」](https://docs.mulesoft.com/jp/salesforce-data-cloud-connector/1.0/salesforce-cdp-connector-examples)​のユースケースを参照してください。

## [](#接続種別)接続種別

Salesforce CDP 接続では、次の認証種別を使用します。

- OAuth JWT  
    JSON Web トークン (JWT) 要求を使用する OAuth 2.0 を使用してユーザー認証を行います。
- OAuth Username Password  
    ユーザーとパスワードを使用する OAuth 2.0 を使用して認証を行います。

認証種別の設定についての詳細は、​[「Anypoint Studio を使用した Salesforce CDP Connector の設定」](https://docs.mulesoft.com/jp/salesforce-data-cloud-connector/1.0/salesforce-cdp-connector-studio)​を参照してください。

## [](#next-step)次のステップ

前提条件を満たしたら、​[Anypoint Studio](https://docs.mulesoft.com/jp/salesforce-data-cloud-connector/1.0/salesforce-cdp-connector-studio)​ でアプリケーションを作成してコネクタを設定できます。

## [](#関連情報)関連情報

- [Salesforce CDP](https://help.salesforce.com/s/articleView?id=data.c360_a_customer360_lm.htm&type=5)
- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [Exchange を使用したコネクタ、テンプレート、およびサンプルの検出](https://docs.mulesoft.com/connectors/introduction/intro-use-exchange)
- [Salesforce CDP Connector リファレンス](https://docs.mulesoft.com/jp/salesforce-data-cloud-connector/1.0/salesforce-cdp-connector-reference)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)