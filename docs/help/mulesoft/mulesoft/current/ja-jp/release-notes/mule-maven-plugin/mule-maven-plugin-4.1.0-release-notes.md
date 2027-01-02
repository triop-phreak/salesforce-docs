---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: e622dc07595e3f505267c5a62b5be13a691d0521f885abd508b2bf62facc92d4
title: Mule Maven Plugin 4.1.0 Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/mule-maven-plugin/mule-maven-plugin-4.1.0-release-notes.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/mule-maven-plugin/mule-maven-plugin-4.1.0-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 178f3b6e8eb713a47667c32365f93a375244890d11ba0cc22f9a4018f089ebfd
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# Mule Maven Plugin 4.1.0 Release Notes

The Mule Maven plugin enables you to integrate the packaging and deployment of your Mule applications with your Maven lifecycle.

Mule Maven Plugin 4.1.0 implements all security updates and bug fixes from 4.0.0.

## [](#february-6-2024)February 6, 2024

## What’s New

- Mule Maven plugin now supports Mule runtime version schema and all associated tags. This incorporation doesn’t break existing CI/CD pipelines.
- Reported security vulnerabilities are now fixed.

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
<p><code>disableCloudhubLogs</code> now uses a default value, overriding the value configured if the parameter isn’t present in the POM file.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-14653854</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The error "Could not find imported resource" no longer occurs during the build.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-14673992</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>NullPointerException</code> in XSD parsing no longer occurs when a schema defines <code>minVersion</code>/<code>maxVersion</code>.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-14748090</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>NullPointerException</code> no longer occurs when deploying to CloudHub 2.0.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-14853621</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The plugin now allows you to configure the Java version and release channel in your CloudHub deployment.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-14137736</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Duplicate validations of the Mule version in Mule Maven plugin no longer occur. Validations are now done by the internal API, allowing you to configure the Java and channel versions when deploying.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-14137714</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#see-also)See Also

- [Salesforce Help](https://help.salesforce.com)
- [MuleSoft Services](https://www.mulesoft.com/support-and-services)
- [Mule Maven Plugin](https://docs.mulesoft.com/mule-runtime/latest/mmp-concept)
- [Known Issues](https://help.salesforce.com/s/issues)