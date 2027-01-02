---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: e1d188f167929da3b46245a4210d52f49f861d54b77344f6344bc879cadb90d0
title: NetSuite OpenAir Connector Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/connector/netsuite-openair-connector-release-notes-mule-4.md
canonical_url: https://docs.mulesoft.com/release-notes/connector/netsuite-openair-connector-release-notes-mule-4
source_site: docs.mulesoft.com
content_type: documentation
content_hash: c7899a4f916ccd2f04ccd62a0ee99c92d4a502308f5354096b64ef22bbe18215
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
---

# NetSuite OpenAir Connector Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Support Category:
[Select](https://www.salesforce.com/en-us/wp-content/uploads/sites/4/documents/legal/Agreements/versioning-back-support-policy.pdf)

Anypoint Connector for NetSuite OpenAir is a closed-source Enterprise connector that provides a
connection between NetSuite OpenAir and third-party software.

Guide: [NetSuite OpenAir Connector User Guide](https://docs.mulesoft.com/netsuite-openair-connector/latest/)

## 2.0.14

**September 21, 2026**

### What’s New

- This release includes general security fixes.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>These libraries are upgraded to address reported security vulnerabilities:</p></div><div><ul><li><p>The <code>jsoup</code> library is upgraded to version 1.23.2.</p></li><li><p>The <code>commons-lang3</code> library is upgraded to version 3.20.0.</p></li><li><p>The <code>guava</code> library is upgraded to version 32.1.3-jre.</p></li></ul></div></div></td><td><p>W-24137088</p></td></tr></tbody></table>

## 2.0.13

**August 6, 2026**

### What’s New

- This connector version requires Mule runtime 4.6.22 or later if you’re using Mule 4.6.x, or Mule
  runtime 4.9.9 or later if you’re using Mule 4.9.x. If you prefer not to upgrade your Mule runtime,
  use the connector version released immediately after this one.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>These libraries are upgraded to address reported security vulnerabilities:</p></div><div><ul><li><p>The <code>commons-lang3</code> library is upgraded to version 3.18.0.</p></li><li><p>The <code>commons-io</code> library is upgraded to version 2.22.0.</p></li><li><p>The <code>guava</code> library is upgraded to version 32.0.0-jre.</p></li><li><p>The <code>xalan</code> library is upgraded to version 2.7.3.</p></li></ul></div></div></td><td><div><div><p>W-3300013</p></div></div></td></tr></tbody></table>

## 2.0.12

**August 19, 2024**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The connector now uses <code>http://www.openair.com/OAirService</code> instead of <code>https://sandbox.openair.com/OAirService</code> for the namespace URI in all SOAP requests.</p></div></div></td><td><div><div><p>W-16091717</p></div></div></td></tr></tbody></table>

## 2.0.11

**March 18, 2024**

### What’s New

- This connector is now compatible with Java 17.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

## 2.0.10

**October 6, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>The org.jsoup library is upgraded to version 1.15.3 to address reported security vulnerabilities.</p></td><td><p>W-11662367</p></td></tr></tbody></table>

## 2.0.9

**May 27, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>The connector now deletes the WSDL files created when reconnection is triggered or when the Mule app stops.</p></td><td><p>W-11172980</p></td></tr></tbody></table>

## 2.0.8

**April 1, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>Removed the <code>atlantic-commons</code> dependency.</p></td><td><p>W-10890159</p></td></tr></tbody></table>

## 2.0.7

**August 17, 2021**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>The connector sent unnecessary requests. Now, it uses a cached connection that uses the same connection for subsequent requests.</p></td><td><p>SE-21635</p></td></tr></tbody></table>

### Known Issues

- Do not use metadata as a guide in Flow Designer because some fields are not visible.

## 2.0.6

**August 21, 2020**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr></tbody></table>

### Fixed Issues

- Fixed the read response operation metadata. (CONN-6542)

### Known Issues

- Do not use metadata as a guide in Flow Designer because some fields are not visible.

## 2.0.5

**July 13, 2020**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr></tbody></table>

### Fixed Issues

- Fixed the read response operation. (SE-15967)

### Known Issues

- Do not use metadata as a guide in Flow Designer because some fields are not visible.

## 2.0.4

**May 21, 2020**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr></tbody></table>

### Fixed Issues

- Fixed reported security vulnerabilities. (CONN-6171)

### Known Issues

- Do not use metadata as a guide in Flow Designer because some fields are not visible.

## 2.0.3

**July 3, 2019**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr></tbody></table>

### Fixed Issues

- Fixed potential XXE vulnerability. (CONN-2130)

### Known Issues

- Do not use metadata as a guide in Flow Designer as not all fields are visible.

## 2.0.2

**May 17, 2019**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr></tbody></table>

### Fixed Issues

- Now working with Java 9 through Java 12, when using Mule 4.2.0.

### Known Issues

- Do not use metadata as a guide in Flow Designer as not all fields are visible.

## 2.0.1

**March 7, 2019**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr></tbody></table>

### Fixed Issues

- Chunked transfer encoding was disabled, as it is not supported by OpenAir.

### Known Issues

- Metadata in Flow Designer - Although metadata works under Anypoint Studio, Design Center displays
  incomplete structures. The connector can still be used, but metadata cannot be used as a guide.

## 2.0.0

**May 8, 2018**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr></tbody></table>

### Features

- Added support for **Mule 4** and removed support for **Mule 3**.

### Known Issues

- **Metadata in Flow Designer** - Although metadata works under Anypoint Studio, Flow Designer shows
  incomplete structures. The connector can still be used, but metadata cannot be used as a guide.

## See Also

- [Salesforce Help](https://help.salesforce.com)

- [MuleSoft Services](https://www.mulesoft.com/support-and-services)

- [Known Issues](https://help.salesforce.com/s/issues)
