---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 50b7dd3b7fb7e3666be986299b75bc4966f0f761a6e9a620e3c8443b455f0b3c
title: APIkit for OData v4 for Mule 4 1.5.2 Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/apikit/apikit-for-odata-4-1.5.2.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/apikit/apikit-for-odata-4-1.5.2
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 64f77c08b5f5e21cfd63c1c12fdfd38d7341913e8c875b73c48bda56794a5953
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# APIkit for OData v4 for Mule 4 1.5.2 Release Notes

## [](#september-20-2024)September 20, 2024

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
<p>You can now use the <code>$top</code>, <code>$skip</code>, and <code>$search</code> query parameters at the nested levels of the <code>$expand</code> parameter as expected.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-16408499</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The`NavigationProperty` for OData entities can now have multiple referential constraints to enable expansion with two matching criteria.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-16408486</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#see-also)See Also

- [APIkit for OData V4](https://docs.mulesoft.com/jp/apikit/latest/apikit-4-for-odatav4)
- [Salesforce Help](https://help.salesforce.com)
- [MuleSoft Services](https://www.mulesoft.com/support-and-services)