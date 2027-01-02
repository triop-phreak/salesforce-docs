---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 9f8b18ad0895fabd77a7724b8c7e50a49e57c1e0d9d774b6a13780ec11f8bba9
title: Microsoft Dynamics NAV Connector Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/connector/ms-dynamics-nav-connector-release-notes-mule-4.md
canonical_url: https://docs.mulesoft.com/release-notes/connector/ms-dynamics-nav-connector-release-notes-mule-4
source_site: docs.mulesoft.com
content_type: documentation
content_hash: da675807d2432b5229ec71f8b2a401c579cb50c84bbb8761bee8e10469b7d74c
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
---

# Microsoft Dynamics NAV Connector Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Support Category:
[Select](https://www.salesforce.com/en-us/wp-content/uploads/sites/4/documents/legal/Agreements/versioning-back-support-policy.pdf)

Anypoint Connector for Microsoft Dynamics NAV Connector (NAV Connector) enables Mule apps to
interact with the Microsoft Dynamics NAV Web Services versions 2013 R2, 2015, 2016, 2017.

Guide: [Microsoft Dynamics NAV Connector User Guide](https://docs.mulesoft.com/microsoft-dynamics-nav-connector/latest/)

## 4.0.0

**October 23, 2026**

### What’s New

- This connector is now compatible with Java 17 only.

- The SOAP stack now uses Apache CXF 4.2.4 and the Jakarta XML Bind, XML Web Services, JWS, and SOAP
  APIs. Applications that depend on Apache CXF 3 or the Java EE JAXB, JAX-WS, JWS, or SAAJ packages
  must be re-verified. Operation names and the `nav` configuration prefix are unchanged.

- The NTLM and OAuth connection types now include optional **Response Timeout** and **Response
  Timeout Unit** fields on the Advanced tab. The default response timeout is 5000 milliseconds.
  Expressions aren’t supported for these fields.

  For more information, see
  [NTLM Connection Type](https://docs.mulesoft.com/microsoft-dynamics-nav-connector/latest/ms-dynamics-nav-connector-reference#ntlm)
  and
  [OAuth Connection Type](https://docs.mulesoft.com/microsoft-dynamics-nav-connector/latest/ms-dynamics-nav-connector-reference#dynamics-nav-config_oauth).

- The JAXB-XJC external library for the NTLM and OAuth connection types is now
  `org.glassfish.jaxb:jaxb-xjc:4.0.9`. Version 3.x used `com.sun.xml.bind:jaxb-xjc:2.3.9`.

  For more information, see
  [NTLM Connection Type](https://docs.mulesoft.com/microsoft-dynamics-nav-connector/latest/ms-dynamics-nav-connector-reference#ntlm)
  and
  [OAuth Connection Type](https://docs.mulesoft.com/microsoft-dynamics-nav-connector/latest/ms-dynamics-nav-connector-reference#dynamics-nav-config_oauth).

For more information about how to upgrade, see
[Upgrading and Migrating Microsoft Dynamics NAV Connector to Version 4.0](https://docs.mulesoft.com/microsoft-dynamics-nav-connector/latest/ms-dynamics-nav-connector-upgrade-migrate).

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.9.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>17</p></td></tr><tr><td><p>Microsoft Dynamics NAV</p></td><td><div><div><ul><li><p>2013 R2</p></li><li><p>2015</p></li><li><p>2016</p></li><li><p>2017</p></li></ul></div></div></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>These libraries are upgraded to address reported security vulnerabilities:</p></div><div><ul><li><p>The Apache CXF library is upgraded to version 4.2.4.</p></li><li><p>The JAXB runtime and XJC libraries are upgraded to version 4.0.9.</p></li><li><p>The Jakarta XML Bind API is upgraded to version 4.0.5.</p></li><li><p>The Apache Commons Lang library is upgraded to version 3.21.0.</p></li></ul></div><div><p>These libraries are added to address reported security vulnerabilities:</p></div><div><ul><li><p>The Jakarta XML Web Services API is added at version 4.0.3.</p></li><li><p>The Jakarta XML SOAP API is added at version 3.0.2.</p></li><li><p>The Jakarta JWS API is added at version 3.0.0.</p></li><li><p>The SAAJ implementation is added at version 3.0.6.</p></li><li><p>The Bouncy Castle libraries are added at version 1.86.</p></li></ul></div></div></td><td><p>W-24113950, W-3300013</p></td></tr></tbody></table>

## 3.0.2

**September 21, 2026**

### What’s New

- This release includes general security fixes.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.6.6 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>These libraries are upgraded to address reported security vulnerabilities:</p></div><div><ul><li><p>The <code>guava</code> library is upgraded to version 33.7.1-jre.</p></li><li><p>The <code>neethi</code> library is upgraded to version 3.2.3.</p></li></ul></div></div></td><td><p>W-3300013</p></td></tr></tbody></table>

## 3.0.1

**August 21, 2026**

### What’s New

- This connector version requires Mule runtime 4.6.22 or later if you’re using Mule 4.6.x, or Mule
  runtime 4.9.9 or later if you’re using Mule 4.9.x. If you prefer not to upgrade your Mule runtime,
  use the connector version released immediately after this one.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.6.6 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>These libraries are upgraded to address reported security vulnerabilities:</p></div><div><ul><li><p>The Woodstox library is upgraded to version 7.2.2.</p></li><li><p>The Commons Codec library is upgraded to version 1.22.1.</p></li></ul></div></div></td><td><p>W-23441858</p></td></tr></tbody></table>

## 3.0.0

**July 4, 2025**

### What’s New

- To support Microsoft Dynamics NAV Connector in CloudHub 2.0, the client must provide SOAP requests
  in raw XML format instead of using Plain Old Java Objects (POJOs). For more information, refer to
  [Upgrading and Migrating Microsoft Dynamics NAV Connector to Version 3.0](https://docs.mulesoft.com/microsoft-dynamics-nav-connector/latest/ms-dynamics-nav-connector-upgrade-migrate).

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.6.6 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

## 2.1.0

**August 20, 2024**

### What’s New

- This connector is now compatible with Java 17.

- A new external library called JAXB-XJC is now required for the NTLM and OAuth connection types for
  Java 8, 11, and 17. For more information, refer to
  [NTLM Connection Type](https://docs.mulesoft.com/microsoft-dynamics-nav-connector/latest/ms-dynamics-nav-connector-reference#ntlm)
  and
  [OAuth Connection Type](https://docs.mulesoft.com/microsoft-dynamics-nav-connector/latest/ms-dynamics-nav-connector-reference#dynamics-nav-config_oauth).

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

## 2.0.12

**October 3, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>The metadata for the <strong>Page Operation</strong> operation now works as intended.</p></td><td><p>W-11791738</p></td></tr></tbody></table>

## 2.0.11

**November 11, 2021**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>Fixed reported security vulnerabilities.</p></td><td><p>CONN-9261</p></td></tr></tbody></table>

## 2.0.10

**September 20, 2021**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.0.0 and later</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>Optimized the connector to improve its overall stability and performance.</p></td><td><p>CONN-8802</p></td></tr></tbody></table>

## 2.0.9

**May 10, 2021**

### Compatibility

NAV Connector is compatible with:

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.0.0 and later</p></td></tr></tbody></table>

### Fixed Issues

Fixed reported security vulnerabilities for the connector.

## 2.0.8

**February 1, 2021**

### Compatibility

NAV Connector is compatible with:

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.0.0 and later</p></td></tr></tbody></table>

### Fixed Issues

Fixed reported security vulnerabilities for the connector.

## 2.0.7

**January 21, 2021**

### Compatibility

NAV Connector is compatible with:

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.0.0 and later</p></td></tr></tbody></table>

### Fixed Issues

Fixed DSQL query issues with LIMIT clauses and WHERE clauses that use date fields. (SE-18941,
SE-18944)

## 2.0.6

**December 9, 2020**

### Compatibility

NAV Connector is compatible with:

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.0.0 and later</p></td></tr></tbody></table>

### Fixed Issue

The metadata for some operations didn’t display correctly. (SE-18609).

## 2.0.5

**November 25, 2020**

### Compatibility

NAV Connector is compatible with:

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.0.0 and later</p></td></tr></tbody></table>

### Fixed Issue

The format of the output fields did not match the format of the fields defined in the WSDL.
(SE-17678).

## 2.0.4

**October 14, 2020**

### Compatibility

NAV Connector is compatible with:

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.0.0 and later</p></td></tr></tbody></table>

### Fixed Issue

The Page operation did not work poperly. (SE-17678).

## 2.0.3

**August 21, 2020**

### Compatibility

NAV Connector is compatible with:

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.0.0 and later</p></td></tr></tbody></table>

### Fixed Issue

The issue that caused the connector to incorrectly serialize the `Date` type is fixed. (SE-16340)

## 2.0.2

**May 12, 2020**

### Compatibility

NAV Connector is compatible with:

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.0.0 and later</p></td></tr></tbody></table>

### Fixed Issues

Fixed reported vulnerabilities for the connector

## 2.0.1

**June 10, 2019**

### Compatibility

NAV Connector is compatible with:

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.0.0 and later</p></td></tr></tbody></table>

### Fixed Issues

- NAV Connector **Test Connection** fails with Unable to create JAXBContext for generated packages -
  There were some issues with some dependencies of the connector that were causing this problem with
  Mule runtime 4.2.0 and later. This was fixed by upgrading some dependencies to newer versions:
  **org.apache.cxf:cxf-rt-transports-http:3.2.1** was updated to
  **org.apache.cxf:cxf-rt-transports-http:3.3.1** and **org.apache.cxf:cxf-rt-frontend-jaxws:3.2.1**
  was updated to **org.apache.cxf:cxf-rt-frontend-jaxws:3.3.1**. (SE-11902)

## 2.0.0

**March 23, 2018**

### Compatibility

NAV Connector is compatible with:

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.0.0 and later</p></td></tr></tbody></table>

### Fixed Issues

First Mule 4 release.

## See Also

- [Salesforce Help](https://help.salesforce.com)

- [MuleSoft Services](https://www.mulesoft.com/support-and-services)

- [Known Issues](https://help.salesforce.com/s/issues)
