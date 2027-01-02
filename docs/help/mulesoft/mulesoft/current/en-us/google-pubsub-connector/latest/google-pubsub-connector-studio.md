---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 04cb53d8fa49750e87a789afabd26a2e014653aee522ca2a8824fa86bdf3e68b
title: Using Anypoint Studio to Configure Google Pub/Sub Connector 1.3
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/google-pubsub-connector/latest/google-pubsub-connector-studio.md
canonical_url: https://docs.mulesoft.com/google-pubsub-connector/latest/google-pubsub-connector-studio
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 97211ae014b95c6e3e0a250a9d874a0c1db859d1cc654a0b4c86afa52dc484ac
description: MuleSoft Documentation Site
products:
  - Google Pub/Sub Connector
release: "1.3"
latest: true
---
---
product: Google Pub/Sub Connector
version: 1.3
is-latest-version: true
---

# Using Anypoint Studio to Configure Google Pub/Sub Connector 1.3

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Anypoint Studio (Studio) editors help you design and update your Mule applications, properties, and
configuration files.

To add and configure a connector in Studio:

1.  [Create a Mule project](#create-mule-project).

2.  [Add the connector to your Mule project](#add-connector-to-project).

3.  [Configure a source for the connector’s flow](#configure-input-source).

4.  [Add a connector operation to the flow](#add-connector-operation).

5.  [Configure a global element for the connector](#configure-global-element).

6.  [Configure the other connector fields](#configure-other-fields).

When you run the connector, you can view the app log to check for problems in real time, as
described in [View the App Log](#view-app-log).

If you are new to configuring connectors in Studio, see
[Using Anypoint Studio to Configure a Connector](https://docs.mulesoft.com/connectors/introduction/intro-config-use-studio).
If, after reading this topic, you need additional information about the connector fields, refer to
the [Google Pub/Sub Connector Reference](https://docs.mulesoft.com/google-pubsub-connector/latest/google-pubsub-connector-reference).

## Create a Mule Project

In Studio, create a new Mule project in which to add and configure the connector:

1.  In Studio, select **File > New > Mule Project**.

2.  Enter a name for your Mule project and click **Finish**.

## Add the Connector to Your Mule Project

Add Anypoint Connector for Google Pub/Sub (Google Pub/Sub Connector) to your Mule project to
automatically populate the XML code with the connector’s namespace and schema location and add the
required dependencies to the project’s `pom.xml` file:

1.  In the **Mule Palette** view, click **(X) Search in Exchange**.

2.  In the **Add Dependencies to Project** window, type `google pubsub` in the search field.

3.  Click **Google Pub/Sub Connector** in **Available modules**.

4.  Click **Add**.

5.  Click **Finish**.

Adding a connector to a Mule project in Studio does not make that connector available to other
projects in your Studio workspace.

## Configure a Source

A source initiates a flow when a specified condition is met. You can configure one of these sources
to use with Google Pub/Sub Connector:

- HTTP Listener  
  Initiates a flow each time it receives a request on the configured host and port

- Scheduler  
  Initiates a flow when a time-based condition is met

For example, to configure an HTTP Listener source, follow these steps:

1.  In the **Mule Palette** view, select **HTTP > Listener**.

2.  Drag **Listener** to the Studio canvas.

3.  On the **Listener** configuration screen, optionally change the value of the **Display Name**
    field.

4.  Specify a value for the **Path** field.

5.  Click the plus sign (**+**) next to the **Connector configuration** field to configure a global
    element that can be used by all instances of the HTTP Listener source in the app.

6.  On the **General** tab, specify the connection information for the connector.

7.  On the **TLS** tab, optionally specify the TLS information for the connector.

8.  On the **Advanced** tab, optionally specify reconnection information, including a reconnection
    strategy.

9.  Click **Test Connection** to confirm that Mule can connect with the specified server.

10. Click **OK**.

## Add a Connector Operation to the Flow

When you add a connector operation to your flow, you are specifying an action for that connector to
perform.

To add an operation for Google Pub/Sub Connector, follow these steps:

1.  In the **Mule Palette** view, select **Google Pub/Sub** and then select the desired operation.

2.  Drag the operation onto the Studio canvas to the right of the source.

## Configure a Global Element for the Connector

When you configure a connector, configure a global element that all instances of that connector in
the app can use. Configuring a global element requires you to provide the authentication credentials
that the connector requires to access the target Google Pub/Sub system. Google Pub/Sub Connector
supports the PubSub Connection authentication method.

To configure the global element for Google Pub/Sub Connector, follow these steps:

1.  Select the operation in the Studio canvas.

2.  In the configuration screen for the operation, click the plus sign (**+**) next to the
    **Connector configuration** field to access the global element configuration fields.

3.  On the **General** tab, in **Connection**, select the [PubSub Connection](#pubsub)
    authentication method to configure.

    You can reference a configuration file that contains ANT-style property placeholders
    (recommended), or you can enter your authorization credentials in the global configuration
    properties. For information about the benefits of using property placeholders and how to
    configure them, refer to
    [Anypoint Connector Configuration](https://docs.mulesoft.com/connectors/introduction/intro-connector-configuration-overview).

4.  On the **Advanced** tab, optionally specify reconnection information, including a reconnection
    strategy.

5.  Click **Test Connection** to confirm that Mule can connect with the specified server.

6.  Click **OK**.

### PubSub Connection

Enter the following information on the **General** tab of the **Global Element Properties** screen
to configure a PubSub Connection. The field values in this tab are part of the service credentials
created in PubSub.

<table><colgroup><col> <col></colgroup><thead><tr><th>Field</th><th>User Action</th></tr></thead><tbody><tr><td><p><strong>Name</strong></p></td><td><div><div><p>Enter the configuration name.</p></div></div></td></tr><tr><td><p><strong>Private key id</strong></p></td><td><div><div><p>ID of the private key for the service account.</p></div></div></td></tr><tr><td><p><strong>Client id</strong></p></td><td><div><div><p>ID of the client for the service account.</p></div></div></td></tr><tr><td><p><strong>Client email</strong></p></td><td><div><div><p>Client email for the service account.</p></div></div></td></tr><tr><td><p><strong>Private key</strong></p></td><td><div><div><p>Private key for the service account.</p></div></div></td></tr></tbody></table>

If **Authentication Method** is **Workload Identity Federation with MuleSoft IdP**, you can set
**Token Endpoint** on **MuleSoft IdP Configuration**. If you leave **Token Endpoint** blank, the
connector uses `https://anypoint.mulesoft.com/accounts/api/v2/oauth2/token`. For EU1, set
`https://eu1.anypoint.mulesoft.com/accounts/api/v2/oauth2/token`. For field details, see
[Wif MuleSoft Idp Config](https://docs.mulesoft.com/google-pubsub-connector/latest/google-pubsub-connector-reference#WifMuleSoftIdpConfig).

## Configure Additional Connector Fields

After you configure a global element for Google Pub/Sub Connector, configure the other required
fields for the connector. The required fields vary depending on which connector operation you use.

## View the App Log

To check for problems, you can view the app log as follows:

- If you’re running the app from Anypoint Platform, the app log output is visible in the Anypoint
  Studio console window.

- If you’re running the app using Mule from the command line, the app log output is visible in your
  OS console.

Unless the log file path is customized in the app’s log file (`log4j2.xml`), you can also view the
app log in the default location `MULE_HOME/logs/<app-name>.log`.

## See Also

- [Introduction to Anypoint Connectors](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)

- [Using Anypoint Studio to Configure a Connector](https://docs.mulesoft.com/connectors/introduction/intro-config-use-studio)

- [Google Pub/Sub Connector Reference](https://docs.mulesoft.com/google-pubsub-connector/latest/google-pubsub-connector-reference)

- [Salesforce Help](https://help.salesforce.com)
