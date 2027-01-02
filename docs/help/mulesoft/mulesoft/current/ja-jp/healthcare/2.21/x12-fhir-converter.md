---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: c98e2eb418cdfafbc7125122b55f93d7ee50f67e8165d67ddc3d377057660daa
title: X12 から FHIR への変換ツール
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/healthcare/2.21/x12-fhir-converter.md
canonical_url: https://docs.mulesoft.com/jp/healthcare/2.21/x12-fhir-converter
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 2af7cfc5f914cc87bc8616b5bb5fa47b5f9cc28aa9449fd0194de2f66b65c4e3
description: MuleSoft Documentation Site
products:
  - Healthcare
release: "2.21"
latest: false
---
# X12 から FHIR への変換ツール

[X12 to FHIR コンバーター](https://anypoint.mulesoft.com/exchange/org.mule.examples/hls-fhir-to-x12-sys-api/)​には、 [X12](https://x12.org/)​ から FHIR に変換するためのすぐに使用できるテンプレートが付属します。このテンプレートは、特定の変換要件を満たすように拡張または変更できます。このコンバーターは、FHIR R4 を X12 形式に変換し、その応答を X12 から FHIR R4 に変換します。

## [](#機能図)機能図

![X12 to FHIR コンバーターの機能図](https://www.mulesoft.com/ext/solutions/images/hls-x12-fhir-fx-diagram.svg)

## [](#メリット)メリット

- X12 と FHIR の変換に関連する手作業を排除します。
- X12 Connector は事前に設定されており、このユースケースで X12 EDI イベントの読み取りと書き込みを簡単に行うことができます。
- 複数の X12 メッセージ形式およびユースケースがサポートされています。
    
    - 270 および 271 (対象資格確認の問い合わせ)
    - 278、278i、275 (事前承認)
    - 837 (請求)
- ソリューションは、あらゆるカスタム項目やセグメントをサポートするように拡張できます
- 基礎となる DataWeave エンジンにより高パフォーマンスが発揮されます

## [](#関連情報)関連情報

- [前提条件](https://docs.mulesoft.com/jp/healthcare/2.21/prerequisites)
- [MuleSoft Accelerator for Healthcare](https://docs.mulesoft.com/jp/healthcare/2.21/)