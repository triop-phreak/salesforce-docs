---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 0705abf5073afb9cc7ed3c7ab5714af30fedda9311a9512c01ded1947aac1da8
title: Using Anypoint Studio to Configure AS2 Connector 8.0
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/as2-connector/latest/as2-connector-studio.md
canonical_url: https://docs.mulesoft.com/as2-connector/latest/as2-connector-studio
source_site: docs.mulesoft.com
content_type: documentation
content_hash: e3fd71a8c1a25e52f85aad4676f1ffb3428f0173c02e200bb01bb21e41213531
description: MuleSoft Documentation Site
products:
  - AS2 Connector
release: "8.0"
latest: true
---
---
product: AS2 Connector
version: 8.0
is-latest-version: true
---

# Using Anypoint Studio to Configure AS2 Connector 8.0

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Anypoint Studio (Studio) editors help you design and update your Mule applications, properties, and
configuration files.

To add and configure a connector in Studio:

1.  [Create a Mule project](#create-mule-project).

2.  [Add the connector to your Mule project](#add-connector-to-project).

3.  [Configure an input source for the connector’s flow](#configure-input-source).

4.  [Add a connector operation to the flow](#add-connector-operation).

5.  [Configure a global element for the connector](#configure-global-element).

6.  [Configure a global element for external libraries](#configure-external-libraries).

When you run the connector, view the app log to check for problems, as described in
[View the App Log](#view-app-log).

If you’re new to configuring connectors in Studio, see
[Using Anypoint Studio to Configure a Connector](https://docs.mulesoft.com/connectors/introduction/intro-config-use-studio).
If, after reading this topic, you need additional information about the connector fields, see the
[AS2 Connector Reference](https://docs.mulesoft.com/as2-connector/latest/as2-connector-reference).

## Create a Mule Project

In Studio, create a new Mule project in which to add and configure the connector:

1.  In Studio, select **File > New > Mule Project**.

2.  Enter a name for your Mule project and then select **Finish**.

## Add the Connector to Your Mule Project

Add AS2 Connector to your Mule project to automatically populate the XML code with the connector’s
namespace and schema location. Adding the connector also adds the required dependencies to the
project’s `pom.xml` file:

1.  In the **Mule Palette** view, select **(X) Search in Exchange**.

2.  In **Add Modules to Project**, enter `as2` in the search field.

3.  Select **AS2** in **Available modules**.

4.  Select **Add**.

5.  Select **Finish**.

Adding a connector to a Mule project in Studio doesn’t make that connector available to other
projects in your Studio workspace.

## Configure a Source

A source initiates a flow when a specified condition is met. You can configure one of these input
sources to use with AS2 Connector:

- **As 2 listener**  
  Listens for AS2 `send` requests

- **As 2 mdn listener**  
  Listens for AS2 MDNs

- **Non repudiation listener**  
  Listens for signed messages and MDNs that are configured for non-repudiation storage

- **HTTP Listener**  
  Initiates a flow each time it receives a request on the configured host and port

- **Scheduler**  
  Initiates a flow when a time-based condition is met

To configure an **HTTP Listener**:

1.  In the **Mule Palette** view, select **HTTP > Listener**.

2.  Drag **Listener** to the Studio canvas.

3.  On the **Listener** configuration page, optionally change the value of the **Display Name**
    field.

4.  Specify a value for the **Path** field.

5.  Select the plus sign (+) next to the **Connector configuration** field to configure a global
    element that all instances of the HTTP listener in the app can use.

6.  On the **General** tab, specify the connection information for the connector.

7.  On the **TLS** tab, optionally specify the TLS information for the connector.

8.  On the **Advanced** tab, optionally specify reconnection information, including a reconnection
    strategy.

9.  Select **Test Connection** to confirm that Mule can connect with the specified server.

10. Select **OK**.

## Add a Connector Operation to the Flow

When you add a connector operation to your flow, you immediately define a specific operation for
that connector to perform.

To add an operation for AS2 Connector:

1.  In the **Mule Palette** view, select **AS2 Connector**, and then select the desired operation.

2.  Drag the operation onto the Studio canvas to the right of the input source.

## Configure a Global Element for the Connector

When you configure a connector, it’s best to configure a global element that all instances of that
connector in the app can use. Configuring a global element requires you to provide the
authentication credentials that the connector uses to access the target AS2 system.

To configure the global element for AS2 Connector:

1.  Select the name of the connector in the Studio canvas.

2.  In the configuration page for the operation, select the plus sign (+) next to the **Connector
    configuration** field to access the global element configuration fields.

3.  On the **Authentication** tab, configure the authentication method for the outbound request.

    Reference a configuration file that contains ANT-style property placeholders (recommended), or
    enter your authorization credentials in the global configuration properties. For information
    about the benefits of using property placeholders and how to configure them, see
    [Anypoint Connector Configuration](https://docs.mulesoft.com/connectors/introduction/intro-connector-configuration-overview).

4.  On the **Advanced** tab, optionally specify reconnection information, including a reconnection
    strategy.

5.  Select **Test Connection** to confirm that Mule can connect with the specified server.

6.  Select **OK**.

## Configure a Global Element for External Libraries

Mule apps that use AS2 Connector must contain only one global element configuration to provide the
external libraries required for the selected security mode.

To configure the global element for AS2 Connector and add external libraries:

1.  In **Package Explorer** or Anypoint Studio canvas, open your Mule flow or configuration.

2.  Select **Global Elements**. Or select **Create global element**, and then select the plus icon
    next to Global Elements.

3.  Select **Create**, and then search for the `AS2` or `External Libs` option and select **AS2
    Connector External Libs - Non FIPS 140-3**.

4.  Name the configuration.

5.  Select **Configure > Add recommended libraries**.

6.  Select **OK** to include the libraries as dependencies and shared libraries in the Mule
    application `pom.xml` file.

7.  Verify that your project has the required dependencies for your security mode.

    Add the dependencies via Maven if they aren’t added automatically.

For configuration instructions for other security modes, see
[Configure External Libraries](https://docs.mulesoft.com/as2-connector/latest/as2-connector-upgrade-migrate#configure-external-libraries).

## View the App Log

To check for problems, view the app log in one of these ways:

- If you’re running the app from Anypoint Platform, the output appears in the Anypoint Studio
  console window.

- If you run the app by using Mule from the command line, the app log appears in your operating
  system console.

Unless the log file path is customized in the app’s log file (`log4j2.xml`), you can also view the
app log in the default location `MULE_HOME/logs/<app-name>.log`.

## Next Step

After you configure a global element and connection information, configure the other fields for the
connector.

## See Also

- [Introduction to Anypoint Connectors](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)

- [AS2 Reference](https://docs.mulesoft.com/as2-connector/latest/as2-connector-reference)

- [Salesforce Help](https://help.salesforce.com)
