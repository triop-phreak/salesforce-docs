---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 1b187c24f0fe08121367792a9e93db226f9bc7e817f8c42d23d5fa4b96726358
title: Upgrading and Migrating Oracle EBS 12.2 Connector to 3.x
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/oracle-ebs-122-connector/latest/oracle-ebs-122-connector-upgrade-migrate.md
canonical_url: https://docs.mulesoft.com/oracle-ebs-122-connector/latest/oracle-ebs-122-connector-upgrade-migrate
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 0f43c286ec518dfe729230a2dac1dd69ace0f6bae14bef5387f3bba0f8fc1a07
description: MuleSoft Documentation Site
products:
  - Oracle EBS 12.2 Connector
release: "3.0"
latest: true
---
---
product: Oracle EBS 12.2 Connector
version: 3.0
is-latest-version: true
---

# Upgrading and Migrating Oracle EBS 12.2 Connector to 3.x

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Upgrade Anypoint Connector for Oracle E-Business Suite 12.2 (Oracle EBS 12.2 Connector) from version
2.x to version 3.x.

## Supported Upgrade Paths

<table><colgroup><col> <col></colgroup><thead><tr><th>From Version</th><th>To Version</th></tr></thead><tbody><tr><td><div><div><p>2.x</p></div></div></td><td><div><div><p>3.x</p></div></div></td></tr></tbody></table>

## Changes in This Release

### 3.0

- This connector is now compatible with Java 17 only.

- The source XML element is now `business-events-listener`, instead of `business-events-source`. In
  the UI, the source is **On New Business Event**. For more information, see
  [**On New Business Event**](https://docs.mulesoft.com/oracle-ebs-122-connector/latest/oracle-ebs-122-connector-reference#BusinessEventsListener).

- **On New Business Event** now includes optional **Queue owner** and **Queue name** fields. The
  fields default to `APPS` and `WF_BPEL_Q`. Custom queues must use the `APPS_NE.WF_EVENT_T` payload
  type. For more information, see
  [**On New Business Event**](https://docs.mulesoft.com/oracle-ebs-122-connector/latest/oracle-ebs-122-connector-reference#BusinessEventsListener).

- The **Event Data** field is now binary. Flows that read **Event Data** as a string must convert
  the binary value. For more information, see [Event](https://docs.mulesoft.com/oracle-ebs-122-connector/latest/oracle-ebs-122-connector-reference#Event).

- The **Invoke PL/SQL REST Service** operation now returns HTTP status, reason phrase, and headers
  as message attributes. The XML payload is unchanged. For more information, see
  [**Invoke PL/SQL REST Service**](https://docs.mulesoft.com/oracle-ebs-122-connector/latest/oracle-ebs-122-connector-reference#invokePlSqlRestService) and
  [EBS Response Attributes](https://docs.mulesoft.com/oracle-ebs-122-connector/latest/oracle-ebs-122-connector-reference#EbsResponseAttributes).

- The default configuration now includes optional **Response Timeout** and **Response Timeout Unit**
  fields. **Response Timeout Unit** defaults to `MILLISECONDS`. When **Response Timeout** is unset,
  the connection uses its existing default. The **Invoke PL/SQL REST Service** operation includes
  **Response Timeout** and **Response Timeout Time Unit**, and uses the configuration values unless
  you set them on the operation. For more information, see
  [Default Configuration](https://docs.mulesoft.com/oracle-ebs-122-connector/latest/oracle-ebs-122-connector-reference#config) and
  [**Invoke PL/SQL REST Service**](https://docs.mulesoft.com/oracle-ebs-122-connector/latest/oracle-ebs-122-connector-reference#invokePlSqlRestService).

- The JMS configuration now includes **Read Receive Timeout Unit**. It defaults to `MILLISECONDS`,
  so the default **Read Receive Timeout** of `30000` is unchanged. For more information, see
  [JMS Configuration](https://docs.mulesoft.com/oracle-ebs-122-connector/latest/oracle-ebs-122-connector-reference#jms-config).

- TCP client socket properties now include **Client Timeout Time Unit** and **Connection Timeout
  Time Unit**. Both default to `MILLISECONDS`. For more information, see
  [TCP Client Socket Parameter Group](https://docs.mulesoft.com/oracle-ebs-122-connector/latest/oracle-ebs-122-connector-reference#TcpClientSocketParameterGroup).

- PL/SQL XML binding now uses Jackson XML instead of JAXB.

- XML, XSD, and WADL parsing now rejects unsafe external references, limits XML resource use, and
  prevents external-entity and XPath-injection paths.

- PL/SQL aliases and operation names that contain unsafe endpoint characters are rejected as
  `BAD_REQUEST` before an HTTP request is built.

- The **Invoke PL/SQL REST Service** operation error type changes from `ORACLE-EBS122:UNKNOWN` to
  `ORACLE-EBS122:UNEXPECTED`. Flows that handle the `UNKNOWN` leaf error must be updated. Handlers
  for the `CONNECTIVITY` parent remain applicable.

- In clustered deployments, **On New Business Event** now runs only on the primary node to avoid
  competing dequeues from the same AQ queue. For more information, see
  [**On New Business Event**](https://docs.mulesoft.com/oracle-ebs-122-connector/latest/oracle-ebs-122-connector-reference#BusinessEventsListener).

- These libraries are upgraded to address reported security vulnerabilities:

  - The Apache Commons Lang library is upgraded to version 3.22.0.

  - The Apache Commons Collections library is upgraded to version 4.6.0.

  - The Oracle JDBC driver is upgraded from `ojdbc8` 19.31.0.0 to `ojdbc10` 19.32.0.0.

## Requirements

Before you upgrade, ensure that your environment meets these requirements:

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime</p></td><td><p>4.9.0 and later</p></td></tr><tr><td><p>Java</p></td><td><p>17</p></td></tr><tr><td><p>Oracle EBS</p></td><td><p>12.2.x</p></td></tr></tbody></table>

## Upgrade Prerequisites

Before you perform the upgrade:

1.  Create a backup of your files, data, and configuration.

2.  Upgrade the application’s Mule runtime to 4.9.0 or later and use Java 17.

3.  Update flows that handle `ORACLE-EBS122:UNKNOWN` to handle `ORACLE-EBS122:UNEXPECTED`.

4.  Rename `business-events-source` to `business-events-listener` in the application XML.

5.  If a flow reads **Event Data** as a string, convert the binary value.

6.  If you use a custom **On New Business Event** AQ queue, verify that it uses the
    `APPS_NE.WF_EVENT_T` payload type.

## Upgrade Steps

1.  In Anypoint Studio, open your Mule project.

2.  In the `pom.xml` file, update the `mule-oracle-ebs-122-connector` dependency to version `3.0.0`.

3.  Update flow error handlers that handle `ORACLE-EBS122:UNKNOWN` to handle
    `ORACLE-EBS122:UNEXPECTED`.

4.  Rename `business-events-source` to `business-events-listener` in the application XML.

5.  If your app uses **On New Business Event** with a custom AQ queue, configure the **Queue owner**
    and **Queue name** fields.

6.  Save the project and deploy the app.

## Verify the Upgrade

After you upgrade:

1.  In Anypoint Studio, verify that there are no errors in the **Problems** or **Console** views.

2.  Test PL/SQL REST operations and verify their XML payloads and HTTP response attributes.

3.  If your app uses **On New Business Event**, verify that it consumes events from the configured
    queue.

## Revert the Upgrade

To revert, change the `mule-oracle-ebs-122-connector` dependency in the project’s `pom.xml` file to
the previous 2.3.x version. Apps that can’t run on Mule runtime 4.9.0 or later and Java 17 must
remain on version 2.3.x.

## See Also

- [Oracle EBS 12.2 Connector Reference](https://docs.mulesoft.com/oracle-ebs-122-connector/latest/oracle-ebs-122-connector-reference)

- [Salesforce Help](https://help.salesforce.com)
