---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: e3b025e15f19e5b7e394867aa3970cc78ce55450e31fcab39816da63f53fd23d
title: X12 EDI Connector 2.6 - Mule 4
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/x12-edi-connector/2.6/index.md
canonical_url: https://docs.mulesoft.com/jp/x12-edi-connector/2.6/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: fcdcc8adc0397cf3c5de94383ceead09c0ee1e43e6ee86fd9cb7ddbe292f8e86
description: MuleSoft Documentation Site
products:
  - X12 EDI Connector
release: "2.6"
latest: false
---
# X12 EDI Connector 2.6 - Mule 4

サポートカテゴリ: [Premium](https://www.mulesoft.com/legal/versioning-back-support-policy#anypoint-connectors)  

X12 EDI 用 Anypoint Connector (X12 EDI Connector) を使用すると、リストとマップを使用して、X12 メッセージを DataWeave 互換の表現との間で変換できます。 [サポート対象 X12 標準トランザクションセット](https://docs.mulesoft.com/jp/x12-edi-connector/2.6/x12-edi-versions-x12)​に必要なすべてのスキーマ定義が含まれています。スキーマについての詳細は、​[「X12 EDI スキーマ言語リファレンス」](https://docs.mulesoft.com/x12-edi-connector/latest/x12-edi-schema-language-reference)​を参照してください。

[「サポート対象 HIPAA バージョン」](https://docs.mulesoft.com/jp/x12-edi-connector/2.6/x12-edi-versions-hipaa)​で個別にリストしているように、多くの医療保険の携行性と責任に関する法律 (HIPAA) ドキュメントバージョンもサポートされています。 HIPAA の使用についての詳細は、​[「コネクタの HIPAA 標準」](https://docs.mulesoft.com/jp/x12-edi-connector/2.6/x12-edi-connector-hipaa)​を参照してください。

## [](#前提条件)前提条件

このコネクタを使用するには、以下に精通している必要があります。

- Anypoint Connector
- Mule Runtime Engine (Mule)
- Mule フローの要素とグローバル要素
- Anypoint Studio (Studio) を使用した Mule アプリケーションの作成

X12 EDI Connector を使用するには、以下が必要です。

- Anypoint B2B 用の MuleSoft ライセンスを購入していること
- Anypoint Studio 7.0 以降

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">X12 EDI Connector は最大 15 MB のサイズのファイルをサポートしており、メモリ要件は約 40 倍です。 たとえば、1 MB のファイルは処理するために最大 40 MB のメモリが必要であるため、このメモリ要件を大きな X12 ファイルの 1 秒あたりのトランザクション数 (TPS) のニーズと組み合わせて考慮することが重要です。 これは正確な数値ではありません。この値は、マッピング命令の複雑さによって異なります。</td></tr></tbody></table>

## [](#exchange-テンプレートおよび例)Exchange テンプレートおよび例

[Anypoint Exchange](https://www.mulesoft.com/exchange/)​ は、アプリケーションのスタートポイントとして使用できるテンプレートと、完全なソリューションを具体的に示した例を提供しています。

### [](#exchange-の-x12-edi-connector-テンプレート)Exchange の X12 EDI Connector テンプレート

[「Anypoint Exchange テンプレート」](https://www.mulesoft.com/exchange/org.mule.templates//)​は、Studio プロジェクトの開始点となります。一例を紹介します。

- アウトバウンドトランザクションをセットアップします。

[アウトバウンド EDI X12 トランザクションへのアプリケーションメッセージのマップ](https://www.mulesoft.com/exchange/org.mule.templates/template-b2b-edi-outbound-x12-map/)​

- インバウンドトランザクションをセットアップします。

[アプリケーションメッセージ形式へのインバウンド EDI X12 トランザクションのマップ](https://www.mulesoft.com/exchange/org.mule.templates/template-b2b-edi-inbound-x12-map/)​

- Partner Manager コンテンツストレージをセットアップするために使用します。

[Partner Manager コンテンツストレージ API - S3 テンプレート](https://www.mulesoft.com/exchange/org.mule.templates/partner-manager-content-storage-service-s3/)​

### [](#exchange-の-x12-edi-connector-の例)Exchange の X12 EDI Connector の例

[「Anypoint Exchange の例」](https://www.mulesoft.com/exchange/org.mule.examples/)​により、完全な Studio プロジェクトを作成できます。一例を紹介します。

- X12 EDI 注文を XML から JSON に変換する方法。

[XML の EDI X12 850 注文への変換と X12 850 の JSON への変換](https://www.mulesoft.com/exchange/org.mule.examples/b2b-demo-x12-transform/)​

- アウトバウンド注文を変換する方法。

[アウトバウンド注文の XML メッセージの EDI X12 850 トランザクションへの変換](https://www.mulesoft.com/exchange/org.mule.examples/example-b2b-nto-outbound-purchase-order-01/)​

- インバウンド注文を変換する方法。

[インバウンド EDI X12 850 トランザクションの注文 JSON への変換](https://www.mulesoft.com/exchange/org.mule.examples/example-b2b-mythical-inbound-purchase-order-01/)​

## [](#次のステップ)次のステップ

前提条件を満たしたら、​[Anypoint Studio](https://docs.mulesoft.com/jp/x12-edi-connector/2.6/x12-edi-connector-studio)​ で独自のアプリケーションを作成してコネクタを設定できます。

## [](#関連情報)関連情報

[Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)​

[Exchange を使用したコネクタ、テンプレート、およびサンプルの検出](https://docs.mulesoft.com/connectors/introduction/intro-use-exchange)​

[MuleSoft ヘルプセンター](https://help.mulesoft.com)