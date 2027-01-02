---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: b590bb16f022d54836db6e4bc7eb8c09166e8abfd0801fceae4df9a219457efe
title: X12 EDI Connector 2.15
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/x12-edi-connector/2.15/index.md
canonical_url: https://docs.mulesoft.com/jp/x12-edi-connector/2.15/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: ffcefad67e02e7601e4e1a12413d5484f079e11acc3b104bd187fb164b01455f
description: MuleSoft Documentation Site
products:
  - X12 EDI Connector
release: "2.15"
latest: false
---
# X12 EDI Connector 2.15

サポートカテゴリ: [Premium](https://www.mulesoft.com/legal/versioning-back-support-policy#anypoint-connectors)​  

X12 EDI 用 Anypoint Connector (X12 EDI Connector) を使用すると、リストとマップを使用して、X12 メッセージを DataWeave 互換の表現との間で変換できます。 [サポート対象 X12 標準トランザクションセット](https://docs.mulesoft.com/jp/x12-edi-connector/2.15/x12-edi-versions-x12)​に必要なすべてのスキーマ定義が含まれています。スキーマについての詳細は、​[「X12 EDI スキーマ言語リファレンス」](https://docs.mulesoft.com/x12-edi-connector/latest/x12-edi-schema-language-reference)​を参照してください。

[「サポート対象 HIPAA バージョン」](https://docs.mulesoft.com/jp/x12-edi-connector/2.15/x12-edi-versions-hipaa)​で個別にリストしているように、多くの医療保険の携行性と責任に関する法律 (HIPAA) ドキュメントバージョンもサポートされています。HIPAA の使用についての詳細は、​[「コネクタの HIPAA 標準」](https://docs.mulesoft.com/jp/x12-edi-connector/2.15/x12-edi-connector-hipaa)​を参照してください。

## [](#前提条件)前提条件

このコネクタを使用するには、以下に精通している必要があります。

- Anypoint Connector
- Mule Runtime Engine (Mule)
- Mule フローの要素とグローバル要素
- Anypoint Studio (Studio) を使用した Mule アプリケーションの作成

アプリケーションを作成する前に、以下が必要です。

- X12 EDI Connector の MuleSoft ライセンスの購入。
    
    ライセンスの購入についてはアカウント担当者にお問い合わせください。
- Anypoint Studio 7.0 以降

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">X12 EDI Connector は最大 15 MB のサイズのファイルをサポートしており、メモリ要件は約 40 倍です。 たとえば、1 MB のファイルは処理するために最大 40 MB のメモリが必要であるため、このメモリ要件を大きな X12 ファイルの 1 秒あたりのトランザクション数 (TPS) のニーズと組み合わせて考慮することが重要です。 これは正確な数値ではありません。この値は、マッピング命令の複雑さによって異なります。</td></tr></tbody></table>

## [](#exchange-テンプレートおよび例)Exchange テンプレートおよび例

[Anypoint Exchange](https://www.mulesoft.com/exchange/)​ は、アプリケーションのスタートポイントとして使用できるテンプレートと、完全なソリューションを具体的に示した例を提供しています。

### [](#exchange-の-x12-edi-connector-テンプレート)Exchange の X12 EDI Connector テンプレート

X12 EDI Connector テンプレートは、次の作業をするときの開始点となります。

- [アウトバウンド X12 トランザクションへのアプリケーションメッセージのマップ](https://www.mulesoft.com/exchange/org.mule.examples/template-b2b-edi-outbound-x12-map/minor/1.0/)
- [アプリケーションメッセージ形式へのインバウンド X12 トランザクションのマップ](https://www.mulesoft.com/exchange/org.mule.examples/template-b2b-edi-inbound-x12-map/minor/1.0/)
- [Partner Manager コンテンツストレージのセットアップ](https://www.anypoint.mulesoft.com/exchange/com.mulesoft.b2b/partner-manager-content-storage-service-s3/minor/1.0/)

### [](#exchange-の-x12-edi-connector-の例)Exchange の X12 EDI Connector の例

Exchange の X12 EDI Connector の例を使用すると、以下を行うことができます。

- [B2B インテグレーションに合わせた X12 EDI スキーマのカスタマイズ](https://www.mulesoft.com/exchange/works.integration/b2b-x12-custom-schema-example/minor/1.0/)
- [アウトバウンド注文の XML メッセージの X12 850 トランザクションへの変換](https://www.mulesoft.com/exchange/org.mule.examples/example-b2b-nto-outbound-purchase-order-01/minor/1.0/)
- [インバウンド X12 850 トランザクションの JSON 発注書への変換](https://www.mulesoft.com/exchange/org.mule.examples/example-b2b-mythical-inbound-purchase-order-01/minor/1.0/)
- [アウトバウンド XML メッセージの X12 注文書への変換、インバウンド X12 注文書の JSON への変換、機能肯定応答の生成](https://www.mulesoft.com/exchange/org.mule.examples/b2b-demo-x12-transform/)
- [販売者のパースペクティブからのエンドツーエンドの受注から回収までのワークフローの実装](https://www.mulesoft.com/exchange/com.mulesoft.muleesb.modules/b2b-order-to-cash-mapping/minor/1.0/)
- [購入者のパースペクティブからのエンドツーエンドの B2B 調達から支払までのワークフローの実装](https://www.mulesoft.com/exchange/com.mulesoft.muleesb.modules/b2b-procure-to-pay-mappings/minor/1.0/)

## [](#次のステップ)次のステップ

前提条件を満たしたら、​[Anypoint Studio](https://docs.mulesoft.com/jp/x12-edi-connector/2.15/x12-edi-connector-studio)​ で独自のアプリケーションを作成してコネクタを設定できます。

## [](#関連情報)関連情報

[Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)

[Exchange を使用したコネクタ、テンプレート、およびサンプルの検出](https://docs.mulesoft.com/connectors/introduction/intro-use-exchange)

[MuleSoft ヘルプセンター](https://help.mulesoft.com)