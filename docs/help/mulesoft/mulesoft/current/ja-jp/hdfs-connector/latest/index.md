---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: da37301d4c9012c2245e34943d4caaa08b78abf14798f48d59481053281c58a0
title: Hadoop (HDFS) Connector
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/hdfs-connector/latest/index.md
canonical_url: https://docs.mulesoft.com/jp/hdfs-connector/latest/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: f16271f94e3e88bd94d32a82454ef5087411cd70a505c603eab68dbbd79c29fd
description: MuleSoft Documentation Site
products:
  - Hadoop (HDFS) Connector
release: "6.0"
latest: true
---
# Hadoop (HDFS) Connector

Hadoop (HDFS) Connector バージョン 6.0

Hadoop (HDFS) 用 Anypoint Connector は、Mule アプリケーションと Apache Hadoop 分散ファイルシステム (HDFS) 間の双方向ゲートウェイとして機能します。Hadoop (HDFS) Connector を使用して、設定可能な速度または間隔でファイルのコンテンツをポーリングしたり、HDFS サーバーへのデータを操作したりできます。

互換性や修正された問題については、​[「Hadoop (HDFS) Connector リリースノート」](https://docs.mulesoft.com/jp/release-notes/connector/hdfs-connector-release-notes-mule-4)​を参照してください

## [](#始める前に)始める前に

このコネクタを使用するには、以下に精通している必要があります。

- Anypoint Connector
- Mule Runtime Engine (Mule)
- Mule フローの要素
- グローバル要素
- Anypoint Studio を使用した Mule アプリケーションの作成方法

アプリケーションを作成する前に、以下が必要です。

- Hadoop (HDFS) の対象リソースおよび Anypoint Platform へのアクセス権
- Anypoint Studio バージョン 7.0 以降
- Hadoop 分散ファイルシステム (HDFS) の実行中のインスタンス。

## [](#接続認証種別)接続認証種別

Hadoop (HDFS) Connector では、次の接続認証種別がサポートされています。

- Kerberos  
    この接続種別では、ユーザー名として Kerberos プリンシパルを使用します。keytab パスを指定して、認証サーバーからチケット保証チケット (TGT) を取得します。
- Simple  
    この接続種別では、接続するファイルシステムが含まれるノードの名前をデフォルトの名前キーとして渡します。

## [](#次のステップ)次のステップ

前提条件を満たし、テンプレートおよびサンプルを試したら、​[Anypoint Studio](https://docs.mulesoft.com/jp/hdfs-connector/latest/hdfs-connector-studio)​ でアプリケーションを作成できます。

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [Exchange の Hadoop (HDFS) Connector](https://www.mulesoft.com/exchange/?search=hdfs&type=connector)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)