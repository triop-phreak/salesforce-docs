---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 96ed6aec9ca527e392713f69208e7018388931fdc7401ff50f24cb2e84fd74ea
title: Apache Kafka Connector 4.3
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/kafka-connector/4.3/index.md
canonical_url: https://docs.mulesoft.com/jp/kafka-connector/4.3/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: e333272f85489ccf476e3bb62efda0d8268a5afc383bdbe45ae55bbbc96dba9f
description: MuleSoft Documentation Site
products:
  - Apache Kafka Connector
release: "4.3"
latest: false
---
# Apache Kafka Connector 4.3

Apache Kafka 用 Anypoint Connector (Apache Kafka Connector) を使用すると、Apache Kafka メッセージングシステムとやりとりでき、Mule Runtime Engine (Mule) を使用した Mule アプリケーションと Kafka クラスター間のシームレスなインテグレーションを実現できます。

互換性に関する情報は​[「Apache Kafka Connector リリースノート」](https://docs.mulesoft.com/jp/release-notes/connector/kafka-connector-release-notes-mule-4)​を参照してください。

## [](#始める前に)始める前に

アプリケーションを作成する前に、次の作業を行う必要があります。

- Apache Kafka の対象リソースおよび Anypoint Platform へのアクセス権を取得する
- Anypoint Studio を使用した Mule アプリケーションの作成方法を理解する
- Studio に表示される項目の値を取得するために Apache Kafka へのアクセス権を取得する

## [](#ユースケース)ユースケース

Apache Kafka は多目的アプリケーションです。Apache Kafka とのインテグレーションには、一般的に使用されるアプリケーションが使用されます。

次のようなユースケースがあります。

- 病院の患者が必要なケアをタイムリーに受けられるようにするインテグレーションアプリケーション  
    この例として、患者の許可を求める緊急の要求を処理する病院のサーバーが挙げられます。要求は、措定された条件 (患者の状態の重篤度や患者の治療に対応できるスタッフなど) によって決まる優先度順に並び替えられます。このシナリオでは、アプリケーションは、キューを介して送信されるメッセージの順序と羃等性を使用して、受信した順序で Apache Kafka メッセージを処理します。
- 時間的制約のあるアプリケーション  
    この例として、Apache Kafka システムを使用して最新のニュースを配信するニュースルームが挙げられます。Apache Kafka キューから最新のニュースを読み取って取得するには、まずキューの末尾から読み取ることが必要になる場合があります。
- Apache Kafka によって提供される情報を使用する複数のアプリケーション  
    たとえば、ある百貨店が Web サイトアクティビティトラッカーを使用してオンラインショッピング体験を改善するとします。生成されたデータは複数の部門に送信されてさまざまな計算が行われます。各部門は、受信した情報を確認して、顧客が探している商品に関する最新情報を入手し、それに応じておすすめを提案します。

## [](#対象者)対象者

- 初心者ユーザー
    
    Mule アプリケーションを作成するには、​[「Apache Kafka Studio 設定」](https://docs.mulesoft.com/jp/kafka-connector/4.3/kafka-connector-studio)​を参照してください。
- パワーユーザー
    
    [「XML および Maven サポート」](https://docs.mulesoft.com/jp/kafka-connector/4.3/kafka-connector-xml-maven)​と​[「例」](https://docs.mulesoft.com/jp/kafka-connector/4.3/kafka-connector-examples)​を参照してください。

## [](#次のステップ)次のステップ

前提条件を満たしたら、​[Anypoint Studio](https://docs.mulesoft.com/jp/kafka-connector/4.3/kafka-connector-studio)​ でアプリケーションを作成できます。

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [Exchange を使用したコネクタ、テンプレート、およびサンプルの検出](https://docs.mulesoft.com/connectors/introduction/intro-use-exchange)
- [Apache Kafka Connector](https://www.mulesoft.com/exchange/com.mulesoft.connectors/mule-kafka-connector/)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)