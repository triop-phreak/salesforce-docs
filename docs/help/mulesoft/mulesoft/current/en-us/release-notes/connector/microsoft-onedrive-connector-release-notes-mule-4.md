---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 55d272803a2e059bddfb961684d89610935420d7b6c52a6991c444ddd17d68c2
title: Microsoft OneDrive Connector Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/connector/microsoft-onedrive-connector-release-notes-mule-4.md
canonical_url: https://docs.mulesoft.com/release-notes/connector/microsoft-onedrive-connector-release-notes-mule-4
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 91829eda11ac473db6597170280463916497da72aed5e2c9b62addec39805d24
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
---

# Microsoft OneDrive Connector Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Support Category:
[Select](https://www.salesforce.com/en-us/wp-content/uploads/sites/4/documents/legal/Agreements/versioning-back-support-policy.pdf)

Anypoint Connector for Microsoft OneDrive (OneDrive Connector) enables you to access Microsoft Graph
APIs to provide a unified programmability model that you can use to access the tremendous amount of
data in Microsoft 365, Windows 10, and Enterprise Mobility + Security.

Guide: [Microsoft OneDrive Connector User Guide](https://docs.mulesoft.com/microsoft-onedrive-connector/latest/)

## 1.2.2

**November 4, 2026**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.2.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>These libraries are upgraded to address reported security vulnerabilities:</p></div><div><ul><li><p>The <code>jackson-core</code> and <code>jackson-databind</code> libraries are upgraded to version 2.22.4.</p></li><li><p>The <code>woodstox-core</code> library is upgraded to version 6.7.0.</p></li></ul></div></div></td><td><p>W-3300013</p></td></tr></tbody></table>

## 1.2.1

**October 5, 2026**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.2.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The connector now uses absolute <code>http</code> or <code>https</code> <code>@odata.nextLink</code> URLs as-is and prefixes only relative locations with the connector base URL. This enables the <strong>List Children</strong> operation to page results when Microsoft Graph returns an absolute next link.</p></div></div></td><td><p>W-23455397</p></td></tr><tr><td><div><div><p>Failures while reading operation, upload-session, or paging responses now return a connector <code>ModuleException</code> with the <code>SERVER_ERROR</code> or <code>CONNECTIVITY</code> error type instead of a generic <code>MuleRuntimeException</code>.</p></div></div></td><td><p>W-23455397</p></td></tr><tr><td><div><div><p>The connector now refreshes the access token when Microsoft Graph returns HTTP 401 with the message <code>Invalid token lifetime</code>.</p></div></div></td><td><p>W-24358861</p></td></tr><tr><td><div><div><p>These libraries are upgraded to address reported security vulnerabilities:</p></div><div><ul><li><p>The <code>jackson-core</code> and <code>jackson-databind</code> libraries are upgraded to version 2.22.3.</p></li><li><p>The <code>commons-codec</code> library is upgraded to version 1.22.1.</p></li><li><p>The <code>gson</code> library is upgraded to version 2.14.0.</p></li><li><p>The Apache HttpClient library is upgraded to version 4.5.14.</p></li></ul></div></div></td><td><p>W-24113995, W-24262985</p></td></tr></tbody></table>

## 1.2.0

**May 12, 2026**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.2.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>These libraries are upgraded to address reported security vulnerabilities:</p></div><div><ul><li><p>The <code>gson</code> library is upgraded to version 2.12.0.</p></li><li><p>The <code>jackson</code> library is upgraded to version 2.18.6.</p></li><li><p>The <code>commons-io</code> library is upgraded to version 2.15.0.</p></li><li><p>The <code>commons-lang3</code> library is upgraded to version 3.18.0.</p></li></ul></div></div></td><td><p>W-20774568</p></td></tr></tbody></table>

## 1.1.2

**March 29, 2024**

### What’s New

- This connector is now compatible with Java 17.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.2.1 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

## 1.1.1

**August 15, 2023**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.2.1 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><p>The connector now handles the <code>Lifetime validation failed, the token is expired</code> error correctly and refreshes the access token.</p></td><td><p>W-13903401</p></td></tr></tbody></table>

## 1.1.0

**March 20, 2023**

### What’s New

- The OAuth v2.0 Authorization Code and OAuth v2.0 Client Credentials connection types now contain
  the new **Base Url** field, which enables you to configure the value of the base URL instead of
  using the hardcoded value of the base URL.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.2.1 and later</p></td></tr><tr><td><p>Open JDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

## 1.0.4

**October 25, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.2.1 and later</p></td></tr><tr><td><p>Open JDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>The Jackson Databind library is upgraded from <code>com.fasterxml.jackson.core:jackson-databind:2.13.2.2</code> to <code>com.fasterxml.jackson.core:jackson-databind:2.13.4.2</code> to fix reported security vulnerabilities.</p></td><td><p>W-11853401</p></td></tr></tbody></table>

## 1.0.3

**April 11, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.2.1 and later</p></td></tr><tr><td><p>Open JDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>Fixed reported security vulnerabilities by upgrading the Jackson Databind library from <code>com.fasterxml.jackson.core:jackson-databind:2.13.1</code> to <code>com.fasterxml.jackson.core:jackson-databind:2.13.2.2</code>.</p></td><td><p>W-10920492</p></td></tr></tbody></table>

## 1.0.2

**January 14, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.2.1 and later</p></td></tr><tr><td><p>Open JDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>Updated the <code>com.fasterxml.jackson.core</code> library to 2.13.1 to address security vulnerabilities.</p></td><td><p>CONN-9808</p></td></tr></tbody></table>

## 1.0.1

**December 1, 2021**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.2.1 and later</p></td></tr><tr><td><p>Open JDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>Upgraded the <code>com.google.code.gson</code> library due to a security vulnerability.</p></td><td><p>CONN-9257</p></td></tr></tbody></table>

## 1.0.0

**August 24, 2021**

### What’s New

This is a new connector.

For a list of supported configurations and operations, see the OneDrive Connector Reference Guide.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.2.1 and later</p></td></tr><tr><td><p>Open JDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

## See Also

- [Salesforce Help](https://help.salesforce.com)

- [MuleSoft Services](https://www.mulesoft.com/support-and-services)

- [Known Issues](https://help.salesforce.com/s/issues)
