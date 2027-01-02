---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 60274d5188eb7585a64e8de4d3aff61821cf4b6932ae4377155505f543382cc0
title: APIkit for OData v2 2.3.5 for Mule 4 Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/apikit/apikit-for-odata-2.3.5.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/apikit/apikit-for-odata-2.3.5
source_site: docs.mulesoft.com
content_type: documentation
content_hash: f83df72e350a75899d23a0ab1af287abc05473b19edcba884dffff9cf013671c
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# APIkit for OData v2 2.3.5 for Mule 4 Release Notes

## [](#january-23-2026)January 23, 2026

## What’s New

- APIkit for OData introduces new RAML annotations `odata.entitySet` and `odata.entitySetEnabled` to enhance control over the pluralization of entity set names in OData services. For more information, see [APIkit for OData v2 Module リファレンス](https://docs.mulesoft.com/jp/apikit/latest/apikit-odatav2-extension-reference).

### Compatibility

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.3.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Studio</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">7.9.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
</tr>
</tbody>
</table>

### Fixed Issues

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
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>APIkit for OData no longer pluralizes <code>EntityType</code> names by automatically appending an "s" to create <code>EntitySet</code> names.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-20133725</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#see-also)See Also

- [APIkit for OData v2](https://docs.mulesoft.com/jp/apikit/latest/apikit-4-for-odatav2)
- [Salesforce Help](https://help.salesforce.com)
- [MuleSoft Services](https://www.mulesoft.com/support-and-services)
- [Known Issues](https://help.salesforce.com/s/issues)