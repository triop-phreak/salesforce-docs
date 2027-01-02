---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: e775fe6a642b59b09a5c2cc71514c9ae7900ca546e109cf6b916d2971f6888f6
title: Confluent Schema Registry Connector
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/confluent-schema-registry-connector/1.0/index.md
canonical_url: https://docs.mulesoft.com/jp/confluent-schema-registry-connector/1.0/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 964c3dbf114bc05c57c4375e2c0bbbbfee36adc7d987b91bc5b6b1a8cb707642
description: MuleSoft Documentation Site
products:
  - Confluent Schema Registry Connector
release: "1.0"
latest: false
---
# Confluent Schema Registry Connector

Confluent Schema Registry 用 Anypoint Connector (Confluent Schema Registry Connector) を使用すると、Confluent の Schema Registry とやりとりして avro スキーマを保存および取得し、ネットワーク経由で転送されている間の avro メッセージのサイズを縮小することができます。

互換性と解決された問題に関する情報は、「Confluent Schema Registry Connector リリースノート」を参照してください。

## [](#始める前に)始める前に

このコネクタを使用するには、以下に精通している必要があります。

- Confluent Schema Registry Connector の API
- Anypoint Connector
- Mule Runtime Engine (Mule)
- Mule フローの要素とグローバル要素
- Anypoint Studio を使用した Mule アプリケーションの作成方法

アプリケーションを作成する前に、以下が必要です。

- Confluent Schema Registry の対象リソースにアクセスするためのログイン情報
- Anypoint Platform
- Anypoint Studio バージョン 7.3.5 以降

## [](#コネクタの一般的なユースケース)コネクタの一般的なユースケース

このコネクタのいくつかの使用例を次に挙げます。

- Kafka ブローカーに avro メッセージを送信します。
- スキーマ ID を使用して avro メッセージをコンシュームします。
- 認証を使用してスキーマを Confluent Schema Registry に送信します。

## [](#接続種別)接続種別

Confluent Schema Registry 接続では、次の認証種別を使用します。

- 基本認証  
    API によってサポートされる基本 HTTP 認証。
- 非セキュア  
    未認証。

認証種別の設定についての詳細は、​[「Anypoint Studio を使用した Confluent Schema Registry Connector の設定」](https://docs.mulesoft.com/jp/confluent-schema-registry-connector/1.0/confluent-schema-registry-connector-studio)​を参照してください。

## [](#次のステップ)次のステップ

前提条件を満たしたら、​[Anypoint Studio](https://docs.mulesoft.com/jp/confluent-schema-registry-connector/1.0/confluent-schema-registry-connector-studio)​ でアプリケーションを作成してコネクタを設定できます。

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [Exchange を使用したコネクタ、テンプレート、およびサンプルの検出](https://docs.mulesoft.com/connectors/introduction/intro-use-exchange)
- [Confluent Schema Registry Connector リファレンス](https://docs.mulesoft.com/jp/confluent-schema-registry-connector/1.0/confluent-schema-registry-connector-reference)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)