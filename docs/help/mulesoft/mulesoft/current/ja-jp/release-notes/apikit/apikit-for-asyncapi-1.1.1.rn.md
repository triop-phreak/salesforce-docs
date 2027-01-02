---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 82bd37f739286d7fd5371545167c04f2e2525e0c9e7927c24e04696f9a66374d
title: APIkit for AsyncAPI 1.1.1 Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/apikit/apikit-for-asyncapi-1.1.1.rn.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/apikit/apikit-for-asyncapi-1.1.1.rn
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 39a731e152a763b2b69a70f1dcf3cfdfc61894a430a44ee10e071d51ebff9aab
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# APIkit for AsyncAPI 1.1.1 Release Notes

APIkit for AsyncAPI supports scaffolding Mule apps with the AsyncAPI 2.6 spec in Anypoint Code Builder and Anypoint Studio. With this support, you can use asynchronous messaging protocols and design event-driven APIs.

## [](#january-31-2025)January 31, 2025

## Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Product</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Code Builder</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">February 4, 2025 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Studio</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">7.20.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule runtime</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.6.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
</tr>
</tbody>
</table>

## Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">APIkit for AsyncAPI now adds the <code>brokerHost</code> broker for Solace to the <code>dev-properties.properties</code> as a property.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-17245272</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">DataSense no longer encounters a <code>NullPointerException</code> when the <code>contentType</code> field is missing in the AsyncAPI spec in Studio.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-16979930</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">APIkit for AsyncAPI no longer fails on parsing Async APIs that refer to external message schema files.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-16896197</p></td>
</tr>
</tbody>
</table>

## [](#see-also)See Also

- [Salesforce Help](https://help.salesforce.com)
- [MuleSoft Services](https://www.mulesoft.com/support-and-services)
- [APIkit for AsyncAPI](https://docs.mulesoft.com/jp/apikit/latest/apikit-for-asyncapi)
- [AsyncAPI Support to Implement Event-Driven Architecture](https://docs.mulesoft.com/jp/release-notes/platform/event-driven-api)