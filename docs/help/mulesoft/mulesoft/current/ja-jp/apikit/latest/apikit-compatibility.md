---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: ef756846545dd2325a4b344b8915f93bef762cf36826f6cd7a65fe6d78a0180d
title: APIkit の互換性
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/apikit/latest/apikit-compatibility.md
canonical_url: https://docs.mulesoft.com/jp/apikit/latest/apikit-compatibility
source_site: docs.mulesoft.com
content_type: documentation
content_hash: a47452d4f557241491621a9dee3786ed5da58fc79f15c5ffd95cd08209c80453
description: MuleSoft Documentation Site
products:
  - APIkit
release: 4.x
latest: true
---
# APIkit の互換性

次の表は、APIkit モジュールと対応する Mule バージョン間の互換性を示しています。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 33.3333%;">
<col style="width: 33.3333%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">モジュール</th>
<th class="tableblock halign-left valign-top">Mule 3</th>
<th class="tableblock halign-left valign-top">Mule 4</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">APIkit for AsyncAPI</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">APIkit for GraphQL</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">APIkit for OData v2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">APIkit for OData v4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">APIkit for REST</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">APIkit for SOAP</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
</tbody>
</table>

APIkit の一部のバージョンは、FIPS 140-2 標準に準拠しています。これらのコンプライアンス標準を満たす APIkit のバージョンについての詳細は、​[APIkit Release Notes](https://docs.mulesoft.com/jp/apikit/latest/apikit-release-notes). Additionally, learn about [Mule runtime FIPS 140-2 Compliance Support](https://docs.mulesoft.com/mule-runtime/latest/fips-140-2-compliance-support)​を参照してください。

## [](#言語およびプロトコルサポート)言語およびプロトコルサポート

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">言語/プロトコル</th>
<th class="tableblock halign-left valign-top">バージョン</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">AsyncAPI 仕様</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2.6</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OData</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2.0、4.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenAPI 仕様 (OAS)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2.0、3.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">RESTful API Modeling Language (RAML)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.0、0.8</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SOAP</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.1、1.2</p></td>
</tr>
</tbody>
</table>

## [](#次のステップ)次のステップ

Mule アプリケーションの開発に使用する言語とプロトコルに応じて、ニーズに最も適した APIkit モジュールを選択します。

- [APIkit for AsyncAPI](https://docs.mulesoft.com/jp/apikit/latest/apikit-for-asyncapi)
- [APIkit for GraphQL](https://docs.mulesoft.com/jp/apikit/latest/apikit-4-for-graphql)
- [APIkit for OData V2](https://docs.mulesoft.com/jp/apikit/latest/apikit-4-for-odatav2)
- [APIkit for OData V4](https://docs.mulesoft.com/jp/apikit/latest/apikit-4-for-odatav4)
- [APIkit for REST](https://docs.mulesoft.com/jp/apikit/latest/apikit-4-for-rest)
- [APIkit for SOAP](https://docs.mulesoft.com/jp/apikit/latest/apikit-4-for-soap)
- [Mule 3 の APIkit](#3.x@apikit::index.adoc)