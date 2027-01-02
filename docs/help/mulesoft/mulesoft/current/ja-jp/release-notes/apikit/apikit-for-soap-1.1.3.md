---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: e8a719a58265a87407d6b3783091bfc1d2ac4c447352801d7894c6a7415025e5
title: APIkit for SOAP 1.1.3 Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/apikit/apikit-for-soap-1.1.3.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/apikit/apikit-for-soap-1.1.3
source_site: docs.mulesoft.com
content_type: documentation
content_hash: f27efc603e100cfb1fc5c53cb2ac6eafeb47bb39116fe2a1926770f83722c579
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# APIkit for SOAP 1.1.3 Release Notes

**July 24, 2018**

This version of APIkit for SOAP includes bug fixes.

For Anypoint Studio, this version is distributed as Anypoint APIkit SOAP Extension 1.1.3.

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

- Use currentThread().classloader to load WSDL.
- WSDL and xsd resources are now included in mule-artifact.json.
- Backport: APIKIT For SOAP is not routing to the correct flow when no soapAction defined.
- Scaffolder does not load the full WSDL definition with references.
- Upgrade WSDLParser version in SOAPKIT for M4.
- Failed to deploy artifact `[soap-exp-api]` when creating a Mule application based on WSDL.
- Referenced WSDL and XSD are not copied to `/api` during scaffolding.

## [](#see-also)See Also

- [MuleSoft Trailblazer Community](https://trailhead.salesforce.com/trailblazer-community/neighborhoods/mulesoft)
- [Known Issues](https://help.salesforce.com/s/issues)