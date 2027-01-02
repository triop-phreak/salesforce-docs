---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: db6899c876a3d381f24683ab7905906a88d234225f0631aa21528be6695b8c0d
title: Using Anypoint Studio to Configure Salesforce Composite Connector 3.2
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/salesforce-composite-connector/latest/salesforce-composite-connector-studio.md
canonical_url: https://docs.mulesoft.com/salesforce-composite-connector/latest/salesforce-composite-connector-studio
source_site: docs.mulesoft.com
content_type: documentation
content_hash: ba410d46bab86cd6b7965720001ee65934ebaf5ae639e61a5e2f8fbf8a8a4627
description: MuleSoft Documentation Site
products:
  - Salesforce Composite Connector
release: "3.2"
latest: true
---
---
product: Salesforce Composite Connector
version: 3.2
is-latest-version: true
---

# Using Anypoint Studio to Configure Salesforce Composite Connector 3.2

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Anypoint Studio (Studio) editors help you design and update your Mule applications, properties, and
configuration files.

To add and configure a connector in Studio:

1.  [Create a Mule project](#create-mule-project).

2.  [Add the connector to your Mule project](#add-connector-to-project).

3.  [Configure an input source for the connector’s flow](#configure-input-source).

4.  [Add a connector operation to the flow](#add-connector-operation).

5.  [Configure a global element for the connector](#configure-global-element).

When you run the connector, you can view the app log to check for problems, as described in
[View the App Log](#view-app-log).

If you are new to configuring connectors in Studio, see
[Using Anypoint Studio to Configure a Connector](https://docs.mulesoft.com/connectors/introduction/intro-config-use-studio).
If, after reading this topic, you need additional information about the connector fields, see the
[Salesforce Composite Reference](https://docs.mulesoft.com/salesforce-composite-connector/latest/salesforce-composite-connector-reference).

## Create a Mule Project

In Studio, create a new Mule project in which to add and configure the connector:

1.  Select **File > New > Mule Project**.

2.  Enter a name for your Mule project and click **Finish**.

## Add the Connector to Your Mule Project

Add Salesforce Composite Connector to your Mule project to automatically populate the XML code with
the connector’s namespace and schema location and add the required dependencies to the project’s
`pom.xml` file:

1.  In the **Mule Palette** view, click **(X) Search in Exchange**.

2.  In **Add Modules to Project**, type `salesforce composite` in the search field.

3.  Click **Salesforce Composite** in **Available modules**.

4.  Click **Add**.

5.  Click **Finish**.

Adding a connector to a Mule project in Studio does not make that connector available to other
projects in your Studio workspace.

## Configure a Source

A source initiates a flow when a specified condition is met. You can configure one of these sources
to use with Salesforce Composite Connector:

- HTTP **Listener**  
  Initiates a flow each time it receives a request on the configured host and port

- **Scheduler**  
  Initiates a flow when a time-based condition is met

For example, to configure an HTTP listener, follow these steps:

1.  In the **Mule Palette** view, select **HTTP > Listener**.

2.  Drag **Listener** to the Studio canvas.

3.  On the **Listener** configuration screen, optionally change the value of the **Display Name**
    field.

4.  Specify a value for the **Path** field.

5.  Click the plus sign (+) next to **Connector configuration** to configure a global element that
    can be used by all instances of HTTP Listener in the app.

6.  On the **General** tab, specify connection information for the connector.

7.  On the **TLS** tab, optionally specify the TLS information for the connector.

8.  On the **Advanced** tab, optionally specify reconnection information, including a reconnection
    strategy.

9.  Click **Test Connection** to confirm that Mule can connect with the specified server.

10. Click **OK**.

## Add a Connector Operation to the Flow

When you add a connector operation to your flow, you immediately define a specific operation for
that connector to perform.

To add an operation for Salesforce Composite Connector, follow these steps:

1.  In the **Mule Palette** view, select **Salesforce Composite** and then select the desired
    operation.

2.  Drag the operation onto the Studio canvas to the right of the input source.

## Configure a Global Element for the Connector

When you configure a connector, it’s best to configure a global element that all instances of that
connector in the app can use. Configuring a global element requires you to provide the
authentication credentials that the connector requires to access the target Salesforce Composite
system. Salesforce Composite Connector supports OAuth v2.0, OAuth Client Credentials, OAuth JWT,
OAuth SAML, and OAuth Username and Password.

To configure the global element for Salesforce Composite Connector, follow these steps:

1.  Select the name of the connector in the Studio canvas.

2.  In the configuration screen for the operation, click the plus sign (+) next to the **Connector
    configuration** field to access the global element configuration fields.

3.  On the **General** tab, in **Connection**, select the authentication method to configure:

    - **OAuth v2.0**

    - **[OAuth Client Credentials](#oauth-client-credentials)**

    - **OAuth JWT**

    - **OAuth SAML**

    - **[OAuth Username and Password](#oauth-username-password)**

    - **Token Connection**

      You can reference a configuration file that contains ANT-style property placeholders
      (recommended), or you can enter your authorization credentials in the global configuration
      properties. For information about the benefits of using property placeholders and how to
      configure them, see
      [Anypoint Connector Configuration](https://docs.mulesoft.com/connectors/introduction/intro-connector-configuration-overview).

4.  On the **Advanced** tab, optionally specify connection pooling and reconnection information,
    including a reconnection strategy.

5.  Click **Test Connection** to confirm that Mule can connect with the specified server.

6.  Click **OK**.

### OAuth Username and Password

Enter the following information on the **General** tab of the **Global Element Properties** screen
to configure Basic authentication:

- Consumer Key  
  The consumer key for the Salesforce connected app

- Consumer Secret  
  The consumer secret for the connector to access Salesforce

- Username  
  The Salesforce username

- Password  
  The corresponding password

  - Security Token  
    The corresponding security token

    ![Global configuration window for Basic Authentication](/mulesoft/current/en-us/salesforce-composite-connector/latest/_images/salesforce-composite-studio-basic-auth.png)

    Figure 1. The basic authentication includes a consumer key, consumer secret, username, and
    password.

### OAuth Client Credentials

Use OAuth 2.0 to delegate user authentication to the service hosting the user account. For more
information, refer to
[Configuring OAuth 2.0 for Connectors](https://docs.mulesoft.com/connectors/introduction/intro-config-oauth2),
[Configuring OAuth 2.0 for Connectors on CloudHub](https://docs.mulesoft.com/connectors/introduction/intro-config-oauth2-cloudhub),
or [OAuth Support in the SDK](https://docs.mulesoft.com/mule-sdk/latest/oauth).

Enter the following information on the **General** tab of the **Global Element Properties** screen
to configure OAuth client credentials authentication:

- Client Id  
  The OAuth client ID for the Salesforce connected app

- Client Secret  
  The OAuth client secret for the Salesforce connected app

- Token Url  
  The token endpoint URL used to request access tokens

- Scopes (Optional)  
  The OAuth scopes to request for the connection

  ![Global configuration window for OAuth Client Credentials](/mulesoft/current/en-us/salesforce-composite-connector/latest/_images/salesforce-composite-studio-oauth-client-credentials.png)

  Figure 2. OAuth client credentials authentication includes a client ID, client secret, token URL,
  and optional scopes.

## View the App Log

To check for problems, you can view the app log as follows:

- If you’re running the app from Anypoint Platform, the app log output is visible in the Anypoint
  Studio console window.

- If you’re running the app using Mule from the command line, the app log output is visible in your
  OS console.

Unless the log file path is customized in the app’s log file (`log4j2.xml`), you can also view the
app log in the default location `MULE_HOME/logs/<app-name>.log`. You can configure the location of
the log path in the app log file `log4j2.xml`.

## Next Step

After you configure a global element and connection information, configure the other fields for the
connector. See [Examples](https://docs.mulesoft.com/salesforce-composite-connector/latest/salesforce-composite-connector-examples) for use cases.

## See Also

- [Introduction to Anypoint Connectors](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)

- [Salesforce Composite Connector Reference](https://docs.mulesoft.com/salesforce-composite-connector/latest/salesforce-composite-connector-reference)

- [Salesforce Help](https://help.salesforce.com)
