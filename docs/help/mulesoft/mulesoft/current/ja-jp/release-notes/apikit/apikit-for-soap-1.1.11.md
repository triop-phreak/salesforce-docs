---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: e809c8d94aa2fe798115973f293582188ad62d6cd51e3fb6ce64bb8c2e803f90
title: APIkit for SOAP 1.1.11 Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/apikit/apikit-for-soap-1.1.11.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/apikit/apikit-for-soap-1.1.11
source_site: docs.mulesoft.com
content_type: documentation
content_hash: ef03b4369139c2ae1ab5852ab58f912cdbb504492da8545f480df63017f555ee
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# APIkit for SOAP 1.1.11 Release Notes

**February 6, 2019**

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

- Fixed issue that prevented metadata from working when importing a project created in Windows.
- Fixed issue that caused SOAP APIkit to return a `200 Status Code` for `Schema Validation Fault`.
- Fixed issue that caused an error in SOAP operation to return `SOAP fault` but to not trigger a `<http:error-response>` and `</http:error>`, and to return a `HTTP Status 200` response.
- Fixed issue causing a `Unbound namespace prefix` error for working Mule applications.

## [](#see-also)See Also

- [MuleSoft Trailblazer Community](https://trailhead.salesforce.com/trailblazer-community/neighborhoods/mulesoft)
- [Known Issues](https://help.salesforce.com/s/issues)