---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: bb8ed741c867c22f440dd167906e80db16bd4491f7dddf7a355e9390c966d424
title: NetSuite Restlet Connector Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/connector/netsuite-restlet-connector-release-notes-mule-4.md
canonical_url: https://docs.mulesoft.com/release-notes/connector/netsuite-restlet-connector-release-notes-mule-4
source_site: docs.mulesoft.com
content_type: documentation
content_hash: dbfc66881eed9c08d7150cb948f5fe4e316764e4e9e53ca0e348f1619c7436cb
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
---

# NetSuite Restlet Connector Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Support Category:
[Select](https://www.salesforce.com/en-us/wp-content/uploads/sites/4/documents/legal/Agreements/versioning-back-support-policy.pdf)

Anypoint Connector for NetSuite Restlet (NetSuite Restlet Connector) synchronizes data and automates
business processes between NetSuite and third-party applications, either on-premises or in the
cloud.

Guide: [NetSuite Restlet Connector User Guide](https://docs.mulesoft.com/netsuite-restlet-connector/latest/)

## 1.0.11

**September 21, 2026**

### What’s New

- This release includes general security fixes.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule runtime engine</strong></p></td><td><div><div><p>4.2.1 and later</p></div></div></td></tr><tr><td><p><strong>OpenJDK</strong></p></td><td><div><div><p>8, 11, and 17</p></div></div></td></tr></tbody></table>

## 1.0.10

**August 6, 2026**

### What’s New

- This connector version requires Mule runtime 4.6.22 or later if you’re using Mule 4.6.x, or Mule
  runtime 4.9.9 or later if you’re using Mule 4.9.x. If you prefer not to upgrade your Mule runtime,
  use the connector version released immediately after this one.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule runtime engine</strong></p></td><td><div><div><p>4.2.1 and later</p></div></div></td></tr><tr><td><p><strong>OpenJDK</strong></p></td><td><div><div><p>8, 11, and 17</p></div></div></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>These libraries are upgraded to address reported security vulnerabilities:</p></div><div><ul><li><p>The <code>com.google.code.gson:gson</code> library is upgraded to version 2.14.0.</p></li><li><p>The <code>commons-codec:commons-codec</code> library is upgraded to version 1.22.0.</p></li><li><p>The <code>com.fasterxml.jackson.core:jackson-databind</code> library is upgraded to version 2.22.1.</p></li></ul></div></div></td><td><div><div><p>W-3300013</p></div></div></td></tr></tbody></table>

## 1.0.9

**March 20, 2024**

### What’s New

- This connector is now compatible with Java 17.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule runtime engine</strong></p></td><td><div><div><p>4.2.1 and later</p></div></div></td></tr><tr><td><p><strong>OpenJDK</strong></p></td><td><div><div><p>8, 11, and 17</p></div></div></td></tr></tbody></table>

## 1.0.8

**January 17, 2024**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule runtime engine</strong></p></td><td><div><div><p>4.2.1 and later</p></div></div></td></tr><tr><td><p><strong>Open JDK</strong></p></td><td><div><div><p>8 and 11</p></div></div></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The connector no longer fails with an <code>INVALID_LOGIN_ATTEMPT</code> error if the data contains a space.</p></div></div></td><td><div><div><p>W-14799376</p></div></div></td></tr></tbody></table>

## 1.0.7

**December 7, 2023**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule runtime engine</strong></p></td><td><div><div><p>4.2.1 and later</p></div></div></td></tr><tr><td><p><strong>Open JDK</strong></p></td><td><div><div><p>8 and 11</p></div></div></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The query parameters are now encoded before initiating the signature creation process.</p></div></div></td><td><div><div><p>W-14556285</p></div></div></td></tr></tbody></table>

## 1.0.6

**October 6, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule runtime engine</strong></p></td><td><div><div><p>4.2.1 and later</p></div></div></td></tr><tr><td><p><strong>Open JDK</strong></p></td><td><div><div><p>8 and 11</p></div></div></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The jackson-databind library is upgraded to version 2.14.0-rc1 to address reported security vulnerabilities.</p></div></div></td><td><div><div><p>W-11853427</p></div></div></td></tr></tbody></table>

## 1.0.5

**March 30, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule runtime engine</strong></p></td><td><div><div><p>4.2.1 and later</p></div></div></td></tr><tr><td><p><strong>Open JDK</strong></p></td><td><div><div><p>8 and 11</p></div></div></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Removed the <code>atlantic-commons</code> dependency.</p></div></div></td><td><div><div><p>W-10890004</p></div></div></td></tr><tr><td><div><div><p>Updated the <code>jackson-databind</code> dependency.</p></div></div></td><td><div><div><p>W-10890004</p></div></div></td></tr></tbody></table>

## 1.0.4

**January 5, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule runtime engine</strong></p></td><td><div><div><p>4.2.1 and later</p></div></div></td></tr><tr><td><p><strong>Open JDK</strong></p></td><td><div><div><p>8 and 11</p></div></div></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Fixed the encoding of the URL used to generate the signature.</p></div></div></td><td><div><div><p>SE-23489</p></div></div></td></tr></tbody></table>

## 1.0.3

**December 1, 2021**

### What’s New

- The default value of the **Signature Algorithm** configuration parameter is now `HMAC-SHA256`
  since `HMAC-SHA1` is no longer supported by NetSuite.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule runtime engine</strong></p></td><td><div><div><p>4.2.1 and later</p></div></div></td></tr><tr><td><p><strong>Open JDK</strong></p></td><td><div><div><p>8 and 11</p></div></div></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Upgraded the <code>com.google.code.gson</code> library due to a security vulnerability.</p></div></div></td><td><div><div><p>CONN-9256</p></div></div></td></tr></tbody></table>

## 1.0.2

**July 22, 2021**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule runtime engine</strong></p></td><td><div><div><p>4.2.1 and later</p></div></div></td></tr><tr><td><p><strong>Open JDK</strong></p></td><td><div><div><p>8 and 11</p></div></div></td></tr></tbody></table>

### Fixed Issues

- The connector now configures the **Read Timeout** field properly for all operations. (SE-21888)

- Updated the tooltip text for the **Read Timeout** field.

## 1.0.1

**May 11, 2021**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule runtime engine</strong></p></td><td><div><div><p>4.2.1 and later</p></div></div></td></tr><tr><td><p><strong>Open JDK</strong></p></td><td><div><div><p>8 and 11</p></div></div></td></tr></tbody></table>

### Fixed Issues

- The connector threw a NoSuchMethodError for the `jackson-core` library while making a Restlet POST
  request. (SE-20718)

- Fixed internal Signature Algorithm configuration.

## 1.0.0

**March 8, 2021**

New connector.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule runtime engine</strong></p></td><td><div><div><p>4.2.1 and later</p></div></div></td></tr><tr><td><p><strong>Open JDK</strong></p></td><td><div><div><p>8 and 11</p></div></div></td></tr></tbody></table>

### Features

For a list of supported configurations and operations, see the NetSuite Restlet Connector Reference
Guide.

### Fixed in This Release

Not applicable.

## See Also

- [Salesforce Help](https://help.salesforce.com)

- [MuleSoft Services](https://www.mulesoft.com/support-and-services)

- [Known Issues](https://help.salesforce.com/s/issues)
