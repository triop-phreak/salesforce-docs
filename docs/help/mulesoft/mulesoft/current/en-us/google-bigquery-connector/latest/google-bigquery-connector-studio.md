---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: eb309862e1031f72b61eabef034b910ecd43f6004f1d86f40167905cd946b08b
title: Using Anypoint Studio to Configure Google BigQuery Connector 1.3
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/google-bigquery-connector/latest/google-bigquery-connector-studio.md
canonical_url: https://docs.mulesoft.com/google-bigquery-connector/latest/google-bigquery-connector-studio
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 36c175fcdc02cff3a63f68f7c95ca46bfc7c8afea495e54bf88b73a6b4073f43
description: MuleSoft Documentation Site
products:
  - Google BigQuery Connector
release: "1.3"
latest: true
---
---
product: Google BigQuery Connector
version: 1.3
is-latest-version: true
---

# Using Anypoint Studio to Configure Google BigQuery Connector 1.3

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

If you are new to configuring connectors in Studio, refer to
[Using Anypoint Studio to Configure a Connector](https://docs.mulesoft.com/connectors/introduction/intro-config-use-studio).
If, after reading this topic, you need additional information about the connector fields, see the
[Google BigQuery Connector Reference](https://docs.mulesoft.com/google-bigquery-connector/latest/google-bigquery-connector-reference).

## Create a Mule Project

In Studio, create a new Mule project in which to add and configure the connector:

1.  In Studio, select **File > New > Mule Project**.

2.  Enter a name for your Mule project and click **Finish**.

## Add the Connector to Your Mule Project

Add Google BigQuery Connector to your Mule project to automatically populate the XML code with the
connector’s namespace and schema location and add the required dependencies to the project’s
`pom.xml` file:

1.  In **Mule Palette**, click **(X) Search in Exchange**.

2.  In **Add Dependencies to Project**, type `google bigquery` in the search field.

3.  Click <Google BigQuery> in **Available modules**.

4.  Click **Add**.

5.  Click **Finish**.

Adding a connector to a Mule project in Studio does not make that connector available to other
projects in your Studio workspace.

## Configure a Source

A source initiates a flow when a specified condition is met. You can configure one of these sources
to use with Google BigQuery Connector:

- On Table Row  
  Returns all rows of a table based on a watermark

- HTTP Listener  
  Initiates a flow each time it receives a request on the configured host and port

- Scheduler  
  Initiates a flow when a time-based condition is met

For example, to configure an HTTP Listener source, follow these steps:

1.  In **Mule Palette**, select **HTTP > Listener**.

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

To add an operation for Google BigQuery Connector, follow these steps:

1.  In **Mule Palette**, select **Google BigQuery** and then select the desired operation.

2.  Drag the operation onto the Studio canvas, next to the input source.

## Configure a Global Element for the Connector

When you configure a connector, configure a global element that all instances of that connector in
the app can use. Configuring a global element requires you to provide the authentication credentials
that the connector requires to access the target Google BigQuery system. Google BigQuery Connector
supports **JWT Connection**, **Oauth2 Connection**, and **Workload Identity Federation Connection**.

To configure the global element for Google BigQuery Connector, follow these steps:

1.  Select the operation in the Studio canvas.

2.  In the **General** configuration screen for the operation, click the **Add** icon to access the
    global element configuration fields.

3.  In the **General** tab, in **Connection**, select the authentication method to configure:

    - [JWT](#jwt)

    - [OAuth2](#oauth2)

    - [Workload Identity Federation](#wif)

    You can reference a configuration file that contains ANT-style property placeholders
    (recommended), or you can enter your authorization credentials in the global configuration
    properties. For information about the benefits of using property placeholders and how to
    configure them, see
    [Anypoint Connector Configuration](https://docs.mulesoft.com/connectors/introduction/intro-connector-configuration-overview).

4.  In the **Advanced** tab, optionally specify reconnection information, including a reconnection
    strategy.

5.  Click **Test Connection** to confirm that Mule can connect with the specified server.

6.  Click **OK**.

### JWT

Enter the following information in the **General** tab of the **Global Element Properties** screen
to configure JWT authentication:

<table><colgroup><col> <col></colgroup><thead><tr><th>Field</th><th>User Action</th></tr></thead><tbody><tr><td><p><strong>Name</strong></p></td><td><div><div><p>Enter the configuration name.</p></div></div></td></tr><tr><td><p><strong>Connection</strong></p></td><td><div><div><p>Select <strong>JWT</strong>.</p></div></div></td></tr><tr><td><p><strong>Private Key Id</strong></p></td><td><div><div><p>Enter the private key ID for the Google connected app.</p></div></div></td></tr><tr><td><p><strong>Private Key</strong></p></td><td><div><div><p>Enter the private key for the Google connected app.</p></div></div></td></tr><tr><td><p><strong>Issuer</strong></p></td><td><div><div><p>Enter the password of the keystore.</p></div></div></td></tr></tbody></table>

The following image shows an example of configuring JWT authentication:

![JWT selected in the Connection section and authentication fields completed in the General tab](/mulesoft/current/en-us/google-bigquery-connector/latest/_images/jwt-auth.png)

The first item shows where to specify that the connector uses JWT authentication. The second item
shows the **General** tab, which contains fields related to JWT authentication.

### OAuth2

Use OAuth 2.0 to delegate user authentication to the service hosting the user account. For more
information, refer to
[Configuring OAuth 2.0 for Connectors](https://docs.mulesoft.com/connectors/introduction/intro-config-oauth2),
[Configuring OAuth 2.0 for Connectors on CloudHub](https://docs.mulesoft.com/connectors/introduction/intro-config-oauth2-cloudhub),
or [OAuth Support in the SDK](https://docs.mulesoft.com/mule-sdk/latest/oauth).

Enter the following information on the **General** tab of the global element configuration screen to
configure OAuth2 authentication:

<table><colgroup><col> <col></colgroup><thead><tr><th>Field</th><th>User Action</th></tr></thead><tbody><tr><td><p><strong>Name</strong></p></td><td><div><div><p>Enter the configuration name.</p></div></div></td></tr><tr><td><p><strong>Connection</strong></p></td><td><div><div><p>Select <code>OAuth2</code>.</p></div></div></td></tr><tr><td><p><strong>Consumer Key</strong></p></td><td><div><div><p>Enter the OAuth consumer key, as registered with the service provider.</p></div></div></td></tr><tr><td><p><strong>Consumer Secret</strong></p></td><td><div><div><p>Enter the OAuth consumer secret, as registered with the service provider.</p></div></div></td></tr><tr><td><p><strong>Listener Config</strong></p></td><td><div><div><p>Enter the configuration for the HTTP listener that listens for requests on the access token callback endpoint.</p></div></div></td></tr><tr><td><p><strong>Callback Path</strong></p></td><td><div><div><p>Enter the path of the access token callback endpoint.</p></div></div></td></tr><tr><td><p><strong>Authorize Path</strong></p></td><td><div><div><p>Enter the path of the local HTTP endpoint that triggers the OAuth dance.</p></div></div></td></tr></tbody></table>

The following image shows an example of configuring OAuth2 authentication:

![OAuth2 selected in the Connection section and authentication fields completed in the General tab](/mulesoft/current/en-us/google-bigquery-connector/latest/_images/oauth2-auth.png)

The first item shows where to specify that the connector uses OAuth2 authentication. The second item
shows the **General** tab, which contains fields related to OAuth2 authentication.

### Workload Identity Federation

Connects to BigQuery with a Google access token obtained through Workload Identity Federation. The
connector uses an Anypoint Connected App as the OIDC identity provider. The Mule app doesn’t store a
Google service account key. The connector refreshes the OIDC subject token every 20 minutes.

Enter the following information on the **General** tab, in **MuleSoft IdP Configuration**:

<table><colgroup><col> <col></colgroup><thead><tr><th>Field</th><th>User Action</th></tr></thead><tbody><tr><td><p><strong>Name</strong></p></td><td><div><div><p>Enter the configuration name.</p></div></div></td></tr><tr><td><p><strong>Connection</strong></p></td><td><div><div><p>Select <strong>Workload Identity Federation Connection</strong>.</p></div></div></td></tr><tr><td><p><strong>WIF Config File Path</strong></p></td><td><div><div><p>Enter the path to the Google Workload Identity Federation configuration JSON file. The file <code>type</code> must be <code>external_account</code>.</p></div></div></td></tr><tr><td><p><strong>Client ID</strong></p></td><td><div><div><p>Enter the client ID of the Anypoint Connected App.</p></div></div></td></tr><tr><td><p><strong>Client Secret</strong></p></td><td><div><div><p>Enter the client secret of the Anypoint Connected App.</p></div></div></td></tr></tbody></table>

**Token Endpoint**, **Token Request Timeout**, and **Token Request Timeout Unit** are on the
**Advanced** tab. **Token Endpoint** defaults to the US control plane,
https://anypoint.mulesoft.com/accounts/api/v2/oauth2/token. For EU1, set
https://eu1.anypoint.mulesoft.com/accounts/api/v2/oauth2/token. The connector refuses the connection
when **Token Endpoint** isn’t an HTTPS URL or when the URL contains user credentials.

This XML uses `bigquery:wif-connection`:

```xml
<bigquery:config name="BigQuery_Wif_Configuration">
    <bigquery:wif-connection
        projectId="${config.projectId}"
        wifConfigFilePath="${config.wif.configFilePath}"
        clientId="${config.wif.clientId}"
        clientSecret="${config.wif.clientSecret}"
        tokenEndpoint="${config.wif.tokenEndpoint}"/>
</bigquery:config>
```

For field details, see
[Workload Identity Federation Connection](https://docs.mulesoft.com/google-bigquery-connector/latest/google-bigquery-connector-reference#Config_Wif).

## Configure Additional Connector Fields

After you configure a global element for Google BigQuery Connector, configure the other required
fields for the connector. The required fields vary depending on which connector operation you use.

## View the App Log

To check for problems, you can view the app log as follows:

- If you’re running the app from Anypoint Platform, the app log output goes to the Anypoint Studio
  console window.

- If you’re running the app using Mule from the command line, the app log output goes to your
  operating system console.

Unless the log file path is customized in the app’s log file (`log4j2.xml`), you can also access the
app log in the default location `MULE_HOME/logs/<app-name>.log`. You can configure the location of
the log path in the app log file `log4j2.xml`.

## See Also

- [Introduction to Anypoint Connectors](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)

- [Using Anypoint Studio to Configure a Connector](https://docs.mulesoft.com/connectors/introduction/intro-config-use-studio)

- [Google BigQuery Connector Reference](https://docs.mulesoft.com/google-bigquery-connector/latest/google-bigquery-connector-reference)

- [Salesforce Help](https://help.salesforce.com)
