---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: fc85700d07933ee52a3ca303924a6e1c6b8cea05fad1f32a7f8fe1d33c061bc6
title: APIkit for Mule 4 1.13.6 Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/apikit/apikit-4.1.13.6-release-notes.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/apikit/apikit-4.1.13.6-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 0e39a5cf5d1e0bcdd0064536c61b26fc322457063c3013c2fe01270e6c86941a
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# APIkit for Mule 4 1.13.6 Release Notes

## [](#november-19-2026)November 19, 2026

## What’s New

- This release upgrades API Console to address reported security vulnerabilities.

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
<td class="tableblock halign-left valign-top"><p class="tableblock">6.6.900</p></td>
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
<td class="tableblock halign-left valign-top"><p class="tableblock">This release upgrades API Console, which upgrades the <strong>DOMPurify</strong>, <strong>js-yaml</strong>, and <strong>marked</strong> packages to address reported security vulnerabilities.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-24789474, W-24789475, W-24789477</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The published POM no longer references the mule-private repository, so Maven resolves APIkit dependencies without a 401 Unauthorized error.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-24882203</p></td>
</tr>
</tbody>
</table>

## [](#see-also)See Also

- [APIkit for REST](https://docs.mulesoft.com/jp/apikit/latest/apikit-4-for-rest)
- [Salesforce Help](https://help.salesforce.com)
- [MuleSoft Services](https://www.mulesoft.com/support-and-services)
- [Known Issues](https://help.salesforce.com/s/issues)