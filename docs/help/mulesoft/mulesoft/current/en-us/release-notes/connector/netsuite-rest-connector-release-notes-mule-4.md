---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: b9c3bde0718229f3b268c912db6b3260630f25894d887e217df35758b6a25e60
title: NetSuite REST Connector Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/connector/netsuite-rest-connector-release-notes-mule-4.md
canonical_url: https://docs.mulesoft.com/release-notes/connector/netsuite-rest-connector-release-notes-mule-4
source_site: docs.mulesoft.com
content_type: documentation
content_hash: beff55a0c3893aa2e560e305d47fc37b51ac3b606d0f953b19e53de92808fde2
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
---

# NetSuite REST Connector Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Anypoint Connector for NetSuite REST (NetSuite REST Connector) enables Mule applications to access
the NetSuite REST API.

Guide: [NetSuite REST Connector User Guide](https://docs.mulesoft.com/netsuite-rest-connector/latest/)

## 1.1.0

**November 16, 2026**

### What’s New

- NetSuite REST Connector now includes the
  [**Transform Record**](https://docs.mulesoft.com/netsuite-rest-connector/latest/netsuite-rest-connector-reference#TransformRecord)
  operation. Use it to create a target record from a source record, such as an invoice from a sales
  order.
  [**Initialize Record (Transform)**](https://docs.mulesoft.com/netsuite-rest-connector/latest/netsuite-rest-connector-reference#InitializeRecord)
  still returns a preview that isn’t saved. Use
  [**Transform Record**](https://docs.mulesoft.com/netsuite-rest-connector/latest/netsuite-rest-connector-reference#TransformRecord)
  to submit it.

  For more information, see
  [Configure the **Transform Record** Operation](https://docs.mulesoft.com/netsuite-rest-connector/latest/configuring-record-operations#transform-record).

- You can now configure **Default Headers** and **Query Parameters** on the OAuth 2.0 Client
  Credentials (JWT Bearer) connection. Operation-level **Custom Headers** and **Custom Query
  Parameters** override connection defaults with the same name.

  For more information, see
  [Request Headers, Query Parameters, and Proxy](https://docs.mulesoft.com/netsuite-rest-connector/latest/netsuite-rest-connector-additional-config#request-defaults).

- The connection **Proxy** tab now exposes **Host**, **Port**, **Username**, **Password**, and **Non
  proxied hosts**. **Host** and **Port** must both be set or both left empty.

  For more information, see
  [OAuth 2.0 Client Credentials (JWT Bearer)](https://docs.mulesoft.com/netsuite-rest-connector/latest/netsuite-rest-connector-reference#Config_Connection).

- You can now override the configuration character set with **Encoding** on
  [**Get All Records**](https://docs.mulesoft.com/netsuite-rest-connector/latest/netsuite-rest-connector-reference#GetAllRecords),
  [**Get Select Value**](https://docs.mulesoft.com/netsuite-rest-connector/latest/netsuite-rest-connector-reference#GetSelectValue),
  [**SuiteQL Query**](https://docs.mulesoft.com/netsuite-rest-connector/latest/netsuite-rest-connector-reference#SuiteqlQuery),
  [**On New Object**](https://docs.mulesoft.com/netsuite-rest-connector/latest/netsuite-rest-connector-reference#NewObjectListener),
  [**On Modified Object**](https://docs.mulesoft.com/netsuite-rest-connector/latest/netsuite-rest-connector-reference#ModifiedObjectListener),
  and
  [**On Deleted Object**](https://docs.mulesoft.com/netsuite-rest-connector/latest/netsuite-rest-connector-reference#DeletedObjectListener).

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.6.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>These libraries are upgraded to address reported security vulnerabilities:</p></div><div><ul><li><p>The <code>jackson-databind</code> library is upgraded to version 2.23.0.</p></li><li><p>The <code>bcpkix-fips</code> library is upgraded to version 2.1.13.</p></li><li><p>The <code>bcutil-fips</code> library is upgraded to version 2.1.8.</p></li></ul></div></div></td><td><div><div><p>W-3300013</p></div></div></td></tr></tbody></table>

## 1.0.1

**September 22, 2026**

### What’s New

- This release includes general security fixes.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.6.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>These libraries are upgraded to address reported security vulnerabilities:</p></div><div><ul><li><p>The <code>jackson-databind</code> library is upgraded to version 2.22.3.</p></li><li><p>The <code>nimbus-jose-jwt</code> library is upgraded to version 10.10.</p></li></ul></div></div></td><td><div><div><p>W-24262517</p></div></div></td></tr></tbody></table>

## 1.0.0

**August 30, 2026**

### What’s New

- This is a new connector.

- This connector version requires Mule runtime 4.6.22 or later if you’re using Mule 4.6.x, or Mule
  runtime 4.9.9 or later if you’re using Mule 4.9.x. If you prefer not to upgrade your Mule runtime,
  use the connector version released immediately after this one.

For more information, see the
[NetSuite REST Connector User Guide](https://docs.mulesoft.com/netsuite-rest-connector/latest/).

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.6.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

## See Also

- [NetSuite REST Connector User Guide](https://docs.mulesoft.com/netsuite-rest-connector/latest/)

- [NetSuite REST Connector Reference](https://docs.mulesoft.com/netsuite-rest-connector/latest/netsuite-rest-connector-reference)

- [Salesforce Help](https://help.salesforce.com)

- [MuleSoft Services](https://www.mulesoft.com/support-and-services)

- [Known Issues](https://help.salesforce.com/s/issues)
