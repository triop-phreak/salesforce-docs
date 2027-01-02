---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 83068cbc5862e14e1b41b5ced3753da85d990bbf64dbc7d96c51a357bce877ef
title: Using Anypoint Studio to Configure AS2 Connector 7.0
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/as2-connector/7.0/as2-connector-studio.md
canonical_url: https://docs.mulesoft.com/as2-connector/7.0/as2-connector-studio
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 589e6ed3b00997e985aacbc0cd8bb428499416863627ad2c24767884ab368729
description: MuleSoft Documentation Site
products:
  - AS2 Connector
release: "7.0"
latest: false
---
---
product: AS2 Connector
version: 7.0
---

# Using Anypoint Studio to Configure AS2 Connector 7.0

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Anypoint Studio (Studio) editors help you design and update your Mule applications, properties, and
configuration files.

To add and configure a connector in Studio:

1.  [Create a Mule project](#create-mule-project).

2.  [Add the connector to your Mule project](#add-connector-to-project).

3.  [Configure an input source for the connector’s flow](#configure-input-source).

4.  [Add a connector operation to the flow](#add-connector-operation).

5.  [Configure a global element for the connector](#configure-global-element).

6.  [Configure a Global Element for External Libraries](#configure-external-libraries).

When you run the connector, you can view the app log to check for problems, as described in
[View the App Log](#view-app-log).

If you are new to configuring connectors in Studio, see
[Using Anypoint Studio to Configure a Connector](https://docs.mulesoft.com/connectors/introduction/intro-config-use-studio).
If, after reading this topic, you need additional information about the connector fields, see the
[AS2 Connector Reference](https://docs.mulesoft.com/as2-connector/7.0/as2-connector-reference).

## Create a Mule Project

In Studio, create a new Mule project in which to add and configure the connector:

1.  In Studio, select **File > New > Mule Project**.

2.  Enter a name for your Mule project and click **Finish**.

## Add the Connector to Your Mule Project

Add AS2 Connector to your Mule project to automatically populate the XML code with the connector’s
namespace and schema location and add the required dependencies to the project’s `pom.xml` file:

1.  In the **Mule Palette** view, click **(X) Search in Exchange**.

2.  In **Add Modules to Project**, type `as2` in the search field.

3.  Click **AS2** in **Available modules**.

4.  Click **Add**.

5.  Click **Finish**.

Adding a connector to a Mule project in Studio does not make that connector available to other
projects in your Studio workspace.

## Configure a Source

A source initiates a flow when a specified condition is met. You can configure one of these input
sources to use with AS2 Connector:

- **As 2 listener**  
  Listens for AS2 `send` requests

- **As 2 mdn listener**  
  MDN listener that listens for AS2 listener requests

- **Non repudiation listener**  
  Listens for signed messages and MDNs that are configured for non-repudiation storage

- **HTTP Listener**  
  Initiates a flow each time it receives a request on the configured host and port

- **Scheduler**  
  Initiates a flow when a time-based condition is met

For example, to configure an **HTTP Listener**, follow these steps:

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

To add an operation for AS2 Connector, follow these steps:

1.  In the **Mule Palette** view, select **AS2 Connector** and then select the desired operation.

2.  Drag the operation onto the Studio canvas to the right of the input source.

## Configure a Global Element for the Connector

When you configure a connector, it’s best to configure a global element that all instances of that
connector in the app can use. Configuring a global element requires you to provide the
authentication credentials the connector uses to access the target AS2 system.

To configure the global element for AS2 Connector, follow these steps:

1.  Select the name of the connector in the Studio canvas.

2.  In the configuration screen for the operation, click the plus sign (+) next to the **Connector
    configuration** field to access the global element configuration fields.

3.  On the **Authentication** tab, configure the authentication method for the outbound request.

    You can reference a configuration file that contains ANT-style property placeholders
    (recommended), or you can enter your authorization credentials in the global configuration
    properties. For information about the benefits of using property placeholders and how to
    configure them, see
    [Anypoint Connector Configuration](https://docs.mulesoft.com/connectors/introduction/intro-connector-configuration-overview).

4.  On the **Advanced** tab, optionally specify reconnection information, including a reconnection
    strategy.

5.  Click **Test Connection** to confirm that Mule can connect with the specified server.

6.  Click **OK**.

## Configure a Global Element for External Libraries

Mule applications using AS2 Connector must contain only one global element configuration to provide
the external libraries required for the selected security mode.

To configure the global element for AS2 Connector and add external libraries, follow these steps:

1.  In **Package Explorer** or Anypoint Studio canvas, open your Mule flow or configuration.

2.  Click **Global Elements**. Or click **Create global element**, and then click the plus icon next
    to Global Elements.

3.  Click **Create**, and then search for the `AS2` or `External Libs` option and select **AS2
    Connector External Libs - Non FIPS 140-3**.

4.  Name the configuration.

5.  Click **Configure** > **Add recommended libraries**.

6.  Click **OK** to include the libraries as dependencies and shared libraries in the Mule
    application `pom.xml` file.

7.  Verify that your project has the required dependencies for your security mode.

    Add the dependencies via Maven if they aren’t added automatically.

For configuration instructions for other security modes, see
[Configure External Libraries](https://docs.mulesoft.com/as2-connector/latest/as2-connector-upgrade-migrate#configure-external-libraries).

## View the App Log

To check for problems, you can view the app log as follows:

- If you’re running the app from Anypoint Platform, the output is visible in the Anypoint Studio
  console window.

- If you’re running the app using Mule from the command line, the app log is visible in your OS
  console.

Unless the log file path is customized in the app’s log file (`log4j2.xml`), you can also view the
app log in the default location `MULE_HOME/logs/<app-name>.log`.

## Next Step

After you configure a global element and connection information, configure the other fields for the
connector.

## See Also

- [Introduction to Anypoint Connectors](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)

- [AS2 Reference](https://docs.mulesoft.com/as2-connector/7.0/as2-connector-reference)

- [Salesforce Help](https://help.salesforce.com)
