---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 99dcef5b75a4c576104c8593af91f334e739e617503a1f44dd3b85a0f1c7571b
title: Upgrading and Migrating Microsoft Service Bus Connector to Version 3.0
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/microsoft-service-bus-connector/latest/ms-service-bus-connector-upgrade-migrate.md
canonical_url: https://docs.mulesoft.com/microsoft-service-bus-connector/latest/ms-service-bus-connector-upgrade-migrate
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 5a0f6a9248b01a012e5b1058f8753701e1da64234dbf296aecc676d97d87ba26
description: MuleSoft Documentation Site
products:
  - Microsoft Service Bus Connector
release: "3.0"
latest: true
---
---
product: Microsoft Service Bus Connector
version: 3.0
is-latest-version: true
---

# Upgrading and Migrating Microsoft Service Bus Connector to Version 3.0

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Upgrade Anypoint Connector for Microsoft Service Bus (Microsoft Service Bus Connector) to version
3.x.

## Supported Upgrade Paths

<table><colgroup><col> <col></colgroup><thead><tr><th>From Version</th><th>To Version</th></tr></thead><tbody><tr><td><div><div><p>2.2.x</p></div></div></td><td><div><div><p>3.0.x</p></div></div></td></tr></tbody></table>

## Changes in This Release

- This connector is now compatible with Java 17 only.

- The connector now uses Jakarta JMS. Messaging goes through `mule-jms-client` 3.0.0, and that
  client provides connection caching. Qpid JMS stays on `javax.jms` and is wrapped by
  `mule-jms-javax-adapter` 1.0.2. Spring JMS is removed. **Max Connections** (`maxConnections`) is
  removed from every connection type. An app that still sets `maxConnections` fails XML validation.
  Remove `maxConnections` from the connection configuration. See
  [Shared Access Signature](https://docs.mulesoft.com/microsoft-service-bus-connector/latest/ms-service-bus-connector-reference#config_shared-access-signature),
  [Username Password](https://docs.mulesoft.com/microsoft-service-bus-connector/latest/ms-service-bus-connector-reference#config_username-password), and
  [Windows](https://docs.mulesoft.com/microsoft-service-bus-connector/latest/ms-service-bus-connector-reference#config_windows).

- **Use Secure Hash** and **Id Expression** are now fields of **Message Identifier** on the
  **Listener** source **Redelivery Policy**. They are no longer fields of **Redelivery Policy**
  itself. See [Redelivery Policy](https://docs.mulesoft.com/microsoft-service-bus-connector/latest/ms-service-bus-connector-reference#RedeliveryPolicy) and
  [Redelivery Policy Message Identifier](https://docs.mulesoft.com/microsoft-service-bus-connector/latest/ms-service-bus-connector-reference#RedeliveryPolicyMessageIdentifier).

- The **Queues**, **Topics**, **Subscriptions**, and **Rules** operations follow the Atom `next`
  link and return every matching entity. In 2.x, these operations returned only the first page.
  Studio value providers that list queues, topics, subscriptions, and rules use the same paginated
  lists. If a page URL repeats, or if the list exceeds 100 pages, the connector raises
  `SERVICEBUS:REST_ERROR` and doesn’t return a partial list. On success, response attributes come
  from the last page. The connectivity test for **Shared Access Signature** and **Username
  Password** still reads only the first page of queues. See
  [Queues](https://docs.mulesoft.com/microsoft-service-bus-connector/latest/ms-service-bus-connector-reference#queues),
  [Topics](https://docs.mulesoft.com/microsoft-service-bus-connector/latest/ms-service-bus-connector-reference#topics),
  [Subscriptions](https://docs.mulesoft.com/microsoft-service-bus-connector/latest/ms-service-bus-connector-reference#subscriptions),
  [Rules](https://docs.mulesoft.com/microsoft-service-bus-connector/latest/ms-service-bus-connector-reference#rules), and
  [Response Attributes](https://docs.mulesoft.com/microsoft-service-bus-connector/latest/ms-service-bus-connector-reference#ResponseAttributes).

- When the **Listener** source receives a null error, it substitutes an error of type
  `MICROSOFT-SERVICE-BUS:UNKNOWN`. Error handling no longer fails because the error type is missing.
  See [Listener](https://docs.mulesoft.com/microsoft-service-bus-connector/latest/ms-service-bus-connector-reference#listener).

- These changes affect only custom Java code that depends on the message attribute type.
  `ServiceBusJmsAttributes` now extends `AbstractJmsAttributes`. In 2.x, it extended
  `DefaultJmsAttributes`. The attribute fields are unchanged. See
  [Service Bus JMS Attributes](https://docs.mulesoft.com/microsoft-service-bus-connector/latest/ms-service-bus-connector-reference#ServiceBusJmsAttributes).

- These libraries are upgraded:

  - The `qpid-jms-client` library is upgraded to version 0.61.0.

  - The `netty` library is upgraded to version 4.2.21.Final.

  - The `jackson-core` library is upgraded to version 2.23.0.

  - The `commons-lang3` library is upgraded to version 3.22.0.

  - The `slf4j-api` library is upgraded to version 2.0.16.

## Requirements

Ensure that you meet these requirements before you perform the upgrade:

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.9.0 and later</p></td></tr><tr><td><p>Java</p></td><td><p>17</p></td></tr></tbody></table>

## Upgrade Prerequisites

Before you perform the upgrade, create a backup of your files, data, and configuration in case you
need to restore to the previous version.

## Upgrade Steps

Follow these steps to perform the upgrade:

1.  In Anypoint Studio, create a Mule project.

2.  In **Mule Palette**, click **Search in Exchange**.

3.  In **Add Dependencies to Project**, enter `service bus` in the search field.

4.  In **Available modules**, select **Microsoft Service Bus Connector** and click **Add**.

5.  Click **Finish**.

6.  Verify that the `mule-microsoft-service-bus-connector` dependency version is `3.0.0` in the
    `pom.xml` file in the Mule project.

Studio upgrades the connector automatically.

## Post-Upgrade Steps

After you install version 3.0, update your app:

1.  Remove `maxConnections` from each connection.

2.  On each **Listener** redelivery policy, set **Use Secure Hash** and **Id Expression** under
    **Message Identifier**.

3.  Re-test **Queues**, **Topics**, **Subscriptions**, and **Rules** when the app expects only the
    first page of results.

4.  Test each Windows, shared access signature, and username-password connection, including TLS.

## Verify the Upgrade

After you install the latest version of the connector, follow these steps to verify the upgrade:

1.  In Studio, verify that there are no errors in the **Problems** or **Console** views.

2.  Verify that there are no problems in the project `pom.xml` file.

3.  Test the connection to verify that the operations work.

## Revert the Upgrade

If you need to revert to the previous version of Microsoft Service Bus Connector, change the
`mule-microsoft-service-bus-connector` dependency version in the project’s `pom.xml` file to the
previous 2.2.x version and restore the 2.x connection fields.

You must update the project’s `pom.xml` file in Anypoint Studio.

## See Also

- [Microsoft Service Bus Connector Reference](https://docs.mulesoft.com/microsoft-service-bus-connector/latest/ms-service-bus-connector-reference)

- [Introduction to Anypoint Connectors](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)

- [Salesforce Help](https://help.salesforce.com)
