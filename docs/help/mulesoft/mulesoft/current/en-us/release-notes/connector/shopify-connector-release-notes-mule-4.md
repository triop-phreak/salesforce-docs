---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 22894af5be07f8cbaae7ae4f3bdf53ecc62f777b38b085cf407ee3c08e671684
title: Shopify Connector Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/connector/shopify-connector-release-notes-mule-4.md
canonical_url: https://docs.mulesoft.com/release-notes/connector/shopify-connector-release-notes-mule-4
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 8ee4769e0f8ee8d6002e0c64b16d20652b1cc18e08f8b43322dd9f6fb93815ee
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
---

# Shopify Connector Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Support Category:
[Select](https://www.salesforce.com/en-us/wp-content/uploads/sites/4/documents/legal/Agreements/versioning-back-support-policy.pdf)

Anypoint Connector for Shopify (Shopify Connector) gives you access to the Shopify platform. This
connector exposes operations provided by the Shopify REST Admin API.

Guide: [Shopify Connector User Guide](https://docs.mulesoft.com/shopify-connector/latest/)

## 1.1.16

**December 15, 2026**

### What’s New

- This release includes internal improvements for code quality and performance.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>Shopify REST Admin API</p></td><td><p>v.2026-01</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The <code>jackson-databind</code> and <code>jackson-core</code> libraries are upgraded to version 2.23.1 to address reported security vulnerabilities.</p></div></div></td><td><div><div><p>W-25191799, W-25299430</p></div></div></td></tr></tbody></table>

## 1.1.15

**November 18, 2026**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>Shopify REST Admin API</p></td><td><p>v.2026-01</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The <strong>On New Customer Trigger</strong>, <strong>On New Order Trigger</strong>, <strong>On New Product Trigger</strong>, and <strong>On New Product Variant Trigger</strong> sources no longer drop new records when a Shopify resource ID grows from 13 digits to 14 digits.</p></div></div></td><td><div><div><p>W-24840428</p></div></div></td></tr><tr><td><div><div><p>These libraries are upgraded to address reported security vulnerabilities:</p></div><div><ul><li><p>The <code>jackson-core</code> and <code>jackson-datatype-jsr310</code> libraries are upgraded to version 2.22.4.</p></li><li><p>The <code>jackson-databind</code> library is upgraded to version 2.23.0.</p></li></ul></div></div></td><td><div><div><p>W-24264132, W-24324208, W-3300013</p></div></div></td></tr></tbody></table>

## 1.1.14

**September 4, 2026**

### What’s New

- This release includes general security fixes.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>Shopify REST Admin API</p></td><td><p>v.2026-01</p></td></tr></tbody></table>

## 1.1.13

**August 14, 2026**

### What’s New

- This connector version requires Mule runtime 4.6.22 or later if you’re using Mule 4.6.x, or Mule
  runtime 4.9.9 or later if you’re using Mule 4.9.x. If you prefer not to upgrade your Mule runtime,
  use the connector version released immediately after this one.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>Shopify REST Admin API</p></td><td><p>v.2026-01</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>These libraries are upgraded to address reported security vulnerabilities:</p></div><div><ul><li><p>The <code>jackson-core</code>, <code>jackson-databind</code>, and <code>jackson-datatype-jsr310</code> libraries are upgraded to version 2.22.1.</p></li><li><p>The <code>json</code> library is upgraded to version 20260719.</p></li><li><p>The <code>commons-collections4</code> library is upgraded to version 4.6.0.</p></li></ul></div></div></td><td><div><div><p>W-23795889</p></div></div></td></tr></tbody></table>

## 1.1.12

**July 2, 2026**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>Shopify REST Admin API</p></td><td><p>v.2026-01</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The <code>jackson</code> and <code>jackson-databind</code> libraries are upgraded to version 2.22.0 to address reported security vulnerabilities.</p></div></div></td><td><div><div><p>W-23136407</p></div></div></td></tr></tbody></table>

## 1.1.11

**February 26, 2026**

### What’s New

- The connector is now compatible with Shopify REST Admin API v2026-01.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>Shopify REST Admin API</p></td><td><p>v.2026-01</p></td></tr></tbody></table>

## 1.1.10

**January 31, 2026**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>Shopify REST Admin API</p></td><td><p>v.2021-10</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>These libraries are upgraded to address reported security vulnerabilities:</p></div><div><ul><li><p>The <code>json</code> library is upgraded to version 20250517.</p></li><li><p>The <code>jackson-core</code> library is upgraded to version 2.20.0.</p></li><li><p>The <code>jackson-databind</code> library is upgraded to version 2.20.0.</p></li><li><p>The <code>commons-collections</code> version 3.2.2 library is upgraded to <code>commons-collections4</code> version 4.5.0.</p></li></ul></div></div></td><td><div><div><p>W-20970382</p></div></div></td></tr></tbody></table>

## 1.1.9

**March 26, 2024**

### What’s New

- This connector is now compatible with Java 17.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>Shopify REST Admin API</p></td><td><p>v.2021-10</p></td></tr></tbody></table>

## 1.1.8

**June 26, 2023**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>Open JDK</p></td><td><p>8 and 11</p></td></tr><tr><td><p>Shopify REST Admin API</p></td><td><p>v.2021-10</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Package conflicts no longer occur when using this connector with other specific connectors in a project.</p></div></div></td><td><div><div><p>W-13311688</p></div></div></td></tr></tbody></table>

## 1.1.7

**October 20, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>Open JDK</p></td><td><p>8 and 11</p></td></tr><tr><td><p>Shopify REST Admin API</p></td><td><p>v.2021-10</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The com.fasterxml.jackson.core library is upgraded to version 2.13.4.2 to address reported security vulnerabilities.</p></div></div></td><td><div><div><p>W-10920464</p></div></div></td></tr></tbody></table>

## 1.1.6

**September 27, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>Open JDK</p></td><td><p>8 and 11</p></td></tr><tr><td><p>Shopify REST Admin API</p></td><td><p>v.2021-10</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The watermarking in the sources now works as intended.</p></div></div></td><td><div><div><p>W-11731709</p></div></div></td></tr></tbody></table>

## 1.1.5

**August 11, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>Open JDK</p></td><td><p>8 and 11</p></td></tr><tr><td><p>Shopify REST Admin API</p></td><td><p>v.2021-10</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The <strong>limit</strong> field in the <strong>Product List</strong> operation now works as intended.</p></div></div></td><td><div><div><p>W-11221402</p></div></div></td></tr></tbody></table>

## 1.1.4

**April 11, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>Open JDK</p></td><td><p>8 and 11</p></td></tr><tr><td><p>Shopify REST Admin API</p></td><td><p>v.2021-10</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Fixed reported security vulnerabilities by upgrading the Jackson Databind library from <code>com.fasterxml.jackson.core:jackson-databind:2.13.1</code> to <code>com.fasterxml.jackson.core:jackson-databind:2.13.2.2</code>.</p></div></div></td><td><div><div><p>W-10920464</p></div></div></td></tr></tbody></table>

## 1.1.3

**March 3, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>Open JDK</p></td><td><p>8 and 11</p></td></tr><tr><td><p>Shopify REST Admin API</p></td><td><p>v.2021-10</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Upgraded library dependencies.</p></div></div></td><td><div><div><p>W-10733880</p></div></div></td></tr></tbody></table>

## 1.1.2

**January 18, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>Open JDK</p></td><td><p>8 and 11</p></td></tr><tr><td><p>Shopify REST Admin API</p></td><td><p>v.2021-10</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Updated the <code>com.fasterxml.jackson.core</code> library to 2.13.1 to address security vulnerabilities.</p></div></div></td><td><div><div><p>CONN-9830</p></div></div></td></tr><tr><td><div><div><p>Fixed the <code>customer-test-suite</code> MUnit test.</p></div></div></td><td><div><div><p>N/A</p></div></div></td></tr></tbody></table>

## 1.1.1

**December 22, 2021**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>Open JDK</p></td><td><p>8 and 11</p></td></tr><tr><td><p>Shopify REST Admin API</p></td><td><p>v.2021-10</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Upgraded library dependencies.</p></div></div></td><td><div><div><p>CONN-9686</p></div></div></td></tr></tbody></table>

## 1.1.0

**December 16, 2021**

### What’s New

- Added the following new sources:

  - **On updated customer trigger**

  - **On updated order trigger**

  - **On updated product trigger**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>Open JDK</p></td><td><p>8 and 11</p></td></tr><tr><td><p>Shopify REST Admin API</p></td><td><p>v.2021-10</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Upgraded library dependencies.</p></div></div></td><td><div><div><p>CONN-9561</p></div></div></td></tr></tbody></table>

## 1.0.0

**October 18, 2021**

### What’s New

This is a new connector.

For a list of supported configurations and operations, refer to the Shopify Connector Reference
Guide.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>Open JDK</p></td><td><p>8 and 11</p></td></tr><tr><td><p>Shopify REST Admin API</p></td><td><p>v.2021-10</p></td></tr></tbody></table>

## See Also

- [Salesforce Help](https://help.salesforce.com)

- [MuleSoft Services](https://www.mulesoft.com/support-and-services)

- [Known Issues](https://help.salesforce.com/s/issues)
