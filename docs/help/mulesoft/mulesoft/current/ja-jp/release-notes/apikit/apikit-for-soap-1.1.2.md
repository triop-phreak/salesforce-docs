---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 429952dea609e43ef4fc5abd484b88192ddcc3998751c47e1c825466ea72063e
title: APIkit for SOAP 1.1.2 Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/apikit/apikit-for-soap-1.1.2.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/apikit/apikit-for-soap-1.1.2
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 6cc6049f08f27fb2916c22b16f1a53fa478fb44b3ce181b4733d335bf6a9be86
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# APIkit for SOAP 1.1.2 Release Notes

**April 3, 2018**

This version of APIkit for SOAP includes a fix to the runtime.

For Anypoint Studio, this version is distributed as Anypoint APIkit SOAP Extension 1.1.2.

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

## [](#fixed-in-this-release)Fixed in This Release

- RuntimeException error creating a Config from scratch. (APIKITSOAP-168)
- WSDL from URL not working. (APIKITSOAP-169)
- Sometimes scaffolding of flows in Windows does not work. (APIKITSOAP-170)
- Metadata Keys in Windows do not work, the Service and Port combo boxes are never populated with values. (APIKITSOAP-171)
- Fixed Fault Metadata behavior. (APIKITSOAP-176)

## [](#see-also)See Also

- [MuleSoft Trailblazer Community](https://trailhead.salesforce.com/trailblazer-community/neighborhoods/mulesoft)
- [Salesforce Help](https://help.salesforce.com)
- [Known Issues](https://help.salesforce.com/s/issues)