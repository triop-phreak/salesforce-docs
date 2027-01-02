---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: a98f9a063587231bb17f0712cddcbe5b8694accef2c26f1faa7efe4a3c47c745
title: MUnit 3.7.1 Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/munit/munit-3.7.1-release-notes.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/munit/munit-3.7.1-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 3ea524c74b3138776cfefeffce5e8b321e948df7a09e37e41bcea25595eedeb4
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# MUnit 3.7.1 Release Notes

MUnit is a Mule application testing framework that enables you to build automated tests for your integrations and APIs.

## [](#may-11-2026)May 11, 2026

## What’s New

MUnit 3.7.1 updates some dependencies to address reported security vulnerabilities.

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
<td class="tableblock halign-left valign-top"><p class="tableblock">3.8.1 to 3.9.15</p></td>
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
<p>The <code>avro</code> dependency is updated to address a reported vulnerability.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22194212</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <code>plexus-utils</code> dependency is updated to address a reported vulnerability.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22180688</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The transitive <code>aircompressor</code> dependency is updated to address a reported vulnerability.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21322135</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <code>log4j</code> dependency is updated to address a reported vulnerability.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21562458</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#see-also)See Also

- [MUnit](https://docs.mulesoft.com/munit/latest/)
- [Salesforce Help](https://help.salesforce.com)
- [MuleSoft Services](https://www.mulesoft.com/support-and-services)
- [Known Issues](https://help.salesforce.com/s/issues)