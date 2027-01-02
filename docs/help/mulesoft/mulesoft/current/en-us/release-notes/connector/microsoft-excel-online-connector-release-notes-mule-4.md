---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 060c01a4fc9e48f2db556ea7f7164523cfdc73508ea0727e520c1dfdf74080ea
title: Microsoft Excel Online Connector Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/connector/microsoft-excel-online-connector-release-notes-mule-4.md
canonical_url: https://docs.mulesoft.com/release-notes/connector/microsoft-excel-online-connector-release-notes-mule-4
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 2933e2c1f9bf61f975d3540918ccf596cee500f8d9199c4198ba44dcececd823
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
---

# Microsoft Excel Online Connector Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Support Category:
[Select](https://www.salesforce.com/en-us/wp-content/uploads/sites/4/documents/legal/Agreements/versioning-back-support-policy.pdf)

Anypoint Connector for Microsoft Excel Online (Excel Online Connector) gives you access to the
Microsoft Excel Online platform. This connector exposes operations provided by the Microsoft Excel
Online API. For more information, refer to the
[Overview of Microsoft Graph](https://learn.microsoft.com/en-us/graph/overview?view=graph-rest-1.0).

Guide: [Microsoft Excel Online Connector User Guide](https://docs.mulesoft.com/microsoft-excel-online-connector/latest/)

## 1.1.1

**April 30, 2024**

### What’s New

- This connector is now compatible with Java 17.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.2.1 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

## 1.1.0

**November 28, 2023**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.2.1 and later</p></td></tr><tr><td><p>Open JDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The connector now handles the <code>Lifetime validation failed, the token is expired</code> error correctly and refreshes the access token.</p></div></div></td><td><div><div><p>W-13903385</p></div></div></td></tr><tr><td><div><div><p>In the <strong>Get chart item at</strong> operation, the <strong>Index</strong> field is added and the <strong>Chart Name/Id</strong> and <strong>Request Body</strong> fields are deprecated. The <strong>Get chart item at</strong> operation now works as intended.</p></div></div></td><td><div><div><p>W-14242129</p></div></div></td></tr><tr><td><div><div><p>The <strong>Get range last cell</strong> operation no longer throws a <code>NullPointerException</code> when optional fields aren’t used.</p></div></div></td><td><div><div><p>W-14242158</p></div></div></td></tr></tbody></table>

## 1.0.5

**October 20, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.2.1 and later</p></td></tr><tr><td><p>Open JDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The Jackson Databind library is upgraded from <code>com.fasterxml.jackson.core:jackson-databind:2.12.6.1</code> to <code>com.fasterxml.jackson.core:jackson-databind:2.14.0-rc1</code> to fix reported security vulnerabilities.</p></div></div></td><td><div><div><p>W-11853433</p></div></div></td></tr></tbody></table>

## 1.0.4

**April 7, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.2.1 and later</p></td></tr><tr><td><p>Open JDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Fixed reported security vulnerabilities by upgrading the Jackson Databind library from <code>com.fasterxml.jackson.core:jackson-databind:2.12.6</code> to <code>com.fasterxml.jackson.core:jackson-databind:2.12.6.1</code>.</p></div></div></td><td><div><div><p>W-10920489</p></div></div></td></tr></tbody></table>

## 1.0.3

**January 6, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.2.1 and later</p></td></tr><tr><td><p>Open JDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Upgraded the <code>com.fasterxml.jackson.core:jackson-databind</code> library due to a security vulnerability.</p></div></div></td><td><div><div><p>CONN-9823</p></div></div></td></tr></tbody></table>

## 1.0.2

**November 19, 2021**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.2.1 and later</p></td></tr><tr><td><p>Open JDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Upgraded the <code>com.google.code.gson</code> library due to a security vulnerability.</p></div></div></td><td><div><div><p>CONN-9282</p></div></div></td></tr></tbody></table>

## 1.0.1

**June 30, 2021**

### Compatibility

Microsoft Excel Online Connector is compatible with these software versions:

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.2.1 and later</p></td></tr><tr><td><p>Open JDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Fixed Issues

- Fixed the latest detected vulnerabilities.

## 1.0.0

**June 2, 2021**

### Compatibility

Microsoft Excel Online Connector is compatible with these software versions:

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.2.1 and later</p></td></tr><tr><td><p>Open JDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Features

New connector.

For a list of supported configurations and operations, see the Microsoft Excel Online Connector
Reference Guide.

### Known Issues

- The reconnection mechanism for sources does not work due to a runtime issue.

- The reconnection mechanism for operations works only when using Mule 4.2.2 and 4.3.0.

## See Also

- [Salesforce Help](https://help.salesforce.com)

- [MuleSoft Services](https://www.mulesoft.com/support-and-services)

- [Known Issues](https://help.salesforce.com/s/issues)
