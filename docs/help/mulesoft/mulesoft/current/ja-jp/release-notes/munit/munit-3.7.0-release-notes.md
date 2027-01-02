---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 9e40c11939e5aa7f381449f212d494fc583c3e227144b77d4e3e2d4fd2b7de46
title: MUnit 3.7.0 Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/munit/munit-3.7.0-release-notes.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/munit/munit-3.7.0-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 003cb803c46e610818e0a10484a1beb3ef4e231fdd4695b72b7a321f9fc8166d
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# MUnit 3.7.0 Release Notes

MUnit is a Mule application testing framework that enables you to build automated tests for your integrations and APIs.

## [](#february-3-2026)February 3, 2026

## What’s New

- Standardized Assertion Error Mapping
    
    You can now catch and manage assertion failures using standard Mule on-error scopes. To better align with the Mule 4 error handling framework, MUnit now throws a native Mule error type, `MUNIT-TOOLS:ASSERTION_ERROR`, instead of the Java-based `java.lang.AssertionError` error.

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
<td class="tableblock halign-left valign-top"><p class="tableblock">3.8.1 to 3.9.10</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule runtime engine</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.3 and later*</p></td>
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
<p>Assertion failures are no longer incorrectly categorized as critical system errors in Mule runtime 4.11 and later.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-20874825</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>XML parsing errors in test files are now properly reported.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-20661580</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#see-also)See Also

- [MUnit](https://docs.mulesoft.com/munit/latest/)
- [Salesforce Help](https://help.salesforce.com)
- [MuleSoft Services](https://www.mulesoft.com/support-and-services)
- [Known Issues](https://help.salesforce.com/s/issues)