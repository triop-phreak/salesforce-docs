---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: c1db34ad2337568bba23e3792ccc9212b2e1758ffec4a72e1b1f0260ad3e35fc
title: Using Anypoint Studio to Configure Salesforce Data Cloud Connector 1.5
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/salesforce-data-cloud-connector/latest/salesforce-data-cloud-connector-studio.md
canonical_url: https://docs.mulesoft.com/salesforce-data-cloud-connector/latest/salesforce-data-cloud-connector-studio
source_site: docs.mulesoft.com
content_type: documentation
content_hash: d484a9c761a6941307ad425a9e7919191fe751f21208a9eed4edd04e213e42ad
description: MuleSoft Documentation Site
products:
  - Salesforce Data Cloud Connector
release: "1.5"
latest: true
---
---
product: Salesforce Data Cloud Connector
version: 1.5
is-latest-version: true
---

# Using Anypoint Studio to Configure Salesforce Data Cloud Connector 1.5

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
[Salesforce Data Cloud Connector Reference](https://docs.mulesoft.com/salesforce-data-cloud-connector/latest/salesforce-data-cloud-connector-reference).

## Create a Mule Project

In Studio, create a new Mule project in which to add and configure the connector:

1.  In Studio, select **File > New > Mule Project**.

2.  Enter a name for your Mule project and click **Finish**.

## Add the Connector to Your Mule Project

Add Salesforce Data Cloud Connector to your Mule project to automatically populate the XML code with
the connector’s namespace and schema location and add the required dependencies to the project’s
`pom.xml` file:

1.  In the **Mule Palette** view, click **(X) Search in Exchange**.

2.  In the **Add Dependencies to Project** window, type `salesforce Data Cloud` in the search field.

3.  Click Salesforce Data Cloud in **Available modules**.

4.  Click **Add**.

5.  Click **Finish**.

Adding a connector to a Mule project in Studio does not make that connector available to other
projects in your Studio workspace.

## Configure a Source

A source initiates a flow when a specified condition is met. You can configure one of these sources
to use with Salesforce Data Cloud Connector:

- HTTP Listener  
  Initiates a flow each time it receives a request on the configured host and port

- Scheduler  
  Initiates a flow when a time-based condition is met

For example, to configure an HTTP Listener source, follow these steps:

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

To add an operation for Salesforce Data Cloud Connector, follow these steps:

1.  In the **Mule Palette** view, select **Salesforce Data Cloud** and then select the desired
    operation.

2.  Drag the operation onto the Studio canvas next to the input source.

## Configure a Global Element for the Connector

When you configure a connector, configure a global element that all instances of that connector in
the app can use. Configuring a global element requires you to provide the authentication credentials
that the connector requires to access the target Salesforce Data 360 system. Salesforce Data Cloud
Connector supports OAuth Client Credentials, OAuth JWT, and OAuth Username Password authentication.

To configure the global element for Salesforce Data Cloud Connector, follow these steps:

1.  Select the operation in the Studio canvas.

2.  In the configuration screen for the operation, click the plus sign (**+**) next to the
    **Connector configuration** field to access the global element configuration fields.

3.  On the **General** tab, in **Connection**, select the authentication method to configure:

    - [**OAuth Client Credentials**](#oauth-client-credentials)

    - [**OAuth JWT**](#oauth-jwt)

    - [**OAuth Username Password**](#oauth-username-password)

      You can reference a configuration file that contains ANT-style property placeholders
      (recommended), or you can enter your authorization credentials in the global configuration
      properties. For information about the benefits of using property placeholders and how to
      configure them, refer to
      [Anypoint Connector Configuration](https://docs.mulesoft.com/connectors/introduction/intro-connector-configuration-overview).

4.  On the **Advanced** tab, optionally specify reconnection information, including a reconnection
    strategy.

5.  Click **Test Connection** to confirm that Mule can connect with the specified server.

6.  Click **OK**.

### OAuth Client Credentials

OAuth Client Credentials authentication uses OAuth 2.0 with a token endpoint for authentication.

Enter this information on the **General** tab of the **Global Element Properties** screen to
configure OAuth Client Credentials authentication.

<table><colgroup><col> <col></colgroup><thead><tr><th>Field</th><th>Description</th></tr></thead><tbody><tr><td><p><strong>Consumer key</strong></p></td><td><div><div><p>Consumer key for the Salesforce-connected app. See the Salesforce documentation for information about generating a consumer key.</p></div></div></td></tr><tr><td><p><strong>Consumer secret</strong></p></td><td><div><div><p>Your application’s client secret (consumer secret in Remote Access Detail).</p></div></div></td></tr><tr><td><p><strong>Token endpoint</strong></p></td><td><div><div><p>URL pointing to the server responsible for providing the authentication token, for example, <code>https://domain.my.salesforce.com/services/oauth2/token</code>.</p></div></div></td></tr><tr><td><p><strong>Data Space</strong></p></td><td><div><div><p>Filters results from this data space only.</p></div></div></td></tr></tbody></table>

This image shows an example of configuring OAuth Client Credentials authentication.

![OAuth Client Credentials selected in the Connection field with the authentication fields completed on the General tab](/mulesoft/current/en-us/salesforce-data-cloud-connector/latest/_images/salesforce-sdc-studio-oauth-client-credentials.png)

### OAuth JWT

OAuth JWT uses OAuth 2.0 with a JSON Web Token (JWT) request for user authentication.

> [!NOTE] When configuring a Salesforce external client app for OAuth JWT authentication, disable
> **Issue JSON Web Token (JWT)-based access tokens for named users** so that Salesforce returns an
> opaque access token instead of a JWT-formatted access token.

Enter this information on the **General** tab of the **Global Element Properties** screen to
configure OAuth JWT authentication.

<table><colgroup><col> <col></colgroup><thead><tr><th>Field</th><th>Description</th></tr></thead><tbody><tr><td><p><strong>Consumer key</strong></p></td><td><div><div><p>Consumer key for the Salesforce-connected app. See the Salesforce documentation for information about generating a consumer key.</p></div></div></td></tr><tr><td><p><strong>Key store</strong></p></td><td><div><div><p>Path to the keystore that signs data during authentication. See <a href="https://docs.mulesoft.com/salesforce-data-cloud-connector/latest/salesforce-data-cloud-connector-config-topics">Additional Configuration Information</a> on how to generate a keystore file.</p></div></div></td></tr><tr><td><p><strong>Store password</strong></p></td><td><div><div><p>Password for the keystore.</p></div></div></td></tr><tr><td><p><strong>Certificate alias</strong></p></td><td><div><div><p>Alias of the certificate to use if the specified keystore contains multiple certificates.</p></div></div></td></tr><tr><td><p><strong>Subject</strong></p></td><td><div><div><p>Username of the Salesforce user.</p></div></div></td></tr><tr><td><p><strong>Audience url</strong></p></td><td><div><div><p>The URL of the authorization server.</p></div></div></td></tr><tr><td><p><strong>Data Space</strong></p></td><td><div><div><p>Filters results from this data space only.</p></div></div></td></tr></tbody></table>

This image shows an example of configuring OAuth JWT authentication.

![OAuth JWT selected in the Connection field with the authentication fields completed on the General tab](/mulesoft/current/en-us/salesforce-data-cloud-connector/latest/_images/salesforce-sdc-studio-oauth-jwt.png)

### OAuth Username Password

OAuth Username Password authentication uses OAuth 2.0 with a user and password for authentication.

Enter this information on the **General** tab of the **Global Element Properties** screen to
configure OAuth Username Password authentication.

<table><colgroup><col> <col></colgroup><thead><tr><th>Field</th><th>Description</th></tr></thead><tbody><tr><td><p><strong>Consumer key</strong></p></td><td><div><div><p>Consumer key for the Salesforce-connected app. See the Salesforce documentation for information about generating a consumer key.</p></div></div></td></tr><tr><td><p><strong>Consumer secret</strong></p></td><td><div><div><p>Consumer secret for the connector to access Salesforce.</p></div></div></td></tr><tr><td><p><strong>Username</strong></p></td><td><div><div><p>Salesforce username.</p></div></div></td></tr><tr><td><p><strong>Password</strong></p></td><td><div><div><p>Corresponding password.</p></div></div></td></tr><tr><td><p><strong>Audience url</strong></p></td><td><div><div><p>The URL of the authorization server.</p></div></div></td></tr><tr><td><p><strong>Data Space</strong></p></td><td><div><div><p>Filters results from this data space only.</p></div></div></td></tr></tbody></table>

This image shows an example of configuring OAuth Username Password authentication.

![OAuth Username Password selected in the Connection field with the authentication fields completed on the General tab](/mulesoft/current/en-us/salesforce-data-cloud-connector/latest/_images/salesforce-sdc-studio-oauth-user-pass.png)

## Configure Additional Connector Fields

After you configure a global element for Salesforce Data Cloud Connector, configure the other
required fields for the connector. The required fields vary depending on which connector operation
you use.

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

See [Additional Configuration Information](https://docs.mulesoft.com/salesforce-data-cloud-connector/latest/salesforce-data-cloud-connector-config-topics) for more
configuration steps.

## See Also

- [Introduction to Anypoint Connectors](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)

- [Using Anypoint Studio to Configure a Connector](https://docs.mulesoft.com/connectors/introduction/intro-config-use-studio)

- [Salesforce Data Cloud Connector Reference](https://docs.mulesoft.com/salesforce-data-cloud-connector/latest/salesforce-data-cloud-connector-reference)

- [Salesforce Help](https://help.salesforce.com)
