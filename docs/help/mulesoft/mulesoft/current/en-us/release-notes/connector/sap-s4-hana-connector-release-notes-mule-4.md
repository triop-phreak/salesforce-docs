---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: a9f776894e118ff636b0e68f2a699e465161935c12eaf9321503584a8f2c12db
title: SAP S/4HANA OData Connector Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/connector/sap-s4-hana-connector-release-notes-mule-4.md
canonical_url: https://docs.mulesoft.com/release-notes/connector/sap-s4-hana-connector-release-notes-mule-4
source_site: docs.mulesoft.com
content_type: documentation
content_hash: f8b27ebec31c6c24eeb1d97d9ef40b775395962ce683dbe399055a5087fcb4a8
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
---

# SAP S/4HANA OData Connector Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Support Category:
[Premium](https://www.salesforce.com/en-us/wp-content/uploads/sites/4/documents/legal/Agreements/versioning-back-support-policy.pdf)

Anypoint Connector for SAP S/4HANA OData Connector provides full support to query, create, update,
and delete entities, and execute remote functions using the SAP S/4HANA API.

Guide: [SAP S/4HANA OData Connector](https://docs.mulesoft.com/sap-s4hana-cloud-connector/latest/)  
Reference: [SAP S/4HANA OData Connector Reference](https://docs.mulesoft.com/sap-s4hana-cloud-connector/latest/sap-s4hana-cloud-connector-reference)

## 2.9.8

**December 10, 2026**

### What’s New

- This release includes internal improvements for code quality and performance.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule</strong></p></td><td><div><div><p>4.2.0 and later</p></div></div></td></tr><tr><td><p><strong>SAP S/4HANA API</strong></p></td><td><div><div><p>v1</p></div></div></td></tr><tr><td><p><strong>OData API</strong></p></td><td><div><div><p>v2 and v4</p></div></div></td></tr><tr><td><p><strong>OpenJDK</strong></p></td><td><div><div><p>8, 11, and 17</p></div></div></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>These libraries are upgraded to address reported security vulnerabilities:</p></div><div><ul><li><p>The <code>gson</code> library is upgraded to version 2.15.0.</p></li><li><p>The <code>commons-lang3</code> library is upgraded to version 3.22.0.</p></li></ul></div></div></td><td><div><div><p>W-25191797</p></div></div></td></tr></tbody></table>

## 2.9.7

**November 26, 2026**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule</strong></p></td><td><div><div><p>4.2.0 and later</p></div></div></td></tr><tr><td><p><strong>SAP S/4HANA API</strong></p></td><td><div><div><p>v1</p></div></div></td></tr><tr><td><p><strong>OData API</strong></p></td><td><div><div><p>v2 and v4</p></div></div></td></tr><tr><td><p><strong>OpenJDK</strong></p></td><td><div><div><p>8, 11, and 17</p></div></div></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>These libraries are upgraded to address reported security vulnerabilities:</p></div><div><ul><li><p>The <code>jackson</code> library is upgraded to version 2.23.0.</p></li><li><p>The <code>guava</code> library is upgraded to version 33.8.0-jre.</p></li><li><p>The <code>commons-codec</code> library is upgraded to version 1.23.0.</p></li><li><p>The <code>commons-lang3</code> library is upgraded to version 3.21.0.</p></li><li><p>The <code>woodstox</code> library is upgraded to version 7.3.0.</p></li></ul></div></div></td><td><div><div><p>W-24602595, W-24708338, W-24780865</p></div></div></td></tr></tbody></table>

## 2.9.6

**September 4, 2026**

### What’s New

- This release includes general security fixes.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule</strong></p></td><td><div><div><p>4.2.0 and later</p></div></div></td></tr><tr><td><p><strong>SAP S/4HANA API</strong></p></td><td><div><div><p>v1</p></div></div></td></tr><tr><td><p><strong>OData API</strong></p></td><td><div><div><p>v2 and v4</p></div></div></td></tr><tr><td><p><strong>OpenJDK</strong></p></td><td><div><div><p>8, 11, and 17</p></div></div></td></tr></tbody></table>

## 2.9.5

**August 31, 2026**

### What’s New

- This connector version requires Mule runtime 4.6.22 or later if you’re using Mule 4.6.x, or Mule
  runtime 4.9.9 or later if you’re using Mule 4.9.x. If you prefer not to upgrade your Mule runtime,
  use the connector version released immediately after this one.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule</strong></p></td><td><div><div><p>4.2.0 and later</p></div></div></td></tr><tr><td><p><strong>SAP S/4HANA API</strong></p></td><td><div><div><p>v1</p></div></div></td></tr><tr><td><p><strong>OData API</strong></p></td><td><div><div><p>v2 and v4</p></div></div></td></tr><tr><td><p><strong>OpenJDK</strong></p></td><td><div><div><p>8, 11, and 17</p></div></div></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Metadata resolution in Anypoint Code Builder now works correctly for entity, function, and batch operations.</p></div></div></td><td><div><div><p>W-20430382</p></div></div></td></tr><tr><td><div><div><p>These libraries are upgraded to address reported security vulnerabilities:</p></div><div><ul><li><p>The <code>gson</code> library is upgraded to version 2.14.0.</p></li><li><p>The <code>jackson</code> library is upgraded to version 2.22.2.</p></li><li><p>The <code>commons-codec</code> library is upgraded to version 1.22.1.</p></li><li><p>The <code>commons-io</code> library is upgraded to version 2.22.0.</p></li><li><p>The <code>commons-lang3</code> library is upgraded to version 3.20.0.</p></li><li><p>The <code>woodstox</code> library is upgraded to version 7.2.2.</p></li><li><p>The <code>guava</code> library is upgraded to version 33.7.1-jre.</p></li></ul></div></div></td><td><div><div><p>W-23840766</p></div></div></td></tr></tbody></table>

## 2.9.4

**July 1, 2026**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule</strong></p></td><td><div><div><p>4.2.0 and later</p></div></div></td></tr><tr><td><p><strong>SAP S/4HANA API</strong></p></td><td><div><div><p>v1</p></div></div></td></tr><tr><td><p><strong>OData API</strong></p></td><td><div><div><p>v2 and v4</p></div></div></td></tr><tr><td><p><strong>OpenJDK</strong></p></td><td><div><div><p>8, 11, and 17</p></div></div></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The <code>com.google.guava:guava</code> library is upgraded to version 33.6.0-jre to address a reported security vulnerability (CVE-2023-2976).</p></div></div></td><td><div><div><p>W-22996181</p></div></div></td></tr><tr><td><div><div><p>The <code>org.apache.commons:commons-text</code> library is upgraded to version 1.15.0 to address a reported security vulnerability (CVE-2025-46295).</p></div></div></td><td><div><div><p>W-22996180</p></div></div></td></tr></tbody></table>

## 2.9.3

**August 27, 2025**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule</strong></p></td><td><div><div><p>4.2.0 and later</p></div></div></td></tr><tr><td><p><strong>SAP S/4HANA API</strong></p></td><td><div><div><p>v1</p></div></div></td></tr><tr><td><p><strong>OData API</strong></p></td><td><div><div><p>v2 and v4</p></div></div></td></tr><tr><td><p><strong>OpenJDK</strong></p></td><td><div><div><p>8, 11, and 17</p></div></div></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p><code>FileAlreadyExistsException</code> errors no longer occur when multiple users trigger the same Mule flow with dynamic configurations, due to improved concurrency handling.</p></div></div></td><td><div><div><p>W-18459988</p></div></div></td></tr></tbody></table>

## 2.9.2

**August 9, 2025**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule</strong></p></td><td><div><div><p>4.2.0 and later</p></div></div></td></tr><tr><td><p><strong>SAP S/4HANA API</strong></p></td><td><div><div><p>v1</p></div></div></td></tr><tr><td><p><strong>OData API</strong></p></td><td><div><div><p>v2 and v4</p></div></div></td></tr><tr><td><p><strong>OpenJDK</strong></p></td><td><div><div><p>8, 11, and 17</p></div></div></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>These libraries are upgraded to address reported security vulnerabilities:</p></div><div><ul><li><p>The <code>com.google.code.gson:gson</code> library is upgraded to version 2.13.1.</p></li><li><p>The <code>commons-io::commons-io</code> library is upgraded to version 2.20.0.</p></li><li><p>The <code>org.apache.commons::commons-lang3</code> library is upgraded to version 3.18.0.</p></li></ul></div></div></td><td><div><div><p>W-18986663</p></div></div></td></tr></tbody></table>

## 2.9.1

**July 20, 2025**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule</strong></p></td><td><div><div><p>4.2.0 and later</p></div></div></td></tr><tr><td><p><strong>SAP S/4HANA API</strong></p></td><td><div><div><p>v1</p></div></div></td></tr><tr><td><p><strong>OData API</strong></p></td><td><div><div><p>v2 and v4</p></div></div></td></tr><tr><td><p><strong>OpenJDK</strong></p></td><td><div><div><p>8, 11, and 17</p></div></div></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>You can now configure setters in HTTP headers when using the connector in Java 17 and Mule 4.9.x.</p></div></div></td><td><div><div><p>W-18625117</p></div></div></td></tr></tbody></table>

## 2.9.0

**May 1, 2025**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule</strong></p></td><td><div><div><p>4.2.0 and later</p></div></div></td></tr><tr><td><p><strong>SAP S/4HANA API</strong></p></td><td><div><div><p>v1</p></div></div></td></tr><tr><td><p><strong>OData API</strong></p></td><td><div><div><p>v2 and v4</p></div></div></td></tr><tr><td><p><strong>OpenJDK</strong></p></td><td><div><div><p>8, 11, and 17</p></div></div></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The <strong>Batch update entity</strong> operation now uses the correct syntax for the OData v4 URI for fields that have the EDM type as GUID.</p></div></div></td><td><div><div><p>W-18213819</p></div></div></td></tr><tr><td><div><div><p>The connector now proactively re-triggers service discovery before each operation if the service list is empty.</p></div></div></td><td><div><div><p>W-18344579</p></div></div></td></tr><tr><td><div><div><p>The connector now throws the correct error types:</p></div><div><ul><li><p>When there is an invalid filter provided in the operation, the connector now throws <code>S4HANA:INVALID_FILTER</code> instead of <code>S4HANA:INVALID_ENTITY</code>.</p></li><li><p>When there are authentication issues (such as an incorrect username, password, or URL), the connector now throws <code>S4HANA:UNAUTHORIZED</code> instead of <code>S4HANA:NO_SUCH_SERVICE</code>.</p><div><p>This means a <code>403 Forbidden</code> error received during the service discovery calls now explicitly causes the connector to throw <code>S4HANA:UNAUTHORIZED</code>. This indicates that the user’s SAP permissions for the service discovery URL are insufficient.</p></div><div><p>To fix this, you can either:</p></div><div><ul><li><p>Check permissions in the SAP server for the service discovery URL that is throwing the <code>403 Forbidden</code> error.</p></li><li><p>Disable service discovery if you are not using it.</p></li></ul></div></li></ul></div></div></td><td><div><div><p>W-18169170, W-18516707, W-18723610</p></div></div></td></tr></tbody></table>

## 2.8.0

**April 8, 2025**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule</strong></p></td><td><div><div><p>4.2.1 and later</p></div></div></td></tr><tr><td><p><strong>SAP S/4HANA API</strong></p></td><td><div><div><p>v1</p></div></div></td></tr><tr><td><p><strong>OData API</strong></p></td><td><div><div><p>v2 and v4</p></div></div></td></tr><tr><td><p><strong>OpenJDK</strong></p></td><td><div><div><p>8, 11, and 17</p></div></div></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The connector now supports pagination logic of version 2.6.2 and earlier in the <strong>Query</strong> operation with the new <strong>Legacy Pagination</strong> checkbox.</p></div></div></td><td><div><div><p>W-18183205</p></div></div></td></tr></tbody></table>

## 2.7.1

**March 11, 2025**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule</strong></p></td><td><div><div><p>4.2.1 and later</p></div></div></td></tr><tr><td><p><strong>SAP S/4HANA API</strong></p></td><td><div><div><p>v1</p></div></div></td></tr><tr><td><p><strong>OData API</strong></p></td><td><div><div><p>v2 and v4</p></div></div></td></tr><tr><td><p><strong>OpenJDK</strong></p></td><td><div><div><p>8, 11, and 17</p></div></div></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The connector check no longer throws exceptions during app initialization.</p></div></div></td><td><div><div><p>W-17427764</p></div></div></td></tr><tr><td><div><div><p>The logic to identify Custom Business Objects is changed. All entities starting with YY1 and ZZ1 are now considered as Custom Business Object entities.</p></div></div></td><td><div><div><p>W-17522361</p></div></div></td></tr><tr><td><div><div><p>The OData v4 service catalog now displays all service types except the UI service type.</p></div></div></td><td><div><div><p>W-17522361</p></div></div></td></tr></tbody></table>

## 2.7.0

**November 10, 2024**

### What’s New

- SAP S/4HANA OData Connector now provides support for OData API v4.

- To support OData API v4, the connector now includes the new **OData v4 service discovery relative
  path** field in the connection types. For information about the **OData v4 service discovery
  relative path** field, see
  [SAP S/4HANA OData Connector Reference](https://docs.mulesoft.com/sap-s4hana-cloud-connector/latest/sap-s4hana-cloud-connector-reference).

- The **Execute Function** operation now includes the new `S4HANA:INVALID_ENTITY` error type.

- The connector now includes additional classifications for specific exceptions in certain
  scenarios.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule</strong></p></td><td><div><div><p>4.2.1 and later</p></div></div></td></tr><tr><td><p><strong>SAP S/4HANA API</strong></p></td><td><div><div><p>v1</p></div></div></td></tr><tr><td><p><strong>OData API</strong></p></td><td><div><div><p>v2 and v4</p></div></div></td></tr><tr><td><p><strong>OpenJDK</strong></p></td><td><div><div><p>8, 11, and 17</p></div></div></td></tr></tbody></table>

## 2.6.4

**October 8, 2024**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule</strong></p></td><td><div><div><p>4.2.1 and later</p></div></div></td></tr><tr><td><p><strong>SAP S/4HANA API</strong></p></td><td><div><div><p>v1</p></div></div></td></tr><tr><td><p><strong>OData API</strong></p></td><td><div><div><p>v2</p></div></div></td></tr><tr><td><p><strong>OpenJDK</strong></p></td><td><div><div><p>8, 11, and 17</p></div></div></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The connector now has additional checks during app disposal to prevent exceptions.</p></div></div></td><td><div><div><p>W-16876722</p></div></div></td></tr></tbody></table>

## 2.6.3

**June 18, 2024**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule</strong></p></td><td><div><div><p>4.2.1 and later</p></div></div></td></tr><tr><td><p><strong>SAP S/4HANA API</strong></p></td><td><div><div><p>v1</p></div></div></td></tr><tr><td><p><strong>OData API</strong></p></td><td><div><div><p>v2</p></div></div></td></tr><tr><td><p><strong>OpenJDK</strong></p></td><td><div><div><p>8, 11, and 17</p></div></div></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Pagination in the <strong>Query</strong> operation now prevents redundant next calls when the maximum number of returned elements is reached.</p></div></div></td><td><div><div><p>W-16032742</p></div></div></td></tr></tbody></table>

## 2.6.2

**June 12, 2024**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule</strong></p></td><td><div><div><p>4.2.1 and later</p></div></div></td></tr><tr><td><p><strong>SAP S/4HANA API</strong></p></td><td><div><div><p>v1</p></div></div></td></tr><tr><td><p><strong>OData API</strong></p></td><td><div><div><p>v2</p></div></div></td></tr><tr><td><p><strong>OpenJDK</strong></p></td><td><div><div><p>8, 11, and 17</p></div></div></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The connector now correctly processes custom services with different URLs.</p></div></div></td><td><div><div><p>W-15457838</p></div></div></td></tr></tbody></table>

## 2.6.1

**January 16, 2024**

### What’s New

- This connector is now compatible with Java 17.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule</strong></p></td><td><div><div><p>4.2.1 and later</p></div></div></td></tr><tr><td><p><strong>SAP S/4HANA API</strong></p></td><td><div><div><p>v1</p></div></div></td></tr><tr><td><p><strong>OData API</strong></p></td><td><div><div><p>v2</p></div></div></td></tr><tr><td><p><strong>OpenJDK</strong></p></td><td><div><div><p>8, 11, and 17</p></div></div></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The connector now correctly filters conditional headers when fetching metadata.</p></div></div></td><td><div><div><p>W-14773734</p></div></div></td></tr></tbody></table>

## 2.6.0

**September 18, 2023**

### What’s New

- The connector now supports custom namespaces. To support custom namespaces, the connector now
  includes the new **Scoped service discovery relative path** and **Services attributes** fields in
  the connection types and the new **Service Attribute** type.

  Use custom namespaces to define and organize custom objects and developments, such as programs,
  function modules, or tables. The naming convention for a custom namespace is `Z` or `Y` followed
  by an identifier. For example, if there are custom programs that manage customer data, you can
  create a custom namespace called `ZCUST` to organize all custom programs related to customer data.

  Custom namespaces enable you to maintain better control over your custom objects and developments
  and avoid naming conflicts with SAP standard objects or custom objects by other organizations, as
  well as improve the maintainability and upgradability of the system.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule</strong></p></td><td><div><div><p>4.2.1 and later</p></div></div></td></tr><tr><td><p><strong>SAP S/4HANA API</strong></p></td><td><div><div><p>v1</p></div></div></td></tr><tr><td><p><strong>OData API</strong></p></td><td><div><div><p>v2</p></div></div></td></tr><tr><td><p><strong>OpenJDK</strong></p></td><td><div><div><p>8 and 11</p></div></div></td></tr></tbody></table>

## 2.5.4

**March 6, 2023**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule</strong></p></td><td><div><div><p>4.2.1 and later</p></div></div></td></tr><tr><td><p><strong>SAP S/4HANA API</strong></p></td><td><div><div><p>v1</p></div></div></td></tr><tr><td><p><strong>OData API</strong></p></td><td><div><div><p>v2</p></div></div></td></tr><tr><td><p><strong>OpenJDK</strong></p></td><td><div><div><p>8 and 11</p></div></div></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The connector now correctly processes items of the <code>Datetimeoffset</code> and <code>Guid</code> data types.</p></div></div></td><td><div><div><p>W-12534658</p></div></div></td></tr></tbody></table>

## 2.5.3

**January 26, 2023**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule</strong></p></td><td><div><div><p>4.2.1 and later</p></div></div></td></tr><tr><td><p><strong>SAP S/4HANA API</strong></p></td><td><div><div><p>v1</p></div></div></td></tr><tr><td><p><strong>OData API</strong></p></td><td><div><div><p>v2</p></div></div></td></tr><tr><td><p><strong>OpenJDK</strong></p></td><td><div><div><p>8 and 11</p></div></div></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>In case of error, the connector now responds to the original error response received from SAP.</p></div></div></td><td><div><div><p>W-12064688</p></div></div></td></tr></tbody></table>

## 2.5.2

**January 13, 2023**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule</strong></p></td><td><div><div><p>4.2.1 and later</p></div></div></td></tr><tr><td><p><strong>SAP S/4HANA API</strong></p></td><td><div><div><p>v1</p></div></div></td></tr><tr><td><p><strong>OData API</strong></p></td><td><div><div><p>v2</p></div></div></td></tr><tr><td><p><strong>OpenJDK</strong></p></td><td><div><div><p>8 and 11</p></div></div></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Pagination now returns the correct number of items in the payload.</p></div></div></td><td><div><div><p>W-12284444</p></div></div></td></tr></tbody></table>

## 2.5.1

**October 24, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule</strong></p></td><td><div><div><p>4.2.1 and later</p></div></div></td></tr><tr><td><p><strong>SAP S/4HANA API</strong></p></td><td><div><div><p>v1</p></div></div></td></tr><tr><td><p><strong>OData API</strong></p></td><td><div><div><p>v2</p></div></div></td></tr><tr><td><p><strong>OpenJDK</strong></p></td><td><div><div><p>8 and 11</p></div></div></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The Jackson Databind library is upgraded from <code>com.fasterxml.jackson.core:jackson-databind:2.12.6.1</code> to <code>com.fasterxml.jackson.core:jackson-databind:2.14.0-rc1</code> to fix reported security vulnerabilities.</p></div></div></td><td><div><div><p>W-11853424</p></div></div></td></tr></tbody></table>

## 2.5.0

**October 6, 2022**

### What’s New

- You can now use the new **Batch Upsert Custom Business Object** operation and the modified **Batch
  update entity** operation to support custom business objects.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule</strong></p></td><td><div><div><p>4.2.1 and later</p></div></div></td></tr><tr><td><p><strong>SAP S/4HANA SOAP API</strong></p></td><td><div><div><p>v1</p></div></div></td></tr><tr><td><p><strong>OpenJDK</strong></p></td><td><div><div><p>8 and 11</p></div></div></td></tr></tbody></table>

## 2.4.5

**September 13, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule</strong></p></td><td><div><div><p>4.2.1 and later</p></div></div></td></tr><tr><td><p><strong>SAP S/4HANA API</strong></p></td><td><div><div><p>v1</p></div></div></td></tr><tr><td><p><strong>OData API</strong></p></td><td><div><div><p>v2</p></div></div></td></tr><tr><td><p><strong>OpenJDK</strong></p></td><td><div><div><p>8 and 11</p></div></div></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The connector now correctly parses input parameters of type Number.</p></div></div></td><td><div><div><p>W-11719254</p></div></div></td></tr></tbody></table>

## 2.4.4

**September 9, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule</strong></p></td><td><div><div><p>4.2.1 and later</p></div></div></td></tr><tr><td><p><strong>SAP S/4HANA API</strong></p></td><td><div><div><p>v1</p></div></div></td></tr><tr><td><p><strong>OData API</strong></p></td><td><div><div><p>v2</p></div></div></td></tr><tr><td><p><strong>OpenJDK</strong></p></td><td><div><div><p>8 and 11</p></div></div></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The OAuth 2.0 access token now refreshes after expiry.</p></div></div></td><td><div><div><p>W-11686820</p></div></div></td></tr></tbody></table>

## 2.4.3

**July 11, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule</strong></p></td><td><div><div><p>4.2.1 and later</p></div></div></td></tr><tr><td><p><strong>SAP S/4HANA API</strong></p></td><td><div><div><p>v1</p></div></div></td></tr><tr><td><p><strong>OData API</strong></p></td><td><div><div><p>v2</p></div></div></td></tr><tr><td><p><strong>OpenJDK</strong></p></td><td><div><div><p>8 and 11</p></div></div></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The cache now works for multiple entities from the same service used in one application.</p></div></div></td><td><div><div><p>W-11362347</p></div></div></td></tr></tbody></table>

## 2.4.2

**April 18, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule</strong></p></td><td><div><div><p>4.2.1 and later</p></div></div></td></tr><tr><td><p><strong>SAP S/4HANA API</strong></p></td><td><div><div><p>v1</p></div></div></td></tr><tr><td><p><strong>OData API</strong></p></td><td><div><div><p>v2</p></div></div></td></tr><tr><td><p><strong>OpenJDK</strong></p></td><td><div><div><p>8 and 11</p></div></div></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The <strong>Batch Create Entity</strong> operation now returns the Bulk Item <strong>ID</strong>.</p></div></div></td><td><div><div><p>W-10885701</p></div></div></td></tr></tbody></table>

## 2.4.1

**April 4, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule</strong></p></td><td><div><div><p>4.2.1 and later</p></div></div></td></tr><tr><td><p><strong>SAP S/4HANA API</strong></p></td><td><div><div><p>v1</p></div></div></td></tr><tr><td><p><strong>OData API</strong></p></td><td><div><div><p>v2</p></div></div></td></tr><tr><td><p><strong>OpenJDK</strong></p></td><td><div><div><p>8 and 11</p></div></div></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Fixed reported security vulnerabilities by upgrading the Jackson Databind library from <code>com.fasterxml.jackson.core:jackson-databind:2.12.6</code> to <code>com.fasterxml.jackson.core:jackson-databind:2.12.6.1</code>.</p></div></div></td><td><div><div><p>W-10920476</p></div></div></td></tr></tbody></table>

## 2.4.0

**January 18, 2022**

### What’s New

- Added support for a configurable cache of metadata for S/4HANA services to improve performance by
  not executing a metadata request in every operation call.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>App/Service</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule</strong></p></td><td><div><div><p>4.2.1 and later</p></div></div></td></tr><tr><td><p><strong>SAP S/4HANA API</strong></p></td><td><div><div><p>v1</p></div></div></td></tr><tr><td><p><strong>OData API</strong></p></td><td><div><div><p>v2</p></div></div></td></tr><tr><td><p><strong>OpenJDK</strong></p></td><td><div><div><p>8 and 11</p></div></div></td></tr></tbody></table>

## 2.3.8

**January 3, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule</strong></p></td><td><div><div><p>4.2.1 and later</p></div></div></td></tr><tr><td><p><strong>SAP S/4HANA API</strong></p></td><td><div><div><p>v1</p></div></div></td></tr><tr><td><p><strong>OData API</strong></p></td><td><div><div><p>v2</p></div></div></td></tr><tr><td><p><strong>OpenJDK</strong></p></td><td><div><div><p>8 and 11</p></div></div></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Upgraded library dependencies.</p></div></div></td><td><div><div><p>CONN-9290</p></div></div></td></tr><tr><td><div><div><p>Upgraded the <code>com.fasterxml.jackson.core:jackson-databind</code> dependency.</p></div></div></td><td><div><div><p>CONN-9838</p></div></div></td></tr></tbody></table>

## 2.3.7

**October 26, 2021**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule</strong></p></td><td><div><div><p>4.2.1 and later</p></div></div></td></tr><tr><td><p><strong>SAP S/4HANA API</strong></p></td><td><div><div><p>v1</p></div></div></td></tr><tr><td><p><strong>OData API</strong></p></td><td><div><div><p>v2</p></div></div></td></tr><tr><td><p><strong>OpenJDK</strong></p></td><td><div><div><p>8 and 11</p></div></div></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The <code>$count</code> endpoint sometimes did not accept the <code>application/json</code> content-type. Now, the connector accepts the <code>text/plain</code> content-type when requesting the <code>$count</code> endpoint.</p></div></div></td><td><div><div><p>SE-23027</p></div></div></td></tr></tbody></table>

## 2.3.6

**July 16, 2021**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule</strong></p></td><td><div><div><p>4.2.1 and later</p></div></div></td></tr><tr><td><p><strong>SAP S/4HANA API</strong></p></td><td><div><div><p>v1</p></div></div></td></tr><tr><td><p><strong>OData API</strong></p></td><td><div><div><p>v2</p></div></div></td></tr><tr><td><p><strong>OpenJDK</strong></p></td><td><div><div><p>8 and 11</p></div></div></td></tr></tbody></table>

### Fixed Issues

- The service used for requests is now used also for fetching the CSRF token. (SE-21821)

- Improved the speed of retrieving metadata by using partial fetching. (SE-21443)

## 2.3.5

**June 29, 2021**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule</strong></p></td><td><div><div><p>4.2.1 and later</p></div></div></td></tr><tr><td><p><strong>SAP S/4HANA API</strong></p></td><td><div><div><p>v1</p></div></div></td></tr><tr><td><p><strong>OData API</strong></p></td><td><div><div><p>v2</p></div></div></td></tr><tr><td><p><strong>OpenJDK</strong></p></td><td><div><div><p>8 and 11</p></div></div></td></tr></tbody></table>

### Fixed Issues

A precondition failed error was thrown using conditional headers. (SE-21532)

## 2.3.4

**May 11, 2021**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule</strong></p></td><td><div><div><p>4.2.1 and later</p></div></div></td></tr><tr><td><p><strong>SAP S/4HANA API</strong></p></td><td><div><div><p>v1</p></div></div></td></tr><tr><td><p><strong>OData API</strong></p></td><td><div><div><p>v2</p></div></div></td></tr><tr><td><p><strong>OpenJDK</strong></p></td><td><div><div><p>8 and 11</p></div></div></td></tr></tbody></table>

### Fixed Issues

The connector was making multiple requests to fetch metadata in each invocation of the **Query**
operation. (CONN-7964)

## 2.3.3

**May 3, 2021**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule</strong></p></td><td><div><div><p>4.2.1 and later</p></div></div></td></tr><tr><td><p><strong>SAP S/4HANA API</strong></p></td><td><div><div><p>v1</p></div></div></td></tr><tr><td><p><strong>OData API</strong></p></td><td><div><div><p>v2</p></div></div></td></tr><tr><td><p><strong>OpenJDK</strong></p></td><td><div><div><p>8 and 11</p></div></div></td></tr></tbody></table>

### Fixed Issues

- Logging a request body using SAP S/4Hana logger with the `TRACE` level enabled threw an error. Use
  HttpMessageLogger instead of SAP S/4Hana logger for logging the payload. (SE-20520)

## 2.3.2

**March 8, 2021**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule</strong></p></td><td><div><div><p>4.2.1 and later</p></div></div></td></tr><tr><td><p><strong>SAP S/4HANA API</strong></p></td><td><div><div><p>v1</p></div></div></td></tr><tr><td><p><strong>OData API</strong></p></td><td><div><div><p>v2</p></div></div></td></tr><tr><td><p><strong>OpenJDK</strong></p></td><td><div><div><p>8 and 11</p></div></div></td></tr></tbody></table>

### Fixed Issues

- Improved metadata loading performance (CONN-7658)

## 2.3.1

**February 11, 2021**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule</strong></p></td><td><div><div><p>4.2.1 and later</p></div></div></td></tr><tr><td><p><strong>SAP S/4HANA API</strong></p></td><td><div><div><p>v1</p></div></div></td></tr><tr><td><p><strong>OData API</strong></p></td><td><div><div><p>v2</p></div></div></td></tr><tr><td><p><strong>OpenJDK</strong></p></td><td><div><div><p>8 and 11</p></div></div></td></tr></tbody></table>

### Fixed Issues

- Default HTTP headers were not included in a batch request. (SE-18812)

- The connector was not returning a complete response. (SE-18902)

## 2.3.0

**January 29, 2021**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule</strong></p></td><td><div><div><p>4.2.1 and later</p></div></div></td></tr><tr><td><p><strong>SAP S/4HANA API</strong></p></td><td><div><div><p>v1</p></div></div></td></tr><tr><td><p><strong>OData API</strong></p></td><td><div><div><p>v2</p></div></div></td></tr><tr><td><p><strong>OpenJDK</strong></p></td><td><div><div><p>8 and 11</p></div></div></td></tr></tbody></table>

### Features

Added support to enable or disable the automatic retrieval of a CSFR token before a
resource-modifying request, such as a POST request.

## 2.2.3

**December 11, 2020**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule</strong></p></td><td><div><div><p>4.2.1 and later</p></div></div></td></tr><tr><td><p><strong>SAP S/4HANA API</strong></p></td><td><div><div><p>v1</p></div></div></td></tr><tr><td><p><strong>OData API</strong></p></td><td><div><div><p>v2</p></div></div></td></tr><tr><td><p><strong>OpenJDK</strong></p></td><td><div><div><p>8 and 11</p></div></div></td></tr></tbody></table>

### Fixed Issues

Custom headers were not included in calls to retrieve the EDM model. (SE-18812)

## 2.2.2

**November 27, 2020**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule</strong></p></td><td><div><div><p>4.2.1 and later</p></div></div></td></tr><tr><td><p><strong>SAP S/4HANA API</strong></p></td><td><div><div><p>v1</p></div></div></td></tr><tr><td><p><strong>OData API</strong></p></td><td><div><div><p>v2</p></div></div></td></tr><tr><td><p><strong>OpenJDK</strong></p></td><td><div><div><p>8 and 11</p></div></div></td></tr></tbody></table>

### Features

- Multiple libraries have been updated to the latest versions.

## 2.2.1

**July 27, 2020**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule</strong></p></td><td><div><div><p>4.2.1 and later</p></div></div></td></tr><tr><td><p><strong>SAP S/4HANA API</strong></p></td><td><div><div><p>v1</p></div></div></td></tr><tr><td><p><strong>OData API</strong></p></td><td><div><div><p>v2</p></div></div></td></tr><tr><td><p><strong>OpenJDK</strong></p></td><td><div><div><p>8 and 11</p></div></div></td></tr></tbody></table>

### Fixed Issues

- Invalid conversion of the date field in the URI (SE-16674)

- Connector was adding two days to the `ValidityStartDate` field value (SE-16675)

- Issues with creating a directory on Anypoint Runtime Fabric runtimes (SE-16669)

## 2.2.0

**July 22, 2020**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule</strong></p></td><td><div><div><p>4.2.1 and later</p></div></div></td></tr><tr><td><p><strong>SAP S/4HANA API</strong></p></td><td><div><div><p>v1</p></div></div></td></tr><tr><td><p><strong>OData API</strong></p></td><td><div><div><p>v2</p></div></div></td></tr></tbody></table>

### Features

The ability to configure the response timeout as well as the client and connection timeout for the
request has been added. (SE-16430, CONN-5490)

## 2.1.0

**May 20, 2020**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule</strong></p></td><td><div><div><p>4.2.1 and later</p></div></div></td></tr><tr><td><p><strong>SAP S/4HANA API</strong></p></td><td><div><div><p>v1</p></div></div></td></tr><tr><td><p><strong>OData API</strong></p></td><td><div><div><p>v2</p></div></div></td></tr></tbody></table>

### Features

Added support for batch processing. (CONN-5488)

## 2.0.0

**March 19, 2020**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule</strong></p></td><td><div><div><p>4.2.1 and later</p></div></div></td></tr><tr><td><p><strong>SAP S/4HANA API</strong></p></td><td><div><div><p>v1</p></div></div></td></tr><tr><td><p><strong>OData API</strong></p></td><td><div><div><p>v2</p></div></div></td></tr></tbody></table>

### Features

Added support for OAuth 2.0 client credentials. This new feature breaks backward compatibility.
(CONN-2944)

See
[Upgrade SAP S/4HANA OData Connector to 2.0](https://docs.mulesoft.com/sap-s4hana-cloud-connector/latest/sap-s4hana-cloud-connector-upgrade-migrate)
for information about how to upgrade to the latest version.

## 1.2.2

**June 1, 2020**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule</strong></p></td><td><div><div><p>4.1.1 and later</p></div></div></td></tr><tr><td><p><strong>SAP S/4HANA API</strong></p></td><td><div><div><p>v1</p></div></div></td></tr><tr><td><p><strong>OData API</strong></p></td><td><div><div><p>v2</p></div></div></td></tr></tbody></table>

### Fixed Issues

The issue where PurchaseOrder entities could not be created after the SAP S/4HANA Cloud 2005 release
is fixed. (CONN-6225)

## 1.2.1

**January 23, 2020**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule</strong></p></td><td><div><div><p>4.1.1 and later</p></div></div></td></tr><tr><td><p><strong>SAP S/4HANA API</strong></p></td><td><div><div><p>v1</p></div></div></td></tr><tr><td><p><strong>OData API</strong></p></td><td><div><div><p>v2</p></div></div></td></tr></tbody></table>

### Fixed Issues

Unable to perform deep inserts. (SE-14296)

## 1.2.0

**December 18, 2019**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule</strong></p></td><td><div><div><p>4.1.1 and later</p></div></div></td></tr><tr><td><p><strong>SAP S/4HANA API</strong></p></td><td><div><div><p>v1</p></div></div></td></tr><tr><td><p><strong>OData API</strong></p></td><td><div><div><p>v2</p></div></div></td></tr></tbody></table>

### Features

- Returns HTTP response code and response headers as attributes. (CONN-3789)

- Added parameter to enable or disable the discovery service. (CONN-3783)

### Fixed Issues

- Create Entity operation failed when non-mandatory key fields weren’t set. (CONN-3911)

- NexusIQ security vulnerability for the connector. (CONN-3733)

- Removed the default asterisk (`*`) value for the Select parameter in the Get Entity and Query
  operations. (CONN-3796)

## 1.1.1

**October 25, 2019**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule</strong></p></td><td><div><div><p>4.1.1 and later</p></div></div></td></tr><tr><td><p><strong>SAP S/4HANA API</strong></p></td><td><div><div><p>v1</p></div></div></td></tr><tr><td><p><strong>OData API</strong></p></td><td><div><div><p>v2</p></div></div></td></tr></tbody></table>

### Fixed Issues

Peformance regression and incorrect behavior of the **Query** operation in SAP S/4HANA OData
Connector v1.1.0. (CONN-3794)

## 1.1.0

**September 27, 2019**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule</strong></p></td><td><div><div><p>4.1.1 and later</p></div></div></td></tr><tr><td><p><strong>SAP S/4HANA API</strong></p></td><td><div><div><p>v1</p></div></div></td></tr><tr><td><p><strong>OData API</strong></p></td><td><div><div><p>v2</p></div></div></td></tr></tbody></table>

### Features

- Added new **Expanded properties** parameter to support entity expansion in the **Get Entity by
  key** and **Query** operations. This parameter enables you to specify a comma-separated list of
  navigation properties. Each navigation property can be followed by a forward slash and another
  navigation property to identify a multi-level relationship. Properties of an expanded navigation
  property are not a part of the payload unless selected.

- New `S4HANA:SERVER_ERROR` and `S4HANA:NO_SUCH_NAVIGATION_PROPERTY` errors are provided.

### Fixed Issues

- Fixed bugs related to creating and updating sales orders and purchase orders when line items were
  specified. (CONN-2530)

- Date and time formats were not formatted correctly. (CONN-3075)

- Connector did not stop the HTTP client when resolving metadata. (CONN-3498)

- There was no way to specify an entity key when performing an update operation. (SE-13101)

- The **Returned Fields** parameter description is revised to be: a comma-separated list of
  selection clauses. Each selection clause may be a property name, navigation property name, or the
  asterisk `*` character. The `*` syntax causes all properties for an entry to be included without
  traversing associations. Use forward slash `/` to select fields of expanded navigation properties.
  If no field is selected, then all fields are returned.

## 1.0.2

**August 8, 2019**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule</strong></p></td><td><div><div><p>4.1.1 and later</p></div></div></td></tr><tr><td><p><strong>SAP S/4HANA API</strong></p></td><td><div><div><p>v1</p></div></div></td></tr><tr><td><p><strong>OData API</strong></p></td><td><div><div><p>v2</p></div></div></td></tr></tbody></table>

### Features

Updated connector icons.

## 1.0.1

**July 3, 2019**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule</strong></p></td><td><div><div><p>4.1.1 and later</p></div></div></td></tr><tr><td><p><strong>SAP S/4HANA API</strong></p></td><td><div><div><p>v1</p></div></div></td></tr><tr><td><p><strong>OData API</strong></p></td><td><div><div><p>v2</p></div></div></td></tr></tbody></table>

### Fixed Issues

Fixed the **Test Connection** issue.

## 1.0.0

**June 28, 2019**

Mule 4 version of the SAP S/4HANA OData Connector.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule</strong></p></td><td><div><div><p>4.1.1 and later</p></div></div></td></tr><tr><td><p><strong>SAP S/4HANA API</strong></p></td><td><div><div><p>v1</p></div></div></td></tr><tr><td><p><strong>OData API</strong></p></td><td><div><div><p>v2</p></div></div></td></tr></tbody></table>

## See Also

- [Salesforce Help](https://help.salesforce.com)

- [MuleSoft Services](https://www.mulesoft.com/support-and-services)

- [Known Issues](https://help.salesforce.com/s/issues)
