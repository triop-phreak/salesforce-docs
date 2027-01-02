---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 91cd0f86f3bfd87e965034ca3fd5dbf4eb21e168a676b39fe00d5dce7dda1117
title: MUnit 3.7.3 Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/munit/munit-3.7.3-release-notes.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/munit/munit-3.7.3-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: b4cf5f9262ffcb73ecdf74dc236e2ec6f651af8cf7350a9b3fee8031f8f6798f
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# MUnit 3.7.3 Release Notes

MUnit is a Mule application testing framework that enables you to build automated tests for your integrations and APIs.

## [](#july-21-2026)July 21, 2026

## What’s New

- MUnit 3.7.3 updates dependencies to fix a dependency issue introduced in [MUnit 3.7.2](https://docs.mulesoft.com/jp/release-notes/munit/munit-3.7.2-release-notes). Use MUnit 3.7.3 instead of 3.7.2.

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
<td class="tableblock halign-left valign-top"><p class="tableblock">Maven</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3.9.0 to 3.9.15</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule runtime engine</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.3 and later* (on 4.9.x, use 4.9.9 or later)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, 17, and 21</p></td>
</tr>
</tbody>
</table>

\* Compatibility includes support for the latest patch releases of Mule runtime 4.3 and later.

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
<p>The <code>httpcore5</code> dependency is updated to address reported security vulnerabilities.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23333305</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <code>plexus-utils</code> dependency is updated to address a reported security vulnerability.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22180688</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The transitive <code>aircompressor</code> dependency is updated to address a reported security vulnerability.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21322135</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Other MUnit dependencies are updated to their latest versions to address reported security vulnerabilities.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-3300013</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#see-also)See Also

- [MUnit](https://docs.mulesoft.com/munit/latest/)
- [Salesforce Help](https://help.salesforce.com)
- [MuleSoft Services](https://www.mulesoft.com/support-and-services)
- [Known Issues](https://help.salesforce.com/s/issues)