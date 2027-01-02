---
product: Release Notes
version: master
---

# Dropbox Connector Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Support Category:
[Select](https://www.salesforce.com/en-us/wp-content/uploads/sites/4/documents/legal/Agreements/versioning-back-support-policy.pdf)

Anypoint Connector for Dropbox (Dropbox Connector) enables you to execute Dropbox API operations in
your Mule flows.

Guide: [Dropbox Connector User Guide](../../dropbox-connector/latest/)

## 1.0.15

**December 17, 2026**

### What’s New

- This release includes internal improvements for code quality and performance.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.4.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>Dropbox API</p></td><td><p>v2</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The <code>jackson-core</code>, <code>jackson-databind</code>, and <code>jackson-datatype-jsr310</code> libraries are upgraded to version 2.23.1 to address reported security vulnerabilities.</p></div></div></td><td><div><div><p>W-25299340, W-25191791</p></div></div></td></tr></tbody></table>

## 1.0.14

**November 17, 2026**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.4.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>Dropbox API</p></td><td><p>v2</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The <code>jackson-core</code>, <code>jackson-databind</code>, and <code>jackson-datatype-jsr310</code> libraries are upgraded to version 2.23.0 to address reported security vulnerabilities.</p></div></div></td><td><div><div><p>W-24264132, W-24602319, W-24938731</p></div></div></td></tr></tbody></table>

## 1.0.13

**September 4, 2026**

### What’s New

- This release includes general security fixes.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.4.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>Dropbox API</p></td><td><p>v2</p></td></tr></tbody></table>

## 1.0.12

**August 27, 2026**

### What’s New

- This connector version requires Mule runtime 4.6.22 or later if you’re using Mule 4.6.x, or Mule
  runtime 4.9.9 or later if you’re using Mule 4.9.x. If you prefer not to upgrade your Mule runtime,
  use the connector version released immediately after this one.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.4.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>Dropbox API</p></td><td><p>v2</p></td></tr></tbody></table>

## 1.0.11

**August 26, 2026**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.4.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>Dropbox API</p></td><td><p>v2</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>These libraries are upgraded to address reported security vulnerabilities:</p></div><div><ul><li><p>The <code>jackson-core</code>, <code>jackson-annotations</code>, <code>jackson-databind</code>, and <code>jackson-datatype-jsr310</code> libraries are upgraded to version 2.22.2.</p></li><li><p>The <code>org.json</code> library is upgraded to version 20260814.</p></li><li><p>The <code>commons-io</code> library is upgraded to version 2.22.0.</p></li></ul></div></div></td><td><div><div><p>W-23840869</p></div></div></td></tr></tbody></table>

## 1.0.10

**April 19, 2026**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.4.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>Dropbox API</p></td><td><p>v2</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The connector now uses updated packaging to prevent the <code>DuplicateExportedPackageException</code> error and the exported packages no longer conflict with the REST SDK packages of other connectors when you use multiple REST-based connectors in the same Mule application.</p></div></div></td><td><div><div><p>W-21762063</p></div></div></td></tr><tr><td><div><div><p>These libraries are upgraded to address reported security vulnerabilities:</p></div><div><ul><li><p>The <code>jackson-core</code> library is upgraded to version 2.21.1.</p></li><li><p>The <code>jackson-annotations</code> library is upgraded to version 2.21.1.</p></li><li><p>The <code>jackson-databind</code> library is upgraded to version 2.21.1.</p></li><li><p>The <code>jackson-datatype-jsr310</code> library is upgraded to version 2.21.1.</p></li><li><p>The <code>commons-io</code> library is added at version 2.21.0.</p></li></ul></div></div></td><td><div><div><p>W-21508082</p></div></div></td></tr></tbody></table>

## 1.0.9

**April 7, 2025**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.4.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>Dropbox API</p></td><td><p>v2</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>This release includes general security fixes.</p></div></div></td><td><div><div><p>W-17871519</p></div></div></td></tr></tbody></table>

## 1.0.8

**May 24, 2024**

### What’s New

- This connector is now compatible with Java 17.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.4.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>Dropbox API</p></td><td><p>v2</p></td></tr></tbody></table>

## 1.0.7

**October 26, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule Runtime</p></td><td><p>4.4.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 or 11</p></td></tr><tr><td><p>Dropbox API</p></td><td><p>v2</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The Jackson Databind library is upgraded from <code>com.fasterxml.jackson.core:jackson-databind:2.13.2.2</code> to <code>com.fasterxml.jackson.core:jackson-databind:2.13.4.2</code> to address reported security vulnerabilities.</p></div></div></td><td><div><div><p>W-11845804</p></div></div></td></tr></tbody></table>

## 1.0.6

**April 11, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule Runtime</p></td><td><p>4.4.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 or 11</p></td></tr><tr><td><p>Dropbox API</p></td><td><p>v2</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Fixed reported security vulnerabilities by upgrading the Jackson Databind library from <code>com.fasterxml.jackson.core:jackson-databind:2.13.1</code> to <code>com.fasterxml.jackson.core:jackson-databind:2.13.2.2</code>.</p></div></div></td><td><div><div><p>W-10920496</p></div></div></td></tr></tbody></table>

## 1.0.5

**February 17, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule Runtime</p></td><td><p>4.4.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 or 11</p></td></tr><tr><td><p>Dropbox API</p></td><td><p>v2</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Upgraded library dependencies.</p></div></div></td><td><div><div><p>W-10709987</p></div></div></td></tr></tbody></table>

## 1.0.4

**January 12, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule Runtime</p></td><td><p>4.4.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 or 11</p></td></tr><tr><td><p>Dropbox API</p></td><td><p>v2</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The connector could not read the access token. To fix this issue, the custom <code>@AuthCode</code> expressions for the access token, refresh token, and expire token have been removed.</p></div></div></td><td><div><div><p>SE-24116</p></div></div></td></tr></tbody></table>

## 1.0.3

**January 11, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule Runtime</p></td><td><p>4.4.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 or 11</p></td></tr><tr><td><p>Dropbox API</p></td><td><p>v2</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Upgraded library dependencies.</p></div></div></td><td><div><div><p>CONN-9852</p></div></div></td></tr></tbody></table>

## 1.0.2

**December 21, 2021**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule Runtime</p></td><td><p>4.4.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 or 11</p></td></tr><tr><td><p>Dropbox API</p></td><td><p>v2</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Upgraded library dependencies.</p></div></div></td><td><div><div><p>CONN-9635</p></div></div></td></tr></tbody></table>

## 1.0.1

**December 14, 2021**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule Runtime</p></td><td><p>4.4.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 or 11</p></td></tr><tr><td><p>Dropbox API</p></td><td><p>v2</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Upgraded library dependencies.</p></div></div></td><td><div><div><p>CONN-9565</p></div></div></td></tr></tbody></table>

## 1.0.0

**October 19, 2021**

### What’s New

This is a new connector.

For a list of supported configurations and operations, refer to the Dropbox Connector reference.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule Runtime</p></td><td><p>4.4.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 or 11</p></td></tr><tr><td><p>Dropbox API</p></td><td><p>v2</p></td></tr></tbody></table>

## See Also

- [Salesforce Help](https://help.salesforce.com)

- [MuleSoft Services](https://www.mulesoft.com/support-and-services)

- [Known Issues](https://help.salesforce.com/s/issues)
