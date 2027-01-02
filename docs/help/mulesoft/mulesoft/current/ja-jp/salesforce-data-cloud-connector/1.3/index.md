---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 65545d71fccd5191455c7a65e97ff6cae8cb00ff87cdbc2a60b2aaad81435c9f
title: Salesforce Data Cloud Connector 1.3
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/salesforce-data-cloud-connector/1.3/index.md
canonical_url: https://docs.mulesoft.com/jp/salesforce-data-cloud-connector/1.3/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 0f1fc2594cde21a643b5b9551500507a8505ab674714e33539636ecc9f91c08a
description: MuleSoft Documentation Site
products:
  - Salesforce Data Cloud Connector
release: "1.3"
latest: true
---
# Salesforce Data Cloud Connector 1.3

Salesforce Data Cloud 用 Anypoint Connector (Salesforce Data Cloud Connector) を使用すると、Salesforce Data Cloud API エンドポイントと簡単に統合できます。サードパーティからのデータ取得の自由化、Data Cloud データレークへのクエリ、顧客プロファイル情報や計算済みインサイトの検索とクエリ、データアクションイベントのコンシュームによって、Data Cloud インスタンスで顧客の全体像を強化することができます。

API コールごとに HTTPS 接続経由の要求/応答パターンを使用します。必要なすべてのリクエストヘッダー、エラー処理、および HTTPS 接続設定は、コネクタに組み込まれています。

互換性と解決された問題に関する情報は、「Salesforce Data Cloud Connector リリースノート」を参照してください。

## [](#始める前に)始める前に

このコネクタを使用するには、以下に精通している必要があります。

- [Salesforce Data Cloud 取り込み API](https://developer.salesforce.com/docs/atlas.en-us.c360a_api.meta/c360a_api/c360a_api_get_started.htm)
- [Anypoint Connector](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [Mule Runtime Engine](https://docs.mulesoft.com/mule-runtime/latest/)​ (Mule)
- Mule フローの​[要素とグローバル要素](https://docs.mulesoft.com/mule-runtime/latest/global-elements)
- [Anypoint Studio を使用した Mule アプリケーションの作成方法](https://docs.mulesoft.com/mule-runtime/latest/mule-app-dev)

アプリケーションを作成する前に、以下が必要です。

- [取り込み API のセットアップ](#set-up-the-ingestion-api)
- Salesforce Data Cloud の対象リソースにアクセスするためのログイン情報
- Anypoint Platform
- Anypoint Studio バージョン 7.11.x 以降

## [](#set-up-the-ingestion-api)取り込み API のセットアップ

Salesforce Data Cloud Connector を使用するには、まず取り込み API をセットアップする必要があります。詳細は、 [「MuleSoft と Data Cloud の接続」](https://developer.salesforce.com/docs/atlas.en-us.c360a_api.meta/c360a_api/c360a_api_mulesoft.htm?_ga=2.167255478.925669352.1676304856-540573202.1655924724)​を参照してください。

取り込み API をセットアップしたら、​[次のステップ](#next-step)​を参照してコネクタを設定します。

## [](#コネクタの一般的なユースケース)コネクタの一般的なユースケース

次に、Salesforce Data Cloud Connector の一般的なユースケースを示します。

- Ingestion API Connector の insert および delete オブジェクトエンドポイントを介してデータをストリーミングする
- Ingestion API Connector の一括取り込みインタラクションパターンの一環として、一括ジョブの作成、ジョブデータのアップロード、ジョブの終了/中止、ジョブの状況の取得、すべての一括ジョブの取得、ジョブの削除を行う
- Data Cloud オブジェクトを照会する
- データモデルオブジェクト、レークオブジェクト、統合オブジェクト、リンクオブジェクトにわたって Salesforce Data Cloud データレークを照会する
- 選択したディメンション、選択した基準、省略可能な検索条件を使用して計算済みインサイトを照会する
- 顧客プロファイル情報を参照、検索する
- Data Cloud のデータアクションのデータアクション対象として Web フックを作成する

例については、​[「Salesforce Data Cloud Connector の例」](https://docs.mulesoft.com/jp/salesforce-data-cloud-connector/1.3/salesforce-data-cloud-connector-examples)​のユースケースを参照してください。

## [](#接続種別)接続種別

Salesforce Data Cloud 接続では、次の認証種別を使用します。

- OAuth Client Credentials (OAuth クライアントログイン情報)
    
    トークンエンドポイントを使用する OAuth 2.0 を使用して認証を行います。
- OAuth JWT
    
    JSON Web トークン (JWT) 要求を使用する OAuth 2.0 を使用して認証を行います。
- OAuth Username Password
    
    ユーザー名とパスワードを使用する OAuth 2.0 を使用して認証を行います。

認証種別の設定についての詳細は、​[「Anypoint Studio を使用した Salesforce Data Cloud Connector の設定」](https://docs.mulesoft.com/jp/salesforce-data-cloud-connector/1.3/salesforce-data-cloud-connector-studio)​を参照してください。

## [](#next-step)次のステップ

前提条件を満たしたら、​[Anypoint Studio](https://docs.mulesoft.com/jp/salesforce-data-cloud-connector/1.3/salesforce-data-cloud-connector-studio)​ でアプリケーションを作成してコネクタを設定できます。

## [](#関連情報)関連情報

- [Salesforce Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_customer360_lm.htm&type=5)
- [Exchange を使用したコネクタ、テンプレート、およびサンプルの検出](https://docs.mulesoft.com/connectors/introduction/intro-use-exchange)
- [Salesforce Data Cloud Connector リファレンス](https://docs.mulesoft.com/jp/salesforce-data-cloud-connector/1.3/salesforce-data-cloud-connector-reference)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)