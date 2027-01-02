---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 96c10e883cdc3ae94ecb49c42a4eed5060e03adb37ddcc1114b982ea490baa9b
title: APIkit for Mule 4 1.12.1 Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/apikit/apikit-4.1.12.1-release-notes.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/apikit/apikit-4.1.12.1-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 838f2ca579473151bc9d5ed1f0d9da80204809fd73179e87cccf6edb7307987f
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# APIkit for Mule 4 1.12.1 Release Notes

## [](#june-30-2026)June 30, 2026

## Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application/Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule runtime</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.5 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Studio</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">7.2 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
</tr>
</tbody>
</table>

### [](#dependencies)Dependencies

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application/Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint API Console</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">6.6.85</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">AML Modeling Framework (AMF)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://github.com/aml-org/amf/releases/tag/5.10.0">5.10.0</a></p></td>
</tr>
</tbody>
</table>

## Fixed Issues

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">APIkit now correctly parses comma-separated query parameter values as arrays when <code>explode: false</code> is specified, resolving <code>APIKIT:BAD_REQUEST</code> errors.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-21884373</p></td>
</tr>
</tbody>
</table>

## [](#see-also)See Also

- [APIkit for REST](https://docs.mulesoft.com/jp/apikit/latest/apikit-4-for-rest)
- [Salesforce Help](https://help.salesforce.com)
- [MuleSoft Services](https://www.mulesoft.com/support-and-services)
- [Known Issues](https://help.salesforce.com/s/issues)