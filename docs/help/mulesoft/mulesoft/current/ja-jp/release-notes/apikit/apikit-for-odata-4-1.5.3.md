---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 17972a778cb4f8b4c8908e54ceaf96fcb366cfe0e2a6f38f2efd94f5bc03cced
title: Release Notes for APIkit for OData v4 1.5.3
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/apikit/apikit-for-odata-4-1.5.3.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/apikit/apikit-for-odata-4-1.5.3
source_site: docs.mulesoft.com
content_type: documentation
content_hash: c7018e35eb0da9d5e3ee58ae09fb683452fa0d49cf7115710f62c74d9d32b79f
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# Release Notes for APIkit for OData v4 1.5.3

## [](#november-7-2025)November 7, 2025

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
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.3.0 or later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Studio</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">7.9.0 or later</p></td>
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
<p>Correlation IDs are now correctly propagated to internal child requests generated during OData <code>$expand</code> operations.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-17379510</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Custom errors from a Raise Error component in secondary OData flows are now correctly propagated.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-17803691</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>NullPointerException</code> errors no longer occur during OData XML serialization because the rel property is now correctly set for single and multi-level <code>$expand</code> operations.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-18592694</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <code>mule-sdk-api</code> project POM file now includes the missing license information, resolving issues identified by security scanning tools like Sonatype NexusIQ.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-18253269</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#see-also)See Also

- [APIkit for OData V4](https://docs.mulesoft.com/jp/apikit/latest/apikit-4-for-odatav4)
- [Salesforce Help](https://help.salesforce.com)
- [MuleSoft Services](https://www.mulesoft.com/support-and-services)
- [Known Issues](https://help.salesforce.com/s/issues)