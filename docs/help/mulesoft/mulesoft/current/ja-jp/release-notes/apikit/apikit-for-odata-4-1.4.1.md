---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 2077e57cb818a5af636fb0e842408c52cb47809c7287a99930d503d2a007fa53
title: APIkit for OData v4 for Mule 4 1.4.1 Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/apikit/apikit-for-odata-4-1.4.1.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/apikit/apikit-for-odata-4-1.4.1
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 5efd352a9f0dfed50d9ce66f31f3803761ddfbd38418a97c2cde0c9438fc59ae
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# APIkit for OData v4 for Mule 4 1.4.1 Release Notes

## [](#june-10-2024)June 10, 2024

## What’s New

- APIkit for OData v4 1.4.1 introduces the [`Date Transform Type` parameter](https://docs.mulesoft.com/jp/apikit/latest/apikit-odatav4-transform-to-sql-operation) in the `transform to sql select` operation, enabling the seamless transformation of `Date/DateTime` OData parameters to either `strings` or `java.time` objects enhancing data consistency and reducing manual coding effort.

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
<p>The query parameters that the <code>Transform to SQL Select</code> operation generates now handle the correct <code>date/datetime</code> values.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-15954804</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#see-also)See Also

- [APIkit for OData V4](https://docs.mulesoft.com/jp/apikit/latest/apikit-4-for-odatav4)
- [Salesforce Help](https://help.salesforce.com)
- [MuleSoft Services](https://www.mulesoft.com/support-and-services)