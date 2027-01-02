---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: b9cfeef7d225b6e33a85b2d145580a338193309e7d83a5672de53496a0643289
title: APIkit for SOAP 1.6.0 Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/apikit/apikit-for-soap-1.6.0.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/apikit/apikit-for-soap-1.6.0
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 62ac28f3415f2109012729a0ba43d4661619453525e7a5191ad73f0eba49355c
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# APIkit for SOAP 1.6.0 Release Notes

## [](#january-31-2025)January 31, 2025

## What’s New

- In alignment with the release of Mule runtime engine 4.9, APIkit for SOAP 1.6.0 and later drops support for the `SoapSdk` and `SoapService` components.
    
    APIkit for SOAP 1.6.0 and later uses the `SoapClient` component instead of using the `SoapSdk` and `SoapService` components so you don’t use components that have known vulnerabilities.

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.2 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Studio</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">7.2.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SOAP</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.1 and 1.2</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
</tr>
</tbody>
</table>

## Fixed Issues

<table class="tableblock frame-all grid-all stretch">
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
<td class="tableblock halign-left valign-top"><p class="tableblock">APIkit for SOAP now handles <strong>C0 control characters</strong>, which are supported in XML 1.1.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-17241557</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The SOAP router no longer omits the prolog tag from the XML SOAP response during transformation.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-17084554</p></td>
</tr>
</tbody>
</table>

## [](#see-also)See Also

- [APIkit for SOAP](https://docs.mulesoft.com/jp/apikit/latest/apikit-4-for-soap)
- [Salesforce Help](https://help.salesforce.com)
- [MuleSoft Services](https://www.mulesoft.com/support-and-services)
- [Known Issues](https://help.salesforce.com/s/issues)