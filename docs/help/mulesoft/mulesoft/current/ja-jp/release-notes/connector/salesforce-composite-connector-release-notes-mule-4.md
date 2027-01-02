---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 5bc28bb4226af13f3eed7a95f5521804ecd798ee4c0179b081b4efdc19028ad8
title: Salesforce Composite Connector Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/connector/salesforce-composite-connector-release-notes-mule-4.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/connector/salesforce-composite-connector-release-notes-mule-4
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 2c193346e85815a2160929e251fde218dda82573950f963ab92a19581ac3a434
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# Salesforce Composite Connector Release Notes

Support Category: [Select](https://www.salesforce.com/en-us/wp-content/uploads/sites/4/documents/legal/Agreements/versioning-back-support-policy.pdf)

Anypoint Connector for Salesforce Composite (Salesforce Composite Connector) provides a way to integrate with the Salesforce Composite API. The connector exposes convenient methods for preparing subrequests, executing them in a batch, and parsing the results. The connector provides DataSense for the preparation of subrequests and for parsing a response of an execution.

Guide: [Salesforce Composite Connector](https://docs.mulesoft.com/salesforce-composite-connector/latest/)  
Reference: [Salesforce Composite Connector Reference](https://docs.mulesoft.com/salesforce-composite-connector/latest/salesforce-composite-connector-reference)

## [](#3-2-0)3.2.0

**November 5, 2026**

### What’s New

- Salesforce Composite Connector now supports Salesforce API v68.0.

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application or Service</th>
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
<td class="tableblock halign-left valign-top"><p class="tableblock">Salesforce Composite REST API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v68.0</p></td>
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
<p>An OAuth JWT connection now re-authenticates after any HTTP 401 from Salesforce, including <code>INVALID_AUTH_HEADER</code> and <code>INVALID_JWT_FORMAT</code>. Previously, only a 401 with <code>INVALID_SESSION_ID</code> refreshed the connection. Other 401 responses were raised as <code>SALESFORCE-COMPOSITE:UNKNOWN</code>, and the connector kept using the expired token until the application was redeployed.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-24488124</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>These libraries are upgraded to address reported security vulnerabilities:</p>
</div>
<div class="ulist">
<ul>
<li>
<p>The <code>jackson-core</code> and <code>jackson-databind</code> libraries are upgraded to version 2.22.4.</p>
</li>
<li>
<p>The <code>guava</code> library is upgraded to version 33.8.0-jre to address CVE-2026-118042.</p>
</li>
<li>
<p>The <code>commons-codec:commons-codec</code> library is upgraded to version 1.23.0.</p>
</li>
<li>
<p>The <code>org.apache.commons:commons-lang3</code> library is upgraded to version 3.21.0.</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-24624675, W-24779276, W-24406484, W-3300013</p></td>
</tr>
</tbody>
</table>

## [](#3-1-4)3.1.4

**September 25, 2026**

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application or Service</th>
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
<td class="tableblock halign-left valign-top"><p class="tableblock">Salesforce Composite REST API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v67.0</p></td>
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
<p>OAuth JWT connections that configure both a key store and a trust store now send REST API calls to port 8443, instead of port 443. A network rule that allows only port 443 blocks these calls until port 8443 is allowed. The previous behavior caused Salesforce to return HTTP 403 <code>MUTUAL_AUTHENTICATION_FAILED</code>.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24117375</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>These libraries are upgraded to address reported security vulnerabilities:</p>
</div>
<div class="ulist">
<ul>
<li>
<p>The <code>org.bouncycastle:bcprov-jdk18on</code>, <code>org.bouncycastle:bcpkix-jdk18on</code>, and <code>org.bouncycastle:bcutil-jdk18on</code> libraries are upgraded to version 1.86.</p>
</li>
<li>
<p>The <code>jackson-core</code> and <code>jackson-databind</code> libraries are upgraded to version 2.22.3.</p>
</li>
<li>
<p>The <code>guava</code> library is upgraded to version 33.7.1-jre.</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24262985</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#3-1-3)3.1.3

**September 4, 2026**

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
<th class="tableblock halign-left valign-top">Application or Service</th>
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
<td class="tableblock halign-left valign-top"><p class="tableblock">Salesforce Composite REST API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v67.0</p></td>
</tr>
</tbody>
</table>

## [](#3-1-2)3.1.2

**August 24, 2026**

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
<th class="tableblock halign-left valign-top">Application or Service</th>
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
<td class="tableblock halign-left valign-top"><p class="tableblock">Salesforce Composite REST API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v67.0</p></td>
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
<p>The <code>commons-codec</code> library is upgraded to version 1.22.1.</p>
</li>
<li>
<p>The <code>jackson-core</code> and <code>jackson-databind</code> libraries are upgraded to version 2.22.2.</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23441730</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#3-1-1)3.1.1

**August 4, 2026**

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application or Service</th>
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
<td class="tableblock halign-left valign-top"><p class="tableblock">Salesforce Composite REST API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v67.0</p></td>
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
<p><code>Failed signing payload</code> errors no longer occur when an OAuth JWT connection uses a keystore certificate that is CA-signed with an RSA algorithm other than SHA256withRSA, such as SHA384withRSA.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23543204</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <code>commons-codec:commons-codec</code> library is upgraded to version 1.22.1.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-3300013</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#3-1-0)3.1.0

**July 20, 2026**

### What’s New

- Salesforce Composite Connector now supports Salesforce API v67.0.
- You can now tune the outbound HTTP connection pool for high-throughput workloads by using the new **Max Connections**, **Use Persistent Connections**, **Connection Idle Timeout**, and **Connection Idle Timeout Unit** parameters on the **Advanced** tab of the connection configuration. The default values match the Mule runtime defaults, so existing applications behave the same after you upgrade.

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application or Service</th>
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
<td class="tableblock halign-left valign-top"><p class="tableblock">Salesforce Composite REST API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v67.0</p></td>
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
<p>Testing the connection now succeeds for any authenticated user, including Government Cloud and restricted-profile users who don’t have access to the Account object. Previously, testing the connection failed with a <code>404 NOT_FOUND</code> error for these users even when their credentials were valid.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23342593</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>These libraries are upgraded to address reported security vulnerabilities:</p>
</div>
<div class="ulist">
<ul>
<li>
<p>The <code>org.bouncycastle:bcprov-jdk18on</code>, <code>org.bouncycastle:bcpkix-jdk18on</code>, and <code>org.bouncycastle:bcutil-jdk18on</code> libraries are upgraded to version 1.85 to address <code>CVE-2025-14813</code>.</p>
</li>
<li>
<p>The <code>org.apache.santuario:xmlsec</code> library is upgraded to version 2.3.5.</p>
</li>
<li>
<p>The <code>org.opensaml:opensaml-core</code>, <code>org.opensaml:opensaml-saml-api</code>, and <code>org.opensaml:opensaml-saml-impl</code> libraries are upgraded to version 3.4.6.</p>
</li>
<li>
<p>The <code>org.apache.httpcomponents:httpclient</code> library is upgraded to version 4.5.14.</p>
</li>
<li>
<p>The <code>org.cryptacular:cryptacular</code> library is upgraded to version 1.3.0.</p>
</li>
<li>
<p>The <code>com.fasterxml.jackson.core:jackson-databind</code> library is upgraded to version 2.22.1 to address <code>CVE-2026-54512</code> and <code>CVE-2026-54513</code>.</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23227978, W-23192339</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#3-0-0)3.0.0

**May 11, 2026**

### What’s New

- This connector is now compatible with Java 17 only.
- The connector now supports the new **OAuth Client Credentials** connection type. For more information, refer to [OAuth Client Credentials](https://docs.mulesoft.com/salesforce-composite-connector/latest/salesforce-composite-connector-reference#composite-config_oauth-client-credentials).

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application or Service</th>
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
<td class="tableblock halign-left valign-top"><p class="tableblock">Salesforce Composite REST API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v66.0</p></td>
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
<p>The <code>commons-lang3</code> library is upgraded to version 3.18.0.</p>
</li>
<li>
<p>The <code>commons-io</code> library  is upgraded to version 2.21.0.</p>
</li>
<li>
<p>The <code>jackson-core</code> library is upgraded to version 2.21.2.</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22162659</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#2-21-0)2.21.0

**April 22, 2026**

### What’s New

- Salesforce Composite Connector now supports Salesforce API v66.0.

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application or Service</th>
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
<td class="tableblock halign-left valign-top"><p class="tableblock">Salesforce Composite REST API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v66.0</p></td>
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
<td class="tableblock halign-left valign-top"><p class="tableblock">The <code>jackson-core</code> library is upgraded to version 2.18.6 to address reported security vulnerabilities.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-21980469</p></td>
</tr>
</tbody>
</table>

## [](#2-20-0)2.20.0

**October 26, 2025**

### What’s New

- Salesforce Composite Connector now supports Salesforce API v65.0.

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application or Service</th>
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
<td class="tableblock halign-left valign-top"><p class="tableblock">Salesforce Composite REST API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v65.0</p></td>
</tr>
</tbody>
</table>

## [](#2-19-0)2.19.0

**July 16, 2025**

### What’s New

- Salesforce Composite Connector now supports Salesforce API v62.0, v63.0, and v64.0.

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application or Service</th>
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
<td class="tableblock halign-left valign-top"><p class="tableblock">Salesforce Composite REST API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v64.0</p></td>
</tr>
</tbody>
</table>

## [](#2-18-1)2.18.1

**November 10, 2024**

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application or Service</th>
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
<td class="tableblock halign-left valign-top"><p class="tableblock">Salesforce Composite REST API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v61.0</p></td>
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
<td class="tableblock halign-left valign-top"><p class="tableblock">The connection now works when the password contains special characters.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-16862726</p></td>
</tr>
</tbody>
</table>

## [](#2-18-0)2.18.0

**June 27, 2024**

### What’s New

- Salesforce Composite Connector now supports Salesforce API v61.0.

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application or Service</th>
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
<td class="tableblock halign-left valign-top"><p class="tableblock">Salesforce Composite REST API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v61.0</p></td>
</tr>
</tbody>
</table>

## [](#2-17-3)2.17.3

**May 13, 2024**

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application or Service</th>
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
<td class="tableblock halign-left valign-top"><p class="tableblock">Salesforce Composite REST API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v60.0</p></td>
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
<td class="tableblock halign-left valign-top"><p class="tableblock">The org.apache.santuario:xmlsec library is upgraded to version 2.2.6 to address reported security vulnerabilities.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-15631266</p></td>
</tr>
</tbody>
</table>

## [](#2-17-2)2.17.2

**March 22, 2024**

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application or Service</th>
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
<td class="tableblock halign-left valign-top"><p class="tableblock">Salesforce Composite REST API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v60.0</p></td>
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
<td class="tableblock halign-left valign-top"><p class="tableblock">The connector now properly supports SSL/TLS when setting up the truststore configuration in the connection configuration.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-15302732</p></td>
</tr>
</tbody>
</table>

## [](#2-17-1)2.17.1

**March 18, 2024**

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application or Service</th>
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
<td class="tableblock halign-left valign-top"><p class="tableblock">Salesforce Composite REST API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v60.0</p></td>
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
<td class="tableblock halign-left valign-top"><p class="tableblock">The Bouncy Castle library (bcprov-jdk15on) is removed to address reported security vulnerabilities.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-15243934</p></td>
</tr>
</tbody>
</table>

## [](#2-17-0)2.17.0

**February 28, 2024**

### What’s New

- Salesforce Composite Connector now supports Salesforce API v60.0.

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application or Service</th>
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
<td class="tableblock halign-left valign-top"><p class="tableblock">Salesforce Composite REST API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v60.0</p></td>
</tr>
</tbody>
</table>

## [](#2-16-1)2.16.1

**January 15, 2024**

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
<th class="tableblock halign-left valign-top">Application or Service</th>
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
<td class="tableblock halign-left valign-top"><p class="tableblock">Salesforce Composite REST API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v59.0</p></td>
</tr>
</tbody>
</table>

## [](#2-16-0)2.16.0

**November 10, 2023**

### What’s New

- Salesforce Composite Connector now supports Salesforce API v59.0.

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application or Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Salesforce Composite REST API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v59.0</p></td>
</tr>
</tbody>
</table>

## [](#2-15-0)2.15.0

**June 20, 2023**

### What’s New

- Salesforce Composite Connector now supports Salesforce API v58.0.

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application or Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Salesforce Composite REST API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v58.0</p></td>
</tr>
</tbody>
</table>

## [](#2-14-0)2.14.0

**April 10, 2023**

### What’s New

- Salesforce Composite Connector now supports Salesforce API v57.0.

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application or Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Salesforce Composite REST API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v57.0</p></td>
</tr>
</tbody>
</table>

## [](#2-13-0)2.13.0

**October 17, 2022**

### What’s New

- Salesforce Composite Connector now supports Salesforce API v56.0.

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application or Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Salesforce Composite REST API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v56.0</p></td>
</tr>
</tbody>
</table>

## [](#2-12-1)2.12.1

**October 10, 2022**

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application or Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Salesforce Composite REST API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v55.0</p></td>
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
<td class="tableblock halign-left valign-top"><p class="tableblock">The com.fasterxml.jackson.core library is upgraded to version 2.14.0-rc1 to address reported security vulnerabilities.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11853400</p></td>
</tr>
</tbody>
</table>

## [](#2-12-0)2.12.0

**June 16, 2022**

### What’s New

- Salesforce Composite Connector now supports Salesforce API v55.0.
- Salesforce Composite Connector now supports authentication with **Token Connection**. For more information, refer to [Token Connection](https://docs.mulesoft.com/salesforce-composite-connector/latest/salesforce-composite-connector-reference#composite-config_token-connection).

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application or Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Salesforce Composite REST API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v55.0</p></td>
</tr>
</tbody>
</table>

## [](#2-11-1)2.11.1

**March 31, 2022**

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application or Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Salesforce Composite REST API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v54.0</p></td>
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
<td class="tableblock halign-left valign-top"><p class="tableblock">Upgraded <code>com.fasterxml.jackson.core:jackson-databind:2.12.6</code> to <code>com.fasterxml.jackson.core:jackson-databind:2.13.2.1</code>.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-10920495</p></td>
</tr>
</tbody>
</table>

## [](#2-11-0)2.11.0

**February 24, 2022**

### What’s New

- Added support for Salesforce API v54.0.

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application or Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Salesforce Composite REST API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v54.0</p></td>
</tr>
</tbody>
</table>

## [](#2-10-1)2.10.1

**January 7, 2022**

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application or Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Salesforce Composite REST API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v53.0</p></td>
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
<td class="tableblock halign-left valign-top"><p class="tableblock">Fixed reported security vulnerabilities by upgrading the XMLSec library from <code>com.fasterxml.jackson.core:jackson-databind:2.11.3</code> to <code>com.fasterxml.jackson.core:jackson-databind:2.12.6</code>.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CONN-9829</p></td>
</tr>
</tbody>
</table>

## [](#2-10-0)2.10.0

**October 20, 2021**

### What’s New

- Added support for Salesforce API v53.0.

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application or Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Salesforce Composite REST API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v53.0</p></td>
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
<p>Fixed reported security vulnerabilities by upgrading the XMLSec library from <code>org.apache.santuario:xmlsec:2.1.4</code> to <code>org.apache.santuario:xmlsec:2.2.3</code>.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>CONN-8996</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#2-9-1)2.9.1

**September 7, 2021**

### Compatibility

Salesforce Composite Connector is compatible with:

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application or Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Salesforce Composite REST API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v52.0</p></td>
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
<td class="tableblock halign-left valign-top"><p class="tableblock">The connector used an expired access token for OAuth connection.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">SE-22465</p></td>
</tr>
</tbody>
</table>

## [](#2-9-0)2.9.0

**June 14, 2021**

### [](#compatibility-29)Compatibility

Salesforce Composite Connector is compatible with:

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application or Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Salesforce Composite REST API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v52.0</p></td>
</tr>
</tbody>
</table>

### [](#new-features)New Features

- Added support for Salesforce API v52.0.

### [](#fixed-issues-17)Fixed Issues

- Upgraded the BouncyCastle dependency `org.bouncycastle:bcprov-jdk15on:1.65` to `org.bouncycastle:bcprov-jdk15on:1.67` to fix a vulnerability issue. (CONN-8332)

## [](#2-8-1)2.8.1

**May 4, 2021**

### [](#compatibility-30)Compatibility

Salesforce Composite Connector is compatible with:

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application or Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SalesForce Composite REST API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v51</p></td>
</tr>
</tbody>
</table>

### [](#fixed-issues-18)Fixed Issues

- Removed the Velocity dependency `org.apache.velocity:velocity:1.7` to fix security vulnerability issues. (CONN-7951)

## [](#2-8-0)2.8.0

**February 18, 2021**

### [](#compatibility-31)Compatibility

Salesforce Composite Connector is compatible with:

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application or Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SalesForce Composite REST API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v51</p></td>
</tr>
</tbody>
</table>

### [](#features)Features

- Added support for Salesforce Composite API version 51.0.

## [](#2-7-0)2.7.0

**November 11, 2020**

### [](#compatibility-32)Compatibility

Salesforce Composite Connector is compatible with:

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application or Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SalesForce Composite REST API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v50</p></td>
</tr>
</tbody>
</table>

### [](#features-2)Features

Added support for the OAuth 2.0, OAuth JWT, and OAuth SAML connection types.

## [](#2-6-0)2.6.0

**October 28, 2020**

### [](#compatibility-33)Compatibility

Salesforce Composite Connector is compatible with:

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application or Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SalesForce Composite REST API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v50</p></td>
</tr>
</tbody>
</table>

### [](#features-3)Features

- Added support for Salesforce Composite API version 50.0.
- Added the **Execute Composite Graph** operation to support Salesforce API v50.0 functionality.

### [](#fixed-issues-19)Fixed Issues

- Upgraded the Jackson Databind dependency `com.fasterxml.jackson.core:jackson-databind:2.10.0` to `com.fasterxml.jackson.core:jackson-databind:2.11.3` to fix vulnerability issues. (CONN-7127)

## [](#2-5-0)2.5.0

**July 31, 2020**

### [](#compatibility-34)Compatibility

Salesforce Composite Connector is compatible with:

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application or Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SalesForce Composite REST API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v49</p></td>
</tr>
</tbody>
</table>

### [](#features-4)Features

Support for Salesforce Composite API version 49.0 is added in this release.

## [](#2-4-0)2.4.0

**May 22, 2020**

### [](#compatibility-35)Compatibility

Salesforce Composite Connector is compatible with:

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application or Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SalesForce Composite REST API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v48</p></td>
</tr>
</tbody>
</table>

### [](#features-5)Features

- Added support for Salesforce Composite API version 48.0
- Added `TLS configuration` parameter.  
    If HTTPS is configured as the protocol, you must also have a keystore configured.
- Response headers and status codes mapped in 'attributes' returned for all operations
- Added optional `Connection timeout` parameter to configure the socket connection timeout value

## [](#2-3-1)2.3.1

**April 14, 2020**

### [](#compatibility-36)Compatibility

Salesforce Composite Connector is compatible with:

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application or Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SalesForce Composite REST API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v46</p></td>
</tr>
</tbody>
</table>

### [](#fixed-issues-20)Fixed Issues

Upgraded Jackson Databind 2.8.11.1 to 2.10.0 to fix vulnerability issues. (CONN-5799)

## [](#2-3-0)2.3.0

**November 25, 2019**

### [](#compatibility-37)Compatibility

Salesforce Composite Connector is compatible with:

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application or Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SalesForce Composite REST API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v46</p></td>
</tr>
</tbody>
</table>

### [](#fixed-issues-21)Fixed Issues

A timeout exception occurred when the response from Salesforce was delayed. You can now use the **Response timeout** parameter under the **Advanced** tab in **Global Element Properties** to specify how long to wait until a response is received. (SE-13369)

## [](#2-2-2)2.2.2

**October 25, 2019**

### [](#compatibility-38)Compatibility

Salesforce Composite Connector is compatible with:

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application or Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SalesForce Composite REST API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v46</p></td>
</tr>
</tbody>
</table>

### [](#fixed-issues-22)Fixed Issues

- Fixed thread leaks issue. Threads were created and never disposed of properly when the connector was under a heavy work load. (SE-13644)

## [](#2-2-1)2.2.1

**October 24, 2019**

### [](#compatibility-39)Compatibility

Salesforce Composite Connector is compatible with:

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application or Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SalesForce Composite REST API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v46</p></td>
</tr>
</tbody>
</table>

### [](#fixed-issues-23)Fixed Issues

- Fixed thread leaks issue. Threads were created and never disposed of properly when the connector was under a heavy work load. (SE-13644)

## [](#2-2-0)2.2.0

**September 2, 2019**

### [](#compatibility-40)Compatibility

Salesforce Composite Connector is compatible with:

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application or Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SalesForce Composite REST API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v46</p></td>
</tr>
</tbody>
</table>

### [](#features-6)Features

- Added support for API version 46.0.
- Implemented the `Upsert SObject Collections` operation, which was added with v46.0 of the API.

### [](#fixed-issues-24)Fixed Issues

- Fixed an issue in the connection provider where reconnect forever did not work properly. (SE-12727)

## [](#2-1-0)2.1.0

**October 10, 2018**

### [](#compatibility-41)Compatibility

Salesforce Composite Connector is compatible with:

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application or Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SalesForce Composite REST API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v43</p></td>
</tr>
</tbody>
</table>

### [](#features-7)Features

- Support for SalesForce Composite REST API v43.
- Added CRUD Collections operations.
- Added Execute Composite Request operation.

## [](#2-0-1)2.0.1

**October 22, 2018**

### [](#compatibility-42)Compatibility

Salesforce Composite Connector is compatible with:

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application or Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.0 and later</p></td>
</tr>
</tbody>
</table>

### [](#fixed-issues-25)Fixed Issues

Fixed an issue in the connection provider where the field for security token was not allowing blank values even if that field is not required by Salesforce.

## [](#2-0-0)2.0.0

**March 13, 2018**

### [](#compatibility-43)Compatibility

Salesforce Composite Connector is compatible with:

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.0 and later</p></td>
</tr>
</tbody>
</table>

## [](#see-also)See Also

- [Salesforce Composite API](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_composite.htm)
- [Salesforce Help](https://help.salesforce.com)
- [MuleSoft Services](https://www.mulesoft.com/support-and-services)
- [Known Issues](https://help.salesforce.com/s/issues)