---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 9e9838aebec88a546c9d73f0cf9bc4417a90e262b5ddce07832ae9c239835d1c
title: MUnit 3.7.2 Release Notes (Deprecated)
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/munit/munit-3.7.2-release-notes.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/munit/munit-3.7.2-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 07382e05603f4b05f17e707bb223104138e8ec2629df0c123fa0b32beb37c81c
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# MUnit 3.7.2 Release Notes (Deprecated)

MUnit is a Mule application testing framework that enables you to build automated tests for your integrations and APIs.

<table><tbody><tr><td class="icon"><i class="fa icon-important" title="Important"></i></td><td class="content">MUnit 3.7.2 contains a dependency issue. Do not use this version. Use <a href="https://docs.mulesoft.com/jp/release-notes/munit/munit-3.7.3-release-notes" class="xref page">MUnit 3.7.3</a> instead.</td></tr></tbody></table>

## [](#july-15-2026)July 15, 2026

## What’s New

- Distinct MUnit and MUnit Maven Plugin Properties
    
    The `munit.runtimeVersion` property replaces the now-deprecated `runtimeVersion` property. The `runtimeVersion` property remains supported, and if you use it, MUnit displays a warning message indicating that it’s deprecated and that you must migrate to `munit.runtimeVersion`. For more information, see the [MUnit Maven Plugin](https://docs.mulesoft.com/munit/latest/munit-maven-plugin).
- MUnit 3.7.2 updates some dependencies to address reported security vulnerabilities.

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