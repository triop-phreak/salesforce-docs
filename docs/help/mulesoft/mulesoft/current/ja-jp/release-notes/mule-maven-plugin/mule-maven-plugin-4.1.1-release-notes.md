---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 3b32dd765b7b293faea840177106f36f43b21b4d9497fd7345d3daafdac85d82
title: Mule Maven Plugin 4.1.1 Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/mule-maven-plugin/mule-maven-plugin-4.1.1-release-notes.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/mule-maven-plugin/mule-maven-plugin-4.1.1-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 2aaa44e4dd104c5d9ac584512c2c7e6bdb7abe433bf9efd6ecbbc3857c3cb7cd
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# Mule Maven Plugin 4.1.1 Release Notes

The Mule Maven plugin enables you to integrate the packaging and deployment of your Mule applications with your Maven lifecycle.

Mule Maven Plugin 4.1.1 implements all security updates and bug fixes from 4.1.0.

## [](#february-20-2024)February 20, 2024

## [](#hardware-and-software-requirements)Hardware and Software Requirements

- Microsoft Windows 10
- Apple Mac OS X 10.15.0+
- Linux (tested on Ubuntu 15)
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
<p>The plugin now allows you to configure the <code>javaVersion</code> and <code>releaseChannel</code> in your CloudHub 2.0 deployment.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-15060415</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Null Validation is now removed for <code>muleVersion</code>.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-15060386</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#see-also)See Also

- [Salesforce Help](https://help.salesforce.com)
- [MuleSoft Services](https://www.mulesoft.com/support-and-services)
- [Mule Maven Plugin](https://docs.mulesoft.com/mule-runtime/latest/mmp-concept)
- [Known Issues](https://help.salesforce.com/s/issues)