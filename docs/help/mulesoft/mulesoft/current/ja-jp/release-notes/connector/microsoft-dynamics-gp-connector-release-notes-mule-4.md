---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 99ce085c091c1f87953bd59af91dd5a2aef9a4c7c9e82aad3aa00042c6c6ac0a
title: Microsoft Dynamics GP Connector Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/connector/microsoft-dynamics-gp-connector-release-notes-mule-4.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/connector/microsoft-dynamics-gp-connector-release-notes-mule-4
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 34c41ea605408160cdb8c968199af829623d829b919fa5456bfd24cf13907967
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# Microsoft Dynamics GP Connector Release Notes

Support Category: [Select](https://www.salesforce.com/en-us/wp-content/uploads/sites/4/documents/legal/Agreements/versioning-back-support-policy.pdf)

Anypoint Connector for Microsoft Dynamics GP (Microsoft Dynamics GP Connector) enables Mule runtime engine (Mule) apps to interact with Microsoft Dynamics Great Plains (GP) Web Services.

Guide: [Microsoft Dynamics GP Connector](https://docs.mulesoft.com/microsoft-dynamics-gp-connector/latest/)  
Reference: [Microsoft Dynamics GP Connector Reference](https://docs.mulesoft.com/microsoft-dynamics-gp-connector/latest/ms-dynamics-gp-connector-reference)

## [](#3-0-0)3.0.0

**October 21, 2026**

### What’s New

- This connector is now compatible with Java 17 only.
- Connector failures are now reported as `DYNAMICSGP:DYNAMICSGP_INTERNAL`, instead of `DYNAMICSGP:UNKNOWN`. A condition on `ANY` still matches `DYNAMICSGP:DYNAMICSGP_INTERNAL` and `DYNAMICSGP:XML_PARSING`. A handler that names `DYNAMICSGP:UNKNOWN` doesn’t match this release.
- You can now set optional **Timeout unit**, **Connection timeout**, and **Read timeout** fields on the [Default Configuration](https://docs.mulesoft.com/microsoft-dynamics-gp-connector/latest/ms-dynamics-gp-connector-reference#config) Advanced tab. Each operation can override these values in the **Timeout Override** group on the Advanced tab. An override applies when you set **Connection Timeout** or **Read Timeout**. When you don’t set those values, the Kerberos Authentication **Timeout Configuration** values remain in effect.
- Generated sources and WSDL bindings now use Jakarta XML packages, instead of Java EE packages. Operation names, the XML namespace, and the `dynamicsgp` configuration prefix are unchanged.

For more information about how to upgrade, see [Upgrading and Migrating Microsoft Dynamics GP Connector to 3.x](https://docs.mulesoft.com/microsoft-dynamics-gp-connector/latest/ms-dynamics-gp-connector-upgrade-migrate).

### Compatibility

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
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.9.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">17</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">MS Dynamics GP</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>2010 R2</p>
</li>
<li>
<p>2013 (Version 12)</p>
</li>
<li>
<p>2013 R2</p>
</li>
<li>
<p>2015 (Version 14)</p>
</li>
<li>
<p>2015 R2</p>
</li>
</ul>
</div></div></td>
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
<p>The Apache CXF library is upgraded to version 4.2.4.</p>
</li>
<li>
<p>The Web Services Security library is upgraded to version 4.0.2.</p>
</li>
<li>
<p>The Apache XML Security (Santuario) library is upgraded to version 4.0.4.</p>
</li>
<li>
<p>The Apache Commons Lang library is upgraded to version 3.21.0.</p>
</li>
<li>
<p>The Apache Neethi library is upgraded to version 3.2.4.</p>
</li>
<li>
<p>The Apache Xerces library is upgraded to version 2.12.2.</p>
</li>
</ul>
</div>
<div class="paragraph">
<p>These libraries are added to address reported security vulnerabilities:</p>
</div>
<div class="ulist">
<ul>
<li>
<p>The Guava library is added at 33.7.2-jre.</p>
</li>
<li>
<p>The Apache XMLSchema Core library is added at 2.3.3.</p>
</li>
<li>
<p>The Jakarta XML Binding API library is added at 4.0.5.</p>
</li>
<li>
<p>The Jakarta XML Web Services library is added at 4.0.3.</p>
</li>
<li>
<p>The Jakarta XML SOAP Binding library is added at 3.0.2.</p>
</li>
<li>
<p>The Jakarta annotation API library is added at 2.1.1.</p>
</li>
<li>
<p>The JAXB runtime library is added at 4.0.9.</p>
</li>
<li>
<p>The SAAJ implementation library is added at 3.0.6.</p>
</li>
<li>
<p>The ASM library is added at 9.11. This pin replaces ASM 9.10.1 from Apache CXF 4.2.4 and addresses CVE-2026-110257, CVE-2026-110258, CVE-2026-110259, CVE-2026-110260, CVE-2026-110261, and CVE-2026-110263.</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-3300013, W-24406484</p></td>
</tr>
</tbody>
</table>

## [](#2-1-9)2.1.9

**September 21, 2026**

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
<th class="tableblock halign-left valign-top">Software</th>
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
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">MS Dynamics GP</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>2010 R2</p>
</li>
<li>
<p>2013 (Version 12)</p>
</li>
<li>
<p>2013 R2</p>
</li>
<li>
<p>2015 (Version 14)</p>
</li>
<li>
<p>2015 R2</p>
</li>
</ul>
</div></div></td>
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
<p>The <code>neethi</code> library is upgraded to version 3.2.3.</p>
</li>
<li>
<p>The <code>commons-codec</code> library is upgraded to version 1.22.1.</p>
</li>
<li>
<p>The <code>commons-lang3</code> library is upgraded to version 3.20.0.</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-24113947</p></td>
</tr>
</tbody>
</table>

## [](#2-1-8)2.1.8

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
<th class="tableblock halign-left valign-top">Software</th>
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
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">MS Dynamics GP</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>2010 R2</p>
</li>
<li>
<p>2013 (Version 12)</p>
</li>
<li>
<p>2013 R2</p>
</li>
<li>
<p>2015 (Version 14)</p>
</li>
<li>
<p>2015 R2</p>
</li>
</ul>
</div></div></td>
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
<p>The Apache WSS4J library is upgraded to version 2.4.3.</p>
</li>
<li>
<p>The Apache Commons Lang3 library is upgraded to version 3.18.0.</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-23441844</p></td>
</tr>
</tbody>
</table>

## [](#2-1-7)2.1.7

**August 18, 2024**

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
<th class="tableblock halign-left valign-top">Software</th>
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
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">MS Dynamics GP</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>2010 R2</p>
</li>
<li>
<p>2013 (Version 12)</p>
</li>
<li>
<p>2013 R2</p>
</li>
<li>
<p>2015 (Version 14)</p>
</li>
<li>
<p>2015 R2</p>
</li>
</ul>
</div></div></td>
</tr>
</tbody>
</table>

## [](#2-1-6)2.1.6

**October 14, 2021**

### Compatibility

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
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">MS Dynamics GP</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>2010 R2</p>
</li>
<li>
<p>2013 (Version 12)</p>
</li>
<li>
<p>2013 R2</p>
</li>
<li>
<p>2015 (Version 14)</p>
</li>
<li>
<p>2015 R2</p>
</li>
</ul>
</div></div></td>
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
<td class="tableblock halign-left valign-top"><p class="tableblock">Fixed reported vulnerabilities for the connector.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CONN-8932</p></td>
</tr>
</tbody>
</table>

## [](#2-1-5)2.1.5

**July 23, 2021**

### [](#compatibility-6)Compatibility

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
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">MS Dynamics GP</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>2010 R2</p>
</li>
<li>
<p>2013 (Version 12)</p>
</li>
<li>
<p>2013 R2</p>
</li>
<li>
<p>2015 (Version 14)</p>
</li>
<li>
<p>2015 R2</p>
</li>
</ul>
</div></div></td>
</tr>
</tbody>
</table>

### [](#fixed-issues-5)Fixed Issues

- Optimized the connector to improve its overall stability and performance.

## [](#2-1-4)2.1.4

**February 18, 2021**

### [](#compatibility-7)Compatibility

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
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">MS Dynamics GP</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>2010 R2</p>
</li>
<li>
<p>2013 (Version 12)</p>
</li>
<li>
<p>2013 R2</p>
</li>
<li>
<p>2015 (Version 14)</p>
</li>
<li>
<p>2015 R2</p>
</li>
</ul>
</div></div></td>
</tr>
</tbody>
</table>

### [](#fixed-issues-6)Fixed Issues

Fixed connectivity issues by using a cached connection pool. (SE-19488)

## [](#2-1-3)2.1.3

**January 27, 2021**

### [](#compatibility-8)Compatibility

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
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">MS Dynamics GP</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>2010 R2</p>
</li>
<li>
<p>2013 (Version 12)</p>
</li>
<li>
<p>2013 R2</p>
</li>
<li>
<p>2015 (Version 14)</p>
</li>
<li>
<p>2015 R2</p>
</li>
</ul>
</div></div></td>
</tr>
</tbody>
</table>

### [](#fixed-issues-7)Fixed Issues

Fixed reported vulnerabilities for the connector.

## [](#2-1-2)2.1.2

**November 2, 2020**

### [](#compatibility-9)Compatibility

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
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">MS Dynamics GP</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>2010 R2</p>
</li>
<li>
<p>2013 (Version 12)</p>
</li>
<li>
<p>2013 R2</p>
</li>
<li>
<p>2015 (Version 14)</p>
</li>
<li>
<p>2015 R2</p>
</li>
</ul>
</div></div></td>
</tr>
</tbody>
</table>

### [](#fixed-issues-8)Fixed Issues

Fixed reported vulnerabilities for the connector.

## [](#2-1-1)2.1.1

**May 26, 2020**

### [](#compatibility-10)Compatibility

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
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">MS Dynamics GP</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>2010 R2</p>
</li>
<li>
<p>2013 (Version 12)</p>
</li>
<li>
<p>2013 R2</p>
</li>
<li>
<p>2015 (Version 14)</p>
</li>
<li>
<p>2015 R2</p>
</li>
</ul>
</div></div></td>
</tr>
</tbody>
</table>

### [](#fixed-issues-9)Fixed Issues

Fixed security vulnerabilities for the connector.

## [](#2-1-0)2.1.0

**December 20, 2019**

### [](#compatibility-11)Compatibility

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
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">MS Dynamics GP</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>2010 R2</p>
</li>
<li>
<p>2013 (Version 12)</p>
</li>
<li>
<p>2013 R2</p>
</li>
<li>
<p>2015 (Version 14)</p>
</li>
<li>
<p>2015 R2</p>
</li>
</ul>
</div></div></td>
</tr>
</tbody>
</table>

### [](#features)Features

New Kerberos Authentication fields for **Timeout Unit**, **Connection Timeout**, and **Read Timeout**. (SE-12952)

See [Microsoft Dynamics GP Connector Reference](https://docs.mulesoft.com/microsoft-dynamics-gp-connector/latest/ms-dynamics-gp-connector-reference) for descriptions.

## [](#2-0-0)2.0.0

**May 9, 2018**

### [](#compatibility-12)Compatibility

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
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.x and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">MS Dynamics GP</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>2010 R2</p>
</li>
<li>
<p>2013 (Version 12)</p>
</li>
<li>
<p>2013 R2</p>
</li>
<li>
<p>2015 (Version 14)</p>
</li>
<li>
<p>2015 R2</p>
</li>
</ul>
</div></div></td>
</tr>
</tbody>
</table>

### [](#features-2)Features

- Added support for Mule 4.
- Only the Kerberos authentication method is supported.

## [](#see-also)See Also

- [Salesforce Help](https://help.salesforce.com)
- [MuleSoft Services](https://www.mulesoft.com/support-and-services)
- [Known Issues](https://help.salesforce.com/s/issues)