---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: c06c39a08f861a317ad1ff1398d299c69de79d4e7edb94ee29eb028f428c1e04
title: Microsoft Dynamics CRM Connector Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/connector/ms-dynamics-crm-connector-release-notes-mule-4.md
canonical_url: https://docs.mulesoft.com/release-notes/connector/ms-dynamics-crm-connector-release-notes-mule-4
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 126a5b4975c9df2aa92deb8b8409363a1741c1c3cedd254f55e8a1b08ae741ff
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
---

# Microsoft Dynamics CRM Connector Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Support Category:
[Select](https://www.salesforce.com/en-us/wp-content/uploads/sites/4/documents/legal/Agreements/versioning-back-support-policy.pdf)

Anypoint Connector for Microsoft Dynamics Customer Relationship Management (CRM Connector) lets you
access the Microsoft Dynamics CRM SOAP organization service. You can add this connector to an
Anypoint Studio flow.

Guide: [Microsoft Dynamics CRM Connector](https://docs.mulesoft.com/microsoft-dynamics-crm-connector/latest/)  
Reference: [Microsoft Dynamics CRM Connector Reference](https://docs.mulesoft.com/microsoft-dynamics-crm-connector/latest/ms-dynamics-crm-connector-reference)

## 4.0.0

**November 10, 2026**

### What’s New

- This connector is now compatible with Java 17 only.

- The connector now uses Apache CXF 4.2.4, and web services classes move from the `javax` namespace
  to the `jakarta` namespace. Custom code that uses `javax` web services classes bundled with the
  connector must use `jakarta`.

- The connector package no longer includes the legacy Microsoft Dynamics CRM 2015 WSDL code
  generation kit.

- The connector now bundles the OpenSAML libraries, so it resolves from public repositories only.

For more information about how to upgrade, see
[Upgrading and Migrating Microsoft Dynamics CRM Connector to 4.x](https://docs.mulesoft.com/microsoft-dynamics-crm-connector/latest/ms-dynamics-crm-connector-upgrade-migrate).

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.9.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>17</p></td></tr><tr><td><p>Dynamics CRM version</p></td><td><p>2013, 2015, 2016</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>These libraries are upgraded to address reported security vulnerabilities:</p></div><div><ul><li><p>The <code>jackson-core</code> and <code>jackson-databind</code> libraries are upgraded to version 2.22.4.</p></li><li><p>The <code>guava</code> library is upgraded to version 33.8.0-jre.</p></li><li><p>The <code>asm</code> library is upgraded to version 9.11.1.</p></li><li><p>The <code>bcprov-jdk18on</code>, <code>bcpkix-jdk18on</code>, and <code>bcutil-jdk18on</code> libraries are upgraded to version 1.86.</p></li><li><p>The <code>wss4j</code> library is upgraded to version 2.4.4.</p></li><li><p>The <code>xmlschema-core</code> library is upgraded to version 2.3.3.</p></li><li><p>The <code>httpclient5</code> library is upgraded to version 5.6.5.</p></li><li><p>The <code>httpcore5</code> library is upgraded to version 5.4.4.</p></li><li><p>The <code>woodstox-core</code> library is upgraded to version 7.3.0.</p></li><li><p>The <code>joda-time</code> library is upgraded to version 2.15.1.</p></li><li><p>The <code>neethi</code> library is upgraded to version 3.2.4.</p></li><li><p>The <code>commons-lang3</code> library is upgraded to version 3.21.0.</p></li><li><p>The <code>commons-codec</code> library is upgraded to version 1.23.0.</p></li></ul></div></div></td><td><p>W-24113946, W-24262985, W-24406484, W-24624675, W-24779276, W-3300013</p></td></tr></tbody></table>

## 3.2.18

**November 5, 2026**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>Dynamics CRM version</p></td><td><p>2013, 2015, 2016</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Successful <strong>Execute</strong> and <strong>Execute Multiple</strong> operations that resolve XRM-only request types, such as <code>RetrieveAttribute</code>, <code>RetrieveOptionSet</code>, and <code>RetrieveRelationship</code>, now log the expected type fallback at the <code>DEBUG</code> level. Previously, those successful calls wrote an <code>ERROR</code> log entry. The connector still logs an error when it can’t resolve the request or response class.</p></div></div></td><td><p>W-24519017</p></td></tr><tr><td><div><div><p>These libraries are upgraded to address reported security vulnerabilities:</p></div><div><ul><li><p>The <code>jackson</code> library is upgraded to version 2.22.4.</p></li><li><p>The <code>commons-codec</code> library is upgraded to version 1.23.0.</p></li><li><p>The <code>commons-lang3</code> library is upgraded to version 3.21.0.</p></li><li><p>The <code>neethi</code> library is upgraded to version 3.2.4.</p></li><li><p>The <code>wss4j</code> library is upgraded to version 2.4.4.</p></li><li><p>The <code>xmlschema-core</code> library is upgraded to version 2.3.3.</p></li></ul></div></div></td><td><p>W-24113946, W-24262985, W-24406484, W-24435927, W-24624675</p></td></tr></tbody></table>

## 3.2.17

**September 21, 2026**

### What’s New

- This release includes general security fixes.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>Dynamics CRM version</p></td><td><p>2013, 2015, 2016</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>These libraries are upgraded to address reported security vulnerabilities:</p></div><div><ul><li><p>The <code>jackson</code> library is upgraded to version 2.22.2.</p></li><li><p>The <code>neethi</code> library is upgraded to version 3.2.3.</p></li><li><p>The <code>bcprov-jdk18on</code> library is upgraded to version 1.86.</p></li></ul></div></div></td><td><p>W-24113946</p></td></tr></tbody></table>

## 3.2.16

**August 17, 2026**

### What’s New

- This connector version requires Mule runtime 4.6.22 or later if you’re using Mule 4.6.x, or Mule
  runtime 4.9.9 or later if you’re using Mule 4.9.x. If you prefer not to upgrade your Mule runtime,
  use the connector version released immediately after this one.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>Dynamics CRM version</p></td><td><p>2013, 2015, 2016</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><p>The Commons Codec library is upgraded to version 1.22.1 to address reported security vulnerabilities.</p></td><td><p>W-23441844</p></td></tr></tbody></table>

## 3.2.15

**August 19, 2024**

### What’s New

- This connector is now compatible with Java 17.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>Dynamics CRM version</p></td><td><p>2013, 2015, 2016</p></td></tr></tbody></table>

## 3.2.14

**April 29, 2024**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Dynamics CRM version</p></td><td><p>2013, 2015, 2016</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><p>When using the <strong>Execute</strong> operation with the <code>Create</code> option, the <strong>Request Name</strong> field now works as intended when the parent customer ID has multiple entities, such as Account and Contact.</p></td><td><p>W-15580876</p></td></tr></tbody></table>

## 3.2.13

**October 7, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Dynamics CRM version</p></td><td><p>2013, 2015, 2016</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>The com.fasterxml.jackson.core library is upgraded to version 2.14.0-rc1 to address reported security vulnerabilities.</p></td><td><p>W-11853429</p></td></tr></tbody></table>

## 3.2.12

**September 14, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Dynamics CRM version</p></td><td><p>2013, 2015, 2016</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>The caching mechanism for the metadata multiple resolver now works as expected.</p></td><td><p>W-11700194</p></td></tr></tbody></table>

## 3.2.11

**June 29, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Dynamics CRM version</p></td><td><p>2013, 2015, 2016</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>The <strong>Enable logging</strong> option no longer prints the same requests and responses for both the <code>true</code> and <code>false</code> options.</p></td><td><p>W-11317889</p></td></tr></tbody></table>

## 3.2.10

**May 11, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Dynamics CRM version</p></td><td><p>2013, 2015, 2016</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>The connector no longer throws the incorrect error type for some corner cases in the <strong>Create</strong>, <strong>Create Multiple</strong>, <strong>Update</strong>, and <strong>Update Multiple</strong> operations.</p></td><td><p>W-11082572</p></td></tr></tbody></table>

## 3.2.9

**April 4, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Dynamics CRM version</p></td><td><p>2013, 2015, 2016</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>Upgraded <code>com.fasterxml.jackson.core:jackson-databind:2.12.6</code> to <code>com.fasterxml.jackson.core:jackson-databind:2.12.6.1</code>.</p></td><td><p>W-10920485</p></td></tr></tbody></table>

## 3.2.8

**January 13, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Dynamics CRM version</p></td><td><p>2013, 2015, 2016</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>Updated the <code>com.fasterxml.jackson.core</code> library to 2.12.6 to address security vulnerabilities.</p></td><td><p>CONN-9843</p></td></tr></tbody></table>

## 3.2.7

**October 14, 2021**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Dynamics CRM version</p></td><td><p>2013, 2015, 2016</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>Fixed reported vulnerabilities for the connector.</p></td><td><p>CONN-8932</p></td></tr></tbody></table>

## 3.2.6

**September 20, 2021**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Dynamics CRM version</p></td><td><p>2013, 2015, 2016</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>Optimized the connector to improve its overall stability and performance.</p></td><td><p>CONN-8802</p></td></tr></tbody></table>

## 3.2.5

**December 8, 2020**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Dynamics CRM version</p></td><td><p>2013, 2015, 2016</p></td></tr></tbody></table>

### Fixed Issues

- Fixed an Apache CXF vulnerability.

- Fixed a null pointer exception error that occurred when using null with a query. (SE-18464)

## 3.2.4

**September 16, 2020**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Dynamics CRM version</p></td><td><p>2013, 2015, 2016</p></td></tr></tbody></table>

### Fixed Issues

Fixed an Apache Commons IO vulnerability.

## 3.2.3

**May 13, 2020**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Dynamics CRM version</p></td><td><p>2013, 2015, 2016</p></td></tr></tbody></table>

### Fixed Issues

Fixed reported vulnerabilities for the connector.

## 3.2.2

**May 11, 2020**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Dynamics CRM version</p></td><td><p>2013, 2015, 2016</p></td></tr></tbody></table>

### Fixed Issues

Fix a connection timeout issue. (CONN-5887)

## 3.2.1

**November 29, 2019**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Dynamics CRM version</p></td><td><p>2013, 2015, 2016</p></td></tr></tbody></table>

### Fixed Issues

Added support for default realm detection. (SE-13332)

## 3.2.0

**September 23, 2019**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Dynamics CRM version</p></td><td><p>2013, 2015, 2016</p></td></tr></tbody></table>

### Features

Added the new **Enable logging** field in the Anypoint Studio **Advanced** tab. If set to **True**,
requests and responses display in the Anypoint Studio console log.

### Fixed Issues

CRM Connector now supports Java 11.

## 3.1.5

**September 5, 2019**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Dynamics CRM version</p></td><td><p>2013, 2015, 2016</p></td></tr></tbody></table>

### Fixed Issues

The connector now follows redirects when performing requests to the CRM API. (SE-12278)

## 3.1.4

**February 22, 2019**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Dynamics CRM version</p></td><td><p>2013, 2015, 2016</p></td></tr></tbody></table>

### Fixed Issues

Intermittent error when trying to load a policy for an online authentication. Fixed by forcing a
reconnect when the error is thrown.

> [!NOTE] There was not a v3.1.3 release.

## 3.1.2

**January 15, 2019**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Dynamics CRM version</p></td><td><p>2013, 2015, 2016</p></td></tr></tbody></table>

### Fixed Issues

LoseOpportunity request was not supported. Fixed by adding specific handling for the request.

### Known Issues

Execute operation may cause issues for different types of actions, depending on the structure of the
request being sent to the CRM API.

## 3.1.1

**November 9, 2018**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Dynamics CRM version</p></td><td><p>2013, 2015, 2016</p></td></tr></tbody></table>

### Fixed Issues

Failed LoseOpportunity request returned a generic error message. Fixed by enriching the error
message with details.

## 3.1.0

**September 26, 2018**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Dynamics CRM version</p></td><td><p>2013, 2015, 2016</p></td></tr></tbody></table>

### Features

- Kerberos connection provider

- Deleted Object trigger - Queries the audit table to retrieve all deleted objects of specified type

- New Object trigger - Queries the specified field type table to retrieve all of the new created
  objects

- Modified Object trigger - Queries the specified field type table to retrieve all of the fresh
  modified objects

### Fixed Issues

WinOpportunity request was not supported. Fixed by adding specific handling of the request.

### Known Issues

None

## 3.0.0

**April 10, 2018**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.0 and later</p></td></tr><tr><td><p>Dynamics CRM version</p></td><td><p>2013, 2015, 2016</p></td></tr></tbody></table>

## See Also

- [Salesforce Help](https://help.salesforce.com)

- [MuleSoft Services](https://www.mulesoft.com/support-and-services)

- [Known Issues](https://help.salesforce.com/s/issues)
