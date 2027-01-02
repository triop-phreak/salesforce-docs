---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 1bf0b2fac8c0f838d7c80f82d517ba83332758ad1297c8b8ea2638d7051cb0b8
title: Object Store Connector Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/connector/object-store-connector-release-notes-mule-4.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/connector/object-store-connector-release-notes-mule-4
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 9bf5d9441a7f6afa48d4f7b1da1c7f0f474fd60901cc8795061c5282ab842ce6
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# Object Store Connector Release Notes

Support Category: [Select](https://www.salesforce.com/en-us/wp-content/uploads/sites/4/documents/legal/Agreements/versioning-back-support-policy.pdf)

Guide: [Object Store Connector User Guide](https://docs.mulesoft.com/object-store-connector/latest/)

## [](#1-3-5)1.3.5

**December 2, 2026**

### What’s New

- This release includes internal improvements for code quality and performance.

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

## [](#1-3-4)1.3.4

**October 22, 2026**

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
<p>The connector no longer includes unused JAXB dependencies.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23351690</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#1-3-3)1.3.3

**September 3, 2026**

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
</tbody>
</table>

## [](#1-3-2)1.3.2

**August 26, 2026**

### What’s New

- Object Store Connector now has new **Lock Timeout** and **Lock Timeout Unit** fields, which control the maximum lock time.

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
<p>The connector now validates its object store configuration during application initialization instead of at start, so a duplicate object store name is detected earlier and reported with a clearer error.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-18932759</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#1-3-1)1.3.1

**July 23, 2026**

This version is deprecated. All of the features and fixed issues for this version are in version 1.3.2.

## [](#1-3-0)1.3.0

**March 27, 2026**

This version is deprecated. All of the features and fixed issues for this version are in version 1.3.2.

## [](#1-2-5)1.2.5

**December 19, 2025**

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
<p>These libraries are upgraded:</p>
</div>
<div class="ulist">
<ul>
<li>
<p>The <code>net.bytebuddy:byte-buddy</code> library is upgraded to version 1.17.7.</p>
</li>
<li>
<p>The <code>org.mule.sdk:mule-sdk-api</code> library is upgraded to version 0.13.0.</p>
</li>
<li>
<p>The <code>org.glassfish.jaxb:jaxb-runtime</code> library is upgraded to version 2.3.9.</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-20461495</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#1-2-4-deprecated)1.2.4 - (Deprecated)

**September 16, 2025**

This version is deprecated. All of the features and fixed issues for this version are in version 1.2.5

## [](#1-2-3)1.2.3

**June 13, 2025**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">Object Store Connector now delegates the test connection from underlying connectors.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-17985624</p></td>
</tr>
</tbody>
</table>

## [](#1-2-2)1.2.2

**December 13, 2023**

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
</tbody>
</table>

## [](#1-2-1)1.2.1

**July 1, 2021**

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
</tbody>
</table>

### [](#fixed-issues-5)Fixed Issues

- Optimized the connector to improve its overall stability and performance.

## [](#1-2-0)1.2.0

**April 21, 2021**

### [](#fixed-issues-6)Fixed Issues

- Fixed a bug that caused the application to throw a generic `MULE:UNKNOWN` Mule error instead of the connector specific Mule errors `OS:KEY_NOT_FOUND` or `OS:KEY_ALREADY_EXISTS`. (COBJCON-6)

## [](#1-1-7)1.1.7

**March 22, 2021**

### [](#fixed-issues-7)Fixed Issues

- Fixed a bug that caused the application to fail when the ObjectStore v2 rate limit was reached inside a parallel for-each. (COBJCON-5)

## [](#1-1-6)1.1.6

**November 3, 2020**

### [](#fixed-issues-8)Fixed Issues

- Fixed a bug that caused two applications within the same domain couldn’t define top level object stores with the same name if the Object Store Connector dependency was declared in the domain. (MULE-18947)

## [](#1-1-5)1.1.5

**April 13, 2020**

### [](#fixed-issues-9)Fixed Issues

- Rely on underlying lock on store operation. (MULE-18232)

## [](#1-1-4)1.1.4

**March 30, 2020**

### [](#fixed-issues-10)Fixed Issues

- Fixed a race condition where ObjectStore store operation could throw ObjectAlreadyExistsException even when failIfPresent was set to false. (MULE-18232)
- Avoid duplicated operations in order to improve performance. (MULE-16631)

## [](#1-1-3)1.1.3

**January 31, 2019**

### [](#fixed-issues-11)Fixed Issues

- Object Store operations should execute in the IO pool. (MULE-16409)

## [](#1-1-2)1.1.2

**October 22, 2018**

### [](#fixed-issues-12)Fixed Issues

- Message in exceptions references "null" as the ObjectStore name. (MULE-15285)
- Top level ObjectStore throws NPE if used before application Start. (MULE-15210)
- MUnit test fails with duplicated ObjectStore when running multiple suites. (MULE-15779)

## [](#1-1-1)1.1.1

**May 17, 2018**

### [](#fixed-issues-13)Fixed Issues

- Add name identifier to ObjectStoreManager injection to support CloudHub deployments. (MULE-14987)

## [](#1-1-0)1.1.0

**January 27, 2018**

### [](#fixed-issues-14)Fixed Issues

- ObjectStore connector does not work properly with MUnit tests when referencing a global. (MULE-14335)

## [](#0-8-1)0.8.1

**July 29, 2017**

### [](#compatibility-9)Compatibility

 
| Software | Version |
| --- | --- |

### [](#features)Features

- Enables applications to store data for access by other applications
- Stores key/value pair content

## [](#see-also)See Also

- [Object Store v2 Release Notes](https://docs.mulesoft.com/jp/release-notes/object-store/anypoint-osv2-release-notes)
- [CloudHub Runtime and Operating System Release Notes](https://docs.mulesoft.com/jp/release-notes/cloudhub/cloudhub-runtimes-release-notes)
- [Salesforce Help](https://help.salesforce.com)
- [MuleSoft Services](https://www.mulesoft.com/support-and-services)
- [Known Issues](https://help.salesforce.com/s/issues)