---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: e97c5f4a36b344ce1b05301fba17ca663199effbe7f8e4869167ca76af853b2c
title: Using Anypoint Studio to Configure Tableau Connector 1.1
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/tableau-specialist-connector/latest/tableau-specialist-connector-studio.md
canonical_url: https://docs.mulesoft.com/tableau-specialist-connector/latest/tableau-specialist-connector-studio
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 7037050795717ba90245e0b357181fc3b71773be4dd59d569db0144e715d24a4
description: MuleSoft Documentation Site
products:
  - Tableau Connector
release: "1.1"
latest: true
---
---
product: Tableau Connector
version: 1.1
is-latest-version: true
---

# Using Anypoint Studio to Configure Tableau Connector 1.1

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Anypoint Studio (Studio) editors help you design and update your Mule applications, properties, and
configuration files.

To add and configure a connector in Studio:

1.  [Create a Mule project](#create-mule-project).

2.  [Add the connector to your Mule project](#add-connector-to-project).

3.  [Configure a source for the connector’s flow](#configure-input-source).

4.  [Add a connector operation to the flow](#add-connector-operation).

5.  [Configure a global element for the connector](#configure-global-element).

6.  [Configure the other connector fields](#configure-other-fields).

When you run the connector, you can view the app log to check for problems in real time, as
described in [View the App Log](#view-app-log).

If you are new to configuring connectors in Studio, see
[Using Anypoint Studio to Configure a Connector](https://docs.mulesoft.com/connectors/introduction/intro-config-use-studio).
If, after reading this topic, you need additional information about the connector fields, refer to
the [Tableau Connector Reference](https://docs.mulesoft.com/tableau-specialist-connector/latest/tableau-specialist-connector-reference).

## Create a Mule Project

In Studio, create a new Mule project in which to add and configure the connector:

1.  In Studio, select **File > New > Mule Project**.

2.  Enter a name for your Mule project and click **Finish**.

## Add the Connector to Your Mule Project

Add Anypoint Connector for Tableau (Tableau Connector) to your Mule project to automatically
populate the XML code with the connector’s namespace and schema location and add the required
dependencies to the project’s `pom.xml` file:

1.  In the **Mule Palette** view, click **(X) Search in Exchange**.

2.  In the **Add Dependencies to Project** window, type `tableau specialist` in the search field.

3.  Click **Tableau Specialist Connector** in **Available modules**.

4.  Click **Add**.

5.  Click **Finish**.

Adding a connector to a Mule project in Studio does not make that connector available to other
projects in your Studio workspace.

## Configure a Source

A source initiates a flow when a specified condition is met. You can configure one of these sources
to use with Tableau Connector:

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

6.  On the **General** tab, specify the connection information for the connector.

7.  On the **TLS** tab, optionally specify the TLS information for the connector.

8.  On the **Advanced** tab, optionally specify reconnection information, including a reconnection
    strategy.

9.  Click **Test Connection** to confirm that Mule can connect with the specified server.

10. Click **OK**.

## Add a Connector Operation to the Flow

When you add a connector operation to your flow, you are specifying an action for that connector to
perform.

To add an operation for Tableau Connector, follow these steps:

1.  In the **Mule Palette** view, select **Tableau Specialist** and then select the desired
    operation.

2.  Drag the operation onto the Studio canvas to the right of the source.

## Configure a Global Element for the Connector

When you configure a connector, configure a global element that all instances of that connector in
the app can use. Configuring a global element requires you to provide the authentication credentials
that the connector requires to access the target Tableau system. Tableau Connector supports Hyper
connection for the Hyper configuration, and Basic authentication and PAT authentication for the Rest
configuration.

To configure the global element for Tableau Connector, follow these steps:

1.  Select the operation in the Studio canvas.

2.  In the configuration screen for the operation, click the plus sign (**+**) next to the
    **Connector configuration** field to access the global element configuration fields.

3.  On the **General** tab, in **Connection**, select the authentication method to configure:

    - Hyper Configuration

      - [Hyper Connection](#hyper-connection)

    - Rest Configuration

      - [Basic Authentication](#basic-authentication)

      - [PAT Authentication](#pat-authentication)

    You can reference a configuration file that contains ANT-style property placeholders
    (recommended), or you can enter your authorization credentials in the global configuration
    properties. For information about the benefits of using property placeholders and how to
    configure them, refer to
    [Anypoint Connector Configuration](https://docs.mulesoft.com/connectors/introduction/intro-connector-configuration-overview).

4.  On the **Advanced** tab, optionally specify reconnection information, including a reconnection
    strategy.

5.  Click **Test Connection** to confirm that Mule can connect with the specified server.

6.  Click **OK**.

### Hyper Connection

Enter the following information on the **General** tab of the **Global Element Properties** screen
to configure Hyper Connection:

<table><colgroup><col> <col></colgroup><thead><tr><th>Field</th><th>User Action</th></tr></thead><tbody><tr><td><p><strong>Name</strong></p></td><td><div><div><p>Enter the configuration name.</p></div></div></td></tr><tr><td><p><strong>Working Directory</strong></p></td><td><div><div><p>Directory that is considered the root of every relative path used with this connector. If not provided, the value defaults to the value of the <code>user.home</code> system property. If that system property is not set, then the connector fails to initialize.</p></div></div></td></tr><tr><td><p><strong>Hyperd Directory</strong></p></td><td><div><div><p>Directory that makes the hyperd executable.</p></div></div></td></tr><tr><td><p><strong>Telemetry</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>SEND_USAGE_DATA_TO_TABLEAU</p></li><li><p>DO_NOT_SEND_USAGE_DATA_TO_TABLEAU</p></li></ul></div></div></td></tr></tbody></table>

### Basic Authentication

Enter the following information on the **General** tab of the **Global Element Properties** screen
to configure Basic Authentication:

<table><colgroup><col> <col></colgroup><thead><tr><th>Field</th><th>User Action</th></tr></thead><tbody><tr><td><p><strong>Name</strong></p></td><td><div><div><p>Enter the configuration name.</p></div></div></td></tr><tr><td><p><strong>Server URL</strong></p></td><td><div><div><p>URL of the Tableau server.</p></div></div></td></tr><tr><td><p><strong>API version</strong></p></td><td><div><div><p>API version to use.</p></div></div></td></tr><tr><td><p><strong>Content URL</strong></p></td><td><div><div><p>Content URL (subpath) of the site you sign into.</p></div></div></td></tr><tr><td><p><strong>Username</strong></p></td><td><div><div><p>Username used to initialize the session.</p></div></div></td></tr><tr><td><p><strong>Password</strong></p></td><td><div><div><p>Password used to authenticate the user.</p></div></div></td></tr></tbody></table>

### PAT Authentication

Enter the following information on the **General** tab of the **Global Element Properties** screen
to configure PAT Authentication:

<table><colgroup><col> <col></colgroup><thead><tr><th>Field</th><th>User Action</th></tr></thead><tbody><tr><td><p><strong>Name</strong></p></td><td><div><div><p>Enter the configuration name.</p></div></div></td></tr><tr><td><p><strong>Server URL</strong></p></td><td><div><div><p>URL of the Tableau server.</p></div></div></td></tr><tr><td><p><strong>API version</strong></p></td><td><div><div><p>API version to use.</p></div></div></td></tr><tr><td><p><strong>Content URL</strong></p></td><td><div><div><p>Content URL (subpath) of the site you sign into.</p></div></div></td></tr><tr><td><p><strong>Personal Access Token Name</strong></p></td><td><div><div><p>Personal access token name defined in the Tableau server UI. The personal access token name and personal access token secret are mutually exclusive with the Username and Password fields.</p></div></div></td></tr><tr><td><p><strong>Personal Access Token Secret</strong></p></td><td><div><div><p>Personal access token secret defined in the Tableau UI. The personal access token name and personal access token secret are mutually exclusive with the Username and Password fields.</p></div></div></td></tr></tbody></table>

## Configure Additional Connector Fields

After you configure a global element for Tableau Connector, configure the other required fields for
the connector. The required fields vary depending on which connector operation you use.

## View the App Log

To check for problems, you can view the app log as follows:

- If you’re running the app from Anypoint Platform, the app log output is visible in the Anypoint
  Studio console window.

- If you’re running the app using Mule from the command line, the app log output is visible in your
  OS console.

Unless the log file path is customized in the app’s log file (`log4j2.xml`), you can also view the
app log in the default location `MULE_HOME/logs/<app-name>.log`.

## See Also

- [Introduction to Anypoint Connectors](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)

- [Using Anypoint Studio to Configure a Connector](https://docs.mulesoft.com/connectors/introduction/intro-config-use-studio)

- [Tableau Connector Reference](https://docs.mulesoft.com/tableau-specialist-connector/latest/tableau-specialist-connector-reference)

- [Salesforce Help](https://help.salesforce.com)
