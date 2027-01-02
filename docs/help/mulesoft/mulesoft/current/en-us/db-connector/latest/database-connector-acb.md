---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 5692915726c635d8ad95eec4145eb841f27ff8c7d5f13451410902f727eebdd9
title: Using Anypoint Code Builder to Configure Database Connector
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/db-connector/latest/database-connector-acb.md
canonical_url: https://docs.mulesoft.com/db-connector/latest/database-connector-acb
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 26273e01f36b23a2120c525b7a58a79412aa14b9fc640f7cb58f3181689826bb
description: MuleSoft Documentation Site
products:
  - Database Connector
release: "1.16"
latest: true
---
---
product: Database Connector
version: 1.16
is-latest-version: true
---

# Using Anypoint Code Builder to Configure Database Connector

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Cloud IDE (Beta) is scheduled for retirement on August 31, 2026. August 30, 2026 is the last day you
can access Cloud IDE (Beta). Download your projects to work from Desktop IDE. Learn more in
[Migrate a Project from Cloud IDE to Desktop IDE](https://docs.mulesoft.com/anypoint-code-builder/int-import-mule-project#migrate-cloud-to-desktop).

To use Anypoint Code Builder to configure a connector or module, create a basic integration project
in Anypoint Code Builder, add connectors and other components to your Mule application to process
your business logic, and configure the attributes.

## Before You Begin

Before creating an integration project, you must:

- [Set up and access the Anypoint Code Builder web or desktop IDE](https://docs.mulesoft.com/anypoint-code-builder/start-acb)

- Have credentials to access the connector’s API

- Ensure that the Visual Studio Code Extension Pack for Java is installed.

To use this connector, you must be familiar with:

- The connector’s API

- Anypoint Connectors

- Mule runtime engine (Mule)

## Creating a New Integration Project

To create a new integration project:

1.  In the activity bar of the IDE, click the
    ![Anypoint Code Builder icon](/mulesoft/current/en-us/connectors/_images/acb-icon-ms-logo.png) (**Anypoint Code
    Builder**) icon.

2.  From **Quick Actions**, click **Develop an Integration**:

    ![Develop an Integration link highlighted in the Getting started section](/mulesoft/current/en-us/anypoint-code-builder/_images/develop-integration-option-mat.png)

3.  Complete the following in the **Develop an Integration** form:

    <table><colgroup><col> <col></colgroup><thead><tr><th>Attribute</th><th>Value</th></tr></thead><tbody><tr><td><div><div><p><strong>Project Name</strong></p></div></div></td><td><div><div><p>Unique name for your project.</p></div><div><p>This name is used as the title and name of the integration project file. For example, if the project name is "Salesforce Integration," the project file name is <code>salesforce-integration</code>.</p></div></div></td></tr><tr><td><div><div><p><strong>Project Location</strong></p></div></div></td><td><div><div><p>Your home directory or another directory you create. Click <strong>Browse</strong> to select a different directory for the integration project.</p></div><div><p>Don’t create the project within another project directory.</p></div><div><p>See <a href="https://docs.mulesoft.com/anypoint-code-builder/start-add-folders">Adding Folders to Your Home Directory</a>.</p></div></div></td></tr></tbody></table>

4.  Select the type of project to create by selecting either the **Empty Project** or **Template or
    Example** card.

5.  Select the **Mule runtime** and **Java Version** for your app.

6.  Click **Create Project**.

## Adding the Connector to Your Integration Project

Anypoint Connectors provide operations for retrieving, modifying, and sending data to and from
systems.

In addition to the
[built-in connectors](https://docs.mulesoft.com/anypoint-code-builder/acb-reference#builtin-connectors) that Anypoint
Code Builder provides, you can download many other connectors from Anypoint Exchange.

To import a connector from Exchange and add it to your configuration:

1.  In the Explorer view, open the configuration XML file for your project, such as
    `my-project-name.xml`.

2.  Click the
    ![Show Mule graphical mode icon](/mulesoft/current/en-us/anypoint-code-builder/_images/icon-tree-view.png) (**Show
    Mule graphical mode**) icon in the activity bar to open the canvas UI if it doesn’t open
    automatically.

3.  Add the connector the same way you added other components from the canvas UI:

    1.  In the canvas UI, click the
        ![Add component icon](/mulesoft/current/en-us/anypoint-code-builder/_images/icon-plus.png) (**Add component**)
        icon.

    2.  In the **Add Component** panel, click **Connectors**.

    3.  Click the connector name and then click the operation to add, such as **Publish**:

        ![Add Publish operation from Anypoint MQ Connector](/mulesoft/current/en-us/anypoint-code-builder/_images/int-add-connector-operation.png)

        If the connector is not available locally, click the
        ![Search in Exchange icon](/mulesoft/current/en-us/anypoint-code-builder/_images/icon-search-exchange.png)
        (**Search in Exchange**) toggle:

        ![Search in Exchange toggle](/mulesoft/current/en-us/anypoint-code-builder/_images/int-connector-search-exchange.png)

        <table><tbody><tr><td><i data-value="1"></i><b>1</b></td><td>Search locally</td></tr><tr><td><i data-value="2"></i><b>2</b></td><td>Search in Exchange</td></tr></tbody></table>

    4.  Select the connector to add to your project.

    5.  Select the operation from the **Add Component** panel.

Adding a connector to an integration project does not make that connector available to other
projects in your Anypoint Code Builder workspace.

## Configuring the Trigger For the Flow

A trigger (source) initiates a flow when a specified condition is met. You can configure one of
these triggers to use with Database Connector:

- **Database > On Table Row**  
  Initiates a flow by selecting from a table at a regular interval and generates one message per
  obtained row

- **HTTP > Listener**  
  Initiates a flow each time it receives a request on the configured host and port

- **Scheduler**  
  Initiates a flow when a time-based condition is met.

  See [Scheduler (<scheduler/>)](https://docs.mulesoft.com/anypoint-code-builder/acb-component-scheduler).

For example, to configure the **On Table Row** source:

1.  Add the **On Table Row** component to the canvas.

2.  Click the **On Table Row** component on the canvas.

3.  In the **General** tab, configure the following attributes:

    <table><colgroup><col> <col> <col></colgroup><thead><tr><th>UI Field</th><th>Description</th><th>Required</th></tr></thead><tbody><tr><td><p>Table</p></td><td><p>Name of the database table to select from.</p></td><td><p>Yes</p></td></tr><tr><td><p>Watermark column</p></td><td><p>Values taken from this column are used to filter the contents of the next poll, so that only rows with a greater watermark value are processed.</p></td><td><p>No</p></td></tr><tr><td><p>Id column</p></td><td><p>Used in conjunction with <strong>Watermark column</strong>, which is the name of the column to consider as the row ID. If provided, this component ensures that the same row is not processed twice by concurrent polls.</p></td><td><p>No</p></td></tr><tr><td><p>Scheduling strategy</p></td><td><p>Triggers execution of the flow based on a time-based condition. This attribute is not currently enabled in the configuration UI. Configure it in the XML editor. See <a href="#scheduling-strategy">Configuring the Scheduling Strategy in XML</a>.</p></td><td><p>Yes</p></td></tr></tbody></table>

4.  Select the **Advanced** tab to configure the following attributes:

    <table><colgroup><col> <col> <col></colgroup><thead><tr><th>UI Field</th><th>Description</th><th>Required</th></tr></thead><tbody><tr><td><p>Transactional action</p></td><td><div><div><p>Type of joining action that operations can use in transactions:</p></div><div><ul><li><p>NONE (Default)</p></li><li><p>ALWAYS_BEGIN</p></li></ul></div></div></td><td><p>No</p></td></tr><tr><td><p>Transaction type</p></td><td><p>The type of transaction to create (XA or Local). Availability depends on the Mule runtime version. <strong>Local</strong> is the default.</p></td><td><p>No</p></td></tr><tr><td><p>Primary node only</p></td><td><p>Select this option to execute the <strong>On Table Row</strong> trigger only on the primary node when running in a cluster.</p></td><td><p>No</p></td></tr><tr><td><p>Redelivery policy</p></td><td><p>This attribute is not currently enabled in the configuration UI. Configure it in the XML editor. See <a href="https://docs.mulesoft.com/db-connector/latest/database-documentation#RedeliveryPolicy">Redelivery Policy</a>.</p></td><td><p>No</p></td></tr><tr><td><p>Query timeout</p></td><td><p>Indicates the minimum amount of time before the JDBC driver attempts to cancel a running statement. By default, no timeout (<code>0</code>) is used.</p></td><td><p>No</p></td></tr><tr><td><p>Query timeout unit</p></td><td><p>Select the unit of time to use. The default is SECONDS.</p></td><td><p>No</p></td></tr><tr><td><p>Fetch size</p></td><td><p>Indicates how many rows to fetch from the database when rows are read from a <code>ResultSet</code>. This property is required when streaming is set to <code>true</code>, in which case a default value of <code>10</code> is used.</p></td><td><p>No</p></td></tr><tr><td><p>Max rows</p></td><td><p>Sets the limit for the maximum number of rows that any <code>ResultSet</code> object generated by the message processor can contain for the given number. If the limit is exceeded, the excess rows are silently dropped.</p></td><td><p>No</p></td></tr><tr><td><p>Reconnection strategy</p></td><td><p>This attribute is not currently enabled in the configuration UI. Configure it in the XML editor. See <a href="https://docs.mulesoft.com/db-connector/latest/database-documentation#reconnect">Reconnect</a> and <a href="https://docs.mulesoft.com/db-connector/latest/database-documentation#reconnect-forever">Reconnect Forever</a>, and <a href="#configuring-reconnection-strategy">Configuring the Reconnection Strategy in XML</a>.</p></td><td><p>No</p></td></tr></tbody></table>

## Configuring a Connector in XML

Although you can manually code a Mule app in XML, it is more efficient to use Anypoint Code Builder:

- If you manually code a Mule runtime engine (Mule) app in XML from the Anypoint Code Builder XML
  editor, you can access the connector from your app by adding reference statements to both your XML
  Mule flow and the Apache Maven `pom.xml` file.

- If you add the connector in Anypoint Code Builder, Studio automatically populates the XML code
  with the connector’s namespace and schema location and it also adds a dependency to the `pom.xml`
  file.

This example shows how the namespace statements are placed in the `<mule>` XML block:

```xml
<mule xmlns:&lt;value&gt;="http://www.mulesoft.org/schema/mule/&lt;value&gt;"
	xmlns:ee="http://www.mulesoft.org/schema/mule/ee/core"
	xmlns:http="http://www.mulesoft.org/schema/mule/http"
	xmlns:file="http://www.mulesoft.org/schema/mule/file"
	xmlns="http://www.mulesoft.org/schema/mule/core"
	xmlns:doc="http://www.mulesoft.org/schema/mule/documentation"
	xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
	xsi:schemaLocation="http://www.mulesoft.org/schema/mule/core
	http://www.mulesoft.org/schema/mule/core/current/mule.xsd
	http://www.mulesoft.org/schema/mule/file
	http://www.mulesoft.org/schema/mule/file/current/mule-file.xsd
	http://www.mulesoft.org/schema/mule/http
	http://www.mulesoft.org/schema/mule/http/current/mule-http.xsd
	http://www.mulesoft.org/schema/mule/ee/core
	http://www.mulesoft.org/schema/mule/ee/core/current/mule-ee.xsd
	http://www.mulesoft.org/schema/mule/&lt;value&gt;
	http://www.mulesoft.org/schema/mule/&lt;value&gt;/current/mule-&lt;value&gt;.xsd">
```

The Apache Maven `pom.xml` file generated by Anypoint Code Builder contains dependencies for a Mule
app. If you code a Mule app manually, include this XML snippet in your `pom.xml` file to enable
access to this connector:

```xml
<dependency>
  <groupId>{group-id-exchange}</groupId>
  <artifactId>{artifact-id-exchange}</artifactId>
  <version>x.x.x</version>
  <classifier>mule-plugin</classifier>
</dependency>
```

Replace `x.x.x` with the version that corresponds to the connector you are using.

To obtain the most up-to-date `pom.xml` file information:

1.  Go to [Anypoint Exchange](https://www.mulesoft.com/exchange/).

2.  In Exchange, click **Login** and supply your Anypoint Platform username and password.

3.  In Exchange, search for the connector.

4.  Select the connector.

5.  Click **Dependency Snippets**.

## Configuring a Database Connection

Database (Database Connector) can connect to any database for which a JDBC driver is available. The
following XML examples show how to connect to the most popular databases such as Derby, Microsoft
SQL Server, MySQL, Oracle, and a generic database.

### Configuring a Derby Database Connection

In the XML editor, the configuration looks like this:

```xml
<db:config name="Database_Config" >
	<db:derby-connection database="derbyDB" />
</db:config>
```

### Configuring a Generic Connection

In the XML editor, the configuration looks like this:

```xml
<db:config name="Database_Config">
    <db:generic-connection driverClassName="org.h2.Driver"
    url="jdbc:h2:file:/tmp/datasenseDB"/>
</db:config>
```

### Configuring a Microsoft SQL Server Connection

In the XML editor, the configuration looks like this:

```xml
<db:config name="Database_Config">
    <db:mssql-connection
    host="0.0.0.0"
    port="553"
    user="Max"
    password="password"
    databaseName="microsoftDB" />
</db:config>
```

### Configuring a MySQL Database Connection

In the XML editor, the configuration looks like this:

```xml
<db:config name="Database_Config">
  <db:my-sql-connection
  host="0.0.0.0"
  port="3306"
  user="Max"
  password="POWERS"
  database="mysqlDB"/>
</db:config>
```

### Configuring an Oracle Connection

In the XML editor, the configuration looks like this:

```xml
<db:config name="Database_Config">
  <db:oracle-connection
  host="192.168.99.100"
  port="1521" instance="xe"
  user="system"
  password="oracle" />
</db:config>
```

## Configuring the JDBC Driver

After you configure the connections, add the JDBC driver. The following example shows how to add a
driver for MySQL Database:

1.  Add a Maven dependency to your project’s `pom.xml` file:

    ```xml
    <dependency>
        <groupId>mysql</groupId>
        <artifactId>mysql-connector-java</artifactId>
        <version>5.1.48</version>
    </dependency>
    ```

2.  Configure your `pom.xml` file so that Mule exposes the driver dependency to Database Connector:

    ```xml
    <build>
        <plugins>
            <!-- Only used to declare the shared libraries-->
            <plugin>
                <groupId>org.mule.tools.maven</groupId>
                <artifactId>mule-maven-plugin</artifactId>
                <version>1.0.0</version>
                <configuration>
                    <sharedLibraries>
                        <sharedLibrary>
                            <groupId>mysql</groupId>
                            <artifactId>mysql-connector-java</artifactId>
                        </sharedLibrary>
                    </sharedLibraries>
                </configuration>
            </plugin>
        </plugins>
    </build>
    ```

## Adding Components to Your Project

Add components to your integration project to build a flow:

1.  In the **Explorer** view, open the XML file for your project, such as `my-project-name.xml`.

2.  Select **Build a Flow** from the start card to create an empty flow:

    ![Anypoint Code Builder canvas with starting cards with the options to start from scratch, build a flow, or build a subflow](/mulesoft/current/en-us/connectors/_images/acb-build-flow.png)

3.  Change the name of the flow:

    1.  Click **Flow**.

    2.  Click the edit icon.

        ![Arrow pointing to the flow name edit pencil icon](/mulesoft/current/en-us/connectors/_images/acb-change-flow-name.png)

    3.  Enter the flow name, and click the checkmark.

    4.  In the canvas UI, click the
        ![Add component icon](/mulesoft/current/en-us/anypoint-code-builder/_images/icon-plus.png) (**Add component**)
        icon.

    5.  In the **Add Component** panel, search for and select your component from the results. The
        following example shows the **Listener** component from the **HTTP** search results:

        ![Listener component highlighted in the Add Component section](/mulesoft/current/en-us/anypoint-code-builder/_images/main-tutorial-add-first-listener.png)

        The configuration XML file now includes the XML for the HTTP Listener into the `<flow/>`
        element, for example:

        ```XML
        <flow name="getFlights" >
          <http:listener path="" config-ref="" doc:name="Listener" doc:id="ojzfry" />
        </flow>
        ```

## Configuring Component Attributes

After you add components to your integration project, configure the attributes in the component UI,
or configure the attributes directly in the XML code editor.

Connector XML tags start with a namespace followed by an operation, following the syntax
`namespace:operation`, such as `<db:select/>` for a **Select** operation in Anypoint Connector for
Database (Database Connector).

You can use autocomplete from an expression (**fx**) field for a component to select DataWeave
functions from the Core module and other values accepted in this field.

### Configuring the Bulk Delete Operation

This operation enables delete operations to execute at various times using different parameter
bindings and a single database statement.

1.  Add the **Bulk delete** operation to the canvas.

2.  Click the **Bulk delete** component on the canvas.

3.  In the **General** tab, configure the following attributes:

    <table><colgroup><col> <col> <col></colgroup><thead><tr><th>Attribute</th><th>Description</th><th>Required</th></tr></thead><tbody><tr><td><p>Input Parameters</p></td><td><p>A map in which keys are the name of an input parameter to set on the JDBC prepared statement. Each parameter must be referenced in the SQL text using a colon prefix, for example, <code>where id = :myParamName</code>. The map’s values contain the actual assignation for each parameter.</p></td><td><p>No</p></td></tr><tr><td><p>SQL Query Text</p></td><td><p>Text of the SQL query to execute.</p></td><td><p>Yes</p></td></tr></tbody></table>

4.  Select the **Advanced** tab to configure the following attributes:

    <table><colgroup><col> <col> <col></colgroup><thead><tr><th>UI Field</th><th>Description</th><th>Required</th></tr></thead><tbody><tr><td><p>Transactional action</p></td><td><div><div><p>The type of joining action that operations can take for transactions:</p></div><div><ul><li><p>ALWAYS_JOIN</p></li><li><p>JOIN_IF_POSSIBLE (Default)</p></li><li><p>NOT_SUPPORTED</p></li></ul></div></div></td><td><p>No</p></td></tr><tr><td><p>Query timeout</p></td><td><p>Indicates the minimum amount of time before the JDBC driver attempts to cancel a running statement. By default, no timeout (<code>0</code>) is used.</p></td><td><p>No</p></td></tr><tr><td><p>Query timeout unit</p></td><td><p>Select the unit of time to use. The default is SECONDS.</p></td><td><p>No</p></td></tr><tr><td><p>Fetch size</p></td><td><p>Indicates how many rows to fetch from the database when rows are read from a <code>ResultSet</code>. This property is required when streaming is set to <code>true</code>, in which case a default value of <code>10</code> is used.</p></td><td><p>No</p></td></tr><tr><td><p>Max rows</p></td><td><p>Sets the limit for the maximum number of rows that any <code>ResultSet</code> object generated by the message processor can contain for the given number. If the limit is exceeded, the excess rows are silently dropped.</p></td><td><p>No</p></td></tr><tr><td><p>Parameter types</p></td><td><p>Array of <a href="https://docs.mulesoft.com/db-connector/latest/database-documentation#ParameterType">Parameter Type</a>. Use this parameter to optionally specify the type of (one or more) of the parameters in the query. If a value is provided, you’re not required to reference all of the parameters. You can’t reference a parameter that is not present in the input values.</p></td><td><p>No</p></td></tr></tbody></table>

### Configuring the Bulk Insert Operation

This operation enables inserts to execute at various times using different parameter bindings and a
single database statement. This improves performance compared to executing a single insert operation
at various times.

1.  Add the **Bulk insert** operation to the canvas.

2.  Click the **Bulk insert** component on the canvas.

3.  In the **General** tab, configure the following attributes:

    <table><colgroup><col> <col> <col></colgroup><thead><tr><th>Attribute</th><th>Description</th><th>Required</th></tr></thead><tbody><tr><td><p>Input Parameters</p></td><td><p>A map in which keys are the name of an input parameter to set on the JDBC prepared statement. Each parameter must be referenced in the SQL text using a colon prefix, for example, <code>where id = :myParamName</code>. The map’s values contain the actual assignation for each parameter.</p></td><td><p>No</p></td></tr><tr><td><p>SQL Query Text</p></td><td><p>Text of the SQL query to execute.</p></td><td><p>Yes</p></td></tr></tbody></table>

4.  Select the **Advanced** tab to configure the following attributes:

    <table><colgroup><col> <col> <col></colgroup><thead><tr><th>Attribute</th><th>Description</th><th>Required</th></tr></thead><tbody><tr><td><p>Transactional action</p></td><td><div><div><p>The type of joining action that operations can take for transactions:</p></div><div><ul><li><p>ALWAYS_JOIN</p></li><li><p>JOIN_IF_POSSIBLE (Default)</p></li><li><p>NOT_SUPPORTED</p></li></ul></div></div></td><td><p>No</p></td></tr><tr><td><p>Query timeout</p></td><td><p>Indicates the minimum amount of time before the JDBC driver attempts to cancel a running statement. By default, no timeout (<code>0</code>) is used.</p></td><td><p>No</p></td></tr><tr><td><p>Query timeout unit</p></td><td><p>Select the unit of time to use. The default is SECONDS.</p></td><td><p>No</p></td></tr><tr><td><p>Fetch size</p></td><td><p>Indicates how many rows to fetch from the database when rows are read from a <code>ResultSet</code>. This property is required when streaming is set to <code>true</code>, in which case a default value of <code>10</code> is used.</p></td><td><p>No</p></td></tr><tr><td><p>Max rows</p></td><td><p>Sets the limit for the maximum number of rows that any <code>ResultSet</code> object generated by the message processor can contain for the given number. If the limit is exceeded, the excess rows are silently dropped.</p></td><td><p>No</p></td></tr><tr><td><p>Parameter types</p></td><td><p>Array of <a href="https://docs.mulesoft.com/db-connector/latest/database-documentation#ParameterType">Parameter Type</a>. Use this parameter to optionally specify the type of (one or more) of the parameters in the query. If a value is provided, you’re not required to reference all of the parameters. You can’t reference a parameter that is not present in the input values.</p></td><td><p>No</p></td></tr><tr><td><p>Target Variable</p></td><td><p>Name of the variable that stores the operation’s output.</p></td><td><p>No</p></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>Expression that evaluates the operation’s output. The expression outcome is stored in the target variable.</p></div></div></td><td><p>No</p></td></tr><tr><td><p>Error Mappings</p></td><td><div><div><p>Creates custom error types that you map to Mule error types. The mappings can help you further differentiate and group errors in your app. This attribute is not currently enabled in the configuration UI. Configure it in the XML editor. See <a href="https://docs.mulesoft.com/mule-runtime/latest/mule-error-concept">Mule Errors</a>.</p></div></div></td><td><p>No</p></td></tr><tr><td><p>Reconnection Strategy</p></td><td><p>When an operation in a Mule application fails to connect to an external server, the default behavior is for the operation to fail immediately and return a connectivity error. You can modify the default behavior by configuring the reconnection strategy for the operation. This attribute is not currently enabled in the configuration UI. Configure it in the XML editor. See <a href="https://docs.mulesoft.com/db-connector/latest/database-documentation#reconnect">Reconnect</a> and <a href="https://docs.mulesoft.com/db-connector/latest/database-documentation#reconnect">Reconnect Forever</a>, and <a href="#configuring-reconnection-strategy">Configuring the Reconnection Strategy in XML</a>.</p></td><td><p>No</p></td></tr></tbody></table>

### Configuring the Bulk Update Operation

This operation enables updates to execute at various times using different parameter bindings and a
single database statement. This improves performance compared to executing one single update
operation at various times.

1.  Add the **Bulk update** operation to the canvas.

2.  Click the **Bulk update** component on the canvas.

3.  In the **General** tab, configure the following attributes:

    <table><colgroup><col> <col> <col></colgroup><thead><tr><th>Attribute</th><th>Description</th><th>Required</th></tr></thead><tbody><tr><td><p>Input Parameters</p></td><td><p>A map in which keys are the name of an input parameter to set on the JDBC prepared statement. Each parameter must be referenced in the SQL text using a colon prefix, for example, <code>where id = :myParamName</code>. The map’s values contain the actual assignation for each parameter.</p></td><td><p>No</p></td></tr><tr><td><p>SQL Query Text</p></td><td><p>Text of the SQL query to execute.</p></td><td><p>Yes</p></td></tr></tbody></table>

4.  Select the **Advanced** tab to configure the following attributes:

    <table><colgroup><col> <col> <col></colgroup><thead><tr><th>Attribute</th><th>Description</th><th>Required</th></tr></thead><tbody><tr><td><p>Transactional action</p></td><td><div><div><p>The type of joining action that operations can take for transactions:</p></div><div><ul><li><p>ALWAYS_JOIN</p></li><li><p>JOIN_IF_POSSIBLE (Default)</p></li><li><p>NOT_SUPPORTED</p></li></ul></div></div></td><td><p>No</p></td></tr><tr><td><p>Query timeout</p></td><td><p>Indicates the minimum amount of time before the JDBC driver attempts to cancel a running statement. By default, no timeout (<code>0</code>) is used.</p></td><td><p>No</p></td></tr><tr><td><p>Query timeout unit</p></td><td><p>Select the unit of time to use. The default is SECONDS.</p></td><td><p>No</p></td></tr><tr><td><p>Fetch size</p></td><td><p>Indicates how many rows to fetch from the database when rows are read from a <code>ResultSet</code>. This property is required when streaming is set to <code>true</code>, in which case a default value of <code>10</code> is used.</p></td><td><p>No</p></td></tr><tr><td><p>Max rows</p></td><td><p>Sets the limit for the maximum number of rows that any <code>ResultSet</code> object generated by the message processor can contain for the given number. If the limit is exceeded, the excess rows are silently dropped.</p></td><td><p>No</p></td></tr><tr><td><p>Parameter types</p></td><td><p>Array of <a href="https://docs.mulesoft.com/db-connector/latest/database-documentation#ParameterType">Parameter Type</a>. Use this parameter to optionally specify the type of (one or more) of the parameters in the query. If a value is provided, you’re not required to reference all of the parameters. You can’t reference a parameter that is not present in the input values.</p></td><td><p>No</p></td></tr><tr><td><p>Target Variable</p></td><td><p>Name of the variable that stores the operation’s output.</p></td><td><p>No</p></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>Expression that evaluates the operation’s output. The expression outcome is stored in the target variable.</p></div></div></td><td><p>No</p></td></tr><tr><td><p>Error Mappings</p></td><td><div><div><p>Creates custom error types that you map to Mule error types. The mappings can help you further differentiate and group errors in your app. This attribute is not currently enabled in the configuration UI. Configure it in the XML editor. See <a href="https://docs.mulesoft.com/mule-runtime/latest/mule-error-concept">Mule Errors</a>.</p></div></div></td><td><p>No</p></td></tr><tr><td><p>Reconnection Strategy</p></td><td><p>When an operation in a Mule application fails to connect to an external server, the default behavior is for the operation to fail immediately and return a connectivity error. You can modify the default behavior by configuring the reconnection strategy for the operation. This attribute is not currently enabled in the configuration UI. Configure it in the XML editor. See <a href="https://docs.mulesoft.com/db-connector/latest/database-documentation#reconnect">Reconnect</a> and <a href="https://docs.mulesoft.com/db-connector/latest/database-documentation#reconnect">Reconnect Forever</a>, and <a href="#configuring-reconnection-strategy">Configuring the Reconnection Strategy in XML</a>.</p></td><td><p>No</p></td></tr></tbody></table>

### Configuring the Delete Operation

This operation deletes data in a database.

1.  In the **General** tab, configure the following attributes:

    <table><colgroup><col> <col> <col></colgroup><thead><tr><th>Attribute</th><th>Description</th><th>Required</th></tr></thead><tbody><tr><td><p>Input Parameters</p></td><td><p>A map in which keys are the name of an input parameter to set on the JDBC prepared statement. Each parameter must be referenced in the SQL text using a colon prefix, for example, <code>where id = :myParamName</code>. The map’s values contain the actual assignation for each parameter.</p></td><td><p>No</p></td></tr><tr><td><p>SQL Query Text</p></td><td><p>Text of the SQL query to execute.</p></td><td><p>Yes</p></td></tr></tbody></table>

2.  Select the **Advanced** tab to configure the following attributes:

    <table><colgroup><col> <col> <col></colgroup><thead><tr><th>Attribute</th><th>Description</th><th>Required</th></tr></thead><tbody><tr><td><p>Transactional action</p></td><td><div><div><p>The type of joining action that operations can take for transactions:</p></div><div><ul><li><p>ALWAYS_JOIN</p></li><li><p>JOIN_IF_POSSIBLE (Default)</p></li><li><p>NOT_SUPPORTED</p></li></ul></div></div></td><td><p>No</p></td></tr><tr><td><p>Query timeout</p></td><td><p>Indicates the minimum amount of time before the JDBC driver attempts to cancel a running statement. By default, no timeout (<code>0</code>) is used.</p></td><td><p>No</p></td></tr><tr><td><p>Query timeout unit</p></td><td><p>Select the unit of time to use. The default is SECONDS.</p></td><td><p>No</p></td></tr><tr><td><p>Fetch size</p></td><td><p>Indicates how many rows to fetch from the database when rows are read from a <code>ResultSet</code>. This property is required when streaming is set to <code>true</code>, in which case a default value of <code>10</code> is used.</p></td><td><p>No</p></td></tr><tr><td><p>Max rows</p></td><td><p>Sets the limit for the maximum number of rows that any <code>ResultSet</code> object generated by the message processor can contain for the given number. If the limit is exceeded, the excess rows are silently dropped.</p></td><td><p>No</p></td></tr><tr><td><p>Parameter types</p></td><td><p>Array of <a href="https://docs.mulesoft.com/db-connector/latest/database-documentation#ParameterType">Parameter Type</a>. Use this parameter to optionally specify the type of (one or more) of the parameters in the query. If a value is provided, you’re not required to reference all of the parameters. You can’t reference a parameter that is not present in the input values.</p></td><td><p>No</p></td></tr><tr><td><p>Target Variable</p></td><td><p>Name of the variable that stores the operation’s output.</p></td><td><p>No</p></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>Expression that evaluates the operation’s output. The expression outcome is stored in the target variable.</p></div></div></td><td><p>No</p></td></tr><tr><td><p>Error Mappings</p></td><td><div><div><p>Creates custom error types that you map to Mule error types. The mappings can help you further differentiate and group errors in your app. This attribute is not currently enabled in the configuration UI. Configure it in the XML editor. See <a href="https://docs.mulesoft.com/mule-runtime/latest/mule-error-concept">Mule Errors</a>.</p></div></div></td><td><p>No</p></td></tr><tr><td><p>Reconnection Strategy</p></td><td><p>When an operation in a Mule application fails to connect to an external server, the default behavior is for the operation to fail immediately and return a connectivity error. You can modify the default behavior by configuring the reconnection strategy for the operation. This attribute is not currently enabled in the configuration UI. Configure it in the XML editor. See <a href="https://docs.mulesoft.com/db-connector/latest/database-documentation#reconnect">Reconnect</a> and <a href="https://docs.mulesoft.com/db-connector/latest/database-documentation#reconnect">Reconnect Forever</a>, and <a href="#configuring-reconnection-strategy">Configuring the Reconnection Strategy in XML</a>.</p></td><td><p>No</p></td></tr></tbody></table>

### Configuring the Execute DDL Operation

This operation allows execution of DDL queries against a database.

1.  Add the **Execute DDL** operation to the canvas.

2.  Click the **Execute DDL** component on the canvas.

3.  In the **General** tab, in **SQL Query Text**, add text for the SQL query to execute.

4.  Select the **Advanced** tab to configure the following attributes:

    <table><colgroup><col> <col> <col></colgroup><thead><tr><th>Attribute</th><th>Description</th><th>Required</th></tr></thead><tbody><tr><td><p>Transactional action</p></td><td><div><div><p>The type of joining action that operations can take for transactions:</p></div><div><ul><li><p>ALWAYS_JOIN</p></li><li><p>JOIN_IF_POSSIBLE (Default)</p></li><li><p>NOT_SUPPORTED</p></li></ul></div></div></td><td><p>No</p></td></tr><tr><td><p>Query timeout</p></td><td><p>Indicates the minimum amount of time before the JDBC driver attempts to cancel a running statement. By default, no timeout (<code>0</code>) is used.</p></td><td><p>No</p></td></tr><tr><td><p>Query timeout unit</p></td><td><p>Select the unit of time to use. The default is SECONDS.</p></td><td><p>No</p></td></tr><tr><td><p>Fetch size</p></td><td><p>Indicates how many rows to fetch from the database when rows are read from a <code>ResultSet</code>. This property is required when streaming is set to <code>true</code>, in which case a default value of <code>10</code> is used.</p></td><td><p>No</p></td></tr><tr><td><p>Max rows</p></td><td><p>Sets the limit for the maximum number of rows that any <code>ResultSet</code> object generated by the message processor can contain for the given number. If the limit is exceeded, the excess rows are silently dropped.</p></td><td><p>No</p></td></tr><tr><td><p>Parameter types</p></td><td><p>Array of <a href="https://docs.mulesoft.com/db-connector/latest/database-documentation#ParameterType">Parameter Type</a>. Use this parameter to optionally specify the type of (one or more) of the parameters in the query. If a value is provided, you’re not required to reference all of the parameters. You can’t reference a parameter that is not present in the input values.</p></td><td><p>No</p></td></tr><tr><td><p>Target Variable</p></td><td><p>Name of the variable that stores the operation’s output.</p></td><td><p>No</p></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>Expression that evaluates the operation’s output. The expression outcome is stored in the target variable.</p></div></div></td><td><p>No</p></td></tr><tr><td><p>Error Mappings</p></td><td><div><div><p>Creates custom error types that you map to Mule error types. The mappings can help you further differentiate and group errors in your app. This attribute is not currently enabled in the configuration UI. Configure it in the XML editor. See <a href="https://docs.mulesoft.com/mule-runtime/latest/mule-error-concept">Mule Errors</a>.</p></div></div></td><td><p>No</p></td></tr><tr><td><p>Reconnection Strategy</p></td><td><p>When an operation in a Mule application fails to connect to an external server, the default behavior is for the operation to fail immediately and return a connectivity error. You can modify the default behavior by configuring the reconnection strategy for the operation. This attribute is not currently enabled in the configuration UI. Configure it in the XML editor. See <a href="https://docs.mulesoft.com/db-connector/latest/database-documentation#reconnect">Reconnect</a> and <a href="https://docs.mulesoft.com/db-connector/latest/database-documentation#reconnect">Reconnect Forever</a>, and <a href="#configuring-reconnection-strategy">Configuring the Reconnection Strategy in XML</a>.</p></td><td><p>No</p></td></tr></tbody></table>

### Configuring the Execute Script Operation

This operation executes a SQL script in a single database statement. The script is executed as you
provide it, without any parameter binding.

1.  Add the **Execute Script** operation to the canvas.

2.  Click the **Execute Script** component on the canvas.

3.  In the **General** tab, configure the following attributes:

    <table><colgroup><col> <col> <col></colgroup><thead><tr><th>UI Field</th><th>Description</th><th>Required</th></tr></thead><tbody><tr><td><p>SQL Query Text</p></td><td><p>Text for the SQL query to execute.</p></td><td><p>No</p></td></tr><tr><td><p>Script path</p></td><td><p>Specifies the location of a file to load. The file can point to a resource on the classpath or on a disk.</p></td><td><p>No</p></td></tr></tbody></table>

4.  Select the **Advanced** tab to configure the following attributes:

    <table><colgroup><col> <col> <col></colgroup><thead><tr><th>Attribute</th><th>Description</th><th>Required</th></tr></thead><tbody><tr><td><p>Transactional action</p></td><td><div><div><p>The type of joining action that operations can take for transactions:</p></div><div><ul><li><p>ALWAYS_JOIN</p></li><li><p>JOIN_IF_POSSIBLE (Default)</p></li><li><p>NOT_SUPPORTED</p></li></ul></div></div></td><td><p>No</p></td></tr><tr><td><p>Query timeout</p></td><td><p>Indicates the minimum amount of time before the JDBC driver attempts to cancel a running statement. By default, no timeout (<code>0</code>) is used.</p></td><td><p>No</p></td></tr><tr><td><p>Query timeout unit</p></td><td><p>Select the unit of time to use. The default is SECONDS.</p></td><td><p>No</p></td></tr><tr><td><p>Fetch size</p></td><td><p>Indicates how many rows to fetch from the database when rows are read from a <code>ResultSet</code>. This property is required when streaming is set to <code>true</code>, in which case a default value of <code>10</code> is used.</p></td><td><p>No</p></td></tr><tr><td><p>Max rows</p></td><td><p>Sets the limit for the maximum number of rows that any <code>ResultSet</code> object generated by the message processor can contain for the given number. If the limit is exceeded, the excess rows are silently dropped.</p></td><td><p>No</p></td></tr><tr><td><p>Parameter types</p></td><td><p>Array of <a href="https://docs.mulesoft.com/db-connector/latest/database-documentation#ParameterType">Parameter Type</a>. Use this parameter to optionally specify the type of (one or more) of the parameters in the query. If a value is provided, you’re not required to reference all of the parameters. You can’t reference a parameter that is not present in the input values.</p></td><td><p>No</p></td></tr><tr><td><p>Target Variable</p></td><td><p>Name of the variable that stores the operation’s output.</p></td><td><p>No</p></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>Expression that evaluates the operation’s output. The expression outcome is stored in the target variable.</p></div></div></td><td><p>No</p></td></tr><tr><td><p>Error Mappings</p></td><td><div><div><p>Creates custom error types that you map to Mule error types. The mappings can help you further differentiate and group errors in your app. This attribute is not currently enabled in the configuration UI. Configure it in the XML editor. See <a href="https://docs.mulesoft.com/mule-runtime/latest/mule-error-concept">Mule Errors</a>.</p></div></div></td><td><p>No</p></td></tr><tr><td><p>Reconnection Strategy</p></td><td><p>When an operation in a Mule application fails to connect to an external server, the default behavior is for the operation to fail immediately and return a connectivity error. You can modify the default behavior by configuring the reconnection strategy for the operation. This attribute is not currently enabled in the configuration UI. Configure it in the XML editor. See <a href="https://docs.mulesoft.com/db-connector/latest/database-documentation#reconnect">Reconnect</a> and <a href="https://docs.mulesoft.com/db-connector/latest/database-documentation#reconnect">Reconnect Forever</a>, and <a href="#configuring-reconnection-strategy">Configuring the Reconnection Strategy in XML</a>.</p></td><td><p>No</p></td></tr></tbody></table>

### Configuring the Insert Operation

This operation inserts data into a database.

1.  Add the **Insert** operation to the canvas.

2.  Click the **Insert** component on the canvas.

3.  In the **General** tab, configure the following attributes:

    <table><colgroup><col> <col> <col></colgroup><thead><tr><th>Attribute</th><th>Description</th><th>Required</th></tr></thead><tbody><tr><td><p>Input Parameters</p></td><td><p>A map in which keys are the name of an input parameter to set on the JDBC prepared statement. Each parameter must be referenced in the SQL text using a colon prefix, for example, <code>where id = :myParamName</code>. The map’s values contain the actual assignation for each parameter.</p></td><td><p>No</p></td></tr><tr><td><p>SQL Query Text</p></td><td><p>Text of the SQL query to execute.</p></td><td><p>Yes</p></td></tr></tbody></table>

4.  Select the **Advanced** tab to configure the following attributes:

    <table><colgroup><col> <col> <col></colgroup><thead><tr><th>Attribute</th><th>Description</th><th>Required</th></tr></thead><tbody><tr><td><p>Transactional action</p></td><td><div><div><p>The type of joining action that operations can take for transactions:</p></div><div><ul><li><p>ALWAYS_JOIN</p></li><li><p>JOIN_IF_POSSIBLE (Default)</p></li><li><p>NOT_SUPPORTED</p></li></ul></div></div></td><td><p>No</p></td></tr><tr><td><p>Query timeout</p></td><td><p>Indicates the minimum amount of time before the JDBC driver attempts to cancel a running statement. By default, no timeout (<code>0</code>) is used.</p></td><td><p>No</p></td></tr><tr><td><p>Query timeout unit</p></td><td><p>Select the unit of time to use. The default is SECONDS.</p></td><td><p>No</p></td></tr><tr><td><p>Fetch size</p></td><td><p>Indicates how many rows to fetch from the database when rows are read from a <code>ResultSet</code>. This property is required when streaming is set to <code>true</code>, in which case a default value of <code>10</code> is used.</p></td><td><p>No</p></td></tr><tr><td><p>Max rows</p></td><td><p>Sets the limit for the maximum number of rows that any <code>ResultSet</code> object generated by the message processor can contain for the given number. If the limit is exceeded, the excess rows are silently dropped.</p></td><td><p>No</p></td></tr><tr><td><p>Parameter types</p></td><td><p>Array of <a href="https://docs.mulesoft.com/db-connector/latest/database-documentation#ParameterType">Parameter Type</a>. Use this parameter to optionally specify the type of (one or more) of the parameters in the query. If a value is provided, you’re not required to reference all of the parameters. You can’t reference a parameter that is not present in the input values.</p></td><td><p>No</p></td></tr><tr><td><p>Auto Generate Keys</p></td><td><p>Indicates when to make auto-generated keys available for retrieval.</p></td><td><p>No</p></td></tr><tr><td><p>Auto Generated Keys Column Indexes</p></td><td><p>List of column indexes that indicates which auto-generated keys to make available for retrieval. This attribute is not currently enabled in the configuration UI. Configure it in the XML editor. See <a href="https://docs.mulesoft.com/db-connector/latest/database-documentation#insert">Insert</a>.</p></td><td><p>No</p></td></tr><tr><td><p>Auto Generated Keys Column Names</p></td><td><p>List of column names that indicates which auto-generated keys to make available for retrieval. This attribute is not currently enabled in the configuration UI. Configure it in the XML editor. See <a href="https://docs.mulesoft.com/db-connector/latest/database-documentation#insert">Insert</a>.</p></td><td><p>No</p></td></tr><tr><td><p>Target Variable</p></td><td><p>Name of the variable that stores the operation’s output.</p></td><td><p>No</p></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>Expression that evaluates the operation’s output. The expression outcome is stored in the target variable.</p></div></div></td><td><p>No</p></td></tr><tr><td><p>Error Mappings</p></td><td><div><div><p>Creates custom error types that you map to Mule error types. The mappings can help you further differentiate and group errors in your app. This attribute is not currently enabled in the configuration UI. Configure it in the XML editor. See <a href="https://docs.mulesoft.com/mule-runtime/latest/mule-error-concept">Mule Errors</a>.</p></div></div></td><td><p>No</p></td></tr><tr><td><p>Reconnection Strategy</p></td><td><p>When an operation in a Mule application fails to connect to an external server, the default behavior is for the operation to fail immediately and return a connectivity error. You can modify the default behavior by configuring the reconnection strategy for the operation. This attribute is not currently enabled in the configuration UI. Configure it in the XML editor. See <a href="https://docs.mulesoft.com/db-connector/latest/database-documentation#reconnect">Reconnect</a> and <a href="https://docs.mulesoft.com/db-connector/latest/database-documentation#reconnect">Reconnect Forever</a>, and <a href="#configuring-reconnection-strategy">Configuring the Reconnection Strategy in XML</a>.</p></td><td><p>No</p></td></tr></tbody></table>

### Configuring the Query Single Operation

This operation selects a single data record from a database. If you provide a SQL query that returns
more than one row, only the first record is processed and returned. This operation doesn’t use
streaming, which means that immediately after performing the **Query Single** operation, the
complete contents of the selected record is loaded into memory.

1.  Add the **Query Single** operation to the canvas.

2.  Click the **Query Single** component on the canvas.

3.  In the **General** tab, configure the following attributes:

    <table><colgroup><col> <col> <col></colgroup><thead><tr><th>Attribute</th><th>Description</th><th>Required</th></tr></thead><tbody><tr><td><p>Input Parameters</p></td><td><p>A map in which keys are the name of an input parameter to set on the JDBC prepared statement. Each parameter must be referenced in the SQL text using a colon prefix, for example, <code>where id = :myParamName</code>. The map’s values contain the actual assignation for each parameter.</p></td><td><p>No</p></td></tr><tr><td><p>SQL Query Text</p></td><td><p>Text of the SQL query to execute.</p></td><td><p>Yes</p></td></tr></tbody></table>

4.  Select the **Advanced** tab to configure the following attributes:

    <table><colgroup><col> <col> <col></colgroup><thead><tr><th>Attribute</th><th>Description</th><th>Required</th></tr></thead><tbody><tr><td><p>Transactional action</p></td><td><div><div><p>The type of joining action that operations can take for transactions:</p></div><div><ul><li><p>ALWAYS_JOIN</p></li><li><p>JOIN_IF_POSSIBLE (Default)</p></li><li><p>NOT_SUPPORTED</p></li></ul></div></div></td><td><p>No</p></td></tr><tr><td><p>Query timeout</p></td><td><p>Indicates the minimum amount of time before the JDBC driver attempts to cancel a running statement. By default, no timeout (<code>0</code>) is used.</p></td><td><p>No</p></td></tr><tr><td><p>Query timeout unit</p></td><td><p>Select the unit of time to use. The default is SECONDS.</p></td><td><p>No</p></td></tr><tr><td><p>Fetch size</p></td><td><p>Indicates how many rows to fetch from the database when rows are read from a <code>ResultSet</code>. This property is required when streaming is set to <code>true</code>, in which case a default value of <code>10</code> is used.</p></td><td><p>No</p></td></tr><tr><td><p>Max rows</p></td><td><p>Sets the limit for the maximum number of rows that any <code>ResultSet</code> object generated by the message processor can contain for the given number. If the limit is exceeded, the excess rows are silently dropped.</p></td><td><p>No</p></td></tr><tr><td><p>Parameter types</p></td><td><p>Array of <a href="https://docs.mulesoft.com/db-connector/latest/database-documentation#ParameterType">Parameter Type</a>. Use this parameter to optionally specify the type of (one or more) of the parameters in the query. If a value is provided, you’re not required to reference all of the parameters. You can’t reference a parameter that is not present in the input values.</p></td><td><p>No</p></td></tr><tr><td><p>Target Variable</p></td><td><p>Name of the variable that stores the operation’s output.</p></td><td><p>No</p></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>Expression that evaluates the operation’s output. The expression outcome is stored in the target variable.</p></div></div></td><td><p>No</p></td></tr><tr><td><p>Error Mappings</p></td><td><div><div><p>Creates custom error types that you map to Mule error types. The mappings can help you further differentiate and group errors in your app. This attribute is not currently enabled in the configuration UI. Configure it in the XML editor. See <a href="https://docs.mulesoft.com/mule-runtime/latest/mule-error-concept">Mule Errors</a>.</p></div></div></td><td><p>No</p></td></tr><tr><td><p>Reconnection Strategy</p></td><td><p>When an operation in a Mule application fails to connect to an external server, the default behavior is for the operation to fail immediately and return a connectivity error. You can modify the default behavior by configuring the reconnection strategy for the operation. This attribute is not currently enabled in the configuration UI. Configure it in the XML editor. See <a href="https://docs.mulesoft.com/db-connector/latest/database-documentation#reconnect">Reconnect</a> and <a href="https://docs.mulesoft.com/db-connector/latest/database-documentation#reconnect">Reconnect Forever</a>, and <a href="#configuring-reconnection-strategy">Configuring the Reconnection Strategy in XML</a>.</p></td><td><p>No</p></td></tr></tbody></table>

### Configuring the Select Operation

This operation queries data from a database. To prevent loading all the results at once, which can
lead to performance and memory issues, results are streamed automatically. This means that pages of
_fetchSize_ rows are loaded when needed. If this operation is performed inside a transaction (that
is, within a **Try** scope component) and that transaction is closed before consuming the data,
accessing the results that haven’t been loaded fails.

1.  Add the **Select** operation to the canvas.

2.  Click the **Select** component on the canvas.

3.  In the **General** tab, configure the following attributes:

    <table><colgroup><col> <col> <col></colgroup><thead><tr><th>Attribute</th><th>Description</th><th>Required</th></tr></thead><tbody><tr><td><p>Input Parameters</p></td><td><p>A map in which keys are the name of an input parameter to set on the JDBC prepared statement. Each parameter must be referenced in the SQL text using a colon prefix, for example, <code>where id = :myParamName</code>. The map’s values contain the actual assignation for each parameter.</p></td><td><p>No</p></td></tr><tr><td><p>SQL Query Text</p></td><td><p>Text of the SQL query to execute.</p></td><td><p>Yes</p></td></tr></tbody></table>

4.  Select the **Advanced** tab to configure the following attributes:

    <table><colgroup><col> <col> <col></colgroup><thead><tr><th>Attribute</th><th>Description</th><th>Required</th></tr></thead><tbody><tr><td><p>Streaming Strategy</p></td><td><p>This attribute is not currently enabled in the configuration UI. Configure it in the XML editor. See include::connectors::partial$acb-xml-examples.adoc[tag="streaming-strategy"].</p></td><td><p>No</p></td></tr><tr><td><p>Transactional action</p></td><td><div><div><p>The type of joining action that operations can take for transactions:</p></div><div><ul><li><p>ALWAYS_JOIN</p></li><li><p>JOIN_IF_POSSIBLE (Default)</p></li><li><p>NOT_SUPPORTED</p></li></ul></div></div></td><td><p>No</p></td></tr><tr><td><p>Query timeout</p></td><td><p>Indicates the minimum amount of time before the JDBC driver attempts to cancel a running statement. By default, no timeout (<code>0</code>) is used.</p></td><td><p>No</p></td></tr><tr><td><p>Query timeout unit</p></td><td><p>Select the unit of time to use. The default is SECONDS.</p></td><td><p>No</p></td></tr><tr><td><p>Fetch size</p></td><td><p>Indicates how many rows to fetch from the database when rows are read from a <code>ResultSet</code>. This property is required when streaming is set to <code>true</code>, in which case a default value of <code>10</code> is used.</p></td><td><p>No</p></td></tr><tr><td><p>Max rows</p></td><td><p>Sets the limit for the maximum number of rows that any <code>ResultSet</code> object generated by the message processor can contain for the given number. If the limit is exceeded, the excess rows are silently dropped.</p></td><td><p>No</p></td></tr><tr><td><p>Parameter types</p></td><td><p>Array of <a href="https://docs.mulesoft.com/db-connector/latest/database-documentation#ParameterType">Parameter Type</a>. Use this parameter to optionally specify the type of (one or more) of the parameters in the query. If a value is provided, you’re not required to reference all of the parameters. You can’t reference a parameter that is not present in the input values.</p></td><td><p>No</p></td></tr><tr><td><p>Target Variable</p></td><td><p>Name of the variable that stores the operation’s output.</p></td><td><p>No</p></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>Expression that evaluates the operation’s output. The expression outcome is stored in the target variable.</p></div></div></td><td><p>No</p></td></tr><tr><td><p>Error Mappings</p></td><td><div><div><p>Creates custom error types that you map to Mule error types. The mappings can help you further differentiate and group errors in your app. This attribute is not currently enabled in the configuration UI. Configure it in the XML editor. See <a href="https://docs.mulesoft.com/mule-runtime/latest/mule-error-concept">Mule Errors</a>.</p></div></div></td><td><p>No</p></td></tr><tr><td><p>Reconnection Strategy</p></td><td><p>When an operation in a Mule application fails to connect to an external server, the default behavior is for the operation to fail immediately and return a connectivity error. You can modify the default behavior by configuring the reconnection strategy for the operation. This attribute is not currently enabled in the configuration UI. Configure it in the XML editor. See <a href="https://docs.mulesoft.com/db-connector/latest/database-documentation#reconnect">Reconnect</a> and <a href="https://docs.mulesoft.com/db-connector/latest/database-documentation#reconnect">Reconnect Forever</a>, and <a href="#configuring-reconnection-strategy">Configuring the Reconnection Strategy in XML</a>.</p></td><td><p>No</p></td></tr></tbody></table>

### Configuring the Stored Procedure Operation

This operation invokes a stored procedure on the database. When the stored procedure returns one or
more `ResultSet` instances, results are not read all at once. Instead, results are automatically
streamed to prevent performance and memory issues. This behavior means that pages of `_fetchSize_`
rows are loaded lazily when needed. If the **Stored procedure** operation is performed inside a
transaction (for example, in a **Try** scope component), and that transaction is closed before
consuming the data, accessing the results that haven’t been loaded fails.

> [!NOTE] Streaming of stored procedure result sets applies only when the JDBC driver supports
> multiple open result sets (`DatabaseMetaData#supportsMultipleOpenResults()` returns `true`). If
> the driver doesn’t support this capability (for example, the Microsoft SQL Server JDBC driver),
> Database Connector reads every result set fully into memory before the operation returns. Large
> result sets can cause high memory usage.

1.  Add the **Stored Procedure** operation to the canvas.

2.  Click the **Stored Procedure** component on the canvas.

3.  In the **General** tab, configure the following attributes:

    <table><colgroup><col> <col> <col></colgroup><thead><tr><th>UI Field</th><th>Description</th><th>Required</th></tr></thead><tbody><tr><td><p>SQL Query Text</p></td><td><p>Text of the SQL query to execute.</p></td><td><p>Yes</p></td></tr><tr><td><p>Input Parameters</p></td><td><p>A map in which keys are the name of an input parameter to set on the JDBC prepared statement. Each parameter must be referenced in the SQL text using a colon prefix, for example, <code>where id = :myParamName</code>. The map’s values contain the actual assignation for each parameter.</p></td><td><p>No</p></td></tr><tr><td><p>Input-Output Parameters</p></td><td><p>This attribute is not currently enabled in the configuration UI. Configure it in the XML editor. See <a href="https://docs.mulesoft.com/db-connector/latest/database-documentation#storedProcedure">Stored Procedure</a>.</p></td><td><p>No</p></td></tr><tr><td><p>Output Parameters</p></td><td><p>This attribute is not currently enabled in the configuration UI. Configure it in the XML editor. See <a href="https://docs.mulesoft.com/db-connector/latest/database-documentation#storedProcedure">Stored Procedure</a>.</p></td><td><p>No</p></td></tr></tbody></table>

4.  Select the **Advanced** tab to configure the following attributes:

    <table><colgroup><col> <col> <col></colgroup><thead><tr><th>Attribute</th><th>Description</th><th>Required</th></tr></thead><tbody><tr><td><p>Transactional action</p></td><td><div><div><p>The type of joining action that operations can take for transactions:</p></div><div><ul><li><p>ALWAYS_JOIN</p></li><li><p>JOIN_IF_POSSIBLE (Default)</p></li><li><p>NOT_SUPPORTED</p></li></ul></div></div></td><td><p>No</p></td></tr><tr><td><p>Query timeout</p></td><td><p>Indicates the minimum amount of time before the JDBC driver attempts to cancel a running statement. By default, no timeout (<code>0</code>) is used.</p></td><td><p>No</p></td></tr><tr><td><p>Query timeout unit</p></td><td><p>Select the unit of time to use. The default is SECONDS.</p></td><td><p>No</p></td></tr><tr><td><p>Fetch size</p></td><td><p>Indicates how many rows to fetch from the database when rows are read from a <code>ResultSet</code>. This property is required when streaming is set to <code>true</code>, in which case a default value of <code>10</code> is used.</p></td><td><p>No</p></td></tr><tr><td><p>Max rows</p></td><td><p>Sets the limit for the maximum number of rows that any <code>ResultSet</code> object generated by the message processor can contain for the given number. If the limit is exceeded, the excess rows are silently dropped.</p></td><td><p>No</p></td></tr><tr><td><p>Parameter types</p></td><td><p>Array of <a href="https://docs.mulesoft.com/db-connector/latest/database-documentation#ParameterType">Parameter Type</a>. Use this parameter to optionally specify the type of (one or more) of the parameters in the query. If a value is provided, you’re not required to reference all of the parameters. You can’t reference a parameter that is not present in the input values.</p></td><td><p>No</p></td></tr><tr><td><p>Auto Generate Keys</p></td><td><p>Indicates when to make auto-generated keys available for retrieval.</p></td><td><p>No</p></td></tr><tr><td><p>Auto Generated Keys Column Indexes</p></td><td><p>List of column indexes that indicates which auto-generated keys to make available for retrieval. This attribute is not currently enabled in the configuration UI. Configure it in the XML editor. See <a href="https://docs.mulesoft.com/db-connector/latest/database-documentation#insert">Insert</a>.</p></td><td><p>No</p></td></tr><tr><td><p>Auto Generated Keys Column Names</p></td><td><p>List of column names that indicates which auto-generated keys to make available for retrieval. This attribute is not currently enabled in the configuration UI. Configure it in the XML editor. See <a href="https://docs.mulesoft.com/db-connector/latest/database-documentation#insert">Insert</a>.</p></td><td><p>No</p></td></tr><tr><td><p>Target Variable</p></td><td><p>Name of the variable that stores the operation’s output.</p></td><td><p>No</p></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>Expression that evaluates the operation’s output. The expression outcome is stored in the target variable.</p></div></div></td><td><p>No</p></td></tr><tr><td><p>Error Mappings</p></td><td><div><div><p>Creates custom error types that you map to Mule error types. The mappings can help you further differentiate and group errors in your app. This attribute is not currently enabled in the configuration UI. Configure it in the XML editor. See <a href="https://docs.mulesoft.com/mule-runtime/latest/mule-error-concept">Mule Errors</a>.</p></div></div></td><td><p>No</p></td></tr><tr><td><p>Reconnection Strategy</p></td><td><p>When an operation in a Mule application fails to connect to an external server, the default behavior is for the operation to fail immediately and return a connectivity error. You can modify the default behavior by configuring the reconnection strategy for the operation. This attribute is not currently enabled in the configuration UI. Configure it in the XML editor. See <a href="https://docs.mulesoft.com/db-connector/latest/database-documentation#reconnect">Reconnect</a> and <a href="https://docs.mulesoft.com/db-connector/latest/database-documentation#reconnect">Reconnect Forever</a>, and <a href="#configuring-reconnection-strategy">Configuring the Reconnection Strategy in XML</a>.</p></td><td><p>No</p></td></tr></tbody></table>

### Configuring the Update Operation

This operation updates data in a database.

1.  Add the **Update** operation to the canvas.

2.  Click the **Update** component on the canvas.

3.  In the **General** tab, configure the following attributes:

    <table><colgroup><col> <col> <col></colgroup><thead><tr><th>Attribute</th><th>Description</th><th>Required</th></tr></thead><tbody><tr><td><p>Input Parameters</p></td><td><p>A map in which keys are the name of an input parameter to set on the JDBC prepared statement. Each parameter must be referenced in the SQL text using a colon prefix, for example, <code>where id = :myParamName</code>. The map’s values contain the actual assignation for each parameter.</p></td><td><p>No</p></td></tr><tr><td><p>SQL Query Text</p></td><td><p>Text of the SQL query to execute.</p></td><td><p>Yes</p></td></tr></tbody></table>

4.  Select the **Advanced** tab to configure the following attributes:

    <table><colgroup><col> <col> <col></colgroup><thead><tr><th>Attribute</th><th>Description</th><th>Required</th></tr></thead><tbody><tr><td><p>Transactional action</p></td><td><div><div><p>The type of joining action that operations can take for transactions:</p></div><div><ul><li><p>ALWAYS_JOIN</p></li><li><p>JOIN_IF_POSSIBLE (Default)</p></li><li><p>NOT_SUPPORTED</p></li></ul></div></div></td><td><p>No</p></td></tr><tr><td><p>Query timeout</p></td><td><p>Indicates the minimum amount of time before the JDBC driver attempts to cancel a running statement. By default, no timeout (<code>0</code>) is used.</p></td><td><p>No</p></td></tr><tr><td><p>Query timeout unit</p></td><td><p>Select the unit of time to use. The default is SECONDS.</p></td><td><p>No</p></td></tr><tr><td><p>Fetch size</p></td><td><p>Indicates how many rows to fetch from the database when rows are read from a <code>ResultSet</code>. This property is required when streaming is set to <code>true</code>, in which case a default value of <code>10</code> is used.</p></td><td><p>No</p></td></tr><tr><td><p>Max rows</p></td><td><p>Sets the limit for the maximum number of rows that any <code>ResultSet</code> object generated by the message processor can contain for the given number. If the limit is exceeded, the excess rows are silently dropped.</p></td><td><p>No</p></td></tr><tr><td><p>Parameter types</p></td><td><p>Array of <a href="https://docs.mulesoft.com/db-connector/latest/database-documentation#ParameterType">Parameter Type</a>. Use this parameter to optionally specify the type of (one or more) of the parameters in the query. If a value is provided, you’re not required to reference all of the parameters. You can’t reference a parameter that is not present in the input values.</p></td><td><p>No</p></td></tr><tr><td><p>Auto Generate Keys</p></td><td><p>Indicates when to make auto-generated keys available for retrieval.</p></td><td><p>No</p></td></tr><tr><td><p>Auto Generated Keys Column Indexes</p></td><td><p>List of column indexes that indicates which auto-generated keys to make available for retrieval. This attribute is not currently enabled in the configuration UI. Configure it in the XML editor. See <a href="https://docs.mulesoft.com/db-connector/latest/database-documentation#insert">Insert</a>.</p></td><td><p>No</p></td></tr><tr><td><p>Auto Generated Keys Column Names</p></td><td><p>List of column names that indicates which auto-generated keys to make available for retrieval. This attribute is not currently enabled in the configuration UI. Configure it in the XML editor. See <a href="https://docs.mulesoft.com/db-connector/latest/database-documentation#insert">Insert</a>.</p></td><td><p>No</p></td></tr><tr><td><p>Target Variable</p></td><td><p>Name of the variable that stores the operation’s output.</p></td><td><p>No</p></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>Expression that evaluates the operation’s output. The expression outcome is stored in the target variable.</p></div></div></td><td><p>No</p></td></tr><tr><td><p>Error Mappings</p></td><td><div><div><p>Creates custom error types that you map to Mule error types. The mappings can help you further differentiate and group errors in your app. This attribute is not currently enabled in the configuration UI. Configure it in the XML editor. See <a href="https://docs.mulesoft.com/mule-runtime/latest/mule-error-concept">Mule Errors</a>.</p></div></div></td><td><p>No</p></td></tr><tr><td><p>Reconnection Strategy</p></td><td><p>When an operation in a Mule application fails to connect to an external server, the default behavior is for the operation to fail immediately and return a connectivity error. You can modify the default behavior by configuring the reconnection strategy for the operation. This attribute is not currently enabled in the configuration UI. Configure it in the XML editor. See <a href="https://docs.mulesoft.com/db-connector/latest/database-documentation#reconnect">Reconnect</a> and <a href="https://docs.mulesoft.com/db-connector/latest/database-documentation#reconnect">Reconnect Forever</a>, and <a href="#configuring-reconnection-strategy">Configuring the Reconnection Strategy in XML</a>.</p></td><td><p>No</p></td></tr></tbody></table>

## XML Examples

### Configuring the Reconnection Strategy in XML

The following is an XML example of a standard reconnection strategy setting the count of
reconnection attempts before failing to `5` and setting `failsDeployment` to true, which causes the
application deployment to fail if the connection test fails. Because a frequency is not specified,
the retry interval is the default of every 2000 ms:

```xml
<db:config name="Database_Config" doc:name="Database Config" doc:id="79ae8d0f-e0af-4901-961d-b80befbf3f86" >
	<db:data-source-connection >
		<reconnection failsDeployment="true" >
           <reconnect count="5"/>
        </reconnection>
	</db:data-source-connection>
</db:config>
```

The following is an XML example of a reconnect forever strategy where the connector attempts to
reconnect every 4000 ms for as long as the application runs:

```xml
<db:config name="Database_Config1" doc:name="Database Config" doc:id="c0aaf1dd-ab6e-49ee-9e4d-8b5799945cc9">
    <db:data-source-connection>
        <reconnection failsDeployment="true">
            <reconnection>
                <reconnect-forever frequency="4000"/>
            </reconnection>
        </reconnection>
    </db:data-source-connection>
</db:config>
```

### Configuring the Streaming Strategy in XML

You can configure how Mule handles streams with streaming strategies.

### File-Stored Repeatable Stream

The following is an XML example of reading a file that is configured with a 1 MB buffer:

```xml
<file:read path="bigFile.json">
  <repeatable-file-store-stream
    inMemorySize="1"
    bufferUnit="MB"/>
</file:read>
```

If you consistently process a file that’s no larger than 10 KB, you can save memory by reducing the
`inMemorySize` attribute:

```xml
<file:read path="smallFile.json">
  <repeatable-file-store-stream
    inMemorySize="10"
    bufferUnit="KB"/>
 </file:read>
```

### In-Memory Repeatable Stream

The following XML example shows an in-memory repeatable stream with a 512 KB initial size, which
grows at a rate of 256 KB and allows up to 2000 KB (2 MB) of content in memory:

```xml
<file:read path="exampleFile.json">
  <repeatable-in-memory-stream
    initialBufferSize="512"
    bufferSizeIncrement="256"
    maxInMemorySize="2000"
    bufferUnit="KB"/>
</file:read>
```

### Configuring the Scheduling Strategy in XML

### Fixed Frequency

This is an example of the fixed frequency scheduling strategy XML using the default values:

```xml
<flow name="db-connector-acbFlow" doc:id="1c863ef7-d9e6-48ab-be8e-f1465d2b619d" >
	<db:listener doc:name="On Table Row" doc:id="81d4cf34-bb0d-497c-bc3f-316f4e79ad85" >
		<scheduling-strategy >
			<fixed-frequency frequency="1000" startDelay="0" timeUnit="MILLISECONDS"/>
		</scheduling-strategy>
	</db:listener>
</flow>
```

### Cron

For more complex scheduling strategies, you can use a cron expression:

```xml
<flow name="db-connector-acbFlow" doc:id="1c863ef7-d9e6-48ab-be8e-f1465d2b619d" >
	<db:listener doc:name="On Table Row" doc:id="81d4cf34-bb0d-497c-bc3f-316f4e79ad85" >
    <scheduling-strategy>
      <cron expression="0 0 12 * * ?" timeZone="America/Los_Angeles"/>
    </scheduling-strategy>
  </db:listener>
</flow>
```

## Creating a New Configuration XML File

Anypoint Code Builder creates the initial Mule configuration XML file in `src/main/mule` within the
Mule project. This file contains global configurations and flow structures.

You can create additional configuration files, for example, to store global configurations.

To create a new XML configuration file:

1.  In the Explorer view, right-click the **mule** folder (`src/main/mule`) and select **New File**.

    Alternatively, use the menu.

    Show me how

    Select the `mule` folder, and then:

    - In the desktop IDE, select **File** > **New Mule Configuration File**.

    - In the cloud IDE, click the ![](/mulesoft/current/en-us/anypoint-code-builder/_images/icon-menu.png) (menu)
      icon, and select **File** > **New File**.

2.  Enter a name for the new file with the `.xml` extension.

3.  In the Editor view for the new file, press Ctrl+Space to display available options.

4.  Select **Empty mule configuration**:

    ![New Mule configuration option in auto-correct](/mulesoft/current/en-us/anypoint-code-builder/_images/int-new-mule-config.png)

    This command adds the following code to the file:

    ```xml
    <?xml version="1.0" encoding="UTF-8"?>
    <mule xmlns="http://www.mulesoft.org/schema/mule/core" xmlns:doc="http://www.mulesoft.org/schema/mule/documentation"
        xmlns:ee="http://www.mulesoft.org/schema/mule/ee/core"
        xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
        xsi:schemaLocation="http://www.mulesoft.org/schema/mule/core http://www.mulesoft.org/schema/mule/core/current/mule.xsd
        http://www.mulesoft.org/schema/mule/ee/core http://www.mulesoft.org/schema/mule/ee/core/current/mule-ee.xsd">

    </mule>
    ```

## See Also

- [Anypoint Code Builder Overview](https://docs.mulesoft.com/anypoint-code-builder/)

- [Creating Integrations](https://docs.mulesoft.com/anypoint-code-builder/int-create-integrations)

- [Using Anypoint Code Builder to Configure a Connector](https://docs.mulesoft.com/connectors/introduction/intro-config-use-acb)

- [Anypoint Code Builder Components and Commands Reference](https://docs.mulesoft.com/anypoint-code-builder/acb-reference)

- [Defining and Securing Properties for a Mule Application](https://docs.mulesoft.com/anypoint-code-builder/int-create-secure-configs)

- [Triggering Flows in Your Development Environment](https://docs.mulesoft.com/anypoint-code-builder/int-trigger-flows)

- [Configuring Components](https://docs.mulesoft.com/anypoint-code-builder/int-configure-components)

- [Debugging Mule Applications](https://docs.mulesoft.com/anypoint-code-builder/int-debug-mule-apps)

- [Salesforce Help](https://help.salesforce.com)

- [Database Connector Reference](https://docs.mulesoft.com/db-connector/latest/database-documentation)

- [Configure Streaming Strategies](https://docs.mulesoft.com/mule-runtime/latest/streaming-about)
