---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 45796dcf6644ee4ad05295e2edc190345e5a48357fb57ee92b739a39ff11695c
title: Oracle E-Business Suite 12.2 Connector Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/connector/oracle-ebs-122-connector-release-notes-mule-4.md
canonical_url: https://docs.mulesoft.com/release-notes/connector/oracle-ebs-122-connector-release-notes-mule-4
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 14a5222e87850480bdf96bf629c2eb4c48265f6401e1b5565a447560ff7bbd77
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
---

# Oracle E-Business Suite 12.2 Connector Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Support Category:
[Premium](https://www.salesforce.com/en-us/wp-content/uploads/sites/4/documents/legal/Agreements/versioning-back-support-policy.pdf)

Anypoint Connector for Oracle E-Business Suite (EBS) 12.2 provides real-time connectivity to query
and update Oracle EBS using REST web services. The connector has been developed for the Oracle EBS
v12.2.x.

Guide: [Oracle EBS 12.2 Connector User Guide](https://docs.mulesoft.com/oracle-ebs-122-connector/latest/)

## 3.0.1

**December 10, 2026**

### What’s New

- This release includes internal improvements for code quality and performance.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.9.0 and later</p></td></tr><tr><td><p>Oracle EBS</p></td><td><p>12.2.x</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>17</p></td></tr></tbody></table>

## 3.0.0

**December 1, 2026**

### What’s New

- This connector is now compatible with Java 17 only.

- The source XML element is now `business-events-listener`, instead of `business-events-source`. In
  the UI, the source is **On New Business Event**. For more information, see
  [**On New Business Event**](https://docs.mulesoft.com/oracle-ebs-122-connector/latest/oracle-ebs-122-connector-reference#BusinessEventsListener).

- **On New Business Event** now includes optional **Queue owner** and **Queue name** fields. The
  fields default to `APPS` and `WF_BPEL_Q`. Custom queues must use the `APPS_NE.WF_EVENT_T` payload
  type. For more information, see
  [**On New Business Event**](https://docs.mulesoft.com/oracle-ebs-122-connector/latest/oracle-ebs-122-connector-reference#BusinessEventsListener).

- The **Event Data** field is now binary. Flows that read **Event Data** as a string must convert
  the binary value. For more information, see
  [Event](https://docs.mulesoft.com/oracle-ebs-122-connector/latest/oracle-ebs-122-connector-reference#Event).

- The **Invoke PL/SQL REST Service** operation now returns HTTP status, reason phrase, and headers
  as message attributes. The XML payload is unchanged. For more information, see
  [**Invoke PL/SQL REST Service**](https://docs.mulesoft.com/oracle-ebs-122-connector/latest/oracle-ebs-122-connector-reference#invokePlSqlRestService)
  and
  [EBS Response Attributes](https://docs.mulesoft.com/oracle-ebs-122-connector/latest/oracle-ebs-122-connector-reference#EbsResponseAttributes).

- The default configuration now includes optional **Response Timeout** and **Response Timeout Unit**
  fields. **Response Timeout Unit** defaults to `MILLISECONDS`. When **Response Timeout** is unset,
  the connection uses its existing default. The **Invoke PL/SQL REST Service** operation includes
  **Response Timeout** and **Response Timeout Time Unit**, and uses the configuration values unless
  you set them on the operation. For more information, see
  [Default Configuration](https://docs.mulesoft.com/oracle-ebs-122-connector/latest/oracle-ebs-122-connector-reference#config)
  and
  [**Invoke PL/SQL REST Service**](https://docs.mulesoft.com/oracle-ebs-122-connector/latest/oracle-ebs-122-connector-reference#invokePlSqlRestService).

- The JMS configuration now includes **Read Receive Timeout Unit**. It defaults to `MILLISECONDS`,
  so the default **Read Receive Timeout** of `30000` is unchanged. For more information, see
  [JMS Configuration](https://docs.mulesoft.com/oracle-ebs-122-connector/latest/oracle-ebs-122-connector-reference#jms-config).

- TCP client socket properties now include **Client Timeout Time Unit** and **Connection Timeout
  Time Unit**. Both default to `MILLISECONDS`. For more information, see
  [TCP Client Socket Parameter Group](https://docs.mulesoft.com/oracle-ebs-122-connector/latest/oracle-ebs-122-connector-reference#TcpClientSocketParameterGroup).

- PL/SQL XML binding now uses Jackson XML instead of JAXB.

For more information about how to upgrade, see
[Upgrading and Migrating Oracle EBS 12.2 Connector to 3.x](https://docs.mulesoft.com/oracle-ebs-122-connector/latest/oracle-ebs-122-connector-upgrade-migrate).

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.9.0 and later</p></td></tr><tr><td><p>Oracle EBS</p></td><td><p>12.2.x</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>XML, XSD, and WADL parsing now rejects unsafe external references, limits XML resource use, and prevents external-entity and XPath-injection paths.</p></div></div></td><td><div><div><p>W-24695293</p></div></div></td></tr><tr><td><div><div><p>PL/SQL aliases and operation names that contain unsafe endpoint characters are rejected as <code>BAD_REQUEST</code> before an HTTP request is built.</p></div></div></td><td><div><div><p>W-24519803</p></div></div></td></tr><tr><td><div><div><p>The <strong>Invoke PL/SQL REST Service</strong> operation error type changes from <code>ORACLE-EBS122:UNKNOWN</code> to <code>ORACLE-EBS122:UNEXPECTED</code>. Flows that handle the <code>UNKNOWN</code> leaf error must be updated. Handlers for the <code>CONNECTIVITY</code> parent remain applicable.</p></div></div></td><td><div><div><p>W-24695298</p></div></div></td></tr><tr><td><div><div><p>In clustered deployments, <strong>On New Business Event</strong> now runs only on the primary node to avoid competing dequeues from the same AQ queue.</p></div></div></td><td><div><div><p>W-24695298</p></div></div></td></tr><tr><td><div><div><p>These libraries are upgraded to address reported security vulnerabilities:</p></div><div><ul><li><p>The Apache Commons Lang library is upgraded to version 3.22.0.</p></li><li><p>The Apache Commons Collections library is upgraded to version 4.6.0.</p></li><li><p>The Oracle JDBC driver is upgraded from <code>ojdbc8</code> 19.31.0.0 to <code>ojdbc10</code> 19.32.0.0.</p></li></ul></div></div></td><td><div><div><p>W-24695291</p></div></div></td></tr></tbody></table>

## 2.3.5

**September 4, 2026**

### What’s New

- This release includes general security fixes.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Oracle EBS</p></td><td><p>12.2.x</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

## 2.3.4

**August 12, 2026**

### What’s New

- This connector version requires Mule runtime 4.6.22 or later if you’re using Mule 4.6.x, or Mule
  runtime 4.9.9 or later if you’re using Mule 4.9.x. If you prefer not to upgrade your Mule runtime,
  use the connector version released immediately after this one.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Oracle EBS</p></td><td><p>12.2.x</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p><code>ClassNotFoundException: com.sun.xml.bind.v2.ContextFactory</code> errors no longer occur when downloading or installing the connector in Anypoint Studio.</p></div></div></td><td><p>W-23528247</p></td></tr><tr><td><div><div><p>The connector icon no longer fails to load in Anypoint Studio due to an unsupported style definition in the icon file.</p></div></div></td><td><p>W-23528247</p></td></tr><tr><td><div><div><p><code>Unexpected end of file from server</code> errors no longer occur when the connector retrieves WADL and XSD metadata from Oracle EBS, including when the metadata references internal hostnames that the connector can’t reach.</p></div></div></td><td><p>W-22291338</p></td></tr></tbody></table>

## 2.3.3

**March 19, 2026**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Oracle EBS</p></td><td><p>12.2.x</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>These libraries are upgraded to address reported security vulnerabilities:</p></div><div><ul><li><p>The <code>commons-io</code> library is upgraded to version 2.21.0.</p></li><li><p>The <code>commons-lang3</code> library is upgraded to version 3.20.0.</p></li><li><p>The <code>json</code> library is upgraded to version 20251224.</p></li><li><p>The <code>xercesImpl</code> library is upgraded to version 2.12.2.</p></li></ul></div></div></td><td><p>W-21506502</p></td></tr></tbody></table>

## 2.3.2

**February 4, 2026**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Oracle EBS</p></td><td><p>12.2.x</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>These libraries are upgraded to address reported security vulnerabilities:</p></div><div><ul><li><p>The <code>commons-beanutils</code> library is upgraded to version 1.11.0.</p></li><li><p>The <code>commons-lang3</code> library is upgraded to version 3.18.0.</p></li><li><p>The <code>commons-collections</code> library is upgraded to version 20030418.083655.</p></li></ul></div></div></td><td><p>W-20503824</p></td></tr></tbody></table>

## 2.3.1

**September 24, 2024**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Oracle EBS</p></td><td><p>12.2.x</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><p>The connector no longer adds blank lines in the XML request when using Java 17.</p></td><td><p>W-16730584</p></td></tr></tbody></table>

## 2.3.0

**April 12, 2024**

### What’s New

- This connector is now compatible with Java 17.

- A new external library called **Javax Transaction Library (JTA)** is now required for the **Jms**
  and **Jms Url** connection types for Java 17. For Java 8 and 11, the external library is not
  required.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Oracle EBS</p></td><td><p>12.2.x</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

## 2.2.0

**July 6, 2023**

### What’s New

- **Business events source** now includes the new **Filter message criteria** field, which filters
  business events based on SQL like criteria.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Oracle EBS</p></td><td><p>12.2.x</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

## 2.1.6

**April 29, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Oracle EBS</p></td><td><p>12.2.x</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The connector no longer incorrectly returns an <code>ISG_SOAP_INVALID_HEADER</code> error when testing the connection.</p></div></div></td><td><div><div><p>W-10795844</p></div></div></td></tr></tbody></table>

## 2.1.5

**March 29, 2021**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Oracle EBS</p></td><td><p>12.2.x</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Fixed Issues

The client connection timeout value was overwritten by the default value (30 seconds) during
runtime. The connector now uses the configured value, if available. (SE-16772)

## 2.1.4

**November 10, 2020**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Oracle EBS</p></td><td><p>12.2.x</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Fixed Issues

The default value for the connection timeout is `0`, which some versions of Mule interpret as zero
wait time before the connection times out. The connection timeout value of `0` now means that the
wait for the connection timeout is indefinite.

## 2.1.3

**May 15, 2020**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Oracle EBS</p></td><td><p>12.2.x</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Fixed Issues

Fixed all reported security issues. (CONN-5977)

## 2.1.2

**August 7, 2019**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.0 and later</p></td></tr><tr><td><p>Oracle EBS</p></td><td><p>12.2.x</p></td></tr><tr><td><p>Java</p></td><td><p>8</p></td></tr></tbody></table>

### Fixed Issues

- Business events now publish the correct media type response.

- Business events that map messages using the **Transform Message** component are now fixed.

## 2.1.1

**March 20, 2019**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.0 and later</p></td></tr><tr><td><p>Oracle EBS</p></td><td><p>12.2.x</p></td></tr><tr><td><p>Java</p></td><td><p>8</p></td></tr></tbody></table>

### Fixed Issues

- **Metadata** - Various fixes for the metadata resolving strategy were applied. It should now work
  as expected in all 12.2.x instances.

## 2.1.0

**December 14, 2018**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.0 and later</p></td></tr><tr><td><p>Oracle EBS</p></td><td><p>12.2.x</p></td></tr><tr><td><p>Java</p></td><td><p>8</p></td></tr></tbody></table>

### Features

- **Business Events** - Support for subscribing to Business Events was added.

### Fixed Issues

- **WADL Alias** - Users needed to define the alias of deployed WADLs as their internal names, in
  lowercase. This new version fixes that and this is no longer required.

## 2.0.0

**January 12, 2018**

Oracle E-Business Suite 12.2 connector is available on Mule 4.0.

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.0 and later</p></td></tr><tr><td><p>Oracle EBS</p></td><td><p>12.2.x</p></td></tr><tr><td><p>Java</p></td><td><p>8</p></td></tr></tbody></table>

## See Also

- [Salesforce Help](https://help.salesforce.com)

- [MuleSoft Services](https://www.mulesoft.com/support-and-services)

- [Known Issues](https://help.salesforce.com/s/issues)
