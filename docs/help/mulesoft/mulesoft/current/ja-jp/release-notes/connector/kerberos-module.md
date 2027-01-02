---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 689d5a9c69503bd251e5b3c20c844544e0fb27d19597dc16da11e574a08348b4
title: Kerberos Module Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/connector/kerberos-module.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/connector/kerberos-module
source_site: docs.mulesoft.com
content_type: documentation
content_hash: d6e17f5f76e587e0e345e39d8cab69d272c8719dd963e2480d6cdeb926b24b21
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# Kerberos Module Release Notes

Support Category: [Select](https://www.salesforce.com/en-us/wp-content/uploads/sites/4/documents/legal/Agreements/versioning-back-support-policy.pdf)

Use the Kerberos Module to add Kerberos (SPNEGO) proxy authentication support to the Mule HTTP Connector.

Guide: [Kerberos Module User Guide](https://docs.mulesoft.com/kerberos-module/latest/)

## [](#1-0-1)1.0.1

**August 4, 2026**

### Fixed Issues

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
<td class="tableblock halign-left valign-top"><p class="tableblock">Kerberos proxy authentication no longer fails when the proxy requires the standard <code>HTTP/host@REALM</code> service principal. The service principal name is now built using the Kerberos principal name type, so authentication succeeds against proxies that expect the standard service principal name form.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-22844997</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Proxy authentication no longer fails intermittently on reused (keep-alive) connections, where repeated requests over the same connection could alternate between success and failure.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-23384507</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Proxy authentication no longer fails when the proxy returns the <code>Negotiate</code> authentication scheme in non-standard letter casing. The scheme is now recognized regardless of casing.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-23384757</p></td>
</tr>
</tbody>
</table>

### Compatibility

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
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.12.2 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">HTTP Connector</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.11.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">17</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Netty HTTP Service</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0.5.2 and later</p></td>
</tr>
</tbody>
</table>

## [](#1-0-0)1.0.0

**October 22, 2025**

### Compatibility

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
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.10.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">HTTP Connector</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.11.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">17</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Netty HTTP Service</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0.3.0 and later</p></td>
</tr>
</tbody>
</table>

## [](#see-also)See Also

- [Salesforce Help](https://help.salesforce.com)
- [MuleSoft Services](https://www.mulesoft.com/support-and-services)
- [Known Issues](https://help.salesforce.com/s/issues)