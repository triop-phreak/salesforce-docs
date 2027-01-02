---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 2bbc4eb52a001ad0665675e863cffd9110b94770a006401ac7052a4aed715f41
title: Mule Maven Plugin 4.10.5 Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/mule-maven-plugin/mule-maven-plugin-4.10.5-release-notes.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/mule-maven-plugin/mule-maven-plugin-4.10.5-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: eb755538e7c1cf4387cbdee702cf197902339790aeae4b5c4950876566ae3289
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# Mule Maven Plugin 4.10.5 Release Notes

Use the Mule Maven plugin to integrate the packaging and deployment of your Mule applications with your Maven lifecycle.

Mule Maven Plugin 4.10.5 implements all security updates and bug fixes from 4.10.4.

## [](#december-15-2026)December 15, 2026

## [](#hardware-and-software-requirements)Hardware and Software Requirements

- Microsoft Windows 10
- Apple macOS X 10.15.0+
- Linux (tested on Ubuntu 22)
- Java 8, 11, 17, and 21
- Maven 3.9.0 to 3.10.0

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">Mule Maven plugin supports Java 8, 11, 17, and 21. The <code>minMuleVersion</code> specified in your Mule application must be compatible with the Java version used to run the plugin.</td></tr></tbody></table>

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
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule Maven plugin no longer sets the first domain of the target as the <code>publicUrl</code> when <code>generateDefaultPublicUrl</code> is set to <code>false</code> in Runtime Fabric and CloudHub 2.0 deployments. Previously, when <code>http/inbound/publicUrl</code> wasn’t configured, the plugin always set the first domain of the target as the <code>publicUrl</code>, even when <code>generateDefaultPublicUrl</code> was set to <code>false</code>.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-25087194</p></td>
</tr>
</tbody>
</table>

## [](#see-also)See Also

- [Salesforce Help](https://help.salesforce.com)
- [MuleSoft Services](https://www.mulesoft.com/support-and-services)
- [Known Issues](https://help.salesforce.com/s/issues)
- [Mule Maven Plugin](https://docs.mulesoft.com/mule-runtime/latest/mmp-concept)