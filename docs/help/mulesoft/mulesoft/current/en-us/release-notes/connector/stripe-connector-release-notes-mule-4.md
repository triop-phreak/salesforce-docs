---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 6c5c4e1e0f0105a021f8da27878b24b75bac2c15952f20db52035c1feb265b30
title: Stripe Connector Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/connector/stripe-connector-release-notes-mule-4.md
canonical_url: https://docs.mulesoft.com/release-notes/connector/stripe-connector-release-notes-mule-4
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 7db65cb24ed69caae44f0c5ead5d2478b5fc472c99fb9c6c129946b520de2c4e
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
---

# Stripe Connector Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Support Category:
[Select](https://www.salesforce.com/en-us/wp-content/uploads/sites/4/documents/legal/Agreements/versioning-back-support-policy.pdf)

Anypoint Connector for Stripe (Stripe Connector) gives you access to the Stripe platform. This
connector exposes operations provided by the Stripe API.

Guide: [Stripe Connector User Guide](https://docs.mulesoft.com/stripe-connector/latest/)

## 1.0.21

**December 16, 2026**

### What’s New

- This release includes internal improvements for code quality and performance.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.2.1 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The <code>jackson-core</code> and <code>jackson-databind</code> libraries are upgraded to version 2.23.1 to address reported security vulnerabilities.</p></div></div></td><td><div><div><p>W-25299437, W-25191802</p></div></div></td></tr></tbody></table>

## 1.0.20

**November 19, 2026**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.2.1 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>These libraries are upgraded to address reported security vulnerabilities:</p></div><div><ul><li><p>The <code>jackson-core</code> and <code>jackson-databind</code> libraries are upgraded to version 2.23.0.</p></li><li><p>The <code>guava</code> library is upgraded to version 33.8.0-jre.</p></li></ul></div></div></td><td><div><div><p>W-24708338, W-3300013</p></div></div></td></tr></tbody></table>

## 1.0.19

**September 4, 2026**

### What’s New

- This release includes general security fixes.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.2.1 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

## 1.0.18

**August 27, 2026**

### What’s New

- This connector version requires Mule runtime 4.6.22 or later if you’re using Mule 4.6.x, or Mule
  runtime 4.9.9 or later if you’re using Mule 4.9.x. If you prefer not to upgrade your Mule runtime,
  use the connector version released immediately after this one.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.2.1 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>These libraries are upgraded to address reported security vulnerabilities:</p></div><div><ul><li><p>The <code>jackson-core</code> and <code>jackson-databind</code> libraries are upgraded to version 2.22.2.</p></li><li><p>The JSON-Java (<code>org.json</code>) library is upgraded to version 20260719.</p></li><li><p>The Apache Commons IO library is upgraded to version 2.22.0.</p></li></ul></div></div></td><td><div><div><p>W-23441678</p></div></div></td></tr></tbody></table>

## 1.0.17

**August 18, 2026**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.2.1 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The <code>jackson-core</code> and <code>jackson-databind</code> libraries are upgraded to version 2.22.1 to address reported security vulnerabilities.</p></div></div></td><td><div><div><p>W-23705584</p></div></div></td></tr></tbody></table>

## 1.0.16

**July 2, 2026**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.2.1 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The connector now installs and loads correctly from Anypoint Exchange in Anypoint Studio. Previously, Stripe Connector 1.0.15 failed to load its extension model because a packaging regression omitted the required REST SDK common classes from the connector plugin.</p></div></div></td><td><div><div><p>W-23152650</p></div></div></td></tr></tbody></table>

## 1.0.15 (Deprecated)

**June 13, 2026**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.2.1 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The <strong>List all events</strong> operation no longer returns an HTTP 400 error from the Stripe API when you specify multiple event types.</p></div></div></td><td><div><div><p>W-18383316</p></div></div></td></tr></tbody></table>

## 1.0.14

**July 2, 2024**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.2.1 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The connector no longer throws an error when used in conjunction with Amazon Lambda Connector.</p></div></div></td><td><div><div><p>W-15283306</p></div></div></td></tr></tbody></table>

## 1.0.13

**April 23, 2024**

### What’s New

- This connector is now compatible with Java 17.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.2.1 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

## 1.0.12

**July 14, 2023**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.2.1 and later</p></td></tr><tr><td><p>Open JDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The overall stability and performance of the connector are improved.</p></div></div></td><td><div><div><p>W-13672146</p></div></div></td></tr></tbody></table>

## 1.0.11

**December 16, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.2.1 and later</p></td></tr><tr><td><p>Open JDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The <strong>expand</strong> field now works for the <strong>Retrieve a customer</strong> operation.</p></div></div></td><td><div><div><p>W-12073606</p></div></div></td></tr></tbody></table>

## 1.0.10

**November 8, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.2.1 and later</p></td></tr><tr><td><p>Open JDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Optimized the connector to improve its overall stability and performance.</p></div></div></td><td><div><div><p>W-12027076</p></div></div></td></tr></tbody></table>

## 1.0.9

**November 4, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.2.1 and later</p></td></tr><tr><td><p>Open JDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Optimized the connector to improve its overall stability and performance.</p></div></div></td><td><div><div><p>W-12008730</p></div></div></td></tr></tbody></table>

## 1.0.8

**October 26, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.2.1 and later</p></td></tr><tr><td><p>Open JDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The connector now shows polling logs for all sources.</p></div></div></td><td><div><div><p>W-10866183, W-11853409</p></div></div></td></tr></tbody></table>

## 1.0.7

**May 24, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.2.1 and later</p></td></tr><tr><td><p>Open JDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The connector now shows polling logs for all sources.</p></div></div></td><td><div><div><p>W-11120854</p></div></div></td></tr></tbody></table>

## 1.0.6

**April 26, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.2.1 and later</p></td></tr><tr><td><p>Open JDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Fixed reported security vulnerabilities by upgrading the Jackson Databind library from <code>com.fasterxml.jackson.core:jackson-databind:2.12.6</code> to <code>com.fasterxml.jackson.core:jackson-databind:2.13.2.2</code>.</p></div></div></td><td><div><div><p>W-10920463</p></div></div></td></tr></tbody></table>

## 1.0.5

**February 1, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.2.1 and later</p></td></tr><tr><td><p>Open JDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Optimized the connector to improve its overall stability and performance.</p></div></div></td><td><div><div><p>CSCA-1325</p></div></div></td></tr></tbody></table>

## 1.0.4

**January 14, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.2.1 and later</p></td></tr><tr><td><p>Open JDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Updated the <code>com.fasterxml.jackson.core</code> library to 2.12.6 to address security vulnerabilities.</p></div></div></td><td><div><div><p>CONN-9840</p></div></div></td></tr></tbody></table>

## 1.0.3

**October 19, 2021**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.2.1 and later</p></td></tr><tr><td><p>Open JDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Optimized the connector to improve its overall stability and performance.</p></div></div></td><td><div><div><p>CSCA-913</p></div></div></td></tr></tbody></table>

## 1.0.2

**May 25, 2021**

### Compatibility

Stripe Connector is compatible with these software versions:

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.2.1 and later</p></td></tr><tr><td><p>Open JDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Fixed Issues

Optimized the connector to improve its overall stability and performance.

## 1.0.1

**February 16, 2021**

### Compatibility

Stripe Connector is compatible with these software versions:

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.2.1 and later</p></td></tr><tr><td><p>Open JDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Fixed in This Release

- Stripe Connector did not appear in Studio Search. (CONN-7661)

## 1.0.0

**January 29, 2021**

New connector.

### Compatibility

Stripe Connector is compatible with these software versions:

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.2.1 and later</p></td></tr><tr><td><p>Open JDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Features

For a list of supported configurations and operations, see the Stripe Connector Reference Guide.

### Fixed in This Release

Not applicable.

## See Also

- [Salesforce Help](https://help.salesforce.com)

- [MuleSoft Services](https://www.mulesoft.com/support-and-services)

- [Known Issues](https://help.salesforce.com/s/issues)
