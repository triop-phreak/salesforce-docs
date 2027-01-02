---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 59a7cebdea46603eab46c9adf82fbe635460fd6742d1fe38f9dc5e8cf6b1fa96
title: Google BigQuery Connector 1.0
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/google-bigquery-connector/1.0/index.md
canonical_url: https://docs.mulesoft.com/jp/google-bigquery-connector/1.0/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 375dc736bdc8d262f515020ce394c7e276ee770b272707f88c631a4937f017f2
description: MuleSoft Documentation Site
products:
  - Google BigQuery Connector
release: "1.0"
latest: false
---
# Google BigQuery Connector 1.0

Google BigQuery 用 Anypoint Connector (Google BigQuery Connector) では、Google BigQuery とオンプレミスまたはクラウドのサードパーティアプリケーション間でデータを同期し、ビジネスプロセスを自動化します。

互換性と修正された問題については、「Google BigQuery Connector リリースノート」を参照してください。

## [](#始める前に)始める前に

このコネクタを使用するには、以下に精通している必要があります。

- Google BigQuery API
- Anypoint Connector
- Mule Runtime Engine (Mule)
- Mule フローの要素とグローバル要素
- Anypoint Studio を使用した Mule アプリケーションの作成方法

アプリケーションを作成する前に、以下が必要です。

- Google BigQuery の対象リソースにアクセスするためのログイン情報
- Anypoint Platform
- Anypoint Studio バージョン 7.3.5 以降

## [](#コネクタの一般的なユースケース)コネクタの一般的なユースケース

次に、Google BigQuery Connector の一般的なユースケースを示します。

- ログとイベントデータコレクションを使用して問題を分析する
- Google BigQuery のデータを挿入、更新、削除する
- Google BigQuery でクエリを実行する

これらのユースケースの例については、​[「Google BigQuery Connector の例」](https://docs.mulesoft.com/jp/google-bigquery-connector/1.0/google-bigquery-connector-examples)​を参照してください。

## [](#接続種別)接続種別

Google BigQuery 接続では、次の認証種別を使用します。

- JWT 接続  
    認証でトークンを使用します。
- OAuth2 接続  
    サービスアカウント認証を使用します。

認証種別の設定についての詳細は、​[「コネクタのグローバル要素の設定」](https://docs.mulesoft.com/jp/google-bigquery-connector/1.0/google-bigquery-connector-studio#configure-global-element)​を参照してください。

## [](#次のステップ)次のステップ

前提条件を満たしたら、​[Anypoint Studio](https://docs.mulesoft.com/jp/google-bigquery-connector/1.0/google-bigquery-connector-studio)​ でアプリケーションを作成してコネクタを設定できます。

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [Exchange を使用したコネクタ、テンプレート、およびサンプルの検出](https://docs.mulesoft.com/connectors/introduction/intro-use-exchange)
- [Google BigQuery Connector リファレンス](https://docs.mulesoft.com/jp/google-bigquery-connector/1.0/google-bigquery-connector-reference)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)