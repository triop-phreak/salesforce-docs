---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: a24254efc2494bc954e043d8b1d17a0681bfa96d5f11b73eadc2d978d16db817
title: APIkit for SOAP 1.1.9 Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/apikit/apikit-for-soap-1.1.9.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/apikit/apikit-for-soap-1.1.9
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 57c5819b2536954381871d2be173d831448d753893b35e2ecc76807108aa482f
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# APIkit for SOAP 1.1.9 Release Notes

**January 28, 2019**

This version of APIkit for SOAP includes bug fixes.

## [](#compatibility)Compatibility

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
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule Runtime</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Studio</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">7.1.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SOAP</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.1 and 1.2</p></td>
</tr>
</tbody>
</table>

## [](#issues-fixed-in-this-release)Issues Fixed in this Release

- Fixed issue where APIKit was not propagating the variables and attributes set in the flow preventing to set a dynamic HTTP status code.  
    The status code is now reachable using the variable `protocolHeader`.
- Fixed issue where the SOAP Router was not validating headers.

## [](#see-also)See Also

- [MuleSoft Trailblazer Community](https://trailhead.salesforce.com/trailblazer-community/neighborhoods/mulesoft)
- [Known Issues](https://help.salesforce.com/s/issues)