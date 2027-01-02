---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: ebe650f93081bf346233ede759b626e737c7e89e709bd587a42d43d8575235b8
title: Using Studio to Configure LDAP Connector 3.7
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/ldap-connector/latest/ldap-connector-use-studio.md
canonical_url: https://docs.mulesoft.com/ldap-connector/latest/ldap-connector-use-studio
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 9119e8f7e8bc62059efb844cff5ae14f04e898a398fd1eeb8815b077fc6fea6c
description: MuleSoft Documentation Site
products:
  - LDAP Connector
release: "3.7"
latest: true
---
---
product: LDAP Connector
version: 3.7
is-latest-version: true
---

# Using Studio to Configure LDAP Connector 3.7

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
[LDAP Connector Reference](https://docs.mulesoft.com/ldap-connector/latest/ldap-connector-reference).

## Create a Mule Project

In Studio, create a new Mule project in which to add and configure the connector:

1.  In Studio, select **File > New > Mule Project**.

2.  Enter a name for your Mule project and click **Finish**.

## Add the Connector to Your Mule Project

Add Anypoint Connector for Lightweight Directory Access Protocol Connector (LDAP Connector) to your
Mule project to automatically populate the XML code with the connector’s namespace and schema
location and add the required dependencies to the project’s `pom.xml` file:

1.  In the **Mule Palette** view, click **(X) Search in Exchange**.

2.  In **Add Dependencies to Project**, type `ldap` in the search field.

3.  Click **LDAP Connector** in **Available modules**.

4.  Click **Add**.

5.  Click **Finish**.

Adding a connector to a Mule project in Studio does not make that connector available to other
projects in your Studio workspace.

## Configure a Source

A source initiates a flow when a specified condition is met. You can configure one of these sources
to use with LDAP Connector:

- On Modified Objects

  Initiates a flow when an LDAP data object is modified

- On New Objects

  Initiates a flow when a new LDAP data object is created

- HTTP Listener

  Initiates a flow each time it receives a request on the configured host and port

- Scheduler

  Initiates a flow when a time-based condition is met

For example, to configure an **On Modified Objects** source, follow these steps:

1.  In the **Mule Palette** view, select **On Modified objects**.

2.  Drag **On Modified Objects** to the Studio canvas.

3.  If you want to customize the display name, change the value of the **Display Name** field.

4.  In the **Connector configuration** field, either select an existing global element or click the
    plus sign (**+**) to configure a new global element.

5.  On the **General** tab, specify the principal distinguished name (DN) for the connection, the
    authentication mechanism, and the configuration URL.

6.  On the **Advanced** tab, specify reconnection information, including a reconnection strategy.

7.  Click **Test Connection** to confirm that Mule can connect with the specified server.

8.  In the **On Modified Objects** configuration screen, specify a value for the **Base DN** field.

9.  Click **OK**.

## Add a Connector Operation to the Flow

When you add a connector operation to your flow, you are specifying an action for that connector to
perform.

To add an operation for LDAP Connector, follow these steps:

1.  In the **Mule Palette** view, select **LDAP** and then select the desired operation.

2.  Drag the operation onto the Studio canvas, next to the input source.

## Configure a Global Element for the Connector

When you configure a connector, configure a global element that all instances of that connector in
the app can use. Configuring a global element requires you to provide the authentication credentials
that the connector requires to access the target LDAP system.

To configure the global element for LDAP Connector, follow these steps:

1.  Select the operation in the Studio canvas.

2.  In the **General** configuration screen for the operation, click **+** to access the global
    element configuration fields.

3.  In the **General** tab, in **Connection**, select the connection type and then complete the
    associated connection fields.

    For information about configuring the SSL (Deprecated), Secure SSL, and TLS connection types,
    see [Configure an SSL Connection Type (Deprecated)](#ssl-connection-type),
    [Configure a Secure SSL Connection Type](#secure-ssl-connection-type), and
    [Configure a TLS Connection Type](#tls-connection-type).

    You can reference a configuration file that contains ANT-style property placeholders
    (recommended), or you can enter your authorization credentials in the global configuration
    properties. For information about the benefits of using property placeholders and how to
    configure them, see
    [Anypoint Connector Configuration](https://docs.mulesoft.com/connectors/introduction/intro-connector-configuration-overview).

4.  In the **Advanced** tab, optionally specify reconnection information, including a reconnection
    strategy.

5.  Click **Test Connection** to confirm that Mule can connect with the specified server.

6.  Click **OK**.

### Configure an SSL Connection Type (Deprecated)

> [!IMPORTANT] The SSL connection type is deprecated. Use the
> [Secure SSL connection type](#secure-ssl-connection-type) instead, which accepts a Mule TLS
> context factory and supports FIPS 140-3 compliant deployments.

To configure an SSL connection type, use Anypoint Studio to set up an SSL connection in the LDAP
global element:

1.  In the **Connection** field of the global element, select `SSL Configuration`.

2.  Complete the required fields.

Connect to SSL using port 636.

When you set up an SSL connection type, you can set up one custom truststore. To support this
scenario, the connector overrides the JVM default truststore path, which can affect other processes
that depend on that truststore.

### Configure a Secure SSL Connection Type

The Secure SSL connection type uses a Mule TLS context factory for trust store configuration. Use
this connection type for FIPS 140-3 compliant deployments. It is also supported in non-FIPS
environments with any trust store type provided via **TLS Context** field.

To configure a Secure SSL connection type, use Studio to set up a Secure SSL connection in the LDAP
global element:

1.  In the **Connection** field of the global element, select `Secure SSL Configuration`.

2.  In the **TLS Context** field, click the plus sign (**+**) to configure a new TLS context, or
    select an existing one.

3.  In the TLS context, configure your truststore settings, including the truststore path, password,
    and type.

4.  Complete the remaining required fields, including **Principal DN** and **URL**.

5.  Click **Test Connection** to confirm that Mule can connect with the specified server.

6.  Click **OK**.

Connect to Secure SSL using port 636.

### Configure a TLS Connection Type

To configure a TLS connection type, use Studio to set up a TLS connection in the LDAP global
element:

1.  In the **Connection** field of the global element, select `TLS Configuration`.

2.  Select the **Advanced** Tab.

3.  In the **Extended configurations** field, select **Edit inline** and then add the
    `org.mule.module.ldap.trustStorePath` and `org.mule.module.ldap.trustStorePassword` key values.

4.  Ensure that the native LDAP pooling functionality is turned off. For example if using JNDI, do
    not use attributes such as `com.sun.jndi.ldap.connect.pool=true`, which causes problems when
    using TLS.

Connect to TLS using port 389, using `ldap` instead of `ldaps` in the associated URL.

For an example of configuring a TLS connection, see
[Set Up a Common Truststore](https://docs.mulesoft.com/ldap-connector/latest/ldap-connector-examples#set-up-common-truststore).

## Configure Additional Connector Fields

After you configure a global element for LDAP Connector, configure the other required fields for the
connector. The required fields vary depending on which connector operation you use.

## View the App Log

To check for problems, you can view the app log as follows:

- If you’re running the app from Anypoint Platform, the app log output goes to the Anypoint Studio
  console window.

- If you’re running the app using Mule from the command line, the app log output goes to your
  operating system console.

Unless the log file path is customized in the app’s log file (`log4j2.xml`), you can also access the
app log in the default location `MULE_HOME/logs/<app-name>.log`. You can configure the location of
the log path in the app log file `log4j2.xml`.

## Next Step

After configuring Studio, you can try using the [LDAP Connector Examples](https://docs.mulesoft.com/ldap-connector/latest/ldap-connector-examples).

## See Also

- [Using Anypoint Studio to Configure a Connector](https://docs.mulesoft.com/connectors/introduction/intro-config-use-studio)

- [LDAP Connector Reference](https://docs.mulesoft.com/ldap-connector/latest/ldap-connector-reference)

- [Salesforce Help](https://help.salesforce.com)
