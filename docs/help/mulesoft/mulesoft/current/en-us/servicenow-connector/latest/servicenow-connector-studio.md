---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 7619c7f10da8d01e6a3c9c8a85ec1b587b4fdeac98419c909a6ce3329d60164f
title: Using Anypoint Studio to Configure ServiceNow Connector 7.0
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/servicenow-connector/latest/servicenow-connector-studio.md
canonical_url: https://docs.mulesoft.com/servicenow-connector/latest/servicenow-connector-studio
source_site: docs.mulesoft.com
content_type: documentation
content_hash: bd3a61f67889bf2363b461c847f29f63da5cc460f695092d28de2af92b79142c
description: MuleSoft Documentation Site
products:
  - ServiceNow Connector
release: "7.0"
latest: true
---
---
product: ServiceNow Connector
version: 7.0
is-latest-version: true
---

# Using Anypoint Studio to Configure ServiceNow Connector 7.0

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
[ServiceNow Connector Reference](https://docs.mulesoft.com/servicenow-connector/latest/servicenow-reference).

## Create a Mule Project

In Studio, create a new Mule project in which to add and configure the connector:

1.  In Studio, select **File > New > Mule Project**.

2.  Enter a name for your Mule project and click **Finish**.

## Add the Connector to Your Mule Project

Add ServiceNow Connector to your Mule project to automatically populate the XML code with the
connector’s namespace and schema location and to add the required dependencies to the project’s
`pom.xml` file:

1.  In the **Mule Palette** view, click **(X) Search in Exchange**.

2.  In the **Add Dependencies to Project** window, type `servicenow` in the search field.

3.  Click **ServiceNow Connector** in **Available modules**.

4.  Click **Add**.

5.  Click **Finish**.

Adding a connector to a Mule project in Studio does not make that connector available to other
projects in your Studio workspace.

## Configure a Source

A source initiates a flow when a specified condition is met. You can configure one of these sources
to use with ServiceNow Connector:

- **HTTP > Listener**  
  Initiates a flow each time it receives a request on the configured host and port

- **Scheduler**  
  Initiates a flow when a time-based condition is met

For example, to configure an HTTP **Listener**, follow these steps:

1.  In the **Mule Palette** view, select **HTTP > Listener**.

2.  Drag **Listener** to the Studio canvas.

3.  On the **Listener** configuration screen, optionally change the value of the **Display Name**
    field.

4.  Specify a value for the **Path** field.

5.  Click the plus sign (**+**) next to the **Connector configuration** field to configure a global
    element that can be used by all instances of the HTTP **Listener** in the app.

6.  On the **General** tab, specify the connection information for the connector.

7.  On the **TLS** tab, optionally specify the TLS information for the connector.

8.  On the **Advanced** tab, optionally specify reconnection information, including a reconnection
    strategy.

9.  Click **Test Connection** to confirm that Mule can connect with the specified server.

10. Click **OK**.

## Add a Connector Operation to the Flow

When you add a connector operation to your flow, you immediately define a specific operation for
that connector to perform.

To add an operation for ServiceNow Connector, follow these steps:

1.  In the **Mule Palette** view, select **ServiceNow** and then select the desired operation.

2.  Drag the operation onto the Studio canvas and to the right of the source.

## Configure a Global Element for the Connector

When you configure a connector, it’s best to configure a global element that all instances of that
connector in the app can use. Configuring a global element requires you to provide the
authentication credentials that the connector requires to access the target ServiceNow system.
ServiceNow Connector supports the Basic and OAuth2 authentication types.

To configure the global element for ServiceNow Connector, follow these steps:

1.  Select the operation in the Studio canvas.

2.  In the configuration screen for the operation, click the plus sign (**+**) next to the
    **Connector configuration** field to access the global element configuration fields.

3.  On the **General** tab, in **Connection**, select the authentication method to configure:

    - [Basic Authentication](#basic-authentication)

    - [OAuth 2.0 Authorization Code](#oauth-2-auth-code)

    You can reference a configuration file that contains ANT-style property placeholders
    (recommended), or you can enter your authorization credentials in the global configuration
    properties. For information about the benefits of using property placeholders and how to
    configure them, see
    [Anypoint Connector Configuration](https://docs.mulesoft.com/connectors/introduction/intro-connector-configuration-overview).

4.  Configure these optional fields on the ServiceNow global configuration:

    <table><colgroup><col> <col></colgroup><thead><tr><th>Field</th><th>Description</th></tr></thead><tbody><tr><td><p><strong>ServiceNow Version</strong></p></td><td><p>Deprecated since 7.0.0. It’s retained for backward compatibility. The connector uses the API exposed by the ServiceNow instance specified in <strong>Service Address</strong>, so you don’t need a replacement version setting.</p></td></tr><tr><td><p><strong>User Tables List</strong></p></td><td><p>List of user-defined tables.</p></td></tr><tr><td><p><strong>Encoding</strong></p></td><td><p>Default character encoding for operations and sources.</p></td></tr><tr><td><p><strong>Read Timeout</strong></p></td><td><p>Default maximum time to wait for a response from the ServiceNow instance.</p></td></tr><tr><td><p><strong>Read Timeout Unit</strong></p></td><td><p>Time unit for the read timeout.</p></td></tr></tbody></table>

5.  If your connection requires a proxy, configure **Proxy Configuration** on the connection
    provider. Select **Proxy** or **NTLM Proxy** and specify the host, port, and any required
    authentication credentials. For an NTLM proxy, also specify the NTLM domain.

6.  If your connection requires TLS settings, configure **TLS Configuration** on the connection
    provider. For details, see [TLS](https://docs.mulesoft.com/servicenow-connector/latest/servicenow-reference#tls).

7.  On the **Advanced** tab, optionally specify reconnection information, including a reconnection
    strategy.

8.  Click **Test Connection** to confirm that Mule can connect with the specified server.

9.  Click **OK**.

The **Invoke** operation and the **New / Updated Record** source can override **Encoding**, **Read
Timeout**, and **Read Timeout Time Unit** for individual invocations or polls. For details, see
[**Invoke**](https://docs.mulesoft.com/servicenow-connector/latest/servicenow-reference#invoke) and
[**New / Updated Record**](https://docs.mulesoft.com/servicenow-connector/latest/servicenow-reference#new-or-updated-record-listener).

### Basic Authentication

1.  In the ServiceNow Config **General** tab, select **Basic Authentication** from the
    **Connection** drop-down list.

2.  Provide the following values for Basic authentication:

    <table><colgroup><col> <col></colgroup><thead><tr><th>Field</th><th>Description</th></tr></thead><tbody><tr><td><p><strong>Username</strong></p></td><td><p>Name used to log in to ServiceNow</p></td></tr><tr><td><p><strong>Password</strong></p></td><td><p>Password that corresponds to the user name</p></td></tr><tr><td><p><strong>Service Address</strong></p></td><td><p>The WSDL endpoint</p></td></tr></tbody></table>

3.  Click **OK**.

#### Basic Authentication HTTP Message Dispatcher Provider

1.  Click the **Transport** tab.

2.  From **Transport Configuration**, select **Basic auth http message dispatcher provider**.

3.  Enter the following required values:

<table><colgroup><col> <col></colgroup><thead><tr><th>Field</th><th>Description</th></tr></thead><tbody><tr><td><p><strong>User Name</strong></p></td><td><p>Name used to log in to ServiceNow</p></td></tr><tr><td><p><strong>Password</strong></p></td><td><p>Password that corresponds to the user name</p></td></tr></tbody></table>

#### Basic Authentication HTTP Requester Based Transport Provider

1.  Click the **Transport** tab.

2.  From **Transport Configuration**, select **Http requester based transport provider**.

3.  Select the **Requester config** or click the green plus sign to create a new one.

4.  Specify the required values:

<table><colgroup><col> <col></colgroup><thead><tr><th>Field</th><th>Description</th></tr></thead><tbody><tr><td><p><strong>Host</strong></p></td><td><p>The WSDL endpoint</p></td></tr><tr><td><p><strong>Username</strong></p></td><td><p>User name for logging in to ServiceNow</p></td></tr><tr><td><p><strong>Password</strong></p></td><td><p>Password that corresponds to the user name</p></td></tr></tbody></table>

### OAuth2.0 Authentication

Use OAuth 2.0 to delegate user authentication to the service hosting the user account. For more
information, refer to
[Configuring OAuth 2.0 for Connectors](https://docs.mulesoft.com/connectors/introduction/intro-config-oauth2),
[Configuring OAuth 2.0 for Connectors on CloudHub](https://docs.mulesoft.com/connectors/introduction/intro-config-oauth2-cloudhub),
or [OAuth Support in the SDK](https://docs.mulesoft.com/mule-sdk/latest/oauth).

To set up OAuth 2.0 authentication:

1.  In the ServiceNow Config **General** tab, select **OAuth 2.0 Authorization Code** from the
    **Connection** drop-down list.

2.  Specify the values for the OAuth connection:

    <table><colgroup><col> <col></colgroup><thead><tr><th>Field</th><th>Description</th></tr></thead><tbody><tr><td><p><strong>Service Address</strong></p></td><td><p>ServiceNow’s instance endpoint</p></td></tr><tr><td><p><strong>Consumer key</strong></p></td><td><p>Client ID from the registered application</p></td></tr><tr><td><p><strong>Consumer secret</strong></p></td><td><p>Client secret from the registered application</p></td></tr><tr><td><p><strong>Authorization url</strong></p></td><td><p>Endpoint for initiating the OAuth dance</p></td></tr><tr><td><p><strong>Access token url</strong></p></td><td><p>Endpoint for retrieving the access token</p></td></tr><tr><td><p><strong>Resource owner id</strong></p></td><td><p>OAuth client ID configured in your instance’s application registries</p></td></tr><tr><td><p><strong>Listener config</strong></p></td><td><p>HTTP Listener configuration</p></td></tr><tr><td><p><strong>Callback path</strong></p></td><td><p>Path of the access token callback endpoint</p></td></tr><tr><td><p><strong>Authorize path</strong></p></td><td><p>Path of the local HTTP endpoint that triggers the OAuth dance</p></td></tr><tr><td><p><strong>External callback url</strong></p></td><td><p>If the callback endpoint is behind a proxy or should be accessed through a non-direct URL, use this parameter to specify the URL the OAuth provider should use to access the callback.</p></td></tr></tbody></table>

To reach ServiceNow endpoints using an OAuth 2.0 connection, you must manually perform the OAuth
dance after starting your Mule app:

1.  Start the OAuth dance by doing either of the following:

    - If the Resource owner id parameter is set in the OAuth configuration, use the following URL in
      the browser. Substitute `<resourceOwnerId>` with the correct value:

      `http://localhost:8081/authorize?resourceOwnerId=<resourceOwnerId>`

    - If the Resource owner id parameter is not set in the OAuth configuration, use the following
      URL:

      `http://localhost:8081/authorize`

2.  On the Login screen, enter the login details for the ServiceNow instance and click **Login** .

3.  On the **Authorize** screen, click **Allow**.

    You should see a confirmation that the OAuth dance succeeded and the access token was retrieved.

## View the App Log

To check for problems, you can view the app log as follows:

- If you’re running the app from Anypoint Platform, the output is visible in the Anypoint Studio
  console window.

- If you’re running the app using Mule from the command line, the app log is visible in your OS
  console.

Unless the log file path is customized in the app’s log file (`log4j2.xml`), you can also view the
app log in the default location `MULE_HOME/logs/<app-name>.log`.

## Next Step

After configuring ServiceNow Connector in Studio, see the [Examples](https://docs.mulesoft.com/servicenow-connector/latest/servicenow-connector-examples)
to experiment with the connector.

## See Also

- [Introduction to Anypoint Connectors](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)

- [Salesforce Help](https://help.salesforce.com)
