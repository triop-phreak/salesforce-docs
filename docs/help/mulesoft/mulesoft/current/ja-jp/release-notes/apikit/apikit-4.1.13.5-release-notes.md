---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: c528f04cb87cd7025017bdacde47865ec21ffa64737f9c2b3ecf7e5aed414863
title: APIkit for Mule 4 1.13.5 Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/apikit/apikit-4.1.13.5-release-notes.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/apikit/apikit-4.1.13.5-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: f23aff706452a7efd827278531cf1c54bca97f628e45d8d70430a0605d267c80
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# APIkit for Mule 4 1.13.5 Release Notes

## [](#november-12-2026)November 12, 2026

## What’s New

- This release upgrades some libraries to address reported security vulnerabilities.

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.5 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Studio</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">7.2 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
</tr>
</tbody>
</table>

### [](#dependencies)Dependencies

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
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint API Console</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">6.6.500</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">AML Modeling Framework (AMF)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://github.com/aml-org/amf/releases/tag/5.16.0">5.16.0</a></p></td>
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
<td class="tableblock halign-left valign-top"><p class="tableblock">APIkit upgrades the <strong>Google Guava</strong> library to version 33.8.0-jre and the <strong>commons-collections</strong> library to version 4.6.0 to address reported security vulnerabilities.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-24791672</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">API Console now continues to show <code>!include</code> examples after you reload the console as expected.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-24791819</p></td>
</tr>
</tbody>
</table>

## [](#see-also)See Also

- [APIkit for REST](https://docs.mulesoft.com/jp/apikit/latest/apikit-4-for-rest)
- [Salesforce Help](https://help.salesforce.com)
- [MuleSoft Services](https://www.mulesoft.com/support-and-services)
- [Known Issues](https://help.salesforce.com/s/issues)