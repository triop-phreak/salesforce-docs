---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 92dfff115259546338c3f5e8810a8f201a96fdab75c10d793484623ac2664992
title: Mule SOAP Service Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/mule-runtime/service-soap-release-notes.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/mule-runtime/service-soap-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 07f47ab021af6d1170047cdef37c26b512b9a42aed30d135ffb50e3e25f7748c
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# Mule SOAP Service Release Notes

## [](#1-3-2)1.3.2

Release date: June 15, 2021

- Updated Bouncy Castle to version 1.68.
- Updated Apache CXF to version 3.4.1.
- Updated Apache XML Security for Java (xmlsec) to version 2.2.1.
- Updated Eclipse Jetty to version 9.4.39.v20210325.
- Updated Spring Framework to version 5.3.6.
- Updated JAX-WS API to version 2.3.1.
- Updated Woodstox to version 6.2.5.
- Updated Jakarta SOAP Implementation to version 1.5.3.

## [](#1-3-1)1.3.1

Release date: May 17, 2021

- Updated Apache Ant to version 1.10.9.

## [](#1-3-0)1.3.0

Release date: April 16, 2020

- Updated Bouncy Castle to version 1.64.
- Updated Apache CXF to version 3.3.4.
- Updated Cryptacular to version 1.2.4.

## [](#1-2-1)1.2.1

Release date: October 30, 2019

- Updated Apache XML Security for Java (xmlsec) to version 2.1.4.
- Updated Bouncy Castle to version 1.61.

## [](#1-2-0)1.2.0

Release date: April 22, 2019

- Updated Apache CXF to version 3.3.1.
- Updated dom4j to version 2.1.1.
- Updated Apache Ant to version 1.10.5.
- Updated mule-wsdl-parser to version 1.1.6.

## [](#1-1-4)1.1.4

Release date: May 30, 2018

### [](#new-features-and-enhancements)New Features and Enhancements

No new features were added in this version.

### [](#fixed-issues)Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 15%;">
<col style="width: 85%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue</th>
<th class="tableblock halign-left valign-top">Description</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>MULE-15064</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>SOAP Service not adding Content-Disposition Header when using MTOM</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>MULE-15025</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>WSC doesn’t override HTTP headers when declaring custom transport headers</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>MULE-14978</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>WSDL Parser does not load schemas from WSDLs that contain multiple imports</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>MULE-8817</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Upgrade Spring to 4.3.17</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#1-1-3)1.1.3

Release date: May 13, 2018

### [](#new-features-and-enhancements-2)New Features and Enhancements

No new features were added in this version.

### [](#fixed-issues-2)Fixed Issues

 
| SE-7971 | Schema Collector fails reading schemas with encoding problem. |
| --- | --- |

## [](#1-1-2)1.1.2

Release date: Mar 12, 2018

### [](#new-features-and-enhancements-3)New Features and Enhancements

Removed Jetty 9.4.x that is prone to a timing channel in util/security/Password.java, which makes it easier for remote attackers to obtain access by observing elapsed times before rejection of incorrect passwords.

## [](#1-1-1)1.1.1

Release date: Mar 5, 2018

### [](#new-features-and-enhancements-4)New Features and Enhancements

No new features were added in this version.

### [](#fixed-issues-3)Fixed Issues

 
| MULE-14671 | MuleApplicationClassloader is leaked when through SOAP |
| --- | --- |

## [](#1-1-0)1.1.0

Release date: Jan 22, 2018

GA version of the Soap Service.

This version includes support for consuming SOAP Web Services through HTTP.

- Custom HTTP transport (Connectivity is performed with the provided transport configuration).
- Multipart operations support
- MTOM Support
- SOAP with Attachments (BASE64 encoded attachments) Support
- WSS support (username, decrypt, encrypt, timestamp, signature).
- Support for custom HTTP headers.
- Extensible dispatching mechanism.

This version of the Service runs with the latest CXF version.

### [](#fixed-issues-4)Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 15%;">
<col style="width: 85%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue</th>
<th class="tableblock halign-left valign-top">Description</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>MULE-14388</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Extensions Client must use the correct event when used in an operation</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>MULE-14382</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Upgrade BouncyCastle to 1.59</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>MULE-14060</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Upgrade CXF to 3.2.1</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>MULE-14008</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Soap Service NPE if the config is not configured properly.</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#1-0-0)1.0.0

BETA version of the Soap Service.

This BETA version includes support for consuming SOAP Web Services through HTTP.

- Custom HTTP transport (Connectivity is performed with the provided transport configuration).
- Multipart operations support
- MTOM Support
- SOAP with Attachments (BASE64 encoded attachments) Support
- WSS support (username, decrypt, encrypt, timestamp, signature).
- Added Web Service Security (WSS) configuration options.

## [](#see-also)See Also

- [Known Issues](https://help.salesforce.com/s/issues)