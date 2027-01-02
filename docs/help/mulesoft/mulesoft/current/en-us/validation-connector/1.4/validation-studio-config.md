---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 7f5cbb3f710d6fea7cdad22b7c078e8edc4c314102a2fa4b2604d9b087cefc92
title: Using Anypoint Studio to Configure Validation Module 1.4
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/validation-connector/1.4/validation-studio-config.md
canonical_url: https://docs.mulesoft.com/validation-connector/1.4/validation-studio-config
source_site: docs.mulesoft.com
content_type: documentation
content_hash: bb5db86a4967f40a5b0e7e915119105e8ce0ee8f93d73d7a2b9834fab0744484
description: MuleSoft Documentation Site
products:
  - Validation Module
release: "1.4"
latest: false
---
---
product: Validation Module
version: 1.4
---

# Using Anypoint Studio to Configure Validation Module 1.4

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Anypoint Studio (Studio) editors help you design and update your Mule applications, properties, and
configuration files.

To add and configure a connector in Studio:

1.  [Create a Mule project](#create-mule-project).

2.  [Add the connector to your Mule project](#add-connector-to-project).

3.  [Configure a source for the connector’s flow](#configure-input-source).

4.  [Add a connector operation to the flow](#add-connector-operation).

5.  [Configure a global element for the connector](#configure-global-element).

When you run the connector, you can view the app log to check for problems, as described in
[View the App Log](#view-app-log).

If you are new to configuring connectors in Studio, see
[Using Anypoint Studio to Configure a Connector](https://docs.mulesoft.com/connectors/introduction/intro-config-use-studio).
If, after reading this topic, you need additional information about the connector fields, see the
[Validation Module Reference](https://docs.mulesoft.com/validation-connector/1.4/validation-documentation).

## Create a Mule Project

In Studio, create a new Mule project in which to add and configure the connector:

1.  In Studio, select **File > New > Mule Project**.

2.  Enter a name for your Mule project and click **Finish**.

## Add the Connector to Your Mule Project

Add Validation module to your Mule project to automatically populate the XML code with the
connector’s namespace and schema location and to add the required dependencies to the project’s
`pom.xml` file:

1.  In the **Mule Palette** view, click **(X) Search in Exchange**.

2.  In the **Add Dependencies to Project** window, type `validation` in the search field.

3.  Click **Validation Module** in **Available modules**.

4.  Click **Add**.

5.  Click **Finish**.

Adding a connector to a Mule project in Studio does not make that connector available to other
projects in your Studio workspace.

## Configure a Source

A source initiates a flow when a specified condition is met. You can configure one of these input
sources to use with Validation Module:

- **HTTP > Listener**  
  Initiates a flow each time it receives a request on the configured host and port

- **Scheduler**  
  Initiates a flow when a time-based condition is met

For example, to configure an HTTP listener, follow these steps:

1.  In the **Mule Palette** view, select **HTTP > Listener**.

2.  Drag **Listener** to the Studio canvas.

3.  On the **Listener** configuration screen, optionally change the value of the **Display Name**
    field.

4.  Specify a value for the **Path** field.

5.  Click the plus sign (**+**) next to the **Connector configuration** field to configure a global
    element that can be used by all instances of **HTTP Listener** in the app.

6.  On the **General** tab, specify the connection information for the connector.

7.  On the **TLS** tab, optionally specify the TLS information for the connector.

8.  On the **Advanced** tab, optionally specify reconnection information, including a reconnection
    strategy.

9.  Click **Test Connection** to confirm that Mule can connect with the specified server.

10. Click **OK**.

## Add a Connector Operation to the Flow

When you add a connector operation to your flow, you immediately define a specific operation for
that connector to perform.

To add an operation for Validation module, follow these steps:

1.  In the **Mule Palette** view, select **Validation** and then select the desired operation.

2.  Drag the operation onto the Studio canvas and to the right of the source.

![Validation module Operations Operations](/mulesoft/current/en-us/validation-connector/1.4/_images/validation-module-operations.png)

Figure 1. Validation module Operations

## Configure a Global Element for the Connector

When you configure a connector, it’s best to configure a global element that all instances of that
connector in the app can use. Configuring a global element requires you to provide the
authentication credentials that the connector requires to configure I18n for the standard error
messages.

To configure the global element for Validation module, follow these steps:

1.  Select the name of the module in the Studio canvas.

2.  Select the operation in the Studio canvas.

3.  In the configuration screen for the operation, click the plus sign (**+**) next to the **Module
    configuration** field to access the global element configuration fields.

4.  On the **General** tab, for **I18n**, select one of the following options:

    - **None**

    - **Expression**

    - **Edit inline**

    - **Global reference**

      If you select **Edit Inline**, set the following parameters:

    - **Bundle path**  
      The path to a bundle file containing the messages. If null, then Anypoint Platform chooses a
      default one.

    - **Locale**  
      If null, Anypoint Platform chooses the system default.

5.  On the **Advanced** tab, optionally specify expiration policy configuration.

6.  Click **OK**.

![Validation Module Global Element Configuration](/mulesoft/current/en-us/validation-connector/1.4/_images/validation-global-configurations.png)

Figure 2. Validation Module Global Element Configuration

## View the App Log

To check for problems, you can view the app log as follows:

- If you’re running the app from Anypoint Platform, the output is visible in the Anypoint Studio
  console window.

- If you’re running the app using Mule from the command line, the app log is visible in your OS
  console.

Unless the log file path is customized in the app’s log file (`log4j2.xml`), you can also view the
app log in the default location `MULE_HOME/logs/<app-name>.log`.

## See Also

- [Introduction to Anypoint Connectors](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)

- [Using Anypoint Studio to Configure a Connector](https://docs.mulesoft.com/connectors/introduction/intro-config-use-studio)

- [Validation Module Reference](https://docs.mulesoft.com/validation-connector/1.4/validation-documentation)

- [Salesforce Help](https://help.salesforce.com)
