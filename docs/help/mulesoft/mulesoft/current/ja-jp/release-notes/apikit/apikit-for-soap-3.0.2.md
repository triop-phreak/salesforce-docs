---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 4adc7aeaae55493b24a783ddd6b7f4538d25fcfe4aa0b1ebcb7e61983b67141c
title: APIkit for SOAP 3.0.2 Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/apikit/apikit-for-soap-3.0.2.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/apikit/apikit-for-soap-3.0.2
source_site: docs.mulesoft.com
content_type: documentation
content_hash: fa92534f0022cb3e9377e0e7586b8500e8c67e5e90ab7b03ffcf58c2f31a25d2
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# APIkit for SOAP 3.0.2 Release Notes

## [](#december-4-2026)December 4, 2026

## What’s New

- This release improves dependency resolution so APIkit for SOAP builds reliably in environments that restrict Maven to an approved list of repositories.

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.9.11 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Studio</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">7.21.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SOAP</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.1 and 1.2</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">17</p></td>
</tr>
</tbody>
</table>

## Fixed Issues

<table class="tableblock frame-all grid-all" style="width: 70%;">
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
<td class="tableblock halign-left valign-top"><p class="tableblock">APIkit for SOAP no longer publishes private Maven repositories in its POM, and it no longer pulls OpenSAML POMs from external repositories.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-25000918</p></td>
</tr>
</tbody>
</table>

## [](#see-also)See Also

- [APIkit for SOAP](https://docs.mulesoft.com/jp/apikit/latest/apikit-4-for-soap)
- [Salesforce Help](https://help.salesforce.com)
- [MuleSoft Services](https://www.mulesoft.com/support-and-services)
- [Known Issues](https://help.salesforce.com/s/issues)