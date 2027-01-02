---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: c2c58c58eee099e14e32dd92c3e6246550ffe8268b11e77da521e246dac07f8c
title: Using Anypoint Studio to Configure Zuora Connector 6.0
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/zuora-connector/latest/zuora-connector-studio.md
canonical_url: https://docs.mulesoft.com/zuora-connector/latest/zuora-connector-studio
source_site: docs.mulesoft.com
content_type: documentation
content_hash: becdfc57ae967eb0e5b8b673b7f7c3bc18520bcd1e6fb343e762d114eeb7a6ef
description: MuleSoft Documentation Site
products:
  - Zuora Connector
release: "6.0"
latest: true
---
---
product: Zuora Connector
version: 6.0
is-latest-version: true
---

# Using Anypoint Studio to Configure Zuora Connector 6.0

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Anypoint Studio (Studio) editors help you design and update your Mule applications, properties, and
configuration files.

To add and configure a connector in Studio:

1.  [Create a Mule project](#create-mule-project).

2.  [Add the connector to your Mule project](#add-connector-to-project).

3.  [Configure an input source for the connector’s flow](#configure-input-source).

4.  [Add a connector operation to the flow](#add-connector-operation).

5.  [Configure a global element for the connector](#configure-global-element).

When you run the connector, you can view the app log to check for problems, as described in
[View the App Log](#view-app-log).

If you are new to configuring connectors in Studio, see
[Using Anypoint Studio to Configure a Connector](https://docs.mulesoft.com/connectors/introduction/intro-config-use-studio).
If, after reading this topic, you need additional information about the connector fields, see the
[Zuora Connector Reference](https://docs.mulesoft.com/zuora-connector/latest/zuora-connector-reference).

## Create a Mule Project

In Studio, create a new Mule project in which to add and configure the connector:

1.  In Studio, select **File > New > Mule Project**.

2.  Enter a name for your Mule project and click **Finish**.

## Add the Connector to Your Mule Project

Add Zuora Connector to your Mule project to automatically populate the XML code with the connector’s
namespace and schema location and add the required dependencies to the project’s `pom.xml` file:

1.  In the **Mule Palette** view, click **(X) Search in Exchange**.

2.  In **Add Modules to Project**, type `zuora` in the search field.

3.  Click **Zuora** in **Available modules**.

4.  Click **Add**.

5.  Click **Finish**.

Adding a connector to a Mule project in Studio does not make that connector available to other
projects in your Studio workspace.

## Configure a Source

A source operation initiates a flow when a specified condition is met. You can configure one of
these input sources to use with Zuora Connector:

- **HTTP > Listener**, which initiates a flow each time it receives a request on the configured host
  and port

- `Scheduler`, which initiates a flow when a time-based condition is met

For example, to configure an HTTP listener, follow these steps:

1.  In the **Mule Palette** view, select **HTTP > Listener**.

2.  Drag **Listener** to the Studio canvas.

3.  On the **Listener** configuration screen, optionally change the value of the **Display Name**
    field.

4.  Specify a value for the **Path** field.

5.  Click the plus sign (+) next to the **Connector configuration** field to configure a global
    element that can be used by all instances of the HTTP listener in the app.

6.  On the **General** tab, specify the connection information for the connector.

7.  On the **TLS** tab, optionally specify the TLS information for the connector.

8.  On the **Advanced** tab, optionally specify reconnection information, including a reconnection
    strategy.

9.  Click **Test Connection** to confirm that Mule can connect with the specified server.

10. Click **OK**.

## Add a Connector Operation to the Flow

When you add a connector operation to your flow, you immediately define a specific operation for
that connector to perform.

To add an operation for Zuora Connector, follow these steps:

1.  In the **Mule Palette** view, select **Zuora** and then select the desired operation.

2.  Drag the operation onto the Studio canvas to the right of the input source.

## Configure a Global Element for the Connector

When you configure a connector, it’s best to configure a global element that all instances of that
connector in the app can use. Configuring a global element requires you to provide the
authentication credentials the connector uses to access the target Zuora system.

To configure the global element for Zuora Connector, follow these steps:

1.  Select the name of the connector in the Studio canvas.

2.  In the configuration screen for the operation, click the plus sign (+) next to the **Connector
    configuration** field to access the global element configuration fields.

3.  On the **General** tab, enter the following required values to configure authentication for:

    - [**Basic Auth Connection Type**](#basic-auth)

    - [**OAuth2 Connection Provider**](#oauth-authentication)

      You can reference a configuration file that contains ANT-style property placeholders
      (recommended), or you can enter your authorization credentials in the global configuration
      properties. For information about the benefits of using property placeholders and how to
      configure them, see
      [Anypoint Connector Configuration](https://docs.mulesoft.com/connectors/introduction/intro-connector-configuration-overview).

4.  On the **Advanced** tab, optionally specify reconnection information, including a reconnection
    strategy.

5.  Click **Test Connection** to confirm that Mule can connect with the specified server.

6.  Click **OK**.

### Basic Authentication

Enter the following information on the **General** tab of the **Global Element Properties** screen
to configure Basic authentication:

- **Username**  
  Zuora username

- **Password**  
  Zuora password

- **Base Uri**  
  Base path of the Zuora REST API for your instance, for example:
  `[https://apisandbox-api.zuora.com:443/](https://apisandbox-api.zuora.com:443/)`.

The following screenshot shows an example of configuring Basic authentication:

![Global element properties window for Basic authentication](/mulesoft/current/en-us/zuora-connector/latest/_images/zuora-5-basic-auth-studio.png)

### OAuth 2.0

Use OAuth 2.0 to delegate user authentication to the service hosting the user account. For more
information, refer to
[Configuring OAuth 2.0 for Connectors](https://docs.mulesoft.com/connectors/introduction/intro-config-oauth2),
[Configuring OAuth 2.0 for Connectors on CloudHub](https://docs.mulesoft.com/connectors/introduction/intro-config-oauth2-cloudhub),
or [OAuth Support in the SDK](https://docs.mulesoft.com/mule-sdk/latest/oauth).

Enter the following information on the **General** tab of the **Global Element Properties** screen
to configure OAuth 2.0 authentication:

- **Client id**  
  ID of the client

- **Client secret**  
  Client secret used to authenticate the client.

- **Token URL**  
  Service provider’s accessToken endpoint URL, for example:
  `https://rest.apisandbox.zuora.com/oauth/token`

- **Scopes**  
  A comma-separated list of supported OAuth scopes to request during the OAuth dance. If not
  provided, it defaults to the OAuth scopes in the annotation

## View the App Log

To check for problems, you can view the app log as follows:

- If you’re running the app from Anypoint Platform, the output is visible in the Anypoint Studio
  console window.

- If you’re running the app using Mule from the command line, the app log is visible in your OS
  console.

Unless the log file path is customized in the app’s log file (`log4j2.xml`), you can also view the
app log in the default location `MULE_HOME/logs/<app-name>.log`.

## Next Step

After configuring an app in Studio, see the [Zuora Examples](https://docs.mulesoft.com/zuora-connector/latest/zuora-connector-examples) section to
experiment with the Zuora connector.

## See Also

[Salesforce Help](https://help.salesforce.com)
