---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 968b14ae93aad4ca27e9b9f453bd25b73173877ce9288f0a6a1c25662ea0778a
title: Salesforce Einstein Analytics Connector Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/connector/salesforce-analytics-connector-release-notes-mule-4.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/connector/salesforce-analytics-connector-release-notes-mule-4
source_site: docs.mulesoft.com
content_type: documentation
content_hash: fd607d646e0cc37c44803a65e0c193bcb97111f66ddef56aa88ddf5b6a08584d
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# Salesforce Einstein Analytics Connector Release Notes

Support Category: [Select](https://www.salesforce.com/en-us/wp-content/uploads/sites/4/documents/legal/Agreements/versioning-back-support-policy.pdf)

Anypoint Connector for Salesforce Einstein Analytics (Salesforce Einstein Analytics Connector) enables you to connect to the Salesforce Analytics Cloud application using Salesforce External Data API. The connector exposes convenient methods for creating and populating data sets into the Salesforce Analytics Cloud system.

Guide: [Salesforce Analytics Cloud Connector](https://docs.mulesoft.com/salesforce-analytics-cloud-connector/latest/)  
Reference: [Salesforce Analytics Cloud Connector Reference](https://docs.mulesoft.com/salesforce-analytics-cloud-connector/latest/salesforce-analytics-connector-reference)

## [](#4-1-1)4.1.1

**December 7, 2026**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.6.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">External Data API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v68.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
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
<p>Client Credentials connections now send the refreshed access token after an invalid session, so the application continues without a restart.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24841281</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>These libraries are upgraded to address reported security vulnerabilities:</p>
</div>
<div class="ulist">
<ul>
<li>
<p>The <code>com.google.guava:guava</code> library is upgraded to version 33.8.0-jre.</p>
</li>
<li>
<p>The <code>org.bouncycastle:bcpkix-jdk18on</code>, <code>org.bouncycastle:bcprov-jdk18on</code>, and <code>org.bouncycastle:bcutil-jdk18on</code> libraries are upgraded to version 1.87.</p>
</li>
<li>
<p>The <code>com.fasterxml.jackson.core:jackson-core</code> and <code>com.fasterxml.jackson.core:jackson-databind</code> libraries are upgraded to version 2.23.0.</p>
</li>
<li>
<p>The <code>com.fasterxml.jackson.core:jackson-annotations</code> library is upgraded to version 2.23.</p>
</li>
<li>
<p>The <code>org.apache.commons:commons-lang3</code> library is upgraded to version 3.22.0.</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24779276, W-24926997, W-3300013</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#4-1-0)4.1.0

**November 2, 2026**

### What’s New

- Salesforce Einstein Analytics Connector now supports Salesforce API v68.0.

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.6.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">External Data API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v68.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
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
<p>The <code>com.google.guava:guava</code> library is upgraded to version 33.7.2.</p>
</li>
<li>
<p>The <code>com.fasterxml.jackson.core:jackson-core</code> and <code>com.fasterxml.jackson.core:jackson-databind</code> libraries are upgraded to version 2.22.4.</p>
</li>
<li>
<p>The <code>com.google.code.gson:gson</code> library is upgraded to version 2.15.0.</p>
</li>
<li>
<p>The <code>commons-codec:commons-codec</code> library is upgraded to version 1.23.0.</p>
</li>
<li>
<p>The <code>org.apache.commons:commons-lang3</code> library is upgraded to version 3.21.0.</p>
</li>
<li>
<p>The <code>org.cryptacular:cryptacular</code> library is upgraded to version 1.3.0.</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24406484, W-24624675, W-3300013</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#4-0-0)4.0.0

**September 28, 2026**

### What’s New

- This release includes general security fixes.
- Salesforce Einstein Analytics Connector now supports the [OAuth Client Credentials](https://docs.mulesoft.com/salesforce-analytics-cloud-connector/latest/salesforce-analytics-connector-reference#salesforce-analytics_oauth-client-credentials) connection type, which enables automated, server-to-server integrations that don’t require user interaction.

For more information about how to upgrade, see [Upgrading and Migrating Salesforce Einstein Analytics Connector to Version 4.x](https://docs.mulesoft.com/salesforce-analytics-cloud-connector/latest/salesforce-analytics-connector-upgrade).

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.6.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">External Data API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v67.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
</tr>
</tbody>
</table>

## [](#3-21-1)3.21.1

**August 6, 2026**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">External Data API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v67.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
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
<p>The <code>org.bouncycastle:bcpkix-jdk18on</code> library is upgraded to version 1.85 to address reported security vulnerabilities.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-3300013</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#3-21-0)3.21.0

**July 8, 2026**

### What’s New

- Salesforce Einstein Analytics Connector now supports Salesforce API v67.0.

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
<td class="tableblock halign-left valign-top"><p class="tableblock">External Data API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v67.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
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
<p>The <code>org.apache.santuario:xmlsec</code> library is upgraded to version 2.3.5.</p>
</li>
<li>
<p>The <code>com.fasterxml.jackson.core:jackson-databind</code> library is upgraded to version 2.22.1.</p>
</li>
<li>
<p>The <code>commons-codec:commons-codec</code> library is upgraded to version 1.22.0.</p>
</li>
<li>
<p>The <code>com.fasterxml.woodstox:woodstox-core</code> library is upgraded to version 6.7.0.</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23227976</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#3-20-0)3.20.0

**April 29, 2026**

### What’s New

- Salesforce Einstein Analytics Connector now supports Salesforce API v66.0.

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
<td class="tableblock halign-left valign-top"><p class="tableblock">External Data API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v66.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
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
<p>The <code>bcpkix-jdk18on</code> library is upgraded to version 1.84 to address reported security vulnerabilities.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22212117</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#3-19-0)3.19.0

**October 29, 2025**

### What’s New

- Salesforce Einstein Analytics Connector now supports Salesforce API v65.0.
- The connector no longer supports the `Username Password` connection type for Salesforce API v65.0. Support is limited to Salesforce API v64.0 and below.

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
<td class="tableblock halign-left valign-top"><p class="tableblock">External Data API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v65.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
</tr>
</tbody>
</table>

## [](#3-18-0)3.18.0

**July 16, 2025**

### What’s New

- Salesforce Einstein Analytics Connector now supports Salesforce API v62.0, v63.0, and v64.0.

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
<td class="tableblock halign-left valign-top"><p class="tableblock">External Data API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v64.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
</tr>
</tbody>
</table>

## [](#3-17-1)3.17.1

**June 25, 2024**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">External Data API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v61.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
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
<p>Custom timezone support now works as expected when enabled from the Salesforce instance.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-16063160</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#3-17-0)3.17.0

**June 24, 2024**

### What’s New

- Salesforce Einstein Analytics Connector now supports Salesforce API v61.0.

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
<td class="tableblock halign-left valign-top"><p class="tableblock">External Data API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v61.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
</tr>
</tbody>
</table>

## [](#3-16-0)3.16.0

**April 18, 2024**

### What’s New

- This connector is now FIPS 140-2 compliant.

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
<td class="tableblock halign-left valign-top"><p class="tableblock">External Data API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v60.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
</tr>
</tbody>
</table>

## [](#3-15-0)3.15.0

**February 29, 2024**

### What’s New

- Salesforce Einstein Analytics Connector now supports Salesforce API v60.0.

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
<td class="tableblock halign-left valign-top"><p class="tableblock">External Data API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v60.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
</tr>
</tbody>
</table>

## [](#3-14-2)3.14.2

**February 7, 2024**

### What’s New

- The com.fasterxml.woodstox library is upgraded to version 6.6.0 to address reported security vulnerabilities.
- The com.google.guava library is upgraded to version 33.0.0 to address reported security vulnerabilities.
- The com.fasterxml.jackson.core library is upgraded to version 2.16.1 to address reported security vulnerabilities.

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
<td class="tableblock halign-left valign-top"><p class="tableblock">External Data API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v59.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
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
<p>The following libraries are updated to address reported security vulnerabilities:</p>
</div>
<div class="ulist">
<ul>
<li>
<p>The com.fasterxml.woodstox library is upgraded to version 6.6.0.</p>
</li>
<li>
<p>The com.google.guava library is upgraded to version 33.0.0.</p>
</li>
<li>
<p>The com.fasterxml.jackson.core library is upgraded to version 2.16.1.</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-14911031</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#3-14-1)3.14.1

**January 16, 2024**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">External Data API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v59.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
</tr>
</tbody>
</table>

## [](#3-14-0)3.14.0

**November 8, 2023**

### What’s New

- Salesforce Einstein Analytics Connector now supports Salesforce API v59.0.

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
<td class="tableblock halign-left valign-top"><p class="tableblock">External Data API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v59.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 and 11</p></td>
</tr>
</tbody>
</table>

## [](#3-13-1)3.13.1

**September 22, 2023**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">External Data API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v58.0</p></td>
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
<p>The connector now supports <strong>DateOnly</strong> field types in the metadata files.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-14128054</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#3-13-0)3.13.0

**June 20, 2023**

### What’s New

- Salesforce Einstein Analytics Connector now supports Salesforce API v58.0.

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
<td class="tableblock halign-left valign-top"><p class="tableblock">External Data API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v58.0</p></td>
</tr>
</tbody>
</table>

## [](#3-12-0)3.12.0

**April 10, 2023**

### What’s New

- Salesforce Einstein Analytics Connector now supports Salesforce API v57.0.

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
<td class="tableblock halign-left valign-top"><p class="tableblock">External Data API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v57.0</p></td>
</tr>
</tbody>
</table>

## [](#3-11-1)3.11.1

**November 4, 2022**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">External Data API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v56.0</p></td>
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
<p>The connector now retains quotations that are at the end of a data field when uploading data to Salesforce.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12009468</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#3-11-0)3.11.0

**October 17, 2022**

### What’s New

- Salesforce Einstein Analytics Connector now supports Salesforce API v56.0.
- The new **Mode** field is added to the **Create Data Set** and **Upload External Data Into New Dataset And Start Processing** operations.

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
<td class="tableblock halign-left valign-top"><p class="tableblock">External Data API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v56.0</p></td>
</tr>
</tbody>
</table>

## [](#3-10-2)3.10.2

**October 10, 2022**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">External Data API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v55.0</p></td>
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
<p>The com.fasterxml.jackson.core library is upgraded to version 2.14.0-rc1 to address reported security vulnerabilities.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-11845802</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#3-10-1)3.10.1

**September 28, 2022**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">External Data API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v55.0</p></td>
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
<p>The <strong>Upload External Data</strong> operation now works for Date fields when the payload is a type other than Java.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-11796693</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#3-10-0)3.10.0

**June 16, 2022**

### What’s New

- Salesforce Einstein Analytics Connector now supports Salesforce API v55.0.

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
<td class="tableblock halign-left valign-top"><p class="tableblock">External Data API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v55.0</p></td>
</tr>
</tbody>
</table>

## [](#3-9-2)3.9.2

**April 18, 2022**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">External Data API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v54.0</p></td>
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
<p>Fixed reported security vulnerabilities by upgrading the Bouncy Castle library from <code>org.bouncycastle:bcprov-jdk15on:1.67</code> to <code>org.bouncycastle:bcprov-jdk15on:1.70</code>.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-11001896</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#3-9-1)3.9.1

**April 1, 2022**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">External Data API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v54.0</p></td>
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
<p>Upgraded <code>com.fasterxml.jackson.core:jackson-databind:2.12.6</code> to <code>com.fasterxml.jackson.core:jackson-databind:2.13.2.1</code>.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-10920477</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#3-9-0)3.9.0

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
<td class="tableblock halign-left valign-top"><p class="tableblock">External Data API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v54.0</p></td>
</tr>
</tbody>
</table>

## [](#3-8-3)3.8.3

**January 7, 2022**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">External Data API</p></td>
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
<p>Fixed reported security vulnerabilities by upgrading the XMLSec library from <code>com.fasterxml.jackson.core:jackson-databind:2.11.3</code> to <code>com.fasterxml.jackson.core:jackson-databind:2.12.6</code>.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>CONN-9849</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#3-8-2)3.8.2

**December 10, 2021**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">External Data API</p></td>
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
<p>Fixed reported security vulnerabilities by upgrading the GSON library from <code>com.google.code.gson:gson:2.8.5</code> to <code>com.google.code.gson:gson:2.8.9</code>.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>CONN-9293</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#3-8-1)3.8.1

**October 28, 2021**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">External Data API</p></td>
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
<p>When using Mule 4.3.0, the connector did not throw an error when there was a connection issue.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>SE-21503</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#3-8-0)3.8.0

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
<td class="tableblock halign-left valign-top"><p class="tableblock">External Data API</p></td>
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
<p>The <strong>Create Data Set</strong> operation incorrectly mapped exceptions.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>SE-22843</p>
</div></div></td>
</tr>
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

## [](#3-7-1)3.7.1

**June 28, 2021**

### [](#compatibility-31)Compatibility

Salesforce Einstein Analytics Connector is compatible with:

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
<td class="tableblock halign-left valign-top"><p class="tableblock">External Data API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v52.0</p></td>
</tr>
</tbody>
</table>

### [](#fixed-issues-18)Fixed Issues

- The connector restarted uploading data from an already processed part number after throwing an error. (SE-21466)

## [](#3-7-0)3.7.0

**June 14, 2021**

### [](#compatibility-32)Compatibility

Salesforce Einstein Analytics Connector is compatible with:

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
<td class="tableblock halign-left valign-top"><p class="tableblock">External Data API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v52.0</p></td>
</tr>
</tbody>
</table>

### [](#new-features)New Features

- Added support for Salesforce API v52.0.

## [](#3-6-1)3.6.1

**April 19, 2021**

### [](#compatibility-33)Compatibility

Salesforce Einstein Analytics Connector is compatible with:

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
<td class="tableblock halign-left valign-top"><p class="tableblock">External Data API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v51.0</p></td>
</tr>
</tbody>
</table>

### [](#fixed-issues-19)Fixed Issues

- While retrying the **Upload External Data** operation, the connector generated a new part number instead of preserving the original one. (SE-20534)
- Removed the Velocity dependency `org.apache.velocity:velocity:1.7` to fix a security vulnerability issues. (CONN-7951)

## [](#3-6-0)3.6.0

**February 18, 2021**

### [](#compatibility-34)Compatibility

Salesforce Einstein Analytics Connector is compatible with:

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
<td class="tableblock halign-left valign-top"><p class="tableblock">External Data API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v51.0</p></td>
</tr>
</tbody>
</table>

### [](#new-features-2)New Features

Added support for Salesforce API version 51.0.

## [](#3-5-1)3.5.1

**January 7, 2021**

### [](#compatibility-35)Compatibility

Salesforce Einstein Analytics Connector is compatible with:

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
<td class="tableblock halign-left valign-top"><p class="tableblock">External Data API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v50.0</p></td>
</tr>
</tbody>
</table>

### [](#fixed-issues-20)Fixed Issues

Upgraded the Bouncy Castle dependency `org.bouncycastle:bcprov-jdk15on:1.65` to `org.bouncycastle:bcprov-jdk15on:1.67` to fix security vulnerability issues. (CONN-7440)

## [](#3-5-0)3.5.0

**November 19, 2020**

### [](#compatibility-36)Compatibility

Salesforce Einstein Analytics Connector is compatible with:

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
<td class="tableblock halign-left valign-top"><p class="tableblock">External Data API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v50.0</p></td>
</tr>
</tbody>
</table>

### [](#new-features-3)New Features

A new, optional **Audience URL** field was added to support custom domains for the OAuth JWT connection.

## [](#3-4-0)3.4.0

**October 26, 2020**

### [](#compatibility-37)Compatibility

Salesforce Einstein Analytics Connector is compatible with:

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
<td class="tableblock halign-left valign-top"><p class="tableblock">External Data API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v50.0</p></td>
</tr>
</tbody>
</table>

### [](#new-features-4)New Features

This releases adds support for Salesforce API version 50.0.

### [](#fixed-issues-21)Fixed Issues

- Upgraded the Jackson Databind dependency `com.fasterxml.jackson.core:jackson-databind:2.10.3` to `com.fasterxml.jackson.core:jackson-databind:2.11.3` to fix vulnerability issues. (CONN-7127)
- Upgraded the Apache HttpClient dependency `org.apache.httpcomponents:httpclient:4.5.3` to `org.apache.httpcomponents:httpclient:4.5.13` to fix vulnerability issues. (CONN-7124)

## [](#3-3-0)3.3.0

**July 29, 2020**

### [](#compatibility-38)Compatibility

Salesforce Einstein Analytics Connector is compatible with:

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
<td class="tableblock halign-left valign-top"><p class="tableblock">External Data API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v49.0</p></td>
</tr>
</tbody>
</table>

### [](#new-features-5)New Features

This releases adds support for Salesforce API version 49.0.

### [](#fixed-issues-22)Fixed Issues

- Upgraded the Commons Codec dependency `commons-codec:commons-codec:1.13` to `commons-codec:commons-codec:1.14` to fix vulnerability issues. (CONN-6437)

## [](#3-2-0)3.2.0

**May 29, 2020**

### [](#compatibility-39)Compatibility

Salesforce Einstein Analytics Connector is compatible with:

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
<td class="tableblock halign-left valign-top"><p class="tableblock">External Data API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v48.0</p></td>
</tr>
</tbody>
</table>

### [](#new-features-6)New Features

- Added support for Salesforce API version 48.0
- Added support for Mutual authentication

### [](#fixed-issues-23)Fixed Issues

- The display parameter for the OAuth 2.0 connection type is now optional. (CONN-4731)

## [](#3-1-8)3.1.8

**April 15, 2020**

### [](#compatibility-40)Compatibility

Salesforce Einstein Analytics Connector is compatible with:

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
<td class="tableblock halign-left valign-top"><p class="tableblock">External Data API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v46.0</p></td>
</tr>
</tbody>
</table>

### [](#fixed-issues-24)Fixed Issues

- Upgraded the following dependencies to fix vulnerability issues (CONN-5800):
    
    - Woodstox Core `com.fasterxml.woodstox:woodstox-core:5.0.3` upgraded to `com.fasterxml.woodstox:woodstox-core:6.1.1`
    - Cryptacular `org.cryptacular:cryptacular:1.1.3` upgraded to `org.cryptacular:cryptacular:1.2.4`
    - Mule file connector `org.mule.connectors:mule-file-connector:1.2.0` scope changed to test

## [](#3-1-7)3.1.7

**March 2, 2020**

### [](#compatibility-41)Compatibility

Salesforce Einstein Analytics Connector is compatible with:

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
<td class="tableblock halign-left valign-top"><p class="tableblock">External Data API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v46.0</p></td>
</tr>
</tbody>
</table>

### [](#fixed-issues-25)Fixed Issues

The issue that caused the Create DataSet operation to throw a `NullPointerException` when the `LinesTerminatedBy` property was not specified in the file format of the JSON describing the dataset is fixed.(SE-14981)

## [](#3-1-6)3.1.6

**January 28, 2020**

### [](#compatibility-42)Compatibility

Salesforce Einstein Analytics Connector is compatible with:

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
<td class="tableblock halign-left valign-top"><p class="tableblock">External Data API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v46.0</p></td>
</tr>
</tbody>
</table>

### [](#fixed-issues-26)Fixed Issues

Fixed security vulnerabilities for the following dependencies:

- org.codehaus.jackson:jackson-mapper-asl:1.9.13
- com.fasterxml.jackson.core:jackson-databind:2.9.3
- org.bouncycastle:bcprov-jdk15on:1.56
- apache-httpclient:commons-httpclient:3.1
- apache-beanutils:commons-beanutils:1.7.0
- commons-codec:commons-codec:1.10
- ca.juliusdavies:not-yet-commons-ssl:0.3.9
- org.owasp.esapi:esapi:2.0.1
- org.opensaml:xmltooling:1.4.4
- org.opensaml:opensaml:2.6.4

## [](#3-1-5)3.1.5

**November 27, 2019**

### [](#compatibility-43)Compatibility

Salesforce Einstein Analytics Connector is compatible with:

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
<td class="tableblock halign-left valign-top"><p class="tableblock">External Data API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v46.0</p></td>
</tr>
</tbody>
</table>

### [](#fixed-issues-27)Fixed Issues

Added support for the zoned date time when processing CSV files for the Upload External Data operation.(SE-14002)

## [](#3-1-4)3.1.4

**November 6, 2019**

### [](#compatibility-44)Compatibility

The Salesforce Analytics Cloud Connector is compatible with:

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
<td class="tableblock halign-left valign-top"><p class="tableblock">External Data API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v46.0</p></td>
</tr>
</tbody>
</table>

### [](#features)Features

Added support for the local date time when processing CSV files for the Upload External Data operation.

## [](#3-1-3)3.1.3

**August 26, 2019**

### [](#compatibility-45)Compatibility

Salesforce Einstein Analytics Connector is compatible with:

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
<td class="tableblock halign-left valign-top"><p class="tableblock">External Data API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v46.0</p></td>
</tr>
</tbody>
</table>

### [](#features-2)Features

Added support for Salesforce Analytics Cloud V46.

## [](#3-1-2)3.1.2

**July 29, 2019**

### [](#compatibility-46)Compatibility

Salesforce Einstein Analytics Connector is compatible with:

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
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule Enterprise Edition 4.0.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">External Data API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v43.0</p></td>
</tr>
</tbody>
</table>

### [](#fixed-issues-28)Fixed Issues

Updated Object Store Connector dependency to version 1.1.3. (CONN-2521)

## [](#3-1-1)3.1.1

**June 12, 2019**

### [](#compatibility-47)Compatibility

Salesforce Einstein Analytics Connector is compatible with:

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.0.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">External Data API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v43.0</p></td>
</tr>
</tbody>
</table>

### [](#fixed-issues-29)Fixed Issues

Unable to upload external data - An error occurred when uploading data to Salesforce Analytics if a dataset’s ID was invalid. The fix improves error handling and provides an exception if a dataset ID is invalid. (SE-12115)

## [](#3-1-0)3.1.0

**September 18, 2018**

### [](#compatibility-48)Compatibility

Salesforce Einstein Analytics Connector is compatible with:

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.0.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">External Data API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v43.0</p></td>
</tr>
</tbody>
</table>

### [](#features-3)Features

Added support for Salesforce Analytics Cloud V43.

## [](#3-0-1)3.0.1

**March 15, 2018**

### [](#compatibility-49)Compatibility

Salesforce Einstein Analytics Cloud Connector is compatible with:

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.0.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">External Data API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v36.0</p></td>
</tr>
</tbody>
</table>

### [](#fixed-issues-30)Fixed Issues

Changed connector icon.

## [](#3-0-0)3.0.0

**January 15, 2018**

### [](#compatibility-50)Compatibility

Salesforce Einstein Analytics Connector is compatible with:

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.0.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">External Data API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v36.0</p></td>
</tr>
</tbody>
</table>

### [](#features-4)Features

- Added the Delete Data Set operation to delete datasets that are not needed anymore.
- Changed the DataSense mechanism of the connector to provide dynamic metadata for the Upload External Data, Start Data Processing, and Delete Data Set operations. Now you can select the dataset ID for which one of the mentioned operations executes. For the Upload External Data operation, the connector also provides dynamic input metadata that describes the format of the data to be uploaded to the selected dataset.
- Create Data Set, Upload External Data Into New Data Set, and Start Processing operations now allow the user to select a file that serves as a schema description of the dataset to be created. These operations do not have DataSense support, as the file describing the dataset schema can’t be read at design time.

## [](#see-also)See Also

- [Salesforce External Data API](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_ext_data.meta/bi_dev_guide_ext_data/)
- [Add the Data](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_ext_data.meta/bi_dev_guide_ext_data/bi_ext_data_add_data.htm)
- [Salesforce Help](https://help.salesforce.com)
- [MuleSoft Services](https://www.mulesoft.com/support-and-services)
- [Known Issues](https://help.salesforce.com/s/issues)