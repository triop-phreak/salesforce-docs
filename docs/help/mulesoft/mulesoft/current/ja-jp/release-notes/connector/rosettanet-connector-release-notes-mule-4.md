---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 9e093c2a010cf2a46429adb1a28a648e7a4776906ed88a084857f60af26d54a6
title: RosettaNet Connector Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/connector/rosettanet-connector-release-notes-mule-4.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/connector/rosettanet-connector-release-notes-mule-4
source_site: docs.mulesoft.com
content_type: documentation
content_hash: fecd537ca7de178b1c6f90aea0c9328943f7dbc9055beaa355aff2fc281d3f10
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# RosettaNet Connector Release Notes

Support Category: [Premium](https://www.salesforce.com/en-us/wp-content/uploads/sites/4/documents/legal/Agreements/versioning-back-support-policy.pdf)

Anypoint Connector for RosettaNet (RosettaNet Connector) sends and receives RosettaNet messages using RNIF 2.00.01. The connector automatically handles send timeouts and retries, and responds to received messages with the appropriate HTTP response or signal. Users work directly with the RosettaNet message service content as an XML document.

CloudHub is only supported using Object Store v2 on Mule 4.2.x and with 2.0.12 and later.

Guide: [RosettaNet Connector](https://docs.mulesoft.com/rosettanet-connector/latest/)

## [](#3-2-0)3.2.0

**November 19, 2026**

### What’s New

- The connector supports shared listener mode, so a single listener endpoint can receive messages from multiple partners.

See [RosettaNet Connector 3.2 Reference](https://docs.mulesoft.com/rosettanet-connector/latest/rosettanet-connector-reference).

The connector requires these external libraries for each security mode:

<table class="tableblock frame-all grid-all fit-content">
<colgroup>
<col>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Security Mode</th>
<th class="tableblock halign-left valign-top">Global Configuration</th>
<th class="tableblock halign-left valign-top">Default Name</th>
<th class="tableblock halign-left valign-top">Maven Coordinates of Required Libraries</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">non-FIPS</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>RosettaNet External Libs - Non FIPS</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>RosettaNet<em>External_Libs</em>_Non_FIPS</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><code>org.bouncycastle:bcpkix-jdk18on:1.87</code></p>
</li>
<li>
<p><code>org.bouncycastle:bcprov-jdk18on:1.87</code></p>
</li>
<li>
<p><code>org.bouncycastle:bcjmail-jdk18on:1.87</code></p>
</li>
<li>
<p><code>com.sun.activation:jakarta.activation:2.0.1</code></p>
</li>
<li>
<p><code>com.sun.mail:jakarta.mail:2.0.2</code></p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">FIPS 140-2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>RosettaNet External Libs - FIPS 140-2</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>RosettaNet<em>External_Libs</em>_FIPS_140_2</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><code>org.bouncycastle:bcjmail-fips:1.0.4</code></p>
</li>
<li>
<p><code>com.sun.activation:jakarta.activation:2.0.1</code></p>
</li>
<li>
<p><code>com.sun.mail:jakarta.mail:2.0.2</code></p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">FIPS 140-3</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>RosettaNet External Libs - FIPS 140-3</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>RosettaNet<em>External_Libs</em>_FIPS_140_3</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><code>org.bouncycastle:bcjmail-fips:2.1.7</code></p>
</li>
<li>
<p><code>com.sun.activation:jakarta.activation:2.0.1</code></p>
</li>
<li>
<p><code>com.sun.mail:jakarta.mail:2.0.2</code></p>
</li>
</ul>
</div></div></td>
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
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.6.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
</tr>
</tbody>
</table>

## [](#3-1-0)3.1.0

**September 25, 2026**

### What’s New

- Added support for additional PIP versions:
    
    - 3A4MG1 V11.10
    - 3A6MG1 V11.00
    - 3B2MG1 V11.00
    - 3C3MG1 V11.00
- Added support for PIPs that provide only XSD definitions.
- Added `Content transfer encoding` configuration options for S/MIME messages:
    
    - `BASE64`
    - `BINARY`
    - `QUOTED_PRINTABLE`
- Added `Service-Content Compression` configuration options:
    
    - `GZIP`
    - `ZLIB`
    - `NONE`
- Added migration guidance for external libraries across non-FIPS, FIPS 140-2, and FIPS 140-3 security modes.
    
    These external libraries are supported for each security mode:
    
    <table class="tableblock frame-all grid-all fit-content">
<colgroup>
<col>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Security Mode</th>
<th class="tableblock halign-left valign-top">Global Configuration</th>
<th class="tableblock halign-left valign-top">Default Name</th>
<th class="tableblock halign-left valign-top">Required Library Maven Coordinates</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">non-FIPS</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>RosettaNet External Libs - Non FIPS</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>RosettaNet<em>External_Libs</em>_Non_FIPS</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.bouncycastle:bcpkix-jdk18on:1.86, org.bouncycastle:bcprov-jdk18on:1.86, org.bouncycastle:bcjmail-jdk18on:1.86, com.sun.activation:jakarta.activation:2.0.1, com.sun.mail:jakarta.mail:2.0.2</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">FIPS 140-2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>RosettaNet External Libs - FIPS 140-2</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>RosettaNet<em>External_Libs</em>_FIPS_140_2</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.bouncycastle:bcjmail-fips:1.0.4, com.sun.activation:jakarta.activation:2.0.1, com.sun.mail:jakarta.mail:2.0.2</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">FIPS 140-3</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>RosettaNet External Libs - FIPS 140-3</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>RosettaNet<em>External_Libs</em>_FIPS_140_3</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.bouncycastle:bcjmail-fips:2.1.7, com.sun.activation:jakarta.activation:2.0.1, com.sun.mail:jakarta.mail:2.0.2</p></td>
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
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.6.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
</tr>
</tbody>
</table>

## [](#3-0-0)3.0.0

**May 8, 2026**

### What’s New

- RosettaNet Connector now supports multiple security modes via a new global connector configuration. This configuration also supports selecting the appropriate external library based on your security mode. For more information about the supported security modes, see [Upgrading and Migrating RosettaNet Connector to Version 3.x](https://docs.mulesoft.com/rosettanet-connector/latest/rosettanet-connector-upgrade-migrate).
- RosettaNet Connector now uses **jakarta.mail** dependencies instead of **javax.mail** to support updated library requirements.
    
    These external libraries are supported for each security mode:
    
    <table class="tableblock frame-all grid-all fit-content">
<colgroup>
<col>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Security Mode</th>
<th class="tableblock halign-left valign-top">Global Configuration</th>
<th class="tableblock halign-left valign-top">Default Name</th>
<th class="tableblock halign-left valign-top">Required Library Maven Coordinates</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">non-FIPS</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>RosettaNet External Libs - Non FIPS</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>RosettaNet<em>External_Libs</em>_Non_FIPS</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.bouncycastle:bcpkix-jdk18on:1.84, org.bouncycastle:bcprov-jdk18on:1.84, org.bouncycastle:bcjmail-jdk18on:1.84, com.sun.activation:jakarta.activation:2.0.1, com.sun.mail:jakarta.mail:2.0.2</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">FIPS 140-2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>RosettaNet External Libs - FIPS 140-2</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>RosettaNet<em>External_Libs</em>_FIPS_140_2</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.bouncycastle:bcjmail-fips:1.0.4, com.sun.activation:jakarta.activation:2.0.1, com.sun.mail:jakarta.mail:2.0.2</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">FIPS 140-3</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>RosettaNet External Libs - FIPS 140-3</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>RosettaNet<em>External_Libs</em>_FIPS_140_3</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.bouncycastle:bcjmail-fips:2.1.6, com.sun.activation:jakarta.activation:2.0.1, com.sun.mail:jakarta.mail:2.0.2</p></td>
</tr>
</tbody>
</table>

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">Standard BouncyCastle (BC) security provider support continues for non-FIPS security modes.</td></tr></tbody></table>

- RosettaNet Connector is now FIPS 140-3 compliant, which includes:  
    
    - Automatic FIPS mode detection via the `mule.security.model` system property
    - BouncyCastle FIPS (BCFIPS) security provider registration with safety controls
    - Prevention of unauthorized JVM security configuration modifications in FIPS mode
    - Restricted use of encryption and signature algorithms based on compliance needs

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">RosettaNet Connector still supports FIPS 140-2 compliance.</td></tr></tbody></table>

To upgrade from version 2.x to 3.x, see [Upgrading and Migrating RosettaNet Connector to Version 3.x](https://docs.mulesoft.com/rosettanet-connector/latest/rosettanet-connector-upgrade-migrate).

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
</tbody>
</table>

## [](#2-2-0)2.2.0

**November 13, 2025**

### What’s New

- RosettaNet Connector now supports the SHA256 algorithm for S/MIME message signing, managed by a new `Signing algorithm` configuration parameter that defaults to **SHA1**.
- A new `Require secure transport (HTTPS)` configuration parameter is added. When enabled, all traffic uses HTTPS, and an error is generated for any delivery over an insecure channel. When HTTPS is active, the `DeliveryHeader` sets the **isSecureTransportRequired** field to **Yes**.

For more information about these new features, see [RosettaNet Connector 3.2 Reference](https://docs.mulesoft.com/rosettanet-connector/latest/rosettanet-connector-reference).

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
<td class="tableblock halign-left valign-top"><p class="tableblock">PIP 0A1 Notification of Failure</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v02.00</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">3A4 Request Purchase Order</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v02.02</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">3A6 Distribute Order Status</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v02.00, v02.02, v02.03</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">3B2 Notify of Advance Shipment</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v01.00</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">3C3 Notify of Invoice</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v01.00, v01.11</p></td>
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
<p>The <code>DeliveryHeader</code> of a message no longer incorrectly returns a value of <strong>No</strong> for the <strong>isSecureTransportRequired</strong> field when HTTPS is used.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-19771349</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#2-1-0)2.1.0

**October 21, 2024**

### What’s New

- The keystore usage now has more validations to address reported security vulnerabilities. For more information, see [RosettaNet Connector](https://docs.mulesoft.com/rosettanet-connector/latest/).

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
<td class="tableblock halign-left valign-top"><p class="tableblock">PIP 0A1 Notification of Failure</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v02.00</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">3A4 Request Purchase Order</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v02.02</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">3A6 Distribute Order Status</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v02.00, v02.02, v02.03</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">3B2 Notify of Advance Shipment</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v01.00</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">3C3 Notify of Invoice</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v01.00, v01.11</p></td>
</tr>
</tbody>
</table>

## [](#2-0-22)2.0.22

**January 24, 2024**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">PIP 0A1 Notification of Failure</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v02.00</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">3A4 Request Purchase Order</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v02.02</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">3A6 Distribute Order Status</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v02.00, v02.02, v02.03</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">3B2 Notify of Advance Shipment</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v01.00</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">3C3 Notify of Invoice</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v01.00, v01.11</p></td>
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
<p>The cryptographic operations now comply with FIPS 140-2 requirements.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-14235726</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#2-0-21)2.0.21

**June 8, 2023**

### What’s New

- The com.fasterxml.woodstox library is upgraded to version 5.4.0 to address reported security vulnerabilities.
- The org.bouncycastle library is upgraded to version 1.73.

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">PIP 0A1 Notification of Failure</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v02.00</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">3A4 Request Purchase Order</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v02.02</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">3A6 Distribute Order Status</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v02.00, v02.02, v02.03</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">3B2 Notify of Advance Shipment</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v01.00</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">3C3 Notify of Invoice</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v01.00, v01.11</p></td>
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
<p>The connector now has more <code>DEBUG</code> level logging details.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13552458</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#2-0-20)2.0.20

**September 26, 2022**

### What’s New

The following libraries are upgraded to address reported security vulnerabilities:

- The bcmail-jdk15on library is upgraded to version 1.70.
- The jaxb-jxc library is upgraded to version 2.3.6.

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">PIP 0A1 Notification of Failure</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v02.00</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">3A4 Request Purchase Order</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v02.02</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">3A6 Distribute Order Status</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v02.00, v02.02, v02.03</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">3B2 Notify of Advance Shipment</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v01.00</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">3C3 Notify of Invoice</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v01.00, v01.11</p></td>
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
<p>Thread management when using the connector with multiple dynamic configurations is now improved.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-10890706</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <strong>Action source</strong> source now preserves the HTTP headers.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-11578185</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The generation of XML documents now supports namespaces and references.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-11638456</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#2-0-19)2.0.19

**January 4, 2022**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">PIP 0A1 Notification of Failure</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v02.00</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">3A4 Request Purchase Order</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v02.02</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">3A6 Distribute Order Status</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v02.00, v02.02, v02.03</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">3B2 Notify of Advance Shipment</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v01.00</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">3C3 Notify of Invoice</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v01.00, v01.11</p></td>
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
<p>Upgraded library dependencies.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>CONN-9590</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#2-0-18)2.0.18

**December 20, 2021**

RosettaNet Connector v2.0.18 is compatible with:

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 30%;">
<col style="width: 70%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application/Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Mule</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>4.1.0 and later</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>PIP 0A1 Notification of Failure</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v02.00</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>3A4 Request Purchase Order</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v02.02</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>3A6 Distribute Order Status</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v02.00, v02.02, v02.03</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>3B2 Notify of Advance Shipment</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v01.00</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>3C3 Notify of Invoice</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v01.00, v01.11</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#fixed-issues-6)Fixed Issues

- Upgraded library dependencies. (CONN-9590)

## [](#2-0-17)2.0.17

**August 25, 2021**

RosettaNet Connector v2.0.17 is compatible with:

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 30%;">
<col style="width: 70%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application/Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Mule</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>4.1.0 and later</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>PIP 0A1 Notification of Failure</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v02.00</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>3A4 Request Purchase Order</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v02.02</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>3A6 Distribute Order Status</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v02.00, v02.02, v02.03</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>3B2 Notify of Advance Shipment</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v01.00</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>3C3 Notify of Invoice</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v01.00, v01.11</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#fixed-issues-7)Fixed Issues

- Improved the Object Store implementation to fix the issue in which an application failed to start correctly on CloudHub when it was re-deployed. (SE-22160)

## [](#2-0-16)2.0.16

**July 29, 2021**

RosettaNet Connector v2.0.16 is compatible with:

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 30%;">
<col style="width: 70%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application/Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Mule</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>4.1.0 and later</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>PIP 0A1 Notification of Failure</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v02.00</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>3A4 Request Purchase Order</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v02.02</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>3A6 Distribute Order Status</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v02.00, v02.02, v02.03</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>3B2 Notify of Advance Shipment</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v01.00</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>3C3 Notify of Invoice</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v01.00, v01.11</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#fixed-issues-8)Fixed Issues

- Improved the ObjectStore implementation when working on CloudHub. (SE-20832)

## [](#2-0-15)2.0.15

**July 27, 2020**

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 30%;">
<col style="width: 70%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application/Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Mule</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>4.1.0 and later</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>PIP 0A1 Notification of Failure</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v02.00</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>3A4 Request Purchase Order</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v02.02</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>3A6 Distribute Order Status</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v02.00, v02.02, v02.03</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>3B2 Notify of Advance Shipment</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v01.00</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>3C3 Notify of Invoice</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v01.00, v01.11</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#libraries-version-update)Libraries version update

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Library</th>
<th class="tableblock halign-left valign-top">Previous Version</th>
<th class="tableblock halign-left valign-top">Current Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">bouncycastle</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.55</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">64</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">woodstox</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">5.0.3</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">5.3.0</p></td>
</tr>
</tbody>
</table>

## [](#2-0-14)2.0.14

**February 5, 2020**

RosettaNet Connector v2.0.14 is compatible with:

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 30%;">
<col style="width: 70%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application/Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Mule</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>4.1.0 and later</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>PIP 0A1 Notification of Failure</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v02.00</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>3A4 Request Purchase Order</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v02.02</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>3A6 Distribute Order Status</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v02.00, v02.02, v02.03</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>3B2 Notify of Advance Shipment</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v01.00</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>3C3 Notify of Invoice</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v01.00, v01.11</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#fixed-issues-9)Fixed Issues

- The Connectivity Parent dependency is upgraded to version 3.2.2. (CONN-4676)
- The File Connector dependency used by the Rosettanet Connector is upgraded to version 1.3.2. (CONN-2522)

## [](#2-0-13)2.0.13

**January 8, 2020**

RosettaNet Connector v2.0.13 is compatible with:

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 30%;">
<col style="width: 70%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application/Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Mule</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>4.1.0 and later</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>PIP 0A1 Notification of Failure</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v02.00</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>3A4 Request Purchase Order</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v02.02</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>3A6 Distribute Order Status</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v02.00, v02.02, v02.03</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>3B2 Notify of Advance Shipment</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v01.00</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>3C3 Notify of Invoice</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v01.00, v01.11</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#fixed-issues-10)Fixed Issues

The locationID values on ACK Messages are now allowed as optional. (SE-13421)

## [](#2-0-12)2.0.12

**September 20, 2019**

### [](#compatibility-10)Compatibility

RosettaNet Connector v2.0.12 is compatible with:

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 30%;">
<col style="width: 70%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application/Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Mule</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>4.1.0 and later</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>PIP 0A1 Notification of Failure</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v02.00</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>3A4 Request Purchase Order</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v02.02</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>3A6 Distribute Order Status</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v02.00, v02.02, v02.03</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>3B2 Notify of Advance Shipment</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v01.00</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>3C3 Notify of Invoice</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v01.00, v01.11</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#fixed-issues-11)Fixed Issues

- Removed "stale" (outdated) locks from ObjectStore when running on CloudHub, in order to clear situation where the shutdown leaves the locks active. The "Stale" timeout defaults to 180 seconds, but it can be changed by using com.mulesoft.connectors.rosettanet.extension.internal.delivery.DeliveryManager.chLockStaleSeconds property. (SE-13141).
- Added logic to skip retry handling during shutdown to mimimize the chance of a CloudHub ObjectStore lock being left set (SE-13141).
- Reduced contention for CloudHub ObjectStore lock between runners by only obtaining a lock for retransmit check if not recently run (SE-13141).

### [](#known-issues)Known Issues

The Mule 4 RosettaNet connector only supports:

- Asynchronous response messages
- RNIF 2.00.01
- A limited selection of Cluster 3 PIPs
- Message signing (optional), not encryption
- Certificate revocation managed directly by the user in a Keystore
- The maximum message size of 5 MB

The Mule 4 RosettaNet connector does not support:

- Attachments
- Flow Designer

## [](#2-0-11)2.0.11

**September 11, 2019**

### [](#compatibility-11)Compatibility

RosettaNet Connector v2.0.11 is compatible with:

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 30%;">
<col style="width: 70%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application/Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Mule</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>4.1.0 and later</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>PIP 0A1 Notification of Failure</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v02.00</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>3A4 Request Purchase Order</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v02.02</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>3A6 Distribute Order Status</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v02.00, v02.02, v02.03</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>3B2 Notify of Advance Shipment</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v01.00</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>3C3 Notify of Invoice</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v01.00, v01.11</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#fixed-issues-12)Fixed Issues

Messages in the Action and Completion source were being accepted, but not triggering the remainder of flow. The connector was running mandatory checks on empty optional elements. Now, empty optional elements in RosettaNet headers are treated the same as missing optional elements. (SE-13123)

### [](#known-issues-2)Known Issues

The Mule 4 RosettaNet connector only supports:

- Asynchronous response messages
- RNIF 2.00.01
- A limited selection of Cluster 3 PIPs
- Message signing (optional), not encryption
- Certificate revocation managed directly by the user in a Keystore
- The maximum message size of 5 MB

The Mule 4 RosettaNet connector does not support:

- Attachments
- Flow Designer

## [](#2-0-10)2.0.10

**September 11, 2019**

### [](#compatibility-12)Compatibility

RosettaNet Connector v2.0.10 is compatible with:

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 30%;">
<col style="width: 70%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application/Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Mule</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>4.1.0 and later</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>PIP 0A1 Notification of Failure</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v02.00</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>3A4 Request Purchase Order</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v02.02</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>3A6 Distribute Order Status</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v02.00, v02.02, v02.03</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>3B2 Notify of Advance Shipment</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v01.00</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>3C3 Notify of Invoice</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v01.00, v01.11</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#fixed-issues-13)Fixed Issues

Messages in the Action and Completion source were being accepted, but not triggering the remainder of flow. The connector was running mandatory checks on empty optional elements. Now, empty optional elements in RosettaNet headers are treated the same as missing optional elements. (SE-13123)

### [](#known-issues-3)Known Issues

The Mule 4 RosettaNet connector only supports:

- Asynchronous response messages
- RNIF 2.00.01
- A limited selection of Cluster 3 PIPs
- Message signing (optional), not encryption
- Certificate revocation managed directly by the user in a Keystore
- The maximum message size of 5 MB

The Mule 4 RosettaNet connector does not support:

- Attachments
- Flow Designer

## [](#2-0-9)2.0.9

**September 9, 2019**

### [](#compatibility-13)Compatibility

RosettaNet Connector v2.0.9 is compatible with:

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 30%;">
<col style="width: 70%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application/Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Mule</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>4.1.0 and later</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>PIP 0A1 Notification of Failure</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v02.00</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>3A4 Request Purchase Order</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v02.02</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>3A6 Distribute Order Status</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v02.00, v02.02, v02.03</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>3B2 Notify of Advance Shipment</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v01.00</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>3C3 Notify of Invoice</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v01.00, v01.11</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#fixed-issues-14)Fixed Issues

Added com.mulesoft.connectors.rosettanet.extension.internal.delivery.DeliveryManager.muleLockSeconds property to control timeout (SE-12555).

### [](#known-issues-4)Known Issues

The Mule 4 RosettaNet connector only supports:

- Asynchronous response messages
- RNIF 2.00.01
- A limited selection of Cluster 3 PIPs
- Message signing (optional), not encryption
- Certificate revocation managed directly by the user in a Keystore
- The maximum message size of 5 MB

The Mule 4 RosettaNet connector does not support:

- Attachments
- Flow Designer

## [](#2-0-8)2.0.8

**September 6, 2019**

### [](#compatibility-14)Compatibility

RosettaNet Connector v2.0.8 is compatible with:

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 30%;">
<col style="width: 70%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application/Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Mule</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>4.1.0 and later</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>PIP 0A1 Notification of Failure</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v02.00</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>3A4 Request Purchase Order</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v02.02</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>3A6 Distribute Order Status</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v02.00, v02.02, v02.03</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>3B2 Notify of Advance Shipment</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v01.00</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>3C3 Notify of Invoice</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v01.00, v01.11</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#fixed-issues-15)Fixed Issues

Add com.mulesoft.connectors.rosettanet.extension.internal.delivery.DeliveryManager.muleLockSeconds property to control Mule lock timeout (SE-12555).

### [](#known-issues-5)Known Issues

The Mule 4 RosettaNet connector only supports:

- Asynchronous response messages
- RNIF 2.00.01
- A limited selection of Cluster 3 PIPs
- Message signing (optional), not encryption
- Certificate revocation managed directly by the user in a Keystore
- The maximum message size of 5 MB

The Mule 4 RosettaNet connector does not support:

- Attachments
- Flow Designer

## [](#2-0-8-2)2.0.8

**September 6, 2019**

### [](#compatibility-15)Compatibility

RosettaNet Connector v2.0.8 is compatible with:

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 30%;">
<col style="width: 70%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application/Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Mule</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>4.1.0 and later</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>PIP 0A1 Notification of Failure</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v02.00</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>3A4 Request Purchase Order</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v02.02</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>3A6 Distribute Order Status</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v02.00, v02.02, v02.03</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>3B2 Notify of Advance Shipment</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v01.00</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>3C3 Notify of Invoice</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v01.00, v01.11</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#fixed-issues-16)Fixed Issues

- Add xml:version and xml:encoding attributes to all documents written (cosmetic change) (SE-12891)
- Removed unnecessary preable text with MIME headers from sent messages (cosmetic change) (SE-12509).

### [](#known-issues-6)Known Issues

The Mule 4 RosettaNet connector only supports:

- Asynchronous response messages
- RNIF 2.00.01
- A limited selection of Cluster 3 PIPs
- Message signing (optional), not encryption
- Certificate revocation managed directly by the user in a Keystore
- The maximum message size of 5 MB

The Mule 4 RosettaNet connector does not support:

- Attachments
- Flow Designer

## [](#2-0-7)2.0.7

**September 4, 2019**

### [](#compatibility-16)Compatibility

RosettaNet Connector v2.0.7 is compatible with:

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 30%;">
<col style="width: 70%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application/Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Mule</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>4.1.0 and later</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>PIP 0A1 Notification of Failure</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v02.00</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>3A4 Request Purchase Order</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v02.02</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>3A6 Distribute Order Status</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v02.00, v02.02, v02.03</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>3B2 Notify of Advance Shipment</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v01.00</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>3C3 Notify of Invoice</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v01.00, v01.11</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#fixed-issues-17)Fixed Issues

- Corrected removal of acknowledged/exceptioned actions from retry store (SE-12555)
- Fixed unsigned message structures to match RosettaNet specification, with wrapping multipart/related (SE-12509)
- Corrected "Missing required RN-Preamble header" error on received unsigned messages matching the specification (SE-12508).

### [](#known-issues-7)Known Issues

The Mule 4 RosettaNet connector only supports:

- Asynchronous response messages
- RNIF 2.00.01
- A limited selection of Cluster 3 PIPs
- Message signing (optional), not encryption
- Certificate revocation managed directly by the user in a Keystore
- The maximum message size of 5 MB

The Mule 4 RosettaNet connector does not support:

- Attachments
- Flow Designer

## [](#2-0-6)2.0.6

**September 3, 2019**

### [](#compatibility-17)Compatibility

RosettaNet Connector v2.0.6 is compatible with:

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 30%;">
<col style="width: 70%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application/Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Mule</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>4.1.0 and later</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>PIP 0A1 Notification of Failure</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v02.00</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>3A4 Request Purchase Order</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v02.02</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>3A6 Distribute Order Status</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v02.00, v02.02, v02.03</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>3B2 Notify of Advance Shipment</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v01.00</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>3C3 Notify of Invoice</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v01.00, v01.11</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#fixed-issues-18)Fixed Issues

- Fixed issue in failure handling after retries for CloudHub operations (SE-12555)

### [](#known-issues-8)Known Issues

The Mule 4 RosettaNet connector only supports:

- Asynchronous response messages
- RNIF 2.00.01
- A limited selection of Cluster 3 PIPs
- Message signing (optional), not encryption
- Certificate revocation managed directly by the user in a Keystore
- The maximum message size of 5 MB

The Mule 4 RosettaNet connector does not support:

- Attachments
- Flow Designer

## [](#2-0-5)2.0.5

**September 2, 2019**

### [](#compatibility-18)Compatibility

RosettaNet Connector v2.0.5 is compatible with:

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 30%;">
<col style="width: 70%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application/Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Mule</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>4.1.0 and later</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>PIP 0A1 Notification of Failure</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v02.00</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>3A4 Request Purchase Order</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v02.02</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>3A6 Distribute Order Status</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v02.00, v02.02, v02.03</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>3B2 Notify of Advance Shipment</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v01.00</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>3C3 Notify of Invoice</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v01.00, v01.11</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#fixed-issues-19)Fixed Issues

- Corrected handling of explicit Object Store configuration (SE-12552)
- Implemented locking workaround for CloudHub operation with multiple workers (SE-12555)

### [](#known-issues-9)Known Issues

The Mule 4 RosettaNet connector only supports:

- Asynchronous response messages
- RNIF 2.00.01
- A limited selection of Cluster 3 PIPs
- Message signing (optional), not encryption
- Certificate revocation managed directly by the user in a Keystore
- The maximum message size of 5 MB

The Mule 4 RosettaNet connector does not support:

- Attachments
- Flow Designer

## [](#2-0-4)2.0.4

**August 23, 2019**

### [](#compatibility-19)Compatibility

RosettaNet Connector v2.0.4 is compatible with:

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 30%;">
<col style="width: 70%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application/Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Mule</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>4.1.0 and later</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>PIP 0A1 Notification of Failure</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v02.00</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>3A4 Request Purchase Order</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v02.02</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>3A6 Distribute Order Status</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v02.00, v02.02, v02.03</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>3B2 Notify of Advance Shipment</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v01.00</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>3C3 Notify of Invoice</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v01.00, v01.11</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#fixed-issues-20)Fixed Issues

Correction to generated headers to match specification requirements, for both signed and unsigned messages (SE-12509).

### [](#known-issues-10)Known Issues

The Mule 4 RosettaNet connector only supports:

- Asynchronous response messages
- RNIF 2.00.01
- A limited selection of Cluster 3 PIPs
- Message signing (optional), not encryption
- Certificate revocation managed directly by the user in a Keystore
- The maximum message size of 5 MB

The Mule 4 RosettaNet connector does not support:

- Attachments
- Flow Designer

## [](#2-0-3)2.0.3

**July 5, 2019**

### [](#compatibility-20)Compatibility

RosettaNet Connector v2.0.3 is compatible with:

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 30%;">
<col style="width: 70%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application/Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Mule</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>4.1.0 and later</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>PIP 0A1 Notification of Failure</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v02.00</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>3A4 Request Purchase Order</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v02.02</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>3A6 Distribute Order Status</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v02.00, v02.02, v02.03</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>3B2 Notify of Advance Shipment</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v01.00</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>3C3 Notify of Invoice</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v01.00, v01.11</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#fixed-issues-21)Fixed Issues

Correction to handling of PIP settings for signing only in one direction, or only for actions vs. signals (SE-12131).

### [](#known-issues-11)Known Issues

The Mule 4 RosettaNet connector only supports:

- Asynchronous response messages
- RNIF 2.00.01
- A limited selection of Cluster 3 PIPs
- Message signing (optional), not encryption
- Certificate revocation managed directly by the user in a Keystore
- The maximum message size of 5 MB

The Mule 4 RosettaNet connector does not support:

- Attachments
- Flow Designer

## [](#2-0-2)2.0.2

**July 4, 2019**

### [](#compatibility-21)Compatibility

RosettaNet Connector v2.0.2 is compatible with:

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 30%;">
<col style="width: 70%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application/Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Mule</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>4.1.0 and later</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>PIP 0A1 Notification of Failure</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v02.00</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>3A4 Request Purchase Order</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v02.02</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>3A6 Distribute Order Status</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v02.00, v02.02, v02.03</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>3B2 Notify of Advance Shipment</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v01.00</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>3C3 Notify of Invoice</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v01.00, v01.11</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#fixed-issues-22)Fixed Issues

- Corrected handling of PIP settings for signing only in one direction, or only for actions vs. signals (SE-12131).
- Fixed NullPointerException occurring on startup checking of queued messages when timed out (SE-12010).
- Added acknowledgeData attribute to values supplied by Action Source, giving the MIME message sent as the acknowledgment to the received action message (SE-12307).

### [](#known-issues-12)Known Issues

The Mule 4 RosettaNet connector supports only:

- Asynchronous response messages
- RNIF 2.00.01
- Cluster 3 PIPs (limited selection)
- Message signing (optional), not encryption
- Certificate revocation managed directly by the user in a keystore
- The maximum supported message size is 5 MB
- No support for attachments
- No support for multiple workers on CloudHub

It is not supported with Flow Designer.

## [](#2-0-1)2.0.1

**May 8, 2019**

### [](#compatibility-22)Compatibility

RosettaNet Connector v2.0.0 is compatible with:

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 30%;">
<col style="width: 70%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application/Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Mule</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>4.1.0 and later</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>PIP 0A1 Notification of Failure</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v02.00</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>3A4 Request Purchase Order</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v02.02</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>3A6 Distribute Order Status</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v02.00, v02.02, v02.03</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>3B2 Notify of Advance Shipment</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v01.00</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>3C3 Notify of Invoice</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v01.00, v01.11</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#fixed-issues-23)Fixed Issues

Now works with Mule 4.2.0 and Java 11. Added the following missing dependencies: org.glassfish.jaxb:jaxb-jxc:2.3.0, javax.activation:javax.activation-api:1.2.0, javax.xml.bind:jaxb-api:2.3.1, org.glassfish.jaxb:jaxb-runtime:2.3.1, com.sun.xml.bind:jaxb-xjc:2.3.0, javax.xml.bind:jaxb-api:2.3.1, com.sun.xml.bind:jaxb-impl:2.3.1, com.sun.xml.bind:jaxb-core:2.3.0

### [](#known-issues-13)Known Issues

The Mule 4 RosettaNet connector only supports:

- Asynchronous response messages
- RNIF 2.00.01
- Cluster 3 PIPs (limited selection)
- Message signing (optional), not encryption
- Certificate revocation managed directly by the user in a keystore
- The maximum supported message size is 5 MB

It is not supported with Flow Designer.

## [](#2-0-0)2.0.0

**June 29, 2018**

This release adapts RosettaNet for use with Mule 4 and Studio 7.

### [](#compatibility-23)Compatibility

RosettaNet Connector v2.0.0 is compatible with the following:

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 30%;">
<col style="width: 70%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application/Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Mule</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>4.1.0 and later</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>PIP 0A1 Notification of Failure</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v02.00</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>3A4 Request Purchase Order</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v02.02</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>3A6 Distribute Order Status</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v02.00, v02.02, v02.03</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>3B2 Notify of Advance Shipment</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v01.00</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>3C3 Notify of Invoice</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v01.00, v01.11</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#known-issues-14)Known Issues

The Mule 4 RosettaNet connector supports only:

- Asynchronous response messages
- RNIF 2.00.01
- Cluster 3 PIPs (limited selection)
- Message signing (optional), not encryption
- Certificate revocation managed directly by a user in the keystore
- The maximum supported message size is 5 MB

It is not supported on Flow Designer.

## [](#see-also)See Also

- [Salesforce Help](https://help.salesforce.com)
- [MuleSoft Services](https://www.mulesoft.com/support-and-services)
- [Known Issues](https://help.salesforce.com/s/issues)