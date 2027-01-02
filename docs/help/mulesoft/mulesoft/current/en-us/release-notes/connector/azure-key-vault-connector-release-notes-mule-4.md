---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: aba6ba9876d646bf45a9a369c5a315c7eac3d061c9db6cbcc0ac5114e87377e9
title: Azure Key Vault Connector Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/connector/azure-key-vault-connector-release-notes-mule-4.md
canonical_url: https://docs.mulesoft.com/release-notes/connector/azure-key-vault-connector-release-notes-mule-4
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 54b1782b1cc3a4accb1e2c68b782a9d96ce9c20481db458134d1575c078d2d33
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
---

# Azure Key Vault Connector Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Support Category:
[Select](https://www.salesforce.com/en-us/wp-content/uploads/sites/4/documents/legal/Agreements/versioning-back-support-policy.pdf)

Anypoint Connector for Azure Key Vault (Azure Key Vault Connector) enables you to retrieve secrets,
keys, or certificates, and encrypt or decrypt content.

Guide: [Azure Key Vault Connector User Guide](https://docs.mulesoft.com/azure-key-vault-connector/latest/)

## 1.2.7

**September 21, 2026**

### What’s New

- This release includes general security fixes.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>These libraries are upgraded to address reported security vulnerabilities:</p></div><div><ul><li><p>The <code>jackson</code> library is upgraded to version 2.22.2.</p></li><li><p>The <code>netty-bom</code> library is upgraded to version 4.2.18.Final.</p></li><li><p>The <code>reactor-core</code> library is upgraded to version 3.8.7.</p></li><li><p>The <code>reactor-netty</code> library is upgraded to version 1.3.7.</p></li></ul></div></div></td><td><p>W-24113559</p></td></tr></tbody></table>

## 1.2.6

**August 17, 2026**

### What’s New

- This connector version requires Mule runtime 4.6.22 or later if you’re using Mule 4.6.x, or Mule
  runtime 4.9.9 or later if you’re using Mule 4.9.x. If you prefer not to upgrade your Mule runtime,
  use the connector version released immediately after this one.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><p>The <code>io.netty:netty-bom</code> library is upgraded to version 4.2.17.Final to address reported security vulnerabilities.</p></td><td><p>W-23441736</p></td></tr></tbody></table>

## 1.2.5

**July 8, 2026**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>These libraries are upgraded to address reported security vulnerabilities:</p></div><div><ul><li><p>The <code>io.netty:netty-handler</code> library is upgraded to version 4.2.15.Final to address CVE-2026-33870.</p></li><li><p>The <code>io.netty:netty-common</code> library is upgraded to version 4.2.15.Final to address CVE-2026-33871.</p></li><li><p>The <code>io.netty:netty-codec-http2</code> library is upgraded to version 4.2.15.Final to address CVE-2025-55163.</p></li><li><p>The <code>com.fasterxml.jackson.core:jackson-databind</code> library is upgraded to version 2.22.0.</p></li><li><p>The <code>com.azure:azure-security-keyvault-keys</code> library is upgraded to version 4.11.1 to address CVE-2026-33117.</p></li><li><p>The <code>com.azure:azure-security-keyvault-secrets</code> library is upgraded to version 4.11.1.</p></li><li><p>The <code>com.azure:azure-security-keyvault-certificates</code> library is upgraded to version 4.9.0.</p></li></ul></div></div></td><td><div><div><p>W-23192317</p></div></div></td></tr></tbody></table>

## 1.2.4

**April 19, 2026**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>These libraries are upgraded to address reported security vulnerabilities:</p></div><div><ul><li><p>The <code>io.netty:netty-codec-http</code> library is upgraded to version 4.1.132.</p></li><li><p>The <code>io.netty:netty-codec-http2</code> library is upgraded to version 4.1.132.</p></li><li><p>The <code>io.netty:netty-handler</code> library is upgraded to version 4.1.132.</p></li><li><p>The <code>commons-io:commons-io</code> library is upgraded to version 2.18.0.</p></li></ul></div></div></td><td><div><div><p>W-21568266</p></div></div></td></tr></tbody></table>

## 1.2.3

**March 29, 2026**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>These libraries are upgraded to address reported security vulnerabilities:</p></div><div><ul><li><p>The <code>com.fasterxml.jackson.core:jackson-core</code> library is upgraded to version 2.21.1.</p></li><li><p>The <code>com.fasterxml.jackson.core:jackson-databind</code> library is upgraded to version 2.21.1.</p></li><li><p>The <code>io.netty:netty-codec-http</code> library is upgraded to version 4.1.131.</p></li><li><p>The <code>io.netty:netty-codec-http2</code> library is upgraded to version 4.1.131.</p></li><li><p>The <code>io.netty:netty-handler</code> library is upgraded to version 4.1.131.</p></li></ul></div></div></td><td><div><div><p>W-21568266</p></div></div></td></tr></tbody></table>

## 1.2.2

**January 22, 2026**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>These libraries are upgraded to address reported security vulnerabilities:</p></div><div><ul><li><p>The <code>io.netty:netty-handler</code> library is upgraded to version 4.1.130 to address CVE-2025-67735.</p></li></ul></div></div></td><td><div><div><p>W-20636701</p></div></div></td></tr></tbody></table>

## 1.2.1

**October 30, 2025**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>These libraries are upgraded to address reported security vulnerabilities:</p></div><div><ul><li><p>The <code>com.azure:azure-sdk-bom</code> library is upgraded to version 1.2.35.</p></li><li><p>The <code>com.fasterxml.jackson.core:jackson-core</code> library is upgraded to version 2.17.2 to address CVE-2022-42003.</p></li><li><p>The <code>io.netty:netty-handler</code> library is upgraded to version 4.1.128 to address CVE-2023-34462.</p></li><li><p>The <code>io.projectreactor.netty:reactor-netty-http</code> library is upgraded to version 1.0.48 to address CVE-2022-31690.</p></li><li><p>The <code>net.minidev:json-smart</code> library is upgraded to version 2.5.2 to address CVE-2023-1370.</p></li><li><p>The <code>com.nimbusds:nimbus-jose-jwt</code> library is upgraded to version 10.5 to address CVE-2023-52428.</p></li></ul></div></div></td><td><div><div><p>W-19772828</p></div></div></td></tr></tbody></table>

## 1.2.0

**February 21, 2025**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>This release includes general security fixes.</p></div></div></td><td><div><div><p>W-17315506</p></div></div></td></tr></tbody></table>

## 1.1.4

**August 16, 2024**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The following libraries are upgraded to address reported security vulnerabilities:</p></div><div><ul><li><p>The <code>com.azure:azure-sdk-bom</code> library is upgraded to version 1.2.26.</p></li><li><p>The <code>com.azure:azure-core-http-netty</code> library is upgraded to version 1.15.3.</p></li><li><p>The <code>com.fasterxml.jackson.core:jackson-core</code> library is upgraded to version 2.17.2.</p></li></ul></div></div></td><td><div><div><p>W-16284031</p></div></div></td></tr></tbody></table>

## 1.1.3

**June 13, 2024**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The azure-security-keyvault-secrets library is upgraded to version 4.8.3 to address reported security vulnerabilities.</p></div></div></td><td><div><div><p>W-15791750</p></div></div></td></tr></tbody></table>

## 1.1.2

**May 2, 2024**

### What’s New

- This connector is now compatible with Java 17.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

## 1.1.1

**January 9, 2024**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The azure-core-http-netty library is upgraded to version 1.13.11 to address reported security vulnerabilities.</p></div></div></td><td><div><div><p>W-14642864</p></div></div></td></tr></tbody></table>

## 1.1.0

**September 26, 2023**

### What’s New

- The new **URI Override** field enables you to specify the URI for a key vault located outside
  Azure Commercial Cloud.

- The new **Use Azure Default Credential** field enables you to use the authentication parameters
  taken from environment variables.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>Open JDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

## 1.0.1

**January 10, 2023**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>Open JDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><p>Updated internal dependencies.</p></td><td><p>W-12272032</p></td></tr></tbody></table>

## 1.0.0

**October 19, 2022**

### What’s New

This is a new connector.

For a list of supported configurations and operations, refer to the Azure Key Vault Connector
Reference Guide.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>Open JDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

## See Also

- [Salesforce Help](https://help.salesforce.com)

- [MuleSoft Services](https://www.mulesoft.com/support-and-services)

- [Known Issues](https://help.salesforce.com/s/issues)
