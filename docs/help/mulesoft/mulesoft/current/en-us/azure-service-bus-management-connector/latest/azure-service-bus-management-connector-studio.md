---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 9dae2c934eeb2ec757ae96a8274de963c545af0816f979607fca5d877b84a2f5
title: Using Anypoint Studio to Configure Azure Service Bus Management 1.0
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/azure-service-bus-management-connector/latest/azure-service-bus-management-connector-studio.md
canonical_url: https://docs.mulesoft.com/azure-service-bus-management-connector/latest/azure-service-bus-management-connector-studio
source_site: docs.mulesoft.com
content_type: documentation
content_hash: ead6a6509a7f339f0295c61e1eadbb067a3940ee6c786186e2e0208001c5bb93
description: MuleSoft Documentation Site
products:
  - Azure Service Bus Management Connector
release: "1.0"
latest: true
---
---
product: Azure Service Bus Management Connector
version: 1.0
is-latest-version: true
---

# Using Anypoint Studio to Configure Azure Service Bus Management 1.0

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Anypoint Studio (Studio) editors help you design and update your Mule applications, properties, and
configuration files.

To add and configure a connector in Studio:

1.  [Create a Mule project](#create-mule-project).

2.  [Add the connector to your Mule project](#add-connector-to-project).

3.  [Configure an input source for the connector’s flow](#configure-input-source).

4.  [Add a connector operation to the flow](#add-connector-operation).

5.  [Configure a global element for the connector](#configure-global-element).

6.  [Configure the other connector fields](#configure-other-fields).

When you run the connector, you can view the app log, as described in
[View the App Log](#view-app-log).

If you are new to configuring connectors in Studio, see
[Using Anypoint Studio to Configure a Connector](https://docs.mulesoft.com/connectors/introduction/intro-config-use-studio).
If, after reading this topic, you need additional information about the connector fields, see the
[Azure Service Bus Management Reference](https://docs.mulesoft.com/azure-service-bus-management-connector/latest/azure-service-bus-management-connector-reference).

## Create a Mule Project

In Studio, create a new Mule project in which to add and configure the connector:

1.  In Studio, select **File > New > Mule Project**.

2.  Enter a name for your Mule project and click **Finish**.

## Add the Connector to Your Mule Project

Add Anypoint Connector for Azure Service Bus Management (Azure Service Bus Management Connector) to
your Mule project to automatically populate the XML code with the connector’s namespace and schema
location and add the required dependencies to the project’s `pom.xml` file:

1.  In the **Mule Palette** view, click **(X) Search in Exchange**.

2.  In **Add Modules to Project**, type `azure` in the search field.

3.  Click **Azure Service Bus Management** in **Available modules**.

4.  Click **Add**.

5.  Click **Finish**.

Adding a connector to a Mule project in Studio does not make that connector available to other
projects in your Studio workspace.

## Configure an Input Source

An input source initiates a flow when a specified condition is met. You can configure one of these
input sources to use with Azure Service Bus Management Connector:

- `HTTP Listener`, which initiates a flow each time it receives a request on the configured host and
  port

- `Scheduler`, which initiates a flow when a time-based condition is met

For example, to configure `HTTP Listener`, follow these steps:

1.  In the **Mule Palette** view, select **HTTP** > **Listener**.

2.  Drag **Listener** to the Studio canvas.

3.  On the **Listener** configuration screen, optionally change the value of the **Display Name**
    field.

4.  Specify a value for the **Path** field.

5.  Click the plus sign (+) next to the **Connector configuration** field to configure a global
    element that can be used by all instances of `HTTP Listener` in the app.

6.  On the **General** tab, specify connection information.

7.  On the **TLS** tab, optionally specify TLS information.

8.  On the **Advanced** tab, optionally specify reconnection information, including a reconnection
    strategy.

9.  Click **Test Connection** to confirm that Mule can connect with the specific server.

10. Click **OK**.

## Add a Connector Operation to the Flow

When you add a connector operation to your flow, you immediately define a specific operation for
that connector to perform.

To add an operation for Azure Service Bus Management Connector, follow these steps:

1.  In the **Mule Palette** view, select **Azure Service Bus Management** and then select the
    desired operation.

2.  Drag the operation onto the Studio canvas to the right of the input source.

## Configure a Global Element for the Connector

When you configure a connector, it’s best to configure a global element that all instances of that
connector in the app can use. Configuring a global element requires you to provide the
authentication credentials the connector uses to access the target Azure Service Bus instance. Azure
Service Bus Management Connector supports shared access signature (SAS) authentication.

To configure the global element for Azure Service Bus Management Connector, follow these steps:

1.  Select the name of the connector in the Studio canvas.

2.  In the configuration screen for the operation, click the plus sign (+) next to the **Connector
    configuration** field to access the global element configuration fields.

3.  On the **General** tab, configure shared access signature (SAS) authentication by entering
    values for these fields:

    <table><colgroup><col> <col></colgroup><thead><tr><th>Field</th><th>User Action</th></tr></thead><tbody><tr><td><p><strong>Service Namespace</strong></p></td><td><div><div><p>Namespace for the Azure Service Bus Service within your subscription</p></div></div></td></tr><tr><td><p><strong>Shared Access Key Name</strong></p></td><td><div><div><p>Name of your SAS token</p></div></div></td></tr><tr><td><p><strong>Shared Access Key</strong></p></td><td><div><div><p>SAS token</p></div></div></td></tr></tbody></table>

    The following screenshot shows an example of configuring shared access signature (SAS)
    authentication. This screenshot uses property placeholders for field values. For information
    about using property placeholders, see
    [Anypoint Connector Configuration](https://docs.mulesoft.com/connectors/introduction/intro-connector-configuration-overview).

    ![SAS authentication config fields on the General tab](/mulesoft/current/en-us/azure-service-bus-management-connector/latest/_images/azure-sb-mgmt-authentication.png)

    Figure 1. SAS authentication fields

4.  On the **Advanced** tab, optionally specify reconnection information, including a reconnection
    strategy.

5.  Click **Test Connection** to confirm that Mule can connect with the specified server.

6.  Click **OK**.

## Configure the Other Connector Fields

After you configure a global element for Azure Service Bus Management Connector, configure the other
required fields for the connector operation.

For example, to create or update a queue or topic, use the `Create or Update Entity` operation and
complete these fields:

<table><colgroup><col> <col></colgroup><thead><tr><th>Field</th><th>Description</th></tr></thead><tbody><tr><td><p><strong>Entity (Queue or Topic)</strong></p></td><td><div><div><p>Enter the name of the entity to create or update.</p></div></div></td></tr><tr><td><p><strong>If Match</strong></p></td><td><div><div><p>To update an existing entity, set this header to <code>*</code>. Otherwise, leave this field blank.</p></div></div></td></tr><tr><td><p><strong>Content</strong></p></td><td><div><div><p>Enter the queue description or topic.</p></div></div></td></tr></tbody></table>

## View the App Log

You can view the app log as follows:

- If you’re running the app from Anypoint Platform, the output is visible in the Anypoint Studio
  console window.

- If you’re running the app using Mule from the command line, the app log is visible in your OS
  console. Unless the log file path was customized in the app’s log file (`log4j2.xml`), you can
  also view the app log in this default location: `MULE_HOME/logs/<app-name>.log` For more
  information about the app log, see
  [Configuring Logging](https://docs.mulesoft.com/mule-runtime/latest/logging-in-mule).

## Next Step

See [Additional Configuration Information](https://docs.mulesoft.com/azure-service-bus-management-connector/latest/azure-service-bus-management-connector-config-topics) for
more configuration information.

## See Also

- [Introduction to Anypoint Connectors](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)

- [Using Anypoint Studio to Configure a Connector](https://docs.mulesoft.com/connectors/introduction/intro-config-use-studio)

- [Azure Service Bus Management Reference](https://docs.mulesoft.com/azure-service-bus-management-connector/latest/azure-service-bus-management-connector-reference)

- [Salesforce Help](https://help.salesforce.com)
