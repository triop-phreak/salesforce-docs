---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: bdcecf844190ea0fc0b6b4232a2f6c96180f9b9637177859102218a27132c90c
title: Salesforce Marketing Cloud REST Connector Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/connector/salesforce-marketing-cloud-rest-connector-release-notes-mule-4.md
canonical_url: https://docs.mulesoft.com/release-notes/connector/salesforce-marketing-cloud-rest-connector-release-notes-mule-4
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 9bbe4411aadc12e2f8d35b17fe43068ce37459250e3ae3a0b2e89d234cd4559f
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
---

# Salesforce Marketing Cloud REST Connector Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Support Category:
[Select](https://www.salesforce.com/en-us/wp-content/uploads/sites/4/documents/legal/Agreements/versioning-back-support-policy.pdf)

Anypoint Connector for Salesforce Marketing Cloud REST (Salesforce Marketing Cloud REST Connector)
enables you to integrate with the Salesforce Marketing Cloud marketing platform. This connector
exposes operations provided by the Salesforce Marketing Cloud REST API.

Guide:
[Salesforce Marketing Cloud REST Connector User Guide](https://docs.mulesoft.com/salesforce-marketing-cloud-rest-connector/latest/)

## 1.2.4

**November 2, 2026**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The connector no longer depends on the archived Mule connector logging library. Connector operations are unchanged.</p></div></div></td><td><p>W-24327308</p></td></tr><tr><td><div><div><p>These libraries are upgraded to address reported security vulnerabilities:</p></div><div><ul><li><p>The <code>gson</code> library is upgraded to version 2.15.0.</p></li><li><p>The <code>log4j-api</code>, <code>log4j-slf4j-impl</code>, and <code>log4j-1.2-api</code> libraries are upgraded to version 2.26.1.</p></li></ul></div></div></td><td><p>W-3300013</p></td></tr></tbody></table>

## 1.2.3

**September 25, 2026**

### What’s New

- This release includes general security fixes.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

## 1.2.2

**August 28, 2026**

### What’s New

- This connector version requires Mule runtime 4.6.22 or later if you’re using Mule 4.6.x, or Mule
  runtime 4.9.9 or later if you’re using Mule 4.9.x. If you prefer not to upgrade your Mule runtime,
  use the connector version released immediately after this one.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>These libraries are upgraded to address reported security vulnerabilities:</p></div><div><ul><li><p>The <code>gson</code> library is upgraded to version 2.14.0.</p></li><li><p>The <code>commons-io</code> library is upgraded to version 2.22.0.</p></li><li><p>The <code>log4j-api</code>, <code>log4j-core</code>, <code>log4j-slf4j-impl</code>, and <code>log4j-1.2-api</code> libraries are upgraded to version 2.25.5.</p></li></ul></div></div></td><td><p>W-23441732</p></td></tr></tbody></table>

## 1.2.1

**March 26, 2026**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>These libraries are upgraded to address reported security vulnerabilities:</p></div><div><ul><li><p>The <code>commons-io</code> library is upgraded to version 2.21.0.</p></li><li><p>The <code>gson</code> library is upgraded to version 2.13.2.</p></li></ul></div></div></td><td><p>W-21334596</p></td></tr></tbody></table>

## 1.2.0

**April 18, 2024**

### What’s New

- This connector is now compatible with Java 17.

- This connector is now FIPS 140-2 compliant.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

## 1.1.1

**February 13, 2023**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>Open JDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><p>The overall stability and performance of the connector are improved.</p></td><td><p>W-12128867</p></td></tr></tbody></table>

## 1.1.0

**October 18, 2022**

### What’s New

- Added the following new operations to work with event definitions:

  - **Create Event Definition**

  - **Delete Event Definition**

  - **Get Event Definition**

  - **Trigger Event**

  - **Update Event Definition**

- Added these other new operations:

  - **Send Email Message to Multiple Recipients**

  - **Send SMS Message to Multiple Recipients**

  - **Send Email Using Triggered Send Definition**

For information about these new operations, see the
[Salesforce Marketing Cloud REST Connector Reference](https://docs.mulesoft.com/salesforce-marketing-cloud-rest-connector/latest/salesforce-marketing-cloud-rest-connector-reference).

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>Open JDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

## 1.0.3

**October 3, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>Open JDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>The OAuth connection token now properly refreshes when it expires.</p></td><td><p>W-11835048</p></td></tr></tbody></table>

## 1.0.2

**July 26, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>Open JDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>Optimized the connector to improve its overall stability and performance.</p></td><td><p>W-11354813</p></td></tr></tbody></table>

## 1.0.1

**July 14, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>Open JDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>The connector now contains improved error message descriptions for some operations.</p></td><td><p>W-11291817</p></td></tr></tbody></table>

## 1.0.0

**February 15, 2022**

### What’s New

This is a new connector.

For a list of supported configurations and operations, refer to the Salesforce Marketing Cloud REST
Connector Reference Guide.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>Open JDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

## See Also

- [Salesforce Help](https://help.salesforce.com)

- [MuleSoft Services](https://www.mulesoft.com/support-and-services)

- [Known Issues](https://help.salesforce.com/s/issues)
