---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 21ff4c8ee29eb9d95ba8073dfd80d89d4caf024d26717ac780f1ba59b827da56
title: APIkit for SOAP 3.0.0 Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/apikit/apikit-for-soap-3.0.0.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/apikit/apikit-for-soap-3.0.0
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 52e1a25fb9ed89a6edab8514d4d11c3034c72c286fb77eb2fbc9ceb2313f53a1
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# APIkit for SOAP 3.0.0 Release Notes

## [](#november-13-2026)November 13, 2026

## What’s New

- APIkit for SOAP now supports Spring 7. The module uses the Spring bus when the application provides Spring 7. Otherwise it uses the CXF bus, which doesn’t apply a `cxf.xml` file. Add Spring 7 as a shared library to keep `cxf.xml` customizations.
    
    For version selection and setup, see [Supply Spring to Apply cxf.xml](https://docs.mulesoft.com/jp/apikit/latest/apikit-4-for-soap#supply-spring-for-cxf-configuration).
- The Mule SOAP engine and Apache CXF libraries are upgraded to support Spring 7.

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
<td class="tableblock halign-left valign-top"><p class="tableblock">This release upgrades the Mule SOAP engine and Apache CXF libraries.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-24423699</p></td>
</tr>
</tbody>
</table>

## [](#see-also)See Also

- [APIkit for SOAP](https://docs.mulesoft.com/jp/apikit/latest/apikit-4-for-soap)
- [Salesforce Help](https://help.salesforce.com)
- [MuleSoft Services](https://www.mulesoft.com/support-and-services)
- [Known Issues](https://help.salesforce.com/s/issues)