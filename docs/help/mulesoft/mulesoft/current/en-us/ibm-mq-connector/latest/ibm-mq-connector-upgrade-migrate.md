---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 1ff563e4807c3c3f2323a138b5e0a5ceba04952e1df9be4bdc8dc05d6ed21160
title: Upgrading and Migrating IBM MQ Connector to Version 3.x
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/ibm-mq-connector/latest/ibm-mq-connector-upgrade-migrate.md
canonical_url: https://docs.mulesoft.com/ibm-mq-connector/latest/ibm-mq-connector-upgrade-migrate
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 348ec4c930f04bf0c9da70c1d61ecb53bb87887b359dd517b5434b83fb5c1dcd
description: MuleSoft Documentation Site
products:
  - IBM MQ Connector
release: "3.0"
latest: true
---
---
product: IBM MQ Connector
version: 3.0
is-latest-version: true
---

# Upgrading and Migrating IBM MQ Connector to Version 3.x

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Upgrade Anypoint Connector for IBM MQ (IBM MQ Connector) from version 2.x to version 3.x.

## Supported Upgrade Paths

<table><colgroup><col> <col></colgroup><thead><tr><th>From Version</th><th>To Version</th></tr></thead><tbody><tr><td><div><div><p>2.x</p></div></div></td><td><div><div><p>3.x</p></div></div></td></tr></tbody></table>

## Changes

### 3.0

- Spring is removed from this connector. Connection caching uses the Mule JMS client 3.0.0
  connection factory. An application that uses Spring classes previously supplied by this connector
  must add Spring to the application. See
  [Configure Connections Caching](https://docs.mulesoft.com/ibm-mq-connector/latest/#configure-connections-caching).

- Caching, **Client ID** handling, and session recovery continue to work with the Spring-free Mule
  JMS client. See [Identify the Connection Client](https://docs.mulesoft.com/ibm-mq-connector/latest/#client-id) and
  [Configure Connections Caching](https://docs.mulesoft.com/ibm-mq-connector/latest/#session-cache-recovery).

- The `guava` library is upgraded to version 33.8.0-jre to address CVE-2026-118042.

## Requirements

Ensure your system meets the following compatibility requirements before you perform the upgrade:

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime</p></td><td><p>4.10 and later</p></td></tr><tr><td><p>Java</p></td><td><p>17</p></td></tr></tbody></table>

## Upgrade Prerequisites

Before you perform the upgrade, you must:

1.  Create a backup of your files, data, and configuration in case you need to restore to the
    previous version.

2.  Upgrade a version 1.x application to version 2.x before you upgrade it to version 3.x.

3.  Confirm that every environment runs Mule runtime 4.10 or later and uses JDK 17.

4.  If the application uses Spring classes that this connector supplied in version 2.x, add those
    Spring dependencies to the application.

## Upgrade Steps

Follow these steps to perform the upgrade from IBM MQ Connector 2.x to IBM MQ Connector 3.x:

1.  In Anypoint Studio, open the Mule project.

2.  In the **Mule Palette** view, click **Search in Exchange**.

3.  In **Add Dependencies to Project**, enter `ibm mq` in the search field.

4.  In **Available modules**, select **IBM MQ Connector** and click **Add**.

5.  Click **Finish**.

6.  Verify that the IBM MQ Connector dependency version is `3.x` in the project’s `pom.xml` file.
    For example, if you are upgrading to 3.0.0, the dependency version is `3.0.0`.

    ```xml
    <dependency>
      <groupId>com.mulesoft.connectors</groupId>
      <artifactId>mule-ibm-mq-connector</artifactId>
      <version>3.0.0</version>
      <classifier>mule-plugin</classifier>
    </dependency>
    ```

Studio upgrades the connector automatically. Version 3.0 keeps the same connection elements,
operations, and sources as version 2.x.

Keep the IBM MQ client library `com.ibm.mq.jakarta.client` version 9.4.5.1:

```xml
<dependency>
    <groupId>com.ibm.mq</groupId>
    <artifactId>com.ibm.mq.jakarta.client</artifactId>
    <version>9.4.5.1</version>
</dependency>
```

## Verify the Upgrade

After you install the latest version of the connector, follow these steps to verify the upgrade:

1.  In Studio, verify that there are no errors in the **Problems** or **Console** views.

2.  Verify that there are no problems in the project `pom.xml` file.

3.  Test the connection to verify that the operations work.

4.  If the application sets **Client ID** with the default **Caching Strategy**, send or consume a
    message and confirm that the connection succeeds.

5.  If the application uses Spring classes, confirm that those classes resolve from the application
    dependencies.

## Troubleshooting

### Troubleshoot Missing Spring Classes

If the application fails to start because a Spring class is missing, add the Spring dependencies
that the application uses. This connector doesn’t include Spring.

### Troubleshoot Client ID Errors With Caching

`JMSCC0111` means IBM MQ received `setClientID` twice on the same connection. With the default
**Caching Strategy**, the connector leaves the connection factory client ID unset and sets **Client
ID** on the cached connection. With the `no-caching` strategy, the connector sets **Client ID** on
the connection factory. See [Identify the Connection Client](https://docs.mulesoft.com/ibm-mq-connector/latest/#client-id).

### Troubleshoot an Inactive Session Cache

When the cache error contains `The JMS connection generation has been reset`, the connector creates
a new JMS session. If that creation fails, the connector throws the creation failure and attaches
the inactive-cache error to it. While the connection is reconnecting, requests on the recovered
session fail with `The connection is being reset`. Restore connectivity to the broker and retry the
operation. See [Configure Connections Caching](https://docs.mulesoft.com/ibm-mq-connector/latest/#session-cache-recovery).

## Revert the Upgrade

If it is necessary to revert to the previous version of IBM MQ Connector, change the
`mule-ibm-mq-connector` dependency version in the project’s `pom.xml` file to the previous 2.x
version.

You must update the project’s `pom.xml` file in Anypoint Studio.

Reverting requires an environment that meets the version 2.x requirements.

## See Also

- [IBM MQ Connector Overview](https://docs.mulesoft.com/ibm-mq-connector/latest/)

- [Default Caching](https://docs.mulesoft.com/ibm-mq-connector/latest/ibm-mq-xml-ref#default-caching)

- [Handling Transactions in IBM MQ](https://docs.mulesoft.com/ibm-mq-connector/latest/ibm-mq-transactions)

- [IBM MQ Connector Reference](https://docs.mulesoft.com/ibm-mq-connector/latest/ibm-mq-xml-ref)

- [Introduction to Anypoint Connectors](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)

- [Salesforce Help](https://help.salesforce.com)
