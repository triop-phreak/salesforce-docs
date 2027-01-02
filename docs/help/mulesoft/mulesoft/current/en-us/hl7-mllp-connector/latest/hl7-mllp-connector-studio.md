---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: ee22b586bc0b267cc467fef51aedf6eb8449ca59b31b658c51575740117799b2
title: Using Anypoint Studio to Configure HL7 MLLP Connector
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/hl7-mllp-connector/latest/hl7-mllp-connector-studio.md
canonical_url: https://docs.mulesoft.com/hl7-mllp-connector/latest/hl7-mllp-connector-studio
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 5e33326cc1617a1953c7fd18dba6924ae1afdecd3b003e87bcbaedc899ae400e
description: MuleSoft Documentation Site
products:
  - HL7 MLLP Connector
release: "3.0"
latest: true
---
---
product: HL7 MLLP Connector
version: 3.0
is-latest-version: true
---

# Using Anypoint Studio to Configure HL7 MLLP Connector

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Anypoint Studio (Studio) editors help you design and update your Mule applications, properties, and
configuration files.

To add and configure a connector in Studio:

1.  [Create a Mule project](#create-mule-project).

2.  [Add the connector to your Mule project](#add-connector-to-project).

3.  [Configure a source for the connector’s flow](#configure-source).

4.  [Add a connector operation to the flow](#add-connector-operation).

5.  [Configure a global element for the connector](#configure-global-element).

When you run the connector, you can view the app log to check for problems in real time, as
described in [View the App Log](#view-app-log).

If you’re new to configuring connectors in Studio, see
[Using Anypoint Studio to Configure a Connector](https://docs.mulesoft.com/connectors/introduction/intro-config-use-studio).
If, after reading this topic, you need additional information about the connector fields, see the
[HL7 MLLP Reference](https://docs.mulesoft.com/hl7-mllp-connector/latest/hl7-mllp-connector-reference).

## Create a Mule Project

In Studio, create a Mule project in which to add and configure the connector:

1.  In Studio, select **File > New > Mule Project**.

2.  Enter a name for your Mule project and click **Finish**.

## Add the Connector to Your Mule Project

Add HL7 EDI Connector to your Mule project to automatically populate the XML code with the
connector’s namespace and schema location and add the required dependencies to the project’s
`pom.xml` file:

1.  In the **Mule Palette** view, click **(X) Search in Exchange**.

2.  In the **Add Dependencies to Project** window, enter `HL7 MLLP` in the search field.

3.  Click **HL7 MLLP** in **Available modules**.

4.  Click **Add**.

5.  Click **Finish**.

Adding a connector to a Mule project in Studio doesn’t make that connector available to other
projects in your Studio workspace.

## Configure a Source

A source initiates a flow when a specified condition is met. Configure HTTP Listener as the source
for the connector to initiate a flow each time the listener receives a request on the configured
host and port.

To configure an HTTP Listener source:

1.  In the **Mule Palette** view, select **HTTP > Listener**.

2.  Drag **Listener** to the Studio canvas.

3.  On the **Listener** configuration page, optionally change the value of the **Display Name**
    field.

4.  Specify a value for the **Path** field.

5.  Click the plus sign (**+**) next to the **Connector configuration** field to configure a global
    element that all instances of the HTTP Listener source in the app can use.

6.  On the **General** tab, specify connection information for the connector.

7.  On the **TLS** tab, optionally specify the TLS information for the connector.

8.  On the **Advanced** tab, optionally specify reconnection information, including a reconnection
    strategy.

9.  Click **Test Connection** to confirm that Mule can connect with the specified server.

10. Click **OK**.

## Add a Connector Operation to the Flow

When you add a connector operation to your flow, you specify an action for that connector to
perform.

To add an operation for the connector:

1.  In the **Mule Palette** view, select **HL7 MLLP** and then select the desired operation.

2.  Drag the operation onto the Studio canvas to the right of the input source.

## Configure a Global Element for the Connector

When you configure a connector, configure a global element that all instances of that connector in
the app can use. Configuring a global element requires you to provide the authentication credentials
that the connector requires to access the target HL7 MLLP system.

To configure the global element for the connector:

1.  Select the operation in the Studio canvas.

2.  In the configuration page for the operation, click the plus sign (**+**) next to the **Connector
    configuration** field to access the global element configuration fields.

    You can reference a configuration file that contains ANT-style property placeholders
    (recommended), or you can enter your authorization credentials in the global configuration
    properties.

3.  On the **Advanced** tab, optionally specify reconnection information, including a reconnection
    strategy.

4.  Click **Test Connection** to confirm that Mule can connect with the specified server.

5.  Click **OK**.

You can also create a TLS configuration and set the timeout and buffer configurations.

For the Send operation, the procedure is identical, except that the Local Address Settings tab can
use a different host, port, and delimiter. The delimiter is the character that separates messages.

You can also set the send or receive buffer size.

> [!NOTE] If your app is running at `mllp-rnnf.us-e1.cloudhub.io`, you can send HL7 messages over
> MLLP to your Mule app to `mule-worker-mllp-rnnf.us-e1.cloudhub.io`.

## View the App Log

To check for problems, view the app log:

- If you’re running the app from Anypoint Platform, the output is visible in the Anypoint Studio
  console window.

- If you run the app by using Mule from the command line, the app log is visible in your operating
  system console.

Unless you customize the log file path in the app’s log file (`log4j2.xml`), you can also view the
app log in the default location `MULE_HOME/logs/<app-name>.log`.

## Next Step

Try the [examples](https://docs.mulesoft.com/hl7-mllp-connector/latest/hl7-mllp-connector-examples).

## See Also

- [HL7 MLLP Connector Reference](https://docs.mulesoft.com/hl7-mllp-connector/latest/hl7-mllp-connector-reference)

- [Salesforce Help](https://help.salesforce.com)
