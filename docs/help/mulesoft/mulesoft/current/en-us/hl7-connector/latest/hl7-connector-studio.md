---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 41c523d820e4f379f89997a8f031e88f084c681f09d09137c5c6dfa77ac1e454
title: Using Anypoint Studio to Configure HL7 EDI Connector
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/hl7-connector/latest/hl7-connector-studio.md
canonical_url: https://docs.mulesoft.com/hl7-connector/latest/hl7-connector-studio
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 32f03aa09dcfcde33e287110dabd550cdd2a0b04b29852545806c2c4295850af
description: MuleSoft Documentation Site
products:
  - HL7 EDI Connector
release: "5.0"
latest: true
---
---
product: HL7 EDI Connector
version: 5.0
is-latest-version: true
---

# Using Anypoint Studio to Configure HL7 EDI Connector

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Anypoint Studio (Studio) editors help you design and update your Mule applications, properties, and
configuration files.

To add and configure a connector in Studio:

1.  [Create a Mule project](#create-mule-project).

2.  [Add the connector to your Mule project](#add-connector-to-project).

3.  [Configure a source for the connector’s flow](#configure-source).

4.  [Add a connector operation to the flow](#add-connector-operation).

5.  [Configure a global element for the connector](#configure-global-element).

6.  [Configure the other connector fields](#configure-other-fields).

When you run the connector, you can view the app log to check for problems in real time, as
described in [View the App Log](#view-app-log).

If you are new to configuring connectors in Studio, see
[Using Anypoint Studio to Configure a Connector](https://docs.mulesoft.com/connectors/introduction/intro-config-use-studio).
If, after reading this topic, you need additional information about the connector fields, see the
[HL7 EDI Reference](https://docs.mulesoft.com/hl7-connector/latest/hl7-connector-reference).

## Create a Mule Project

In Studio, create a new Mule project in which to add and configure the connector:

1.  In Studio, select **File > New > Mule Project**.

2.  Enter a name for your Mule project and click **Finish**.

## Add the Connector to Your Mule Project

Add HL7 EDI Connector to your Mule project to automatically populate the XML code with the
connector’s namespace and schema location and add the required dependencies to the project’s
`pom.xml` file:

1.  In the **Mule Palette** view, click **(X) Search in Exchange**.

2.  In the **Add Dependencies to Project** window, type `HL7` in the search field.

3.  Click HL7 EDI in **Available modules**.

4.  Click **Add**.

5.  Click **Finish**.

Adding a connector to a Mule project in Studio does not make that connector available to other
projects in your Studio workspace.

## Configure a Source

A source initiates a flow when a specified condition is met. You can configure HTTP Listener as the
source for the HL7 EDI Connector to initiate a flow each time the listener receives a request on the
configured host and port.

To configure an HTTP Listener source, follow these steps:

1.  In the **Mule Palette** view, select **HTTP > Listener**.

2.  Drag **Listener** to the Studio canvas.

3.  On the **Listener** configuration screen, optionally change the value of the **Display Name**
    field.

4.  Specify a value for the **Path** field.

5.  Click the plus sign (**+**) next to the **Connector configuration** field to configure a global
    element that can be used by all instances of the HTTP Listener source in the app.

6.  On the **General** tab, specify connection information for the connector.

7.  On the **TLS** tab, optionally specify the TLS information for the connector.

8.  On the **Advanced** tab, optionally specify reconnection information, including a reconnection
    strategy.

9.  Click **Test Connection** to confirm that Mule can connect with the specified server.

10. Click **OK**.

## Add a Connector Operation to the Flow

When you add a connector operation to your flow, you are specifying an action for that connector to
perform.

To add an operation for HL7 EDI Connector, follow these steps:

1.  In the **Mule Palette** view, select **HL7** and then select the desired operation.

2.  Drag the operation onto the Studio canvas to the right of the input source.

## Configure a Global Element for the Connector

When you configure a connector, configure a global element that all instances of that connector in
the app can use. Configuring a global element requires you to provide the authentication credentials
that the connector requires to access the target HL7 EDI system.

To configure the global element for HL7 EDI Connector, follow these steps:

1.  Select the operation in the Studio canvas.

2.  In the configuration screen for the operation, click the plus sign (**+**) next to the
    **Connector configuration** field to access the global element configuration fields.

    You can reference a configuration file that contains ANT-style property placeholders
    (recommended), or you can enter your authorization credentials in the global configuration
    properties.

3.  On the **Advanced** tab, optionally specify reconnection information, including a reconnection
    strategy.

4.  Click **Test Connection** to confirm that Mule can connect with the specified server.

5.  Click **OK**.

## Configure Additional Connector Fields

After you configure a global element for HL7, configure the other required fields for the connector.
The required fields vary depending on which connector operation you use.

## View the App Log

To check for problems, you can view the app log as follows:

- If you’re running the app from Anypoint Platform, the output is visible in the Anypoint Studio
  console window.

- If you’re running the app using Mule from the command line, the app log is visible in your OS
  console.

Unless the log file path is customized in the app’s log file (`log4j2.xml`), you can also view the
app log in the default location `MULE_HOME/logs/<app-name>.log`.

## Next Step

See [Additional Configuration Information](https://docs.mulesoft.com/hl7-connector/latest/hl7-connector-config-topics) for more configuration
steps.

## See Also

- [HL7 EDI Connector Reference](https://docs.mulesoft.com/hl7-connector/latest/hl7-connector-reference)

- [Salesforce Help](https://help.salesforce.com)
