---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 79826eabbbacab082c197f3a524a192f159110fa5d67135a0faec54ebd2da521
title: IBM CICS Transaction Gateway Connector Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/connector/ibm-ctg-connector-release-notes-mule-4.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/connector/ibm-ctg-connector-release-notes-mule-4
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 26b6d4e93faaad8116d301764efd9dff8a71868498d41f34084e9ec7977a4651
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# IBM CICS Transaction Gateway Connector Release Notes

Support Category: [Premium](https://www.salesforce.com/en-us/wp-content/uploads/sites/4/documents/legal/Agreements/versioning-back-support-policy.pdf)

Anypoint Connector for IBM CICS Transaction Gateway (IBM CTG) provides integration with backend CICS applications using the CICS Transaction Gateway. For Java platforms, CTG implements the JCA resource adapter to connect Java applications to the CICS system.

Guide: [IBM CICS Transaction Gateway Connector](https://docs.mulesoft.com/ibm-ctg-connector/latest/)

## [](#3-0-3)3.0.3

**December 7, 2026**

### What’s New

- The `mule.ibmctg.gatewayOpen.maxConcurrent` system property sets the maximum number of concurrent gateway opens per application, which is the number of gateway-open slots. The default is `64`, and the valid range is `1`–`512`. An invalid value falls back to `64`.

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.4.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">IBM CICS TG (for Multiplatforms and for z/OS)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">9.1, 9.2 and 9.3</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">IBM CICS TG SDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">9.1, 9.2 and 9.3</p></td>
</tr>
</tbody>
</table>

### Fixed Issues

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
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>A new remote TLS connection with a <strong>Connection Timeout</strong> greater than <code>0</code> now fails with an <code>IBMCTG:CONNECTIVITY</code> error, instead of hanging indefinitely, when the TCP connect, TLS handshake, or wait for a free gateway-open slot exceeds that timeout. A value of <code>5000</code> milliseconds or higher is recommended. The following are unchanged from previous versions: plaintext connections, local-mode gateway connections, a <strong>Connection Timeout</strong> of <code>0</code>, reopening a pooled connection (including inside a local or XA transaction), and reading a response on an established connection. Restart the application if a flow stays unresponsive while reopening a pooled connection or reading a response.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24718797</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>UnsupportedJvmVersionException</code> errors no longer occur when you deploy an application that uses Java 8 on Mule 4.6.35 or later, including on CloudHub and in MUnit. Applications that use Java 11 or Java 17 are unaffected.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24721877</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <code>commons-lang3</code> library is upgraded to version 3.21.0 to address reported security vulnerabilities.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24779392</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#3-0-2)3.0.2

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.4.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">IBM CICS TG (for Multiplatforms and for z/OS)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">9.1, 9.2 and 9.3</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">IBM CICS TG SDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">9.1, 9.2 and 9.3</p></td>
</tr>
</tbody>
</table>

## [](#3-0-1)3.0.1

**August 28, 2026**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.4.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">IBM CICS TG (for Multiplatforms and for z/OS)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">9.1, 9.2 and 9.3</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">IBM CICS TG SDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">9.1, 9.2 and 9.3</p></td>
</tr>
</tbody>
</table>

### Fixed Issues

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
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>These libraries are upgraded to address reported security vulnerabilities:</p>
</div>
<div class="ulist">
<ul>
<li>
<p>The <code>commons-lang3</code> library is upgraded to version 3.20.0.</p>
</li>
<li>
<p>The <code>javax.resource-api</code> library is upgraded to version 1.7.1.</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23441711</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#3-0-0)3.0.0

**October 26, 2025**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.4.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">IBM CICS TG (for Multiplatforms and for z/OS)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">9.1, 9.2 and 9.3</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">IBM CICS TG SDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">9.1, 9.2 and 9.3</p></td>
</tr>
</tbody>
</table>

### Fixed Issues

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
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The IBM CTG connection no longer fails on the first request.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-19184073</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <code>.isPresent()</code> check is added to the optional data field to prevent potential null pointer exceptions.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-20020840</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <code>org.apache.commons:commons-lang3</code> dependency is upgraded to version 3.18.0 to address security vulnerabilities.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-20020852</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#2-3-10)2.3.10

**October 8, 2024**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">IBM CICS TG (for Multiplatforms and for z/OS)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">9.1, 9.2 and 9.3</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">IBM CICS TG SDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">9.1, 9.2 and 9.3</p></td>
</tr>
</tbody>
</table>

### Fixed Issues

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
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <code>org.apache.commons:commons-lang3</code> library is upgraded from version 3.6.0 to 3.17.0 due to library maintenance.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-15177673</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#2-3-9)2.3.9

**June 23, 2022**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">8 and 11</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">IBM CICS TG (for Multiplatforms and for z/OS)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">9.1 and 9.2</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">IBM CICS TG SDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">9.1 and 9.2</p></td>
</tr>
</tbody>
</table>

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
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
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Operations now reconnect after a connection is closed.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-11015652</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#2-3-8)2.3.8

**March 31, 2022**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">8 and 11</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">IBM CICS TG (for Multiplatforms and for z/OS)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">9.1 and 9.2</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">IBM CICS TG SDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">9.1 and 9.2</p></td>
</tr>
</tbody>
</table>

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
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
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Removed the <code>atlantic-commons</code> dependency.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-10890152</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#2-3-7)2.3.7

**December 28, 2020**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 and 11</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">IBM CICS TG (for Multiplatforms and for z/OS)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">9.1 and 9.2</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">IBM CICS TG SDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">9.1 and 9.2</p></td>
</tr>
</tbody>
</table>

### [](#fixed-issues-7)Fixed Issues

- Fixed security vulnerabilities. (CONN-7305)

## [](#2-3-6)2.3.6

**Aug 21, 2020**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 and 11</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">IBM CICS TG (for Multiplatforms and for z/OS)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">9.1 and 9.2</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">IBM CICS TG SDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">9.1 and 9.2</p></td>
</tr>
</tbody>
</table>

### [](#fixed-issues-8)Fixed Issues

Fixed build error in Anypoint Studio. (SE-17178)

## [](#2-3-5)2.3.5

**May 21, 2020**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">Java</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">IBM CICS TG (for Multiplatforms and for z/OS)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">9.1 and 9.2</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">IBM CICS TG SDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">9.1 and 9.2</p></td>
</tr>
</tbody>
</table>

### [](#fixed-issues-9)Fixed Issues

Fixed reported security vulnerabilities. (CONN-6152)

## [](#2-3-4)2.3.4

**November 6, 2019**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">Java</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">IBM CICS TG (for Multiplatforms and for z/OS)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">9.1 and 9.2</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">IBM CICS TG SDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">9.1 and 9.2</p></td>
</tr>
</tbody>
</table>

### [](#features)Features

- You can now log the request and response with IBM CTG. Adding a logger of the class "org.mule.modules.ibmctg.internal.service.CTGServiceImpl" at DEBUG level (in the log4j2.xml file of the Mule App)

### [](#fixed-issues-10)Fixed Issues

- None

## [](#2-3-3)2.3.3

**October 29, 2019**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Java</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">IBM CICS TG (for Multiplatforms and for z/OS)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">9.1 and 9.2</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">IBM CICS TG SDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">9.1 and 9.2</p></td>
</tr>
</tbody>
</table>

### [](#fixed-issues-11)Fixed Issues

- Username and Password parameters are optional if security is not enabled in the CICS region.

## [](#2-3-2)2.3.2

**October 7, 2019**

### [](#compatibility-13)Compatibility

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
<td class="tableblock halign-left valign-top"><p class="tableblock">Java</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">IBM CICS TG (for Multiplatforms and for z/OS)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">9.1 and 9.2</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">IBM CICS TG SDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">9.1 and 9.2</p></td>
</tr>
</tbody>
</table>

### [](#fixed-issues-12)Fixed Issues

- Fixed compatibility with Mule 4.2.2.

## [](#2-3-1)2.3.1

**July 5, 2019**

### [](#compatibility-14)Compatibility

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Java</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">IBM CICS TG (for Multiplatforms and for z/OS)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">9.1 and 9.2</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">IBM CICS TG SDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">9.1 and 9.2</p></td>
</tr>
</tbody>
</table>

### [](#fixed-issues-13)Fixed Issues

- The connector would sometimes incorrectly assume that the payload was empty for the **executeCommArea** and **executeMultipleChannels** operations. (SE-12156)

## [](#2-3-0)2.3.0

**June 27, 2019**

### [](#compatibility-15)Compatibility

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Java</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">IBM CICS TG (for Multiplatforms and for z/OS)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">9.1 and 9.2</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">IBM CICS TG SDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">9.1 and 9.2</p></td>
</tr>
</tbody>
</table>

### [](#features-2)Features

- **Response Time** is now configurable. This field is located under **Additional Settings** in the connector’s configuration. This timeout is the maximum amount of time in milliseconds that a managed connection attempts to wait for a response to a request. A value of 0 represents no timeout. The default is 30000 milliseconds (30 seconds).

### [](#fixed-issues-14)Fixed Issues

- The connector occasionally assumed incorrectly that the input payload was empty. This was fixed so that regardless of the type of InputStream the connector’s operations receive, the connector works correctly. (SE-12156)

## [](#2-2-0)2.2.0

**May 29, 2019**

### [](#compatibility-16)Compatibility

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Java</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">IBM CICS TG (for Multiplatforms and for z/OS)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">9.1 and 9.2</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">IBM CICS TG SDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">9.1 and 9.2</p></td>
</tr>
</tbody>
</table>

### [](#features-3)Features

- `Pooling profile` was enabled for connections.

## [](#2-1-1)2.1.1

**November 29, 2018**

### [](#compatibility-17)Compatibility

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Java</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">IBM CICS TG (for Multiplatforms and for z/OS)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">9.1 and 9.2</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">IBM CICS TG SDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">9.1 and 9.2</p></td>
</tr>
</tbody>
</table>

### [](#features-4)Features

- Added support for Multiple Containers, which are named references to a storage area managed by CICS that can hold any form of application data.

## [](#2-0-0)2.0.0

**January 19, 2018**

IBM CICS Transactions Gateway (IBM CTG) connector is available in Mule 4.0.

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Java</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">IBM CICS TG (for Multiplatforms and for z/OS)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">9.1 and 9.2</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">IBM CICS TG SDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">9.1 and 9.2</p></td>
</tr>
</tbody>
</table>

Notes:

- The remote CICS TG must be at the same or a higher release level than the version of the JCA resource adapter.
- The JCA resource adapter must match the CICS TG platform. For example, if you have CICS TG for Multiplatforms, you cannot connect to it from a CICS TG with the z/OS resource adapter.

The following JAR files are required to set up a connector configuration:

- ccf2.jar (CICS Common Connector Framework)
- cicsjee.jar (CICS JEE)
- ctgclient.jar (CTG Client Library)
- ctgserver.jar (CTG Server Library)
- geronimo-j2ee-connector\_1.6\_spec-1.0.jar (JCA 1.6 Specification)

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">JCA 1.6 is needed as a required library to overcome conflicts with JCA 1.5 shipped with Mule.</td></tr></tbody></table>

### [](#features-5)Features

- Authentication - The connector uses under the hood, the IPIC (IP interconnectivity) protocol to establish communication with CICS regions over TCP/IP. This type of client also supports SSL authentication.
- Execution of CICS Programs - The connector allows users to invoke CICS programs:
    
    - Using Channels and Containers.
    - Using a COMMAREA. Data transfers are limited to 32 KB.
- Transactions - The connector leverages XA Transactions by means of Mule’s Transactional scope and the Bitronix Transaction Manager components.
- DataSense - The connector supports adding metadata using through the Custom Metadata Tab option. Using the Copybook feature, a user can import a schema that describes the data structure going in and out of CTG so as to be used by a DataWeave component.

### [](#known-issues)Known Issues

- Although the inclusion of JCA 1.6 as a required library is meant to solve compatibility conflicts with the JCA 1.5 shipped with Mule, it is yet unknown if this causes side effects.

## [](#see-also)See Also

- [Salesforce Help](https://help.salesforce.com)
- [MuleSoft Services](https://www.mulesoft.com/support-and-services)
- [Known Issues](https://help.salesforce.com/s/issues)