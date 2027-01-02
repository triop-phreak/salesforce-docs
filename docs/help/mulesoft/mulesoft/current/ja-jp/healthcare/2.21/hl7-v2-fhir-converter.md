---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: d08bd4b24503362513d82daf817a0d996e67127bcc4999dfebf59b9995773c25
title: HL7 v2 から FHIR への変換ツール
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/healthcare/2.21/hl7-v2-fhir-converter.md
canonical_url: https://docs.mulesoft.com/jp/healthcare/2.21/hl7-v2-fhir-converter
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 82b10bf2b02ea46da33c85b5b095e1b55734072b52c8e71aa4da77e1bb2ea7b9
description: MuleSoft Documentation Site
products:
  - Healthcare
release: "2.21"
latest: false
---
# HL7 v2 から FHIR への変換ツール

[HL7 v2 から FHIR への変換ツール](https://anypoint.mulesoft.com/exchange/org.mule.examples/hc-accelerator-hl7v2-to-fhir-sys-api)​には、HL7 v2 から FHIR への変換ですぐに使用できるテンプレートが付属します。これは、 [『HL7 v2 to FHIR Implementation Guide (HL7 v2 から FHIR への実装ガイド)』](https://build.fhir.org/ig/HL7/v2-to-fhir)​で提供されている指標に基づきます。このテンプレートは、特定の変換要件を満たすように拡張または変更できます。

## [](#機能図)機能図

![hc-hl7v2-to-fhir-usecase-diagram.png](https://www.mulesoft.com/ext/solutions/images/hc-hl7v2-to-fhir-usecase-diagram.png)

## [](#メリット)メリット

- [HL7 で識別されたマッピング](https://build.fhir.org/ig/HL7/v2-to-fhir/message_maps.html)​に従って、HL7 v2 と FHIR の変換に関連する手動作業を除外します
- 最もよく使用される HL7 v2 メッセージ形式をサポートします
- HL7 Connector はこのユースケースに合わせて事前設定されているため、HL7 v2 メッセージを容易に読み取ることができます
- ソリューションは、あらゆるカスタム項目やセグメントをサポートするように拡張できます
- 基礎となる DataWeave エンジンにより高パフォーマンスが発揮されます

## [](#関連情報)関連情報

- [MuleSoft Accelerator for Healthcare](https://docs.mulesoft.com/jp/healthcare/2.21/)