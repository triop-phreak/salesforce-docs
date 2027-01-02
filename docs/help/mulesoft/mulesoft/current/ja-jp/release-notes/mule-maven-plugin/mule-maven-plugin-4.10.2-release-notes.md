---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: e0ff8bad81971020aa739a529e8fb766eba4a7298ab436a5c2d2deaf4a791de8
title: Mule Maven Plugin 4.10.2 Release Notes (Deprecated)
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/mule-maven-plugin/mule-maven-plugin-4.10.2-release-notes.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/mule-maven-plugin/mule-maven-plugin-4.10.2-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 5a99c2d733f32c63122214d666090a73244d81dffe3876196cf82155ad6e40b9
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# Mule Maven Plugin 4.10.2 Release Notes (Deprecated)

Use the Mule Maven plugin to integrate the packaging and deployment of your Mule applications with your Maven lifecycle.

Mule Maven Plugin 4.10.2 implements all security updates and bug fixes from 4.10.1.

## [](#october-7-2026)October 7, 2026

## What’s New

- Mule Maven plugin now supports building and deploying applications that target Mule runtime engine 4.13.0. To build and deploy these applications, upgrade to Mule Maven plugin 4.10.2 or later. For more information, see [Mule Runtime Engine 4.13.0 Release Notes](https://docs.mulesoft.com/jp/release-notes/mule-runtime/mule-4.13.0-release-notes).

## [](#hardware-and-software-requirements)Hardware and Software Requirements

- Microsoft Windows 10
- Apple macOS X 10.15.0+
- Linux (tested on Ubuntu 22)
- Java 8, 11, 17, and 21
- Maven 3.9.0 to 3.9.15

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
<td class="tableblock halign-left valign-top"><p class="tableblock">Application properties configured in Runtime Manager are no longer cleared when you redeploy an application to on-premises servers by using <code>armDeployment</code>. The plugin now sends properties only when they’re defined in the plugin configuration.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-24207441</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The Mule Maven plugin now determines which Java versions are supported based on the <code>minMuleVersion</code> value declared in the <code>mule-artifact.json</code> file. The plugin uses this information to validate the <code>javaSpecificationVersions</code> value at build time.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-24192837</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The build now fails if <code>javaSpecificationVersions</code> in the <code>mule-artifact.json</code> file contains a Java version that the Mule version set in <code>minMuleVersion</code> doesn’t support. The plugin checks the Mule runtime engine support matrix, or a bundled copy for offline builds. To skip this validation, set <code>-DskipJavaVersionValidation=true</code>.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-24192843</p></td>
</tr>
</tbody>
</table>

## [](#see-also)See Also

- [Salesforce Help](https://help.salesforce.com)
- [MuleSoft Services](https://www.mulesoft.com/support-and-services)
- [Known Issues](https://help.salesforce.com/s/issues)
- [Mule Maven Plugin](https://docs.mulesoft.com/mule-runtime/latest/mmp-concept)