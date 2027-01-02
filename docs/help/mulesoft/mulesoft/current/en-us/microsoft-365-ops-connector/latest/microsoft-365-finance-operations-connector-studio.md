---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 29651eb7342e1edcdaab37fc83b382814555f0ce5aed74b40e58c639e9d663ed
title: Using Anypoint Studio to Configure Microsoft Dynamics 365 for Finance and Operations Connector 3.1
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/microsoft-365-ops-connector/latest/microsoft-365-finance-operations-connector-studio.md
canonical_url: https://docs.mulesoft.com/microsoft-365-ops-connector/latest/microsoft-365-finance-operations-connector-studio
source_site: docs.mulesoft.com
content_type: documentation
content_hash: ace66f2187c47d59b4b573bd5fef3efaf84aa79bce9a87580e9973994efedd14
description: MuleSoft Documentation Site
products:
  - Microsoft Dynamics 365 For Finance and Operations Connector
release: "3.1"
latest: true
---
---
product: Microsoft Dynamics 365 For Finance and Operations Connector
version: 3.1
is-latest-version: true
---

# Using Anypoint Studio to Configure Microsoft Dynamics 365 for Finance and Operations Connector 3.1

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
[Microsoft Dynamics 365 for Finance and Operations Reference](https://docs.mulesoft.com/microsoft-365-ops-connector/latest/microsoft-365-ops-connector-reference).

## Create a Mule Project

In Studio, create a new Mule project in which to add and configure the connector:

1.  In Studio, select **File > New > Mule Project**.

2.  Enter a name for your Mule project and click **Finish**.

## Add the Connector to Your Mule Project

Add Anypoint Connector for Microsoft Dynamics 365 for Finance and Operations (Microsoft Dynamics 365
for Operations Connector) to your Mule project to automatically populate the XML code with the
connector’s namespace and schema location and add the required dependencies to the project’s
`pom.xml` file:

1.  In the **Mule Palette** view, click **(X) Search in Exchange**.

2.  In **Add Dependencies to Project**, type `dynamics finance` in the search field.

3.  Click the connector name in **Available modules**.

4.  Click **Add**.

5.  Click **Finish**.

Adding a connector to a Mule project in Studio does not make that connector available to other
projects in your Studio workspace.

## Configure a Source

A source initiates a flow when a specified condition is met. You can configure one of these sources
to use with Microsoft Dynamics 365 for Operations Connector:

- `HTTP Listener`  
  Initiates a flow each time it receives a request on the configured host and port

- `Scheduler`\+ Initiates a flow when a time-based condition is met

For example, to configure HTTP Listener, follow these steps:

1.  In the **Mule Palette** view, select **HTTP > Listener**.

2.  Drag **Listener** to the Studio canvas.

3.  On the **Listener** configuration screen, optionally change the value of the **Display Name**
    field.

4.  Specify a value for the **Path** field.

5.  Click the plus sign (+) next to the **Connector configuration** field to configure a global
    element that can be used by all instances of the HTTP Listener in the app.

6.  On the **General** tab, specify connection information.

7.  On the **TLS** tab, optionally specify TLS information.

8.  On the **Advanced** tab, optionally specify reconnection information, including a reconnection
    strategy.

9.  Click **Test Connection** to confirm that Mule can connect with the specific server.

10. Click **OK**.

## Add a Connector Operation to the Flow

When you add a connector operation to your flow, you immediately define a specific operation for
that connector to perform.

To add an operation for Microsoft Dynamics 365 for Operations Connector, follow these steps:

1.  In the **Mule Palette** view, select **Dynamics 365 for Operations** and then select the desired
    operation.

2.  Drag the operation onto the Studio canvas and to the right of the input source.

## Configure a Global Element for the Connector

When you configure a connector, it’s best to configure a global element that all instances of that
connector in the app can use. Configuring a global element requires you to provide the
authentication credentials the connector uses to access the target Microsoft Dynamics 365 system.
Microsoft Dynamics 365 for Operations Connector supports OAuth 2.0 authentication.

To configure the global element for Microsoft Dynamics 365 for Operations Connector, follow these
steps:

1.  Select the name of the connector in the Studio canvas.

2.  In the configuration screen for the operation, click the plus sign (**+**) next to the
    **Connector configuration** field to access the global element configuration fields.

3.  On the **General** tab, in **Connection**, select the authentication method to configure:

    - [**OAuth Client Credentials**](#oauth-client-credentials)

    - [**OAuth 2.0**](#oauth-2.0)

      You can reference a configuration file that contains ANT-style property placeholders
      (recommended), or you can enter your authorization credentials in the global configuration
      properties. For information about the benefits of using property placeholders and how to
      configure them, see
      [Anypoint Connector Configuration](https://docs.mulesoft.com/connectors/introduction/intro-connector-configuration-overview).

4.  On the **Advanced** tab, optionally specify reconnection information, including a reconnection
    strategy.

5.  Click **Test Connection** to confirm that Mule can connect with the specified server.

6.  Click **OK**.

### OAuth Client Credentials

Use OAuth 2.0 to delegate user authentication to the service hosting the user account. For more
information, refer to
[Configuring OAuth 2.0 for Connectors](https://docs.mulesoft.com/connectors/introduction/intro-config-oauth2),
[Configuring OAuth 2.0 for Connectors on CloudHub](https://docs.mulesoft.com/connectors/introduction/intro-config-oauth2-cloudhub),
or [OAuth Support in the SDK](https://docs.mulesoft.com/mule-sdk/latest/oauth).

Enter the following required information on the **General** tab of the **Global Element Properties**
screen to configure **OAuth Client Credentials** authentication:

<table><colgroup><col> <col></colgroup><thead><tr><th>Field</th><th>Description</th></tr></thead><tbody><tr><td><p><strong>Resource</strong></p></td><td><div><div><p>App ID URI of the web API</p></div></div></td></tr><tr><td><p><strong>Client Id</strong></p></td><td><div><div><p>OAuth client ID as registered with the service provider</p></div></div></td></tr><tr><td><p><strong>Client Secret</strong></p></td><td><div><div><p>OAuth client secret as registered with the service provider</p></div></div></td></tr></tbody></table>

### OAuth 2.0

Use OAuth 2.0 to delegate user authentication to the service hosting the user account. For more
information, refer to
[Configuring OAuth 2.0 for Connectors](https://docs.mulesoft.com/connectors/introduction/intro-config-oauth2),
[Configuring OAuth 2.0 for Connectors on CloudHub](https://docs.mulesoft.com/connectors/introduction/intro-config-oauth2-cloudhub),
or [OAuth Support in the SDK](https://docs.mulesoft.com/mule-sdk/latest/oauth).

Enter the following information on the **General** tab of the **Global Element Properties** screen
to configure **OAuth 2.0** authentication:

<table><colgroup><col> <col></colgroup><thead><tr><th>Field</th><th>Description</th></tr></thead><tbody><tr><td><p><strong>Resource</strong></p></td><td><div><div><p>The OAuth endpoint URL.</p></div></div></td></tr><tr><td><p><strong>Consumer Key</strong></p></td><td><div><div><p>The app ID assigned to your app when you registered it with Azure Active Directory. You can find this in the Azure Portal (portal.azure.com). Click <strong>Active Directory</strong>, click the directory, choose the app, and click <strong>Configure</strong>.</p></div></div></td></tr><tr><td><p><strong>Consumer Secret</strong></p></td><td><div><div><p>The secret that you created in the app registration portal for your app. Do not use this in a native app because client secrets cannot be reliably stored on devices. The client secret is required for web apps and web APIs, which have the ability to store the client secret securely on the server side. You can find this in the Azure Portal (portal.azure.com). A client secret is a numerical value known only to your app and the Azure server, which enables access for your app.</p></div></div></td></tr><tr><td><p><strong>Authorization URL</strong></p></td><td><div><div><p>Tenant-specific OAuth2.0 endpoint in the format: <code>https://login.microsoftonline.com/{tenant}/oauth2/authorize</code> (follow instructions presented in the previous link for specific information on how to obtain the endpoint).</p></div></div></td></tr><tr><td><p><strong>Access token URL</strong></p></td><td><div><div><p>Tenant-specific endpoint for requesting the access token in the format: <code>https://login.microsoftonline.com/{tenant}/oauth2/token</code> (follow instructions presented in the previous link for specific information on how to obtain the endpoint).</p></div></div></td></tr><tr><td><p><strong>Listener config</strong></p></td><td><div><div><p>Name of the HTTP Listener instance created in the Anypoint Studio flow.</p></div></div></td></tr><tr><td><p><strong>Callback path</strong></p></td><td><div><div><p>The URL to which authentication responses can be sent and received by your app.</p></div></div></td></tr><tr><td><p><strong>Authorize path</strong></p></td><td><div><div><p>The URL that triggers the OAuth mechanism.</p></div></div></td></tr><tr><td><p><strong>External callback URL</strong></p></td><td><div><div><p>Required only if the callback URL is not accessible directly, for example, when using proxies. The callback path uses this format: <code>http://localhost:8081/callback</code></p></div></div></td></tr></tbody></table>

\+ image::microsoft-365-ops-as-oauth2.png\["Microsoft Dynamics for Finance and Operations Connector
OAuth 2.0 configuration fields"\]

## See Also

- [Introduction to Anypoint Connectors](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)

- [Using Anypoint Studio to Configure a Connector](https://docs.mulesoft.com/connectors/introduction/intro-config-use-studio)

- [Microsoft Dynamics 365 for Finance and Operations Connector Reference](https://docs.mulesoft.com/microsoft-365-ops-connector/latest/microsoft-365-ops-connector-reference)

- [Salesforce Help](https://help.salesforce.com)
