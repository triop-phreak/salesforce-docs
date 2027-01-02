---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 6438927c318f6b4e13d6884401736c204b1c38a83829e7cf0cc04beb6e5d39ce
title: APIkit for SOAP 1.7.0 Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/apikit/apikit-for-soap-1.7.0.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/apikit/apikit-for-soap-1.7.0
source_site: docs.mulesoft.com
content_type: documentation
content_hash: f5ce63bcdb44dd558d3ca36c7d05fa1616627353601810371f489bfbfd83342c
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# APIkit for SOAP 1.7.0 Release Notes

## [](#april-6-2026)April 6, 2026

## What’s New

- This release upgrades internal dependencies to address security vulnerabilities.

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.2 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Studio</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">7.2.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SOAP</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.1 and 1.2</p></td>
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
<td class="tableblock halign-left valign-top"><p class="tableblock">The Apache Commons Lang (<code>commons-lang3</code>) library is upgraded to version 3.18.0 to address security vulnerabilities.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-19174629</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The Gson (<code>com.google.code.gson:gson</code>) library is upgraded to version 2.12.0 to address security vulnerabilities.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-21508262</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The Log4j Core (<code>org.apache.logging.log4j:log4j-core</code>) library is upgraded to version 2.25.3 to address security vulnerabilities.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-21508262</p></td>
</tr>
</tbody>
</table>

## [](#see-also)See Also

- [APIkit for SOAP](https://docs.mulesoft.com/jp/apikit/latest/apikit-4-for-soap)
- [Salesforce Help](https://help.salesforce.com)
- [MuleSoft Services](https://www.mulesoft.com/support-and-services)
- [Known Issues](https://help.salesforce.com/s/issues)