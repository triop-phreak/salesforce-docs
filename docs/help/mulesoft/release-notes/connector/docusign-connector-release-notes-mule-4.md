---
product: Release Notes
version: master
---

# DocuSign Connector Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Support Category:
[Select](https://www.salesforce.com/en-us/wp-content/uploads/sites/4/documents/legal/Agreements/versioning-back-support-policy.pdf)

Anypoint Connector for DocuSign (DocuSign Connector) enables you to access the DocuSign platform and
exposes operations provided by the DocuSign eSignature API v2.1.

Guide: [DocuSign Connector User Guide](../../docusign-connector/latest/)

## 1.1.6

**December 16, 2026**

### What’s New

- This release includes internal improvements for code quality and performance.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>DocuSign eSignature API</p></td><td><p>2.1</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The <code>log4j</code> and <code>log4j-bom</code> libraries are upgraded to version 2.26.1 to address reported security vulnerabilities.</p></div></div></td><td><p>W-24134334</p></td></tr></tbody></table>

## 1.1.5

**September 4, 2026**

### What’s New

- This release includes general security fixes.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>DocuSign eSignature API</p></td><td><p>2.1</p></td></tr></tbody></table>

## 1.1.4

**August 26, 2026**

### What’s New

- This connector version requires Mule runtime 4.6.22 or later if you’re using Mule 4.6.x, or Mule
  runtime 4.9.9 or later if you’re using Mule 4.9.x. If you prefer not to upgrade your Mule runtime,
  use the connector version released immediately after this one.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>DocuSign eSignature API</p></td><td><p>2.1</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>These libraries are upgraded to address reported security vulnerabilities:</p></div><div><ul><li><p>The Bouncy Castle FIPS (<code>bcpkix-fips</code>) library is upgraded to version 2.1.12.</p></li><li><p>The Google Gson library is upgraded to version 2.14.0.</p></li><li><p>The Apache Commons Lang3 library is upgraded to version 3.20.0.</p></li></ul></div></div></td><td><p>W-23441654</p></td></tr></tbody></table>

## 1.1.3

**May 5, 2026**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>DocuSign eSignature API</p></td><td><p>2.1</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><p>The connector now correctly refreshes the token when you configure the <strong>Resource Owner Id</strong> field with a dynamic value. Previously, dynamic values prevented the connector from detecting token expiration, which caused the <code>401 Unauthorized</code> error.</p></td><td><p>W-18512817</p></td></tr></tbody></table>

## 1.1.2

**April 19, 2026**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>DocuSign eSignature API</p></td><td><p>2.1</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><p>The connector now uses updated packaging to prevent the <code>DuplicateExportedPackageException</code> error and the exported packages no longer conflict with the REST SDK packages of other connectors when you use multiple REST-based connectors in the same Mule application.</p></td><td><p>W-21404084</p></td></tr></tbody></table>

## 1.1.1

**January 24, 2026**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>DocuSign eSignature API</p></td><td><p>2.1</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><p>The <code>org.json:json</code> library is upgraded to version 20251224 to address reported security vulnerabilities.</p></td><td><p>W-20834313</p></td></tr></tbody></table>

## 1.1.0

**April 1, 2025**

### What’s New

- The connector now supports the JWT Connection Provider (JWT Grant) connection type. For more
  information, refer to
  [JWT Connection Provider (JWT Grant)](../../docusign-connector/latest/docusign-connector-reference#Config_Jwt).

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>DocuSign eSignature API</p></td><td><p>2.1</p></td></tr></tbody></table>

## 1.0.8

**July 17, 2024**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.2.1 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>DocuSign eSignature API</p></td><td><p>2.1</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><p>If an access token is invalid, the connector now generates a new access token using a refresh token.</p></td><td><p>W-16121817</p></td></tr></tbody></table>

## 1.0.7

**April 15, 2024**

### What’s New

- Internal code structure changes to enable FIPS validation functionality (same as in version
  1.0.6).

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.2.1 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>DocuSign eSignature API</p></td><td><p>2.1</p></td></tr></tbody></table>

## 1.0.6

**April 8, 2024**

### What’s New

- This connector is now compatible with Java 17.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.2.1 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>DocuSign eSignature API</p></td><td><p>2.1</p></td></tr></tbody></table>

## 1.0.5

**March 7, 2024**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.2.1 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 and 11</p></td></tr><tr><td><p>DocuSign eSignature API</p></td><td><p>2.1</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><p>The connector now throws a <code>DOCUSIGN:UNAUTHORIZED</code> error instead of a <code>MULE:UNKNOWN</code> error when you don’t have the required permission or when a token has expired.</p></td><td><p>W-14193529</p></td></tr></tbody></table>

## 1.0.4

**October 2, 2023**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.2.1 and later</p></td></tr><tr><td><p>Open JDK</p></td><td><p>8 and 11</p></td></tr><tr><td><p>DocuSign eSignature API</p></td><td><p>2.1</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><p>The test connection functionality now works correctly because it uses the expected base URL and the correct DocuSign service.</p></td><td><p>W-13658556</p></td></tr></tbody></table>

## 1.0.3

**December 23, 2021**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.2.1 and later</p></td></tr><tr><td><p>Open JDK</p></td><td><p>8 and 11</p></td></tr><tr><td><p>DocuSign eSignature API</p></td><td><p>2.1</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>Upgraded library dependencies.</p></td><td><p>CONN-9682</p></td></tr></tbody></table>

## 1.0.2

**December 15, 2021**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.2.1 and later</p></td></tr><tr><td><p>Open JDK</p></td><td><p>8 and 11</p></td></tr><tr><td><p>DocuSign eSignature API</p></td><td><p>2.1</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>Upgraded library dependencies.</p></td><td><p>CONN-9558</p></td></tr></tbody></table>

## 1.0.1

**September 13, 2021**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.2.1 and later</p></td></tr><tr><td><p>Open JDK</p></td><td><p>8 and 11</p></td></tr><tr><td><p>DocuSign eSignature API</p></td><td><p>2.1</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>Modified the display names for authorization types to make them more suggestive.</p></td><td><p>CONN-8840, CONN-8841</p></td></tr></tbody></table>

## 1.0.0

**April 21, 2021**

### Compatibility

DocuSign Connector is compatible with these software versions:

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.2.1 and later</p></td></tr><tr><td><p>Open JDK</p></td><td><p>8 and 11</p></td></tr><tr><td><p>DocuSign eSignature API</p></td><td><p>2.1</p></td></tr></tbody></table>

### Features

This is a new connector.

For a list of supported configurations and operations, see the DocuSign Connector Reference Guide.

## See Also

- [Salesforce Help](https://help.salesforce.com)

- [MuleSoft Services](https://www.mulesoft.com/support-and-services)

- [Known Issues](https://help.salesforce.com/s/issues)
