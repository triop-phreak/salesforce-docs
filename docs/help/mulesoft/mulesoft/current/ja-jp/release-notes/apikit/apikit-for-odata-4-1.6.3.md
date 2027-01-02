---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 9467b3951449d2b05f05b3fc57cf0378bcfb3a2edb1c62c6fa68ca29fc6357d4
title: APIkit for OData v4 1.6.3 Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/apikit/apikit-for-odata-4-1.6.3.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/apikit/apikit-for-odata-4-1.6.3
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 95a7c19bb4e6a601193c45c63450d4d16250cc26c29fe29a53f050f4597723c3
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# APIkit for OData v4 1.6.3 Release Notes

## [](#november-17-2026)November 17, 2026

## What’s New

- This release upgrades the **jackson**, **commons-io**, and **commons-lang3** dependencies to address reported security vulnerabilities.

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
<p>The <strong>jackson</strong>, <strong>commons-io</strong>, and <strong>commons-lang3</strong> dependencies are upgraded to address reported security vulnerabilities.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24870018, W-24870025, W-24870027</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>APIkit for OData now correctly handles a <code>$filter</code> that compares <code>contains</code>, <code>startswith</code>, or <code>endswith</code> to <code>true</code> or <code>false</code>.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24619772</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#see-also)See Also

- [APIkit for OData V4](https://docs.mulesoft.com/jp/apikit/latest/apikit-4-for-odatav4)
- [Salesforce Help](https://help.salesforce.com)
- [MuleSoft Services](https://www.mulesoft.com/support-and-services)
- [Known Issues](https://help.salesforce.com/s/issues)