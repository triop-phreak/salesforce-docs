---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 32518512f3dd771671662978c34286448156ef3cbadb9a7fb8921bae062c4d6a
title: Microsoft Dynamics AX 2012 Connector Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/connector/ms-dynamics-ax-connector-release-notes-mule-4.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/connector/ms-dynamics-ax-connector-release-notes-mule-4
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 3296a6f92c4928d97342befe00ca4b4c4251eeed87c057737affd35eacff7509
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# Microsoft Dynamics AX 2012 Connector Release Notes

Support Category: [Select](https://www.salesforce.com/en-us/wp-content/uploads/sites/4/documents/legal/Agreements/versioning-back-support-policy.pdf)

Guide: [Microsoft Dynamics AX Connector User Guide](https://docs.mulesoft.com/microsoft-dynamics-ax-connector/latest/)

## [](#3-0-0)3.0.0

**October 26, 2026**

### What’s New

- This connector is now compatible with Java 17 only.
- Metadata, query, and document SOAP calls now go through the Mule SOAP engine, instead of a direct Apache CXF 3 client. Call context, the routing header (sent once), basic authentication, gzip, and certificate-name checking now use the Mule HTTP dispatcher. Operation names and the `microsoft-dynamics-ax` configuration prefix are unchanged.
    
    For more information, see [Gateway Username Password Connection Type](https://docs.mulesoft.com/microsoft-dynamics-ax-connector/latest/ms-dynamics-ax-connector-reference#gatewayUsernamePassword), [Query Table](https://docs.mulesoft.com/microsoft-dynamics-ax-connector/latest/ms-dynamics-ax-connector-reference#queryTable), [Static Query](https://docs.mulesoft.com/microsoft-dynamics-ax-connector/latest/ms-dynamics-ax-connector-reference#staticQuery), and [Invoke Document Service Operation](https://docs.mulesoft.com/microsoft-dynamics-ax-connector/latest/ms-dynamics-ax-connector-reference#invokeDocumentServiceOperation).
- Generated client stubs now use Jakarta XML APIs, instead of Java EE XML APIs.
- Imported WSDL and schema documents are now parsed with the same XXE-hardened XML builder as the root document.
- When a host cannot be resolved, the connection test still appends `Unknown host:` and the host from the exception. If the failure is an unresolved address with no host string, the message uses the **Aos Server Name** value. This release doesn’t add error types.

For more information about how to upgrade, see [Upgrading and Migrating Microsoft Dynamics AX 2012 Connector to 3.x](https://docs.mulesoft.com/microsoft-dynamics-ax-connector/latest/ms-dynamics-ax-connector-upgrade-migrate).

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.9.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">17</p></td>
</tr>
</tbody>
</table>

### Fixed Issues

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
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>These libraries are upgraded to address reported security vulnerabilities:</p>
</div>
<div class="ulist">
<ul>
<li>
<p>The Gson library is upgraded to version 2.14.0.</p>
</li>
<li>
<p>The ASM library is upgraded to version 9.11.1.</p>
</li>
<li>
<p>The Jetty HTTP, I/O, security, server, session, utility, XML, EE web application, EE 10 servlet, and EE 10 web application libraries are upgraded to version 12.1.14.</p>
</li>
<li>
<p>The Apache Commons Lang library is upgraded to version 3.21.0.</p>
</li>
<li>
<p>The Jakarta XML Binding API is upgraded to version 4.0.5.</p>
</li>
<li>
<p>The Jakarta XML Web Services API is upgraded to version 4.0.3.</p>
</li>
<li>
<p>The Jakarta JWS API is upgraded to version 3.0.0.</p>
</li>
<li>
<p>The Jakarta Annotation API is upgraded to version 2.1.1.</p>
</li>
<li>
<p>The JAXB runtime is upgraded to version 4.0.9.</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-24406484, W-3300013</p></td>
</tr>
</tbody>
</table>

## [](#2-0-7)2.0.7

**September 18, 2026**

### What’s New

- This release includes general security fixes.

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
</tr>
</tbody>
</table>

### Fixed Issues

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
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <code>neethi</code> library is upgraded to version 3.2.3 to address reported security vulnerabilities.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-24113945</p></td>
</tr>
</tbody>
</table>

## [](#2-0-6)2.0.6

**August 17, 2026**

### What’s New

- This connector version requires Mule runtime 4.6.22 or later if you’re using Mule 4.6.x, or Mule runtime 4.9.9 or later if you’re using Mule 4.9.x. If you prefer not to upgrade your Mule runtime, use the connector version released immediately after this one.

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
</tr>
</tbody>
</table>

## [](#2-0-5)2.0.5

**August 15, 2024**

### What’s New

- This connector is now compatible with Java 17.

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
</tr>
</tbody>
</table>

## [](#2-0-4)2.0.4

**September 20, 2021**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
</tbody>
</table>

### Fixed Issues

<table class="tableblock frame-all grid-all" style="width: 70%;">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Optimized the connector to improve its overall stability and performance.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CONN-8802</p></td>
</tr>
</tbody>
</table>

## [](#2-0-3)2.0.3

**November 18, 2020**

### [](#compatibility-6)Compatibility

Microsoft Dynamics AX 2012 Connector is compatible with:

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
</tbody>
</table>

### [](#fixed-issues-4)Fixed Issues

- Fixed the Apache `cxf-rt-transports-http` vulnerability issue.

## [](#2-0-2)2.0.2

**May 8, 2020**

### [](#compatibility-7)Compatibility

Microsoft Dynamics AX 2012 Connector is compatible with:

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
</tbody>
</table>

### [](#fixed-issues-5)Fixed Issues

- Deleted the following dependency to fix vulnerability issues (CONN-5896):
    
    - `org.apache.servicemix.jbi:org.apache.servicemix.jbi.commands:1.6.1`

## [](#2-0-1)2.0.1

**May 4, 2020**

### [](#compatibility-8)Compatibility

Microsoft Dynamics AX 2012 Connector is compatible with:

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
</tbody>
</table>

### [](#fixed-issues-6)Fixed Issues

- Upgraded the following dependencies to fix vulnerability issues (CONN-5896):
    
    - `com.fasterxml.woodstox:woodstox-core:5.0.3` to `com.fasterxml.woodstox:woodstox-core:5.3.0`
    - `org.apache.cxf:cxf-core:3.2.2` to `org.apache.cxf:cxf-core:3.2.11`
- Resolved potential XEE attacks (INFOSEC-13658)

## [](#2-0-0)2.0.0

**March 23, 2018**

New release of the Microsoft Dynamics Ax version.

Supported operations:

- Query Table
- Static Query
- Invoke Document Service Operation

### [](#compatibility-9)Compatibility

- Mule 4.1 and later
- Anypoint Studio 7 and later

## [](#see-also)See Also

- [Salesforce Help](https://help.salesforce.com)
- [MuleSoft Services](https://www.mulesoft.com/support-and-services)
- [Known Issues](https://help.salesforce.com/s/issues)