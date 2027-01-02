---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 879743600ca777fa5063d2d20a4593e81f8079b72dea451012b68b142d3e45ba
title: Using Anypoint Studio to Configure NetSuite Connector 13.0
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/netsuite-connector/latest/netsuite-studio-configure.md
canonical_url: https://docs.mulesoft.com/netsuite-connector/latest/netsuite-studio-configure
source_site: docs.mulesoft.com
content_type: documentation
content_hash: ffba426e505c1cfd3e5ed603c8473053458cb98a364cb68e9da3be9df827b07f
description: MuleSoft Documentation Site
products:
  - NetSuite Connector
release: "13.0"
latest: true
---
---
product: NetSuite Connector
version: 13.0
is-latest-version: true
---

# Using Anypoint Studio to Configure NetSuite Connector 13.0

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
[NetSuite Reference](https://docs.mulesoft.com/netsuite-connector/latest/netsuite-reference).

## Create a Mule Project

In Studio, create a new Mule project in which to add and configure the connector:

1.  In Studio, select **File > New > Mule Project**.

2.  Enter a name for your Mule project and click **Finish**.

## Add the Connector to Your Mule Project

Add NetSuite Connector to your Mule project to automatically populate the XML code with the
connector’s namespace and schema location and add the required dependencies to the project’s
`pom.xml` file:

1.  In the **Mule Palette** view, click **(X) Search in Exchange**.

2.  In **Add Modules to Project**, type `netsuite` in the search field.

3.  Click **NetSuite Connector** in **Available modules**.

4.  Click **Add**.

5.  Click **Finish**.

Adding a connector to a Mule project in Studio does not make that connector available to other
projects in your Studio workspace.

## Configure a Source

A source initiates a flow when a specified condition is met. You can configure one of these sources
to use with NetSuite Connector:

- **HTTP Listener**, which initiates a flow each time it receives a request on the configured host
  and port

- **Scheduler**, which initiates a flow when a time-based condition is met

For example, to configure **HTTP Listener**, follow these steps:

1.  In the **Mule Palette** view, select **HTTP > Listener**.

2.  Drag **Listener** to the Studio canvas.

3.  On the **Listener** configuration screen, optionally change the value of the **Display Name**
    field.

4.  Specify a value for the **Path** field.

5.  Click the plus sign (**+**) next to the **Connector configuration** field to configure a global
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

To add an operation for NetSuite Connector, follow these steps:

1.  In the **Mule Palette** view, select **NetSuite** and then select the desired operation.

2.  Drag the operation onto the Studio canvas to the right of the source.

## Configure a Global Element for the Connector

When you configure a connector, it’s best to configure a global element that all instances of that
connector in the app can use. Configuring a global element requires you to provide the
authentication credentials the connector uses to access the target NetSuite system. NetSuite
Connector supports token-based authentication.

To configure the global element for NetSuite Connector, follow these steps:

1.  Select the name of the connector in the Studio canvas.

2.  In the configuration screen for the operation, click the plus sign (**+**) next to the
    **Connector configuration** field to access the global element configuration fields.

3.  On the **General** tab, configure **[Token-Based Authentication](#token-authentication)**, which
    authenticates by using either a consumer key and token ID or secret pairs for authentication

    To configure NetSuite authentication, you must have the account ID for SuiteTalk NetSuite Web
    Services, which you can find within the NetSuite sandbox UI under **Setup > Integration > Web
    Service Preferences**.

4.  On the **Advanced** tab, optionally specify reconnection information, including a reconnection
    strategy.

5.  Click **Test Connection** to confirm that Mule can connect with the specified server.

6.  Click **OK**.

### Token-Based Authentication

With token-based authentication, you authenticate by using either a consumer key and token ID or by
using secret pairs, which are established within the NetSuite environment.

The following screenshot shows an example of configuring token-based authentication:

![Token authentication global elements properties window](/mulesoft/current/en-us/netsuite-connector/latest/_images/netsuite-token-studio.png)

Enter the following information on the **General** tab of the global element configuration screen to
configure token-based authentication:

<table><colgroup><col> <col></colgroup><thead><tr><th>Parameter</th><th>Description</th></tr></thead><tbody><tr><td><p><strong>Consumer Key</strong></p></td><td><div><div><p>Consumer key value for the token-based authentication-enabled integration record to use</p></div></div></td></tr><tr><td><p><strong>Consumer Secret</strong></p></td><td><div><div><p>Consumer secret value for the token-based authentication-enabled integration record to use</p></div></div></td></tr><tr><td><p><strong>Token ID</strong></p></td><td><div><div><p>Token ID that represents the unique combination of a user and an integration record that is generated within the NetSuite environment</p></div></div></td></tr><tr><td><p><strong>Token Secret</strong></p></td><td><div><div><p>Respective token secret for the user and an integration record pair</p></div></div></td></tr><tr><td><p><strong>Account Id</strong></p></td><td><div><div><p>Account ID for SuiteTalk NetSuite Web Services</p></div></div></td></tr><tr><td><p><strong>Signature Algorithm</strong></p></td><td><div><div><p>Type of hash-based message authentication code (HMAC) signature algorithm</p></div></div></td></tr></tbody></table>

For every connection field, including **Wsdl version** and **SOAP Port**, see
[Token-Based Authentication](https://docs.mulesoft.com/netsuite-connector/latest/netsuite-reference#Config_TokenBasedAuthentication) in the connector
reference.

## View the App Log

To check for problems, you can view the app log as follows:

- If you’re running the app from Anypoint Platform, the output is visible in the Anypoint Studio
  console window.

- If you’re running the app using Mule from the command line, the app log is visible in your OS
  console.

Unless the log file path is customized in the app’s log file (`log4j2.xml`), you can also view the
app log in the default location `MULE_HOME/logs/<app-name>.log`.

## Next Steps

After configuring Studio, see the [Examples](https://docs.mulesoft.com/netsuite-connector/latest/netsuite-examples) topic for more configuration ideas.

## See Also

- [Introduction to Anypoint Connectors](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)

- [Using Anypoint Studio to Configure a Connector](https://docs.mulesoft.com/connectors/introduction/intro-config-use-studio)

- [NetSuite Connector Reference](https://docs.mulesoft.com/netsuite-connector/latest/netsuite-reference)

- [Salesforce Help](https://help.salesforce.com)
