---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 60eb0e853034d422a1696cb90cec9acc5ade904402b28d6f53b38510d229743a
title: Using Anypoint Studio to Configure WSS Module
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/wss-module/latest/wss-studio.md
canonical_url: https://docs.mulesoft.com/wss-module/latest/wss-studio
source_site: docs.mulesoft.com
content_type: documentation
content_hash: d4d17d4571f338b613699fd497424a59e2721f654431de6eeceac065c77efc72
description: MuleSoft Documentation Site
products:
  - WSS Module
release: "2.3"
latest: true
---
---
product: WSS Module
version: 2.3
is-latest-version: true
---

# Using Anypoint Studio to Configure WSS Module

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Anypoint Studio (Studio) editors help you design and update your Mule applications, properties, and
configuration files.

To add and configure a connector in Studio:

1.  [Create a Mule project](#create-mule-project).

2.  [Add the connector to your Mule project](#add-connector-to-project).

3.  [Configure an input source for the connector’s flow](#configure-input-source).

4.  [Add a connector operation to the flow](#add-connector-operation).

5.  [Configure a global element for the connector](#configure-global-element).

After you configure and run the connector, you can view the app log, as described in
[View the App Log](#view-app-log).

If you are new to configuring connectors in Studio, see
[Using Anypoint Studio to Configure a Connector](https://docs.mulesoft.com/connectors/introduction/intro-config-use-studio).
If you need additional information about the connector fields after reading the Studio topic, see
[WSS Module Reference](https://docs.mulesoft.com/wss-module/latest/wss-reference).

## Create a Mule Project

In Studio, create a new Mule project in which to add and configure the connector:

1.  In Studio, select **File > New > Mule Project**.

2.  Enter a name for your Mule project and click **Finish**.

## Add the Connector to Your Mule Project

Add WSS Module to your Mule project to automatically populate the XML code with the connector’s
namespace and schema location and add the required dependencies to the project’s `pom.xml` file:

1.  In the **Mule Palette** view, click **(X) Search in Exchange**.

2.  In **Add Modules to Project**, type `WSS Module` in the search field.

3.  Click the connector name in **Available modules**.

4.  Click **Add**.

5.  Click **Finish**.

Adding a connector to a Mule project in Studio does not make that connector available to other
projects in your Studio workspace.

## Configure an Input Source

An input source initiates a flow when a specified condition is met. You can configure one of these
input sources to use with WSS Module:

<\* connector-specific input source> \* `HTTP Listener`, which initiates a flow each time it
receives a request on the configured host and port \* `Scheduler`, which initiates a flow when a
time-based condition is met

For example, to configure an HTTP listener, follow these steps:

1.  In the **Mule Palette** view, select **HTTP > Listener**.

2.  Drag **Listener** to the Studio canvas.

3.  On the **Listener** configuration screen, optionally change the value of the **Display Name**
    field.

4.  Specify a value for the **Path** field.

5.  Click the plus sign (+) next to the **Connector configuration** field to configure a global
    element that can be used by all instances of `HTTP Listener` in the app.

6.  On the **General** tab, specify connection information for the connector.

7.  On the **TLS** tab, optionally specify the TLS information for the connector.

8.  On the **Advanced** tab, optionally specify reconnection information, including a reconnection
    strategy.

9.  Click **Test Connection** to confirm that Mule can connect with the specified server.

10. Click **OK**.

## Add a Connector Operation to the Flow

When you add a connector operation to your flow, you immediately define a specific operation for
that connector to perform.

To add an operation for WSS Module, follow these steps:

1.  In the **Mule Palette** view, select **WSS Module** and then select the desired operation.

2.  Drag the operation onto the Studio canvas to the right of the input source.

## Configure a Global Element for the Connector

When you configure a connector, it’s best to configure a global element that all instances of that
connector in the app can use. Configuring a global element requires you to provide the
authentication credentials the connector uses to access the target WSS Module system. WSS Module
supports <mention the types of authorization the connector supports>.

To configure the global element for WSS Module, follow these steps:

1.  Select the name of the connector in the Studio canvas.

2.  In the configuration screen for the operation, click the plus sign (+) next to the **Connector
    configuration** field to access the global element configuration fields.

## View the App Log

You can view the app log (`log4j2.xml`) as follows:

- If you’re running the app from Anypoint Platform, the app log output is visible in the Anypoint
  Studio console window.

- If you’re running the app using Mule from the command line, the app log output is visible in your
  OS console.

App log output is available at the location specified by the log path, which defaults to
`MULE_HOME/logs/<app-name>.log`. You can configure the location of the log path in the app log file
`log4j2.xml`.

## See Also

- [WSS Module Reference](https://docs.mulesoft.com/wss-module/latest/wss-reference)

- [Salesforce Help](https://help.salesforce.com)
