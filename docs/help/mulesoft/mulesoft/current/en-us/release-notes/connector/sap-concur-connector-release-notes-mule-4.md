---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 35be28aabb6890088ad6eb774b310cd05f1848920a4cf9436c1b8e9f4e5fafdf
title: SAP Concur Connector Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/connector/sap-concur-connector-release-notes-mule-4.md
canonical_url: https://docs.mulesoft.com/release-notes/connector/sap-concur-connector-release-notes-mule-4
source_site: docs.mulesoft.com
content_type: documentation
content_hash: d4c71d23dfb1b90c5e0fa826832764d8fa17af2f4b9a7fa7a99e23a9750ba9cd
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
---

# SAP Concur Connector Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Support Category:
[Select](https://www.salesforce.com/en-us/wp-content/uploads/sites/4/documents/legal/Agreements/versioning-back-support-policy.pdf)

Anypoint Connector for SAP Concur is a SaaS provider of integrated travel and expense management
solutions. SAP Concur Connector operates as a bidirectional gateway between instances of SAP Concur
and Mule. The connector is available for deployment on-premises and in the cloud.

Guide: [SAP Concur Connector User Guide](https://docs.mulesoft.com/sap-concur-connector/latest/)

## 4.2.4

**September 30, 2026**

### What’s New

- Some operations are marked as deprecated.

  For more information, see
  [SAP Concur Connector 4.2 Reference](https://docs.mulesoft.com/sap-concur-connector/latest/sap-concur-connector-reference).

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>These libraries are upgraded to address reported security vulnerabilities:</p></div><div><ul><li><p>The <code>commons-lang3</code> library is upgraded to version 3.20.0.</p></li><li><p>The <code>commons-io</code> library is upgraded to version 2.22.0.</p></li><li><p>The <code>commons-text</code> library is upgraded to version 1.14.0.</p></li></ul></div></div></td><td><div><div><p>W-24134477</p></div></div></td></tr></tbody></table>

## 4.2.3

**January 18, 2024**

### What’s New

- This connector is now compatible with Java 17.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

## 4.2.2

**December 4, 2023**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The <code>invoice/vendors</code> endpoint now uses SAP Concur Vendor API 3.1 instead of 3.0.</p></div></div></td><td><div><div><p>W-14588588</p></div></div></td></tr></tbody></table>

## 4.2.1

**November 7, 2022**

### What’s New

- The org.apache.commons library is upgraded to version 1.10.0.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The org.apache.commons library is upgraded to version 1.10.0 to address reported security vulnerabilities.</p></div></div></td><td><div><div><p>W-11913982</p></div></div></td></tr></tbody></table>

## 4.2.0

**November 11, 2021**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The <strong>Delete List Item</strong> operation failed with a <code>Content-Type header is missing</code> error message. Now, the <strong>Delete List Item</strong> operation supports the <strong>Content Type</strong> parameter.</p></div></div></td><td><div><div><p>SE-23125</p></div></div></td></tr></tbody></table>

## 4.1.0

**August 6, 2021**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.0.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### New Features

- Added proxy support for the connector.

## 4.0.3

**June 11, 2021**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.0.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Fixed Issues

- Fixed the name of the connector in Anypoint Studio. (CONN-8245)

## 4.0.2

**September 7, 2020**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.0.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Fixed Issues

Fixed a security vulnerability. (CONN-6897)

## 4.0.1

**October 8, 2019**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.0.0 and later</p></td></tr></tbody></table>

### Features

- Updated connector icons.

## 4.0.0

**February 28, 2018**

Concur connector is available on Mule 4.0.

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.0.0 and later</p></td></tr><tr><td><p>Anypoint</p></td><td><p>7 and later</p></td></tr></tbody></table>

## See Also

- [Salesforce Help](https://help.salesforce.com)

- [MuleSoft Services](https://www.mulesoft.com/support-and-services)

- [Known Issues](https://help.salesforce.com/s/issues)
