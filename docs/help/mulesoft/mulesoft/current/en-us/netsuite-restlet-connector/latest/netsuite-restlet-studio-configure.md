---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 72003734fb4d0ac4aeccab1359d6efbf9b8f7cef53f5ef6d8b63deea49d09220
title: Using Anypoint Studio to Configure NetSuite Restlet Connector
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/netsuite-restlet-connector/latest/netsuite-restlet-studio-configure.md
canonical_url: https://docs.mulesoft.com/netsuite-restlet-connector/latest/netsuite-restlet-studio-configure
source_site: docs.mulesoft.com
content_type: documentation
content_hash: bfb0fb974bb6630e40cc80c3da46184982cf5ac96e7603a0645beafefd5d58bf
description: MuleSoft Documentation Site
products:
  - NetSuite Restlet Connector
release: "1.0"
latest: true
---
---
product: NetSuite Restlet Connector
version: 1.0
is-latest-version: true
---

# Using Anypoint Studio to Configure NetSuite Restlet Connector

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Anypoint Studio (Studio) editors help you design and update your Mule applications, properties, and
configuration files.

To add and configure a connector in Studio:

1.  [Create a Mule project](#create-mule-project).

2.  [Add the connector to your Mule project](#add-connector-to-project).

3.  [Configure an input source for the connector’s flow](#configure-input-source).

4.  [Add a connector operation to the flow](#add-connector-operation).

5.  [Configure a global element for the connector](#configure-global-element).

If you are new to configuring connectors in Studio, see
[Using Anypoint Studio to Configure a Connector](https://docs.mulesoft.com/connectors/introduction/intro-config-use-studio).
If, after reading this topic, you need additional information about the connector fields, see
[NetSuite Restlet Reference](https://docs.mulesoft.com/netsuite-restlet-connector/latest/netsuite-restlet-connector-reference).

## Create a Mule Project

In Studio, create a new Mule project in which to add and configure the connector:

1.  In Studio, select **File > New > Mule Project**.

2.  Enter a name for your Mule project and click **Finish**.

## Add the Connector to Your Mule Project

Add NetSuite Restlet Connector to your Mule project to automatically populate the XML code with the
connector’s namespace and schema location and add the required dependencies to the project’s
`pom.xml` file:

1.  In the **Mule Palette** view, click **(X) Search in Exchange**.

2.  In **Add Modules to Project**, type `netsuite restlet` in the search field.

3.  Click the connector name in **Available modules**.

4.  Click **Add**.

5.  Click **Finish**.

Adding a connector to a Mule project in Studio does not make that connector available to other
projects in your Studio workspace.

## Configure an Input Source

An input source initiates a flow when a specified condition is met. You can configure one of these
input sources to use with NetSuite Restlet Connector:

- `HTTP Listener`, which initiates a flow each time it receives a request on the configured host and
  port

- `Scheduler`, which initiates a flow when a time-based condition is met

For example, to configure HTTP Listener, follow these steps:

1.  In the **Mule Palette** view, select **HTTP > Listener**.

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

To add an operation for NetSuite Restlet, follow these steps:

1.  In the **Mule Palette** view, select **NetSuite Restlet** and then select the desired operation.

2.  Drag the operation onto the Studio canvas to the right of the input source.

## Configure a Global Element for the Connector

When you configure a connector, it’s best to configure a global element that all instances of that
connector in the app can use. Configuring a global element requires you to provide the
authentication credentials the connector uses to access the target NetSuite system.

To configure the global element for NetSuite Restlet Connector, follow these steps:

1.  Select the name of the connector in the Studio canvas.

2.  In the configuration screen for the operation, click the plus sign (+) next to the **Connector
    configuration** field to access the global element configuration fields.

3.  On the **General** tab, select an authentication mechanism and configure it as described:

    > [!NOTE] NetSuite Restlet Connector supports OAuth 1.0 only.
    - [Request-Based Authentication](#restlet-login-authentication)

    - [Token Authentication](#restlet-token-authentication)

      > [!NOTE] To configure NetSuite authentication, you must have the account ID for SuiteTalk
      > NetSuite Web Services, which you can find within the NetSuite sandbox UI under **Setup >
      > Integration > Web Service Preferences**.

4.  On the **Advanced** tab, optionally specify reconnection information, including a reconnection
    strategy.

5.  Click **Test Connection** to confirm that Mule can connect with the specified server.

6.  Click **OK**.

### Restlet Login Authentication

Use this strategy to authenticate to NetSuite by invoking login.

![Request based authentication global elements properties window](/mulesoft/current/en-us/netsuite-restlet-connector/latest/_images/netsuite-request-studio.png)

-

<table><colgroup><col> <col></colgroup><thead><tr><th>Parameter</th><th>Description</th></tr></thead><tbody><tr><td><p><strong>Name</strong></p></td><td><div><div><p>Name for the configuration to reference in subsequent configurations of NetSuite Restlet Connector instances</p></div></div></td></tr><tr><td><p><strong>Email</strong></p></td><td><div><div><p>Email used to log in to the NetSuite UI</p></div></div></td></tr><tr><td><p><strong>Password</strong></p></td><td><div><div><p>Corresponding password to log in to the NetSuite UI</p></div></div></td></tr><tr><td><p><strong>Account</strong></p></td><td><div><div><p>Account ID for SuiteTalk NetSuite Web Services</p></div></div></td></tr><tr><td><p><strong>Role Id</strong></p></td><td><div><div><p>Role ID for the user in SuiteTalk, which determines the processor privileges</p></div></div></td></tr><tr><td><p><strong>Application Id</strong></p></td><td><div><div><p>Application ID corresponding to the integration record to use</p></div></div></td></tr></tbody></table>

### Restlet Token Authentication

This token-based authentication method uses either a consumer and token key or secret pairs, which
are established within the NetSuite environment:

![Token authentication global elements properties window](/mulesoft/current/en-us/netsuite-restlet-connector/latest/_images/netsuite-token-studio.png)

-

<table><colgroup><col> <col></colgroup><thead><tr><th>Parameter</th><th>Description</th></tr></thead><tbody><tr><td><p><strong>Consumer Key</strong></p></td><td><div><div><p>Consumer key value for the token-based authentication-enabled integration record to use</p></div></div></td></tr><tr><td><p><strong>Consumer Secret</strong></p></td><td><div><div><p>Consumer secret value for the token-based authentication-enabled integration record to use</p></div></div></td></tr><tr><td><p><strong>Token ID</strong></p></td><td><div><div><p>Token ID that represents the unique combination of a user and an integration record that is generated within the NetSuite environment</p></div></div></td></tr><tr><td><p><strong>Token Secret</strong></p></td><td><div><div><p>Respective token secret for the user and an integration record pair</p></div></div></td></tr><tr><td><p><strong>Account</strong></p></td><td><div><div><p>Account ID for SuiteTalk NetSuite Web Services</p></div></div></td></tr><tr><td><p><strong>Signature algorithm</strong></p></td><td><div><div><p>Type of HMAC signature algorithm</p></div></div></td></tr></tbody></table>

## Next Steps

After configuring Studio, see the
[Call NetSuite RESTlets Example](https://docs.mulesoft.com/netsuite-restlet-connector/latest/netsuite-restlet-call-restlets-example) topic for more
configuration ideas.

## See Also

- [Introduction to Anypoint Connectors](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)

- [NetSuite Restlet Connector Overview](https://docs.mulesoft.com/netsuite-restlet-connector/latest/)

- [NetSuite Connector Reference](https://docs.mulesoft.com/netsuite-restlet-connector/latest/netsuite-restlet-connector-reference)

- [Salesforce Help](https://help.salesforce.com)
