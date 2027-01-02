---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: f7a4dc0949ff9e817c2453b409c1b753da64a0622667836bd1c1329af94ea173
title: Microsoft Dynamics GP Connector Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/connector/microsoft-dynamics-gp-connector-release-notes-mule-4.md
canonical_url: https://docs.mulesoft.com/release-notes/connector/microsoft-dynamics-gp-connector-release-notes-mule-4
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 528fedb3c293cf59386cf64ca77931c5c98c1ac87b88f5541afff40c64979de5
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
---

# Microsoft Dynamics GP Connector Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Support Category:
[Select](https://www.salesforce.com/en-us/wp-content/uploads/sites/4/documents/legal/Agreements/versioning-back-support-policy.pdf)

Anypoint Connector for Microsoft Dynamics GP (Microsoft Dynamics GP Connector) enables Mule runtime
engine (Mule) apps to interact with Microsoft Dynamics Great Plains (GP) Web Services.

Guide: [Microsoft Dynamics GP Connector](https://docs.mulesoft.com/microsoft-dynamics-gp-connector/latest/)  
Reference: [Microsoft Dynamics GP Connector Reference](https://docs.mulesoft.com/microsoft-dynamics-gp-connector/latest/ms-dynamics-gp-connector-reference)

## 3.0.0

**October 21, 2026**

### What’s New

- This connector is now compatible with Java 17 only.

- Connector failures are now reported as `DYNAMICSGP:DYNAMICSGP_INTERNAL`, instead of
  `DYNAMICSGP:UNKNOWN`. A condition on `ANY` still matches `DYNAMICSGP:DYNAMICSGP_INTERNAL` and
  `DYNAMICSGP:XML_PARSING`. A handler that names `DYNAMICSGP:UNKNOWN` doesn’t match this release.

- You can now set optional **Timeout unit**, **Connection timeout**, and **Read timeout** fields on
  the
  [Default Configuration](https://docs.mulesoft.com/microsoft-dynamics-gp-connector/latest/ms-dynamics-gp-connector-reference#config)
  Advanced tab. Each operation can override these values in the **Timeout Override** group on the
  Advanced tab. An override applies when you set **Connection Timeout** or **Read Timeout**. When
  you don’t set those values, the Kerberos Authentication **Timeout Configuration** values remain in
  effect.

- Generated sources and WSDL bindings now use Jakarta XML packages, instead of Java EE packages.
  Operation names, the XML namespace, and the `dynamicsgp` configuration prefix are unchanged.

For more information about how to upgrade, see
[Upgrading and Migrating Microsoft Dynamics GP Connector to 3.x](https://docs.mulesoft.com/microsoft-dynamics-gp-connector/latest/ms-dynamics-gp-connector-upgrade-migrate).

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.9.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>17</p></td></tr><tr><td><p>MS Dynamics GP</p></td><td><div><div><ul><li><p>2010 R2</p></li><li><p>2013 (Version 12)</p></li><li><p>2013 R2</p></li><li><p>2015 (Version 14)</p></li><li><p>2015 R2</p></li></ul></div></div></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>These libraries are upgraded to address reported security vulnerabilities:</p></div><div><ul><li><p>The Apache CXF library is upgraded to version 4.2.4.</p></li><li><p>The Web Services Security library is upgraded to version 4.0.2.</p></li><li><p>The Apache XML Security (Santuario) library is upgraded to version 4.0.4.</p></li><li><p>The Apache Commons Lang library is upgraded to version 3.21.0.</p></li><li><p>The Apache Neethi library is upgraded to version 3.2.4.</p></li><li><p>The Apache Xerces library is upgraded to version 2.12.2.</p></li></ul></div><div><p>These libraries are added to address reported security vulnerabilities:</p></div><div><ul><li><p>The Guava library is added at 33.7.2-jre.</p></li><li><p>The Apache XMLSchema Core library is added at 2.3.3.</p></li><li><p>The Jakarta XML Binding API library is added at 4.0.5.</p></li><li><p>The Jakarta XML Web Services library is added at 4.0.3.</p></li><li><p>The Jakarta XML SOAP Binding library is added at 3.0.2.</p></li><li><p>The Jakarta annotation API library is added at 2.1.1.</p></li><li><p>The JAXB runtime library is added at 4.0.9.</p></li><li><p>The SAAJ implementation library is added at 3.0.6.</p></li><li><p>The ASM library is added at 9.11. This pin replaces ASM 9.10.1 from Apache CXF 4.2.4 and addresses CVE-2026-110257, CVE-2026-110258, CVE-2026-110259, CVE-2026-110260, CVE-2026-110261, and CVE-2026-110263.</p></li></ul></div></div></td><td><p>W-3300013, W-24406484</p></td></tr></tbody></table>

## 2.1.9

**September 21, 2026**

### What’s New

- This release includes general security fixes.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>MS Dynamics GP</p></td><td><div><div><ul><li><p>2010 R2</p></li><li><p>2013 (Version 12)</p></li><li><p>2013 R2</p></li><li><p>2015 (Version 14)</p></li><li><p>2015 R2</p></li></ul></div></div></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>These libraries are upgraded to address reported security vulnerabilities:</p></div><div><ul><li><p>The <code>neethi</code> library is upgraded to version 3.2.3.</p></li><li><p>The <code>commons-codec</code> library is upgraded to version 1.22.1.</p></li><li><p>The <code>commons-lang3</code> library is upgraded to version 3.20.0.</p></li></ul></div></div></td><td><p>W-24113947</p></td></tr></tbody></table>

## 2.1.8

**August 17, 2026**

### What’s New

- This connector version requires Mule runtime 4.6.22 or later if you’re using Mule 4.6.x, or Mule
  runtime 4.9.9 or later if you’re using Mule 4.9.x. If you prefer not to upgrade your Mule runtime,
  use the connector version released immediately after this one.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>MS Dynamics GP</p></td><td><div><div><ul><li><p>2010 R2</p></li><li><p>2013 (Version 12)</p></li><li><p>2013 R2</p></li><li><p>2015 (Version 14)</p></li><li><p>2015 R2</p></li></ul></div></div></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>These libraries are upgraded to address reported security vulnerabilities:</p></div><div><ul><li><p>The Apache WSS4J library is upgraded to version 2.4.3.</p></li><li><p>The Apache Commons Lang3 library is upgraded to version 3.18.0.</p></li></ul></div></div></td><td><p>W-23441844</p></td></tr></tbody></table>

## 2.1.7

**August 18, 2024**

### What’s New

- This connector is now compatible with Java 17.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>MS Dynamics GP</p></td><td><div><div><ul><li><p>2010 R2</p></li><li><p>2013 (Version 12)</p></li><li><p>2013 R2</p></li><li><p>2015 (Version 14)</p></li><li><p>2015 R2</p></li></ul></div></div></td></tr></tbody></table>

## 2.1.6

**October 14, 2021**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>MS Dynamics GP</p></td><td><div><div><ul><li><p>2010 R2</p></li><li><p>2013 (Version 12)</p></li><li><p>2013 R2</p></li><li><p>2015 (Version 14)</p></li><li><p>2015 R2</p></li></ul></div></div></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>Fixed reported vulnerabilities for the connector.</p></td><td><p>CONN-8932</p></td></tr></tbody></table>

## 2.1.5

**July 23, 2021**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>MS Dynamics GP</p></td><td><div><div><ul><li><p>2010 R2</p></li><li><p>2013 (Version 12)</p></li><li><p>2013 R2</p></li><li><p>2015 (Version 14)</p></li><li><p>2015 R2</p></li></ul></div></div></td></tr></tbody></table>

### Fixed Issues

- Optimized the connector to improve its overall stability and performance.

## 2.1.4

**February 18, 2021**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>MS Dynamics GP</p></td><td><div><div><ul><li><p>2010 R2</p></li><li><p>2013 (Version 12)</p></li><li><p>2013 R2</p></li><li><p>2015 (Version 14)</p></li><li><p>2015 R2</p></li></ul></div></div></td></tr></tbody></table>

### Fixed Issues

Fixed connectivity issues by using a cached connection pool. (SE-19488)

## 2.1.3

**January 27, 2021**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>MS Dynamics GP</p></td><td><div><div><ul><li><p>2010 R2</p></li><li><p>2013 (Version 12)</p></li><li><p>2013 R2</p></li><li><p>2015 (Version 14)</p></li><li><p>2015 R2</p></li></ul></div></div></td></tr></tbody></table>

### Fixed Issues

Fixed reported vulnerabilities for the connector.

## 2.1.2

**November 2, 2020**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>MS Dynamics GP</p></td><td><div><div><ul><li><p>2010 R2</p></li><li><p>2013 (Version 12)</p></li><li><p>2013 R2</p></li><li><p>2015 (Version 14)</p></li><li><p>2015 R2</p></li></ul></div></div></td></tr></tbody></table>

### Fixed Issues

Fixed reported vulnerabilities for the connector.

## 2.1.1

**May 26, 2020**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>MS Dynamics GP</p></td><td><div><div><ul><li><p>2010 R2</p></li><li><p>2013 (Version 12)</p></li><li><p>2013 R2</p></li><li><p>2015 (Version 14)</p></li><li><p>2015 R2</p></li></ul></div></div></td></tr></tbody></table>

### Fixed Issues

Fixed security vulnerabilities for the connector.

## 2.1.0

**December 20, 2019**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>MS Dynamics GP</p></td><td><div><div><ul><li><p>2010 R2</p></li><li><p>2013 (Version 12)</p></li><li><p>2013 R2</p></li><li><p>2015 (Version 14)</p></li><li><p>2015 R2</p></li></ul></div></div></td></tr></tbody></table>

### Features

New Kerberos Authentication fields for **Timeout Unit**, **Connection Timeout**, and **Read
Timeout**. (SE-12952)

See
[Microsoft Dynamics GP Connector Reference](https://docs.mulesoft.com/microsoft-dynamics-gp-connector/latest/ms-dynamics-gp-connector-reference)
for descriptions.

## 2.0.0

**May 9, 2018**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.x and later</p></td></tr><tr><td><p>MS Dynamics GP</p></td><td><div><div><ul><li><p>2010 R2</p></li><li><p>2013 (Version 12)</p></li><li><p>2013 R2</p></li><li><p>2015 (Version 14)</p></li><li><p>2015 R2</p></li></ul></div></div></td></tr></tbody></table>

### Features

- Added support for Mule 4.

- Only the Kerberos authentication method is supported.

## See Also

- [Salesforce Help](https://help.salesforce.com)

- [MuleSoft Services](https://www.mulesoft.com/support-and-services)

- [Known Issues](https://help.salesforce.com/s/issues)
