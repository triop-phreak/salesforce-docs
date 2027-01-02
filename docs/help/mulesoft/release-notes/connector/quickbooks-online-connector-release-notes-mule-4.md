---
product: Release Notes
version: master
---

# QuickBooks Online Connector Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Support Category:
[Select](https://www.salesforce.com/en-us/wp-content/uploads/sites/4/documents/legal/Agreements/versioning-back-support-policy.pdf)

Anypoint Connector for QuickBooks Online (QuickBooks Online Connector) gives you access to the
QuickBooks platform. This connector exposes operations provided by the QuickBooks Online API. See
the
[Intuit Developer page](https://developer.intuit.com/app/developer/qbo/docs/api/accounting/all-entities/account)
to learn more.

Guide: [QuickBooks Online Connector User Guide](../../quickbooks-online-connector/latest/)

## 2.0.23

**December 17, 2026**

### What’s New

- This release includes internal improvements for code quality and performance.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>QuickBooks API</p></td><td><p>75</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>These libraries are upgraded to address reported security vulnerabilities:</p></div><div><ul><li><p>The <code>jackson</code> library is upgraded to version 2.23.0.</p></li><li><p>The <code>guava</code> library is upgraded to version 33.8.0-jre.</p></li><li><p>The <code>commons-lang3</code> library is upgraded to version 3.22.0.</p></li></ul></div></div></td><td><div><div><p>W-3300013, W-24423997, W-25067960</p></div></div></td></tr></tbody></table>

## 2.0.22

**September 4, 2026**

### What’s New

- This release includes general security fixes.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>QuickBooks API</p></td><td><p>75</p></td></tr></tbody></table>

## 2.0.21

**August 27, 2026**

### What’s New

- This connector version requires Mule runtime 4.6.22 or later if you’re using Mule 4.6.x, or Mule
  runtime 4.9.9 or later if you’re using Mule 4.9.x. If you prefer not to upgrade your Mule runtime,
  use the connector version released immediately after this one.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>QuickBooks API</p></td><td><p>75</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>These libraries are upgraded to address reported security vulnerabilities:</p></div><div><ul><li><p>The <code>jackson-databind</code> library is upgraded to version 2.22.2.</p></li><li><p>The <code>guava</code> library is upgraded to version 33.7.1-jre.</p></li><li><p>The <code>commons-io</code> library is upgraded to version 2.22.0.</p></li><li><p>The <code>org.json</code> library is upgraded to version 20260814.</p></li></ul></div></div></td><td><div><div><p>W-23441663</p></div></div></td></tr></tbody></table>

## 2.0.20

**July 7, 2026**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>QuickBooks API</p></td><td><p>75</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The connector now installs and loads correctly from Anypoint Exchange in Anypoint Studio. Previously, QuickBooks Online Connector 2.0.19 failed to load its extension model because a packaging regression omitted the required REST SDK common classes from the connector plugin.</p></div></div></td><td><div><div><p>W-23345186</p></div></div></td></tr></tbody></table>

## 2.0.19 (Deprecated)

**July 5, 2026**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>QuickBooks API</p></td><td><p>75</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>These libraries are upgraded to address reported security vulnerabilities:</p></div><div><ul><li><p>The <code>jackson-databind</code> library is upgraded to version 2.22.0.</p></li><li><p>The <code>guava</code> library is upgraded to version 33.6.0-jre.</p></li></ul></div></div></td><td><div><div><p>W-23286234</p></div></div></td></tr></tbody></table>

## 2.0.18

**May 15, 2026**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>QuickBooks API</p></td><td><p>75</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The connector now uses updated packaging to prevent the <code>DuplicateExportedPackageException</code> error and the exported packages no longer conflict with the REST SDK packages of other connectors when you use multiple REST-based connectors in the same Mule application.</p></div></div></td><td><div><div><p>W-21761959</p></div></div></td></tr><tr><td><div><div><p>These libraries are upgraded to address reported security vulnerabilities:</p></div><div><ul><li><p>The <code>jackson-databind</code> library is upgraded to version 2.21.1.</p></li><li><p>The <code>json</code> library is upgraded to version 20251224.</p></li><li><p>The <code>selenium-java</code> library is upgraded to version 4.43.0.</p></li><li><p>The <code>commons-io</code> library is added at version 2.21.0.</p></li><li><p>The <code>commons-lang3</code> library is added at version 3.20.0.</p></li></ul></div></div></td><td><div><div><p>W-22024294</p></div></div></td></tr></tbody></table>

## 2.0.17

**August 24, 2025**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>QuickBooks API</p></td><td><p>75</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The overall stability and performance of the connector are improved.</p></div></div></td><td><div><div><p>W-18116231</p></div></div></td></tr></tbody></table>

## 2.0.16

**July 27, 2025**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>QuickBooks API</p></td><td><p>75</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>QuickBooks Connector now uses QuickBooks API minor version 75.</p></div></div></td><td><div><div><p>W-18200610</p></div></div></td></tr><tr><td><div><div><p>The <code>Content-Length</code> header is now implicitly added to the <strong>Create upload</strong> operation. The <code>Content-Length</code> header is not required to be passed explicitly for larger payloads. The connector calculates the content length and passes it to the QuickBooks server.</p></div></div></td><td><div><div><p>W-19052353</p></div></div></td></tr></tbody></table>

## 2.0.15

**August 21, 2024**

### What’s New

- This connector is now compatible with Java 17.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

## 2.0.14

**November 16, 2023**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The connector no longer fails on startup due to an incorrect definition of expression annotation.</p></div></div></td><td><div><div><p>W-14494160</p></div></div></td></tr></tbody></table>

## 2.0.13

**May 30, 2023**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>Open JDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The connector now includes an enhanced implementation for input parameters, such as better mapping when input parameters are not specified or are <code>null</code>.</p></div></div></td><td><div><div><p>W-13280661</p></div></div></td></tr></tbody></table>

## 2.0.12

**April 12, 2023**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>Open JDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The overall stability and performance of the connector are improved.</p></div></div></td><td><div><div><p>W-12724854</p></div></div></td></tr></tbody></table>

## 2.0.11

**March 27, 2023**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>Open JDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>An exception with an unknown description no longer occurs when custom fields are not specified.</p></div></div></td><td><div><div><p>W-12724854</p></div></div></td></tr></tbody></table>

## 2.0.10

**February 21, 2023**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>Open JDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>A null pointer exception no longer occurs when custom fields are not specified.</p></div></div></td><td><div><div><p>W-12572592</p></div></div></td></tr></tbody></table>

## 2.0.9

**January 31, 2023**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>Open JDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The overall stability and performance of the connector are improved.</p></div></div></td><td><div><div><p>W-12353522, W-12448131</p></div></div></td></tr></tbody></table>

## 2.0.8

**October 11, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>Open JDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The com.fasterxml.jackson.core library is upgraded to version 2.14.0-rc1 to address reported security vulnerabilities.</p></div></div></td><td><div><div><p>W-11853436</p></div></div></td></tr></tbody></table>

## 2.0.7

**September 6, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>Open JDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Optimized the connector to improve its overall stability and performance.</p></div></div></td><td><div><div><p>W-11388800</p></div></div></td></tr></tbody></table>

## 2.0.6

**May 5, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>Open JDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The <strong>State</strong> parameter is no longer incorrectly added twice in the OAuth dance URL in multi-tenancy environments. Refer to <a href="../../quickbooks-online-connector/latest/quickbooks-online-connector-reference#Config_Auth.adoc">Quickbooks Connector Reference</a> for more information about the <strong>State</strong> parameter.</p></div></div></td><td><div><div><p>W-10979996</p></div></div></td></tr></tbody></table>

## 2.0.5

**April 4, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>Open JDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Fixed reported security vulnerabilities by upgrading the Jackson Databind library from <code>com.fasterxml.jackson.core:jackson-databind:2.13.1</code> to <code>com.fasterxml.jackson.core:jackson-databind:2.13.2.2</code>.</p></div></div></td><td><div><div><p>W-10920461</p></div></div></td></tr></tbody></table>

## 2.0.4

**February 3, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>Open JDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Optimized the connector to improve its overall stability and performance.</p></div></div></td><td><div><div><p>CONN-9891</p></div></div></td></tr></tbody></table>

## 2.0.3

**January 6, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>Open JDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Upgraded library dependencies.</p></div></div></td><td><div><div><p>CONN-9891</p></div></div></td></tr></tbody></table>

## 2.0.2

**January 3, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>Open JDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Upgraded library dependencies.</p></div></div></td><td><div><div><p>CONN-9664</p></div></div></td></tr></tbody></table>

## 2.0.1

**December 17, 2021**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>Open JDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Upgraded library dependencies.</p></div></div></td><td><div><div><p>CONN-9664</p></div></div></td></tr></tbody></table>

## 2.0.0

**October 6, 2021**

### Upgrade

- Made the following changes to some operations:

  - Changed operation names

  - The **Get query** operation now makes an HTTP GET request instead of an HTTP POST request to the
    `/query` endpoint

  - The **Get invoice by invoice id** operation now makes an HTTP GET request instead of an HTTP
    POST request to the `/invoice/{invoiceId}` endpoint

  - The **Upload** operation now has the **File\_content\_0-Body** parameter, the
    **File\_content\_0-Filename** parameter, and the **File\_metadata\_0-Body** parameter

  - Removed the **Content type** parameter from all operations

  - Removed the **Accept** parameter from all operations

  - Added the **Body** parameter to some operations

- Added sources

For more information, refer to
[Quickbooks Upgrade and Migrate](../../quickbooks-online-connector/latest/quickbooks-connector-upgrade-migrate).

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>Open JDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

## 1.0.0

**February 11, 2021**

New connector

### Compatibility

QuickBooks Online Connector is compatible with these software versions:

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.2.1 and later</p></td></tr><tr><td><p>Open JDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Features

For a list of supported configurations and operations, see the QuickBooks Online Connector Reference
Guide.

## See Also

- [Salesforce Help](https://help.salesforce.com)

- [MuleSoft Services](https://www.mulesoft.com/support-and-services)

- [Known Issues](https://help.salesforce.com/s/issues)
