---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 155357f39684664db583082365dd9cf0f96db0be4968a24c62f444c78a7b4ee3
title: APIkit for OData v4 for Mule 4 1.4.2 Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/apikit/apikit-for-odata-4-1.4.2.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/apikit/apikit-for-odata-4-1.4.2
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 5316333f5db9b0bf7a58437608a0ee85bcedbb8f40dc7f0daa4690a2f6082b82
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# APIkit for OData v4 for Mule 4 1.4.2 Release Notes

## [](#july-9-2024)July 9, 2024

## What’s New

- APIkit for OData v4 1.4.2 adds the `java.time - LocalDate and LocalDateTime` and `java.time - LocalDate and OffsetDateTime` options to the [`Date Transform Type` parameter](https://docs.mulesoft.com/jp/apikit/latest/apikit-odatav4-transform-to-sql-operation#implement-the-transform-to-sql-select-operation-by-using-apikit-for-odata-v4) to enhance precision and flexibility in handling dates and times.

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
<p>The request parameters are now correctly recognized if they contain special characters such as <code>+</code>.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-15807826</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Incoming queries now effectively resolve the issue of malformed SQL queries in the absence of an <code>orderBy</code> parameter if the <code>FETCH_NEXT_ROWS_ONLY</code> option is selected for the <code>SQL Limit Rows</code> parameter in the <code>transform to sql select</code> operation.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-16165146</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>APIkit for Odata now correctly resolves unexpected class loading logs and call-site initialization exceptions for Mule runtime 4.3 and 4.4.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-16189071</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#see-also)See Also

- [APIkit for OData V4](https://docs.mulesoft.com/jp/apikit/latest/apikit-4-for-odatav4)
- [Salesforce Help](https://help.salesforce.com)
- [MuleSoft Services](https://www.mulesoft.com/support-and-services)