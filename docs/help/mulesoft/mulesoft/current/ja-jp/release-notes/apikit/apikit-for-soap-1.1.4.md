---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 82898ec639a11bd011d51d6b967fa4f4f416c7c6717a047abd45ded7112c9232
title: APIkit for SOAP 1.1.4 Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/apikit/apikit-for-soap-1.1.4.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/apikit/apikit-for-soap-1.1.4
source_site: docs.mulesoft.com
content_type: documentation
content_hash: a96e6083a62c26d9b5fe1b98622947d627b064685526022fe7a67fd15d0c9b8b
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# APIkit for SOAP 1.1.4 Release Notes

**August 31, 2018**

This version of APIkit for SOAP includes bug fixes.

For Anypoint Studio, this version is distributed as Anypoint APIkit SOAP Extension 1.2.2.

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

- Error message improved when selecting an invalid WSDL file.
- XSD and WSDL files are not being imported when creating a Mule project using WSDL.
- Blank spaces in XSD folder names are created with %20 instead of blank spaces.
- SoapKit Tooling fail in Studio 7.2.0.
- Avoid Connection Server Error when SOAP Version is wrong.
- SOAPKit tooling error in Studio Console when scaffolding a WSDL file.

## [](#see-also)See Also

- [MuleSoft Trailblazer Community](https://trailhead.salesforce.com/trailblazer-community/neighborhoods/mulesoft)
- [Known Issues](https://help.salesforce.com/s/issues)