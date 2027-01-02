---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: f9737ab9c0a6a1746ff84ae151465ea191b4bb7d377a30b1852cbcba84cd745d
title: APIKit for SOAP 1.2.0 Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/apikit/apikit-for-soap-1.2.0.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/apikit/apikit-for-soap-1.2.0
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 9cd8ef250afcf200090a7a8cf67d4e9c00a88971443b29fe634c2110559b770a
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# APIKit for SOAP 1.2.0 Release Notes

**May 28, 2019**

This version of APIkit for SOAP includes the capability to set custom prefixes for the namespaces of the XML responses and bug fixes.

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

## [](#enhancements)Enhancements

- Added the capability to change namespaces prefixes on APIKit for SOAP responses

## [](#issues-fixed-in-this-release)Issues Fixed in this Release

- Fixed issue when payload set in an `on error propagate` for a SOAP Fault wasn’t returned to the caller.
- Fixed issue when `SOAPRouter` was not trowing any error and did not go in to the error handling block.
- Fixed issue when APIKit soap did not support simple type message parts on operations.

## [](#see-also)See Also

- [MuleSoft Trailblazer Community](https://trailhead.salesforce.com/trailblazer-community/neighborhoods/mulesoft)
- [Known Issues](https://help.salesforce.com/s/issues)