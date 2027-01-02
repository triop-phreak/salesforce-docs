---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 188e788e3e520676e4b1870f04195fb20fb8a35e19a76b2eac466849415fcb5a
title: Mule Maven Plugin 4.3.1 Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/mule-maven-plugin/mule-maven-plugin-4.3.1-release-notes.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/mule-maven-plugin/mule-maven-plugin-4.3.1-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 85d29ba81256f4bda71731a5a639ec923c4d15b5e0c2dd6c9e56961a074b8d45
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# Mule Maven Plugin 4.3.1 Release Notes

The Mule Maven plugin enables you to integrate the packaging and deployment of your Mule applications with your Maven lifecycle.

Mule Maven Plugin 4.3.1 implements all security updates and bug fixes from 4.3.0.

## [](#october-25-2024)October 25, 2024

## [](#hardware-and-software-requirements)Hardware and Software Requirements

- Microsoft Windows 10
- Apple macOS X 10.15.0+
- Linux (tested on Ubuntu 22)
- Java 8, 11, and 17
- Maven 3.9.0 to 3.9.8

## Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule runtime engine</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.3 or later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Studio</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">7.x</p></td>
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
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>Apache5Connector</code> no longer fails when deploying to CloudHub.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-16911016</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Mule Maven plugin 4.3.0 no longer fails with the <code>java.lang.String cannot be cast to java.lang.Number</code> error.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-16909521</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#see-also)See Also

- [Salesforce Help](https://help.salesforce.com)
- [MuleSoft Services](https://www.mulesoft.com/support-and-services)
- [Known Issues](https://help.salesforce.com/s/issues)
- [Mule Maven Plugin](https://docs.mulesoft.com/mule-runtime/latest/mmp-concept)