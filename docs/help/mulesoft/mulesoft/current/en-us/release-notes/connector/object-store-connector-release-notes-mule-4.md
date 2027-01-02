---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: d59c66060159179a2de18b55a1f01f468bd0bc179de7c3dca53e7d2a3c0ce925
title: Object Store Connector Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/connector/object-store-connector-release-notes-mule-4.md
canonical_url: https://docs.mulesoft.com/release-notes/connector/object-store-connector-release-notes-mule-4
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 3145e61b750d50fe9fbf7d066ab611a1f8b00a3c8d6f9591c98b1557f8de74c9
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
---

# Object Store Connector Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Support Category:
[Select](https://www.salesforce.com/en-us/wp-content/uploads/sites/4/documents/legal/Agreements/versioning-back-support-policy.pdf)

Guide: [Object Store Connector User Guide](https://docs.mulesoft.com/object-store-connector/latest/)

## 1.3.5

**December 2, 2026**

### What’s New

- This release includes internal improvements for code quality and performance.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

## 1.3.4

**October 22, 2026**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The connector no longer includes unused JAXB dependencies.</p></div></div></td><td><div><div><p>W-23351690</p></div></div></td></tr></tbody></table>

## 1.3.3

**September 3, 2026**

### What’s New

- This release includes general security fixes.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

## 1.3.2

**August 26, 2026**

### What’s New

- Object Store Connector now has new **Lock Timeout** and **Lock Timeout Unit** fields, which
  control the maximum lock time.

- This connector version requires Mule runtime 4.6.22 or later if you’re using Mule 4.6.x, or Mule
  runtime 4.9.9 or later if you’re using Mule 4.9.x. If you prefer not to upgrade your Mule runtime,
  use the connector version released immediately after this one.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The connector now validates its object store configuration during application initialization instead of at start, so a duplicate object store name is detected earlier and reported with a clearer error.</p></div></div></td><td><div><div><p>W-18932759</p></div></div></td></tr></tbody></table>

## 1.3.1

**July 23, 2026**

This version is deprecated. All of the features and fixed issues for this version are in version
1.3.2.

## 1.3.0

**March 27, 2026**

This version is deprecated. All of the features and fixed issues for this version are in version
1.3.2.

## 1.2.5

**December 19, 2025**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>These libraries are upgraded:</p></div><div><ul><li><p>The <code>net.bytebuddy:byte-buddy</code> library is upgraded to version 1.17.7.</p></li><li><p>The <code>org.mule.sdk:mule-sdk-api</code> library is upgraded to version 0.13.0.</p></li><li><p>The <code>org.glassfish.jaxb:jaxb-runtime</code> library is upgraded to version 2.3.9.</p></li></ul></div></div></td><td><div><div><p>W-20461495</p></div></div></td></tr></tbody></table>

## 1.2.4 - (Deprecated)

**September 16, 2025**

This version is deprecated. All of the features and fixed issues for this version are in version
1.2.5

## 1.2.3

**June 13, 2025**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><p>Object Store Connector now delegates the test connection from underlying connectors.</p></td><td><p>W-17985624</p></td></tr></tbody></table>

## 1.2.2

**December 13, 2023**

### What’s New

- This connector is now compatible with Java 17.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

## 1.2.1

**July 1, 2021**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Fixed Issues

- Optimized the connector to improve its overall stability and performance.

## 1.2.0

**April 21, 2021**

### Fixed Issues

- Fixed a bug that caused the application to throw a generic `MULE:UNKNOWN` Mule error instead of
  the connector specific Mule errors `OS:KEY_NOT_FOUND` or `OS:KEY_ALREADY_EXISTS`. (COBJCON-6)

## 1.1.7

**March 22, 2021**

### Fixed Issues

- Fixed a bug that caused the application to fail when the ObjectStore v2 rate limit was reached
  inside a parallel for-each. (COBJCON-5)

## 1.1.6

**November 3, 2020**

### Fixed Issues

- Fixed a bug that caused two applications within the same domain couldn’t define top level object
  stores with the same name if the Object Store Connector dependency was declared in the domain.
  (MULE-18947)

## 1.1.5

**April 13, 2020**

### Fixed Issues

- Rely on underlying lock on store operation. (MULE-18232)

## 1.1.4

**March 30, 2020**

### Fixed Issues

- Fixed a race condition where ObjectStore store operation could throw ObjectAlreadyExistsException
  even when failIfPresent was set to false. (MULE-18232)

- Avoid duplicated operations in order to improve performance. (MULE-16631)

## 1.1.3

**January 31, 2019**

### Fixed Issues

- Object Store operations should execute in the IO pool. (MULE-16409)

## 1.1.2

**October 22, 2018**

### Fixed Issues

- Message in exceptions references "null" as the ObjectStore name. (MULE-15285)

- Top level ObjectStore throws NPE if used before application Start. (MULE-15210)

- MUnit test fails with duplicated ObjectStore when running multiple suites. (MULE-15779)

## 1.1.1

**May 17, 2018**

### Fixed Issues

- Add name identifier to ObjectStoreManager injection to support CloudHub deployments. (MULE-14987)

## 1.1.0

**January 27, 2018**

### Fixed Issues

- ObjectStore connector does not work properly with MUnit tests when referencing a global.
  (MULE-14335)

## 0.8.1

**July 29, 2017**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead></table>

### Features

- Enables applications to store data for access by other applications

- Stores key/value pair content

## See Also

- [Object Store v2 Release Notes](https://docs.mulesoft.com/release-notes/object-store/anypoint-osv2-release-notes)

- [CloudHub Runtime and Operating System Release Notes](https://docs.mulesoft.com/release-notes/cloudhub/cloudhub-runtimes-release-notes)

- [Salesforce Help](https://help.salesforce.com)

- [MuleSoft Services](https://www.mulesoft.com/support-and-services)

- [Known Issues](https://help.salesforce.com/s/issues)
