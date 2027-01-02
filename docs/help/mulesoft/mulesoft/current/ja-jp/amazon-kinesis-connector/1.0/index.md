---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: e852419dbd537ab3c8c340d8bd129bbf665dd22f4437a6e9ac8f4c03369f9466
title: Amazon Kinesis Data Streams Connector 1.0
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/amazon-kinesis-connector/1.0/index.md
canonical_url: https://docs.mulesoft.com/jp/amazon-kinesis-connector/1.0/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: d1acfd5f13e955329789b904a451f962a1f6227f62b5c9f62fecf46c9dcf8575
description: MuleSoft Documentation Site
products:
  - Amazon Kinesis Connector
release: "1.0"
latest: true
---
# Amazon Kinesis Data Streams Connector 1.0

Amazon Kinesis Data Streams 用 Anypoint Connector (Amazon Kinesis Data Streams Connector) には、Anypoint Platform を使用した標準の Amazon Kinesis Data Streams の操作が用意されています。

Amazon Kinesis は、Amazon AWS によって構築されたストリーミングソリューションであり、データレコードの大規模なストリームをリアルタイムで収集して処理します。詳細は、Amazon Kinesis の公式ドキュメントを参照してください。

互換性に関する情報と修正された問題については、「Amazon Kinesis Data Streams リリースノート」を参照してください。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">Amazon Kinesis Data Streams Connector では、バージョン 0.14.0 以降の Windows サポートが廃止された Kinesis Producer Library (KPL) を使用しているため、Windows はサポートされません。</td></tr></tbody></table>

## [](#始める前に)始める前に

このコネクタを使用するには、以下に精通している必要があります。

- Amazon Kinesis Data Streams API
- Anypoint Connector
- Mule Runtime Engine (Mule)
- Mule フローの要素とグローバル要素
- Anypoint Studio (Studio) を使用した Mule アプリケーションの作成

アプリケーションを作成する前に、以下が必要です。

- AWS Identity and Access Management (IAM) アクセスキーログイン情報と Kinesis、DynamoDB、および CloudWatch サービスへのアクセス権。必要な権限については、 [こちら](https://docs.aws.amazon.com/streams/latest/dev/tutorial-stock-data-kplkcl-iam.html)​を参照してください。
- Amazon Kinesis の対象リソースへのアクセス権
- Anypoint Studio バージョン 4.3.0 以降

## [](#コネクタの一般的なユースケース)コネクタの一般的なユースケース

Kinesis Data Streams Connector の一般的なユースケースを次に挙げます。

- トラブルシューティング
    
    サーバー、デスクトップ、モバイルデバイスなどのソースからログとイベントデータを収集します。その後、データを継続的に処理し、メトリクスを生成し、ライブダッシュボードを強化し、集約されたデータを Amazon S3 などのデータストアに配置します。
- リアルタイム分析
    
    Amazon Kinesis Data Streams によって収集されたセンサーデータやソーシャルメディアデータなどの頻度の高いイベントデータに対して、リアルタイム分析を実行します。これらの分析により、数時間または数日の頻度ではなく、数分の頻度でデータからインサイトを得ることができます。
- モバイルデータキャプチャ
    
    モバイルアプリケーションで数十万のデバイスから Amazon Kinesis データストリームにデータを転送し、モバイルデバイスでデータが生成された直後にそのデータを使用できるようにします。

例については、​[「例」](https://docs.mulesoft.com/jp/amazon-kinesis-connector/1.0/amazon-kinesis-connector-examples)​を参照してください。

## [](#対象者)対象者

- 新規ユーザー: 以下を参照
    
    - Mule アプリケーションを作成するための​[「Anypoint Studio を使用したコネクタの設定」](https://docs.mulesoft.com/jp/amazon-kinesis-connector/1.0/amazon-kinesis-connector-studio)
    - [「例」](https://docs.mulesoft.com/jp/amazon-kinesis-connector/1.0/amazon-kinesis-connector-examples)​には、コネクタのユースケースが 1 つ以上用意されています。
- 高度なユーザー: 以下を参照
    
    - [XML と Maven のサポート](https://docs.mulesoft.com/jp/amazon-kinesis-connector/1.0/amazon-kinesis-connector-xml-maven)
    - [「例」](https://docs.mulesoft.com/jp/amazon-kinesis-connector/1.0/amazon-kinesis-connector-examples)​には、コネクタのユースケースが 1 つ以上用意されています。

## [](#認証種別)認証種別

Amazon Kinesis Data Streams Connector では、アクセスキー認証がサポートされます。この種別の認証では、コネクタはアクセスキー、シークレットキー、および必要に応じてロールを使用して、AWS に対して認証します。

認証の設定についての詳細は、​[「Anypoint Studio を使用した Amazon Kinesis Data Streams の設定」](https://docs.mulesoft.com/jp/amazon-kinesis-connector/1.0/amazon-kinesis-connector-studio)​を参照してください。

## [](#exchange-のテンプレートと例の使用)Exchange のテンプレートと例の使用

[Anypoint Exchange](https://www.mulesoft.com/exchange/)​ は、アプリケーションのスタートポイントとして使用できるテンプレートと、完全なソリューションを具体的に示した例を提供しています。

## [](#次のステップ)次のステップ

前提条件を満たし、テンプレートおよびサンプルを試したら、​[Anypoint Studio](https://docs.mulesoft.com/jp/amazon-kinesis-connector/1.0/amazon-kinesis-connector-studio)​ で独自のアプリケーションを作成してコネクタを設定できます。

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [Exchange を使用したコネクタ、テンプレート、およびサンプルの検出](https://docs.mulesoft.com/connectors/introduction/intro-use-exchange)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)