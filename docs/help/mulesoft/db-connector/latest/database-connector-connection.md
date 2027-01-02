---
product: Database Connector
version: 1.16
is-latest-version: true
---

# Configure a Database Connection

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Anypoint Connector for Database (Database Connector) can connect to any database for which a JDBC
driver is available. The following examples show how to connect to the most popular databases such
as Derby, Microsoft SQL Server, MySQL, Oracle, and a generic database. Additionally, for advanced
uses cases, there are examples showing how to connect to a global data source, configure a JDBC
driver, configure connection pooling, and connect to an Oracle database with TNS, both in Anypoint
Studio and the XML editor.

## Configure a Data Source Reference Connection

Database Connector generates a JDBC data source by using the parameter values you provide when you
configure the **Generic Connection** field. If you want to create your own data source and use it to
connect to a database, configure the **Data Source Reference Connection** field.

The following example shows how to use Anypoint Studio to configure a data source reference
connection to a Derby database:

1.  In Studio, in the `src/main/resources` folder, create a `datasource-config.xml` bean file to
    define a custom `enhydra` data source that connects to a Derby database:

    datasource-config.xml File

    ```xml
    <?xml version="1.0" encoding="UTF-8"?>
    <beans xmlns="http://www.springframework.org/schema/beans"
           xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
                 xsi:schemaLocation="
                   http://www.springframework.org/schema/beans http://www.springframework.org/schema/beans/spring-beans-current.xsd">
    <bean id="jdbcDataSource" class="org.enhydra.jdbc.standard.StandardDataSource"
     destroy-method="shutdown">
       <property name="driverName" value="org.apache.derby.jdbc.EmbeddedDriver"/>
       <property name="url" value="jdbc:derby:muleEmbeddedDB;create=true"/>
    </bean>
    </beans>
    ```

2.  Return to your Mule flow, go to the **Global Elements** view, and click **Create** to open the
    **Choose Global Type** window.

3.  In the **Filter** field, type `spring`, select **Spring Config**, and click **OK**.

4.  In the **Spring Config** window **Files** field, add `datasource-config.xml` to reference the
    spring configuration file with the Spring module.

5.  Click **OK**.

The following screenshot shows the configuration:

![Spring Configuration Data Source](_images/database-spring-configuration.png)

Figure 1. Spring Configuration Data Source

6.  In the **Global Elements** view, click **Create** to open the **Choose Global Type** window.

7.  In the **Filter** field, type `database`, select **Database Config**, and click **OK**.

8.  In the **Database Config** window, for the **Connection** field, select **Data Source Reference
    Connection**.

9.  Click **Configure** to add the required JDBC driver and select either:

    - **Use local file**  
      Install the library using a local file.

    - **Add Maven dependency**  
      Install a Maven dependency to add to the project.

10. For **Data source ref**, add the bean ID `jdbcDataSource` created in the `datasource-config.xml`
    bean file.

11. Click **Test Connection** to confirm that Mule can connect to the database.

12. Click **OK**.

The following screenshot shows the configuration:

![The Data Source Reference Connection global configuration](_images/database-datasource-connection.png)

Figure 2. Data Source Reference Connection

In the XML editor, both the spring and database configurations look like this:

```xml
<spring:config name="datasource" files="datasource-config.xml" />

<db:config name="Database_Config">
   <db:data-source-connection dataSourceRef="jdbcDataSource" />
</db:config>
```

## Configure a Data Source Reference Connection When in XA Transaction Mode

If your Mule app requires operations bound to XA transactions, and connection pooling is enabled for
the database configuration in use, the default connection pool implementation for Data Source
Reference Connection is Enhydra XAPool.

Enhydra XAPool does not support prepared statements. To execute these operations use the Bitronix
connection pool. Refer to
[Configuring the Bitronix Transaction Manager](../../mule-runtime/latest/using-bitronix-to-manage-transactions#configuring-the-bitronix-transaction-manager)
documentation for details.

> [!NOTE] When using XA transactions, you must provide an `XADataSource` object in the JDBC data
> source spring bean configuration file of your app.

The following example shows how to configure a **Data Source Reference Connection** for a Derby
database when in XA transaction mode:

1.  In Studio, in the `src/main/resources` folder, create a `datasource-config.xml` spring bean
    file.

2.  Add the `XADataSource` object to the end of the class `org.enhydra.jdbc.standard.Standard`, for
    example, `class="org.enhydra.jdbc.standard.StandardXaDataSource`:

    datasource-config.xml File

    ```xml
    <?xml version="1.0" encoding="UTF-8"?>
    <beans xmlns="http://www.springframework.org/schema/beans"
           xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
                 xsi:schemaLocation="
                   http://www.springframework.org/schema/beans http://www.springframework.org/schema/beans/spring-beans-current.xsd">

        <bean id="jdbcDataSource" class="org.enhydra.jdbc.standard.StandardXaDataSource" destroy-method="shutdown">
            <property name="driverName" value="org.apache.derby.jdbc.EmbeddedDriver"/>
            <property name="url" value="jdbc:derby:muleEmbeddedDB;create=true"/>
        </bean>

    </beans>
    ```

3.  Return to your Mule flow and navigate to **Global Elements** > **Create** to open the **Choose
    Global Type** window.

4.  In **Filter**, type `spring`, select **Spring Config**, and click **OK**.

5.  In **Spring Config** > **Files**, add `datasource-config.xml` to reference the Spring
    configuration file with the Spring module.

6.  Click **OK**.

![Spring Configuration window with datasource-config.xml configure in Files field](_images/database-spring-configuration.png)

8.  In **Global Elements**, click **Create** to open the **Choose Global Type** window.

9.  In **Filter**, type `database`, select **Database Config**, and click **OK**.

10. In **Database Config** > **Connection**, select **Data Source Reference Connection**.

11. Click **Configure** to add the required JDBC driver and select either:

    - **Use local file**  
      Install the library using a local file.

    - **Add Maven dependency**  
      Install a Maven dependency to add to the project.

12. For **Data source ref**, add the bean ID `jdbcDataSource` created in the `datasource-config.xml`
    bean file.

13. In the **Advanced** tab, configure the **Pooling profile**, **Column types**, and
    **Reconnection** fields.

14. Click **Test Connection** to confirm that Mule can connect to the database.

15. Click **OK**.

In the XML editor, both the Spring and database configurations look like this:

```xml
<spring:config name="spring-beans" files="datasource-spring-beans.xml"/>

<db:config name="db-datasource">
    <db:data-source-connection dataSourceRef="jdbcDataSource">
        <reconnection failsDeployment="true">
            <reconnect frequency="4000" count="4"/>
        </reconnection>
        <db:column-types>
            <db:column-type id="124"
                            typeName="column_type"
                            className="class_name"/>
        </db:column-types>
        <db:pooling-profile maxPoolSize="6" minPoolSize="1"
                            acquireIncrement="2"
                            maxWait="1" maxWaitUnit="MINUTES"/>
    </db:data-source-connection>
</db:config>
```

## Configure a Derby Connection

Use the **Derby Connection** field type to connect to a Derby database.

The following example shows how to configure the connection in Anypoint Studio:

1.  In Studio, navigate to the **Global Elements** view.

2.  Click **Create** to open the **Choose Global Type** view.

3.  In the **Filter** field, type `database`, select **Database Config**, and click **OK**.

4.  In the **Database Config** window, for the **Connection** field, select **Derby Connection**.

5.  Click **Configure** to add the required Derby JDBC driver and select one of:

    - **Add recommended library**  
      Install the recommended library.

    - **Use local file**  
      Install the library using a local file.

    - **Add Maven dependency**  
      Install a Maven dependency to add to the project.

6.  Set **Database** to `derbyDB` and **Subsub protocol** to `directory`.

7.  On the **Transactions** tab, optionally specify the transaction isolation, or XA transactions
    when connecting to the database.

8.  On the **Advanced** tab, optionally specify connection pooling and reconnection information,
    including a reconnection strategy.

9.  Click **Test Connection** to confirm that Mule can connect to the database.

10. Click **OK**.

The following screenshot shows the configuration in Studio:

![The Derby Connection global configuration](_images/database-derby-connection.png)

Figure 3. Derby Connection configuration

In the XML editor, the configuration looks like this:

```xml
<db:config name="Database_Config" >
		<db:derby-connection database="derbyDB" />
	</db:config>
```

## Configure a Generic Connection

Use the **Generic Connection** field type to connect to:

- A database for which MuleSoft does not provide a specific connection type

- A supported database in which you are using custom options that are not included in the connection
  types

The following example shows how to connect to an H2 database in Anypoint Studio:

1.  In Studio, navigate to the **Global Elements** view.

2.  Click **Create** to open the **Choose Global Type** view.

3.  In the **Filter** field, type `database`, select **Database Config**,and click **OK**.

4.  In the **Database Config** window, for the **Connection** field select **Generic Connection**.

5.  Click **Configure** to add the required JDBC driver and select either:

    - **Use local file**  
      Install the library using a local file.

    - **Add Maven dependency**  
      Install a Maven dependency to add to the project.

6.  Set **URL** to `jdbc:h2:file:/tmp/datasenseDBand` and **Driver class name** to `org.h2.Driver`.

7.  Click **Test Connection** to validate the connection with the database.

8.  Click **OK**.

The following screenshot shows the configuration in Studio:

![The Generic Connection global configuration](_images/database-generic-connection.png)

Figure 4. Generic Connection configuration

In the XML editor, the configuration looks like this:

```xml
<db:config name="Database_Config">
    <db:generic-connection driverClassName="org.h2.Driver"
    url="jdbc:h2:file:/tmp/datasenseDB"/>
</db:config>
```

## Configure a Microsoft SQL Server Connection

Use the **Microsoft SQL Server Connection** field type to connect to a Microsoft SQL Server
database.

The following example shows how to configure the connection in Anypoint Studio:

1.  In Studio, navigate to the **Global Elements** view.

2.  Click **Create** to open the **Choose Global Type** view.

3.  In the **Filter** field, type `database`, select **Database Config**, and click **OK**.

4.  In the **Database Config** window, for the **Connection** field, select **Microsoft SQL Server
    Connection**.

5.  Click **Configure** to add the required Microsoft SQL Server driver and select one of:

    - **Add recommended library**  
      Install the recommended library.

    - **Use local file**  
      Install the library using a local file.

    - **Add Maven dependency**  
      Install a Maven dependency to add to the project.

6.  Set **Host** to `0.0.0.0`, **Port** to `553`, **User** to `Max`, **Password** to `password` and
    **Database name** to `microsoftDB`.

7.  On the **Transactions** tab, optionally specify the transaction isolation, or XA transactions
    when connecting to the database.

8.  On the **Advanced** tab, optionally specify connection pooling and reconnection information,
    including a reconnection strategy.

9.  Click **Test Connection** to confirm that Mule can connect to the database.

10. Click **OK**.

The following screenshot shows the configuration in Studio:

![The Microsoft SQL Server Connection global configuration](_images/database-mssql-connection.png)

Figure 5. Microsoft SQL Server Connection configuration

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

## Configure a MySQL Database Connection

Use the **MySQL Connection** field type to connect to a MySQL database.

The following example shows how to configure the connection in Anypoint Studio:

1.  In Studio, navigate to the **Global Elements** view.

2.  Click **Create** to open the **Choose Global Type** view.

3.  In the **Filter** field, type `database`, select **Database Config**, and click **OK**.

4.  In the **Database Config** window, for the **Connection** field, select **MySQL Connection**.

5.  Click **Configure** to add the required MySQL JDBC driver and select one of:

    - **Add recommended library**  
      Install the recommended library.

    - **Use local file**  
      Install the library using a local file.

    - **Add Maven dependency**  
      Install a Maven dependency to add to the project.

6.  Set **Host** to `0.0.0.0`, **Port** to `3306`, **User** to `Max`, **Password** to `password`,
    and **Database** to `someSchema`.

7.  On the **Transactions** tab, optionally specify the transaction isolation, or XA transactions
    when connecting to the database.

8.  On the **Advanced** tab, optionally specify connection pooling and reconnection information,
    including a reconnection strategy.

9.  Click **Test Connection** to confirm that Mule can connect to the database.

10. Click **OK**.

The following screenshot shows the configuration in Studio:

![The MySQL Connection global configuration](_images/database-mysql-connection.png)

Figure 6. MySQL Connection configuration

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

## Configure an Oracle Connection

Use the **Oracle Connection** field type to connect to an Oracle database.

The following example shows how to configure the connection in Anypoint Studio:

1.  In Studio, navigate to the **Global Elements** view.

2.  Click **Create** to open the **Choose Global Type** view.

3.  In the **Filter** field, type `database`, select **Database Config** and click **OK**.

4.  In the **Database Config** window, for the **Connection** field, select **Oracle Connection**.

5.  Click **Configure** to add the required Oracle JDBC driver and select either:

    - **Use local file**  
      Install the library using a local file.

    - **Add Maven dependency**  
      Install a Maven dependency to add to the project.

6.  Set **Host** to `192.168.99.100`, **Port** to `1521`, **User** to `system`, **Password** to
    `oracle`, and **Instance** to `xe`.

7.  On the **Transactions** tab, optionally specify the transaction isolation, or XA transactions
    when connecting to the database.

8.  On the **Advanced** tab, optionally specify connection pooling and reconnection information,
    including a reconnection strategy.

9.  Click **Test Connection** to confirm that Mule can connect to the database.

10. Click **OK**.

The following screenshot shows the configuration in Studio:

![The Oracle Connection global configuration](_images/database-oracle-connection.png)

Figure 7. Oracle Connection configuration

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

## Configure the JDBC Driver

After you configure the connections, add the JDBC driver. The following example shows how to add a
driver for the MySQL database:

1.  In Studio, add the driver using either of the following options:

    - In the **Database Config** window, click **Configure**, select **Add Maven dependency**, and
      pick the dependency:

      ![Pick Maven dependency](_images/database-dependency.png)

      Figure 8. Pick Maven dependency

    - Add the dependency directly to your project’s `pom.xml` file:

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

## Configure Connection Pools

Establishing connections is costly in terms of connectors, the relational database management system
(RDBMS) network, and processing overhead. Database Connector supports the use of pooling profiles
that enable you to build a connection pool. This is a group of established connections that the
connector can use to perform required operations without having to establish new connections every
time.

When you configure the **Pooling profile** field in the global element of your application, deselect
the **Test connection on checkout** field to improve the connector performance with connection
pooling. If you leave the field selected as default (`TRUE`), every time a connection is checked out
of the pool, the connection pool performs connectivity checks against the database, which increases
the time required for each operation to complete. For IBM i with the JT400 driver, leave the field
selected so the pool can replace a connection after IBM i ends the server job. See
[Configure Connection Pooling for the IBM i JT400 Driver](#connection-pooling). Long-running
operations, large results, and an unresponsive database can still exhaust this pool. See
[Avoid Connection Pool Exhaustion](#connection-pool-exhaustion).

All connection type configurations accept the **Pooling profile** field configuration. In JDBC,
pooling occurs at the data source level, so to enable pooling, you have to configure the global data
source.

The following example shows how to configure a pooling profile for an Oracle database connection
with the **Test connection on checkout** field set to `FALSE`:

1.  In the **Database Config** window, in the **Advanced** tab, for **Pooling profile** select
    **Edit inline**.

2.  Set the following fields:

    - **Max pool size**: `30`

    - **Min pool size**: `4`

    - **Acquire increment**: `1`

    - **Prepared statement cache size** `5`

    - **Max wait**: `0`

    - **Max wait unit**: `SECONDS (Default)`

    - **Max idle time** `60`

    - **Max statements** `0`

3.  Deselect **Test connection on checkout**.  
    This sets the field as `FALSE`.

4.  For **Column types** select **Edit inline**.

5.  Click the (**+**) plus sign to add a column type.

6.  In the **Column type** window, set **Id** to `2003`, **Type name** to `1000`, and click
    **Finish**.

7.  Repeat step 5.

8.  To add a new column type, set **Id** to `2002`, **Type name** to `PHONE_NUMBER_ARRAY`, and click
    **Finish**.

The following screenshot shows the configuration in Studio:

![The Pooling Profile field Configuration](_images/database-pooling-configuration.png)

Figure 9. Pooling Profile Configuration

In the XML editor, the `<db:pooling-profile>` and `testConnectionOnCheckout="false` configurations
look like these:

```xml
<db:config name="dbConfig">
		<db:oracle-connection host="localhost" user="myuser" password="mypass" serviceName="orclpdb1">
			<db:pooling-profile minPoolSize="4" maxPoolSize="30" testConnectionOnCheckout="false" acquireIncrement="1" maxWait="0" maxWaitUnit="SECONDS" preparedStatementCacheSize="5"/>
			<db:column-types>
				<db:column-type id="2003" typeName="PHONE_NUMBER" />
				<db:column-type id="2002" typeName="PHONE_NUMBER_ARRAY" />
			</db:column-types>
		</db:oracle-connection>
	</db:config>
```

The example sets **Max wait** to `0`. That value waits indefinitely when the pool is full. For a
finite wait, see [Avoid Connection Pool Exhaustion](#connection-pool-exhaustion).

### Avoid Connection Pool Exhaustion

A pooled connection stays checked out for the whole database operation. A long-running statement, a
large result the flow hasn’t finished reading, or a database that stops responding holds that
connection and the Mule thread. When every connection is in use, the next operation waits for one to
return. Waiting threads contend for the pool, and the application slows down or times out.

Size the pool for the number of database operations that can run at the same time. Also limit how
long an operation waits for a connection, how long a statement can run, and how long the driver
waits on the network.

- **Max pool size** is the most connections the pool opens. The default is `5`. Set it for the
  concurrent database work you expect, and keep it within the connection limit of the database. A
  pool that’s too small makes operations wait. A pool that’s too large can overload the database.

- **Max wait** is how long an operation waits for a connection when the pool is full. **Max wait
  unit** sets the unit. The default **Max wait** is `0`, which waits indefinitely. Set a value
  greater than `0`, for example `30` with **Max wait unit** set to `SECONDS`, so the operation fails
  instead of hanging.

- **Query timeout** on each operation is how long the JDBC driver waits before it tries to cancel a
  running statement. The default `0` doesn’t cancel the statement. Set a timeout on operations that
  can run for a long time. See
  [Configure the Query Timeout Fields in the Select Operation](database-connector-select#configure-the-query-timeout-fields-in-the-select-operation).

The connector doesn’t set a JDBC driver timeout. A connect or login timeout limits how long the
driver waits to open a connection. After the connection is open, a socket read can still block until
the driver or the operating system gives up, unless the driver has a socket read timeout. Set both
timeouts in **Connection properties** when the connection type includes that field. Property names
and units come from the JDBC driver.

- MySQL Connector/J uses `connectTimeout` to open the connection and `socketTimeout` for a socket
  read. Both values are in milliseconds.

- The Microsoft JDBC Driver for SQL Server uses `loginTimeout`, in seconds, to open the connection,
  and `socketTimeout`, in milliseconds, for a socket read.

- **Oracle Connection** doesn’t include **Connection properties**. Use **Generic Connection** and
  put the timeouts in the JDBC URL.

  - For the Oracle Thin socket read timeout, set `oracle.jdbc.ReadTimeout`. The driver expects this
    value in milliseconds, for example `oracle.jdbc.ReadTimeout=60000` in
    `jdbc:oracle:thin:@//myhost:1521/myservice?oracle.jdbc.ReadTimeout=60000`.

  - For the socket connect timeout, set `TRANSPORT_CONNECT_TIMEOUT` and include a unit. A bare URL
    value is in seconds. For example, `TRANSPORT_CONNECT_TIMEOUT=10 sec` in
    `jdbc:oracle:thin:@(DESCRIPTION=(TRANSPORT_CONNECT_TIMEOUT=10 sec)(ADDRESS=(PROTOCOL=tcp)(HOST=myhost)(PORT=1521))(CONNECT_DATA=(SERVICE_NAME=myservice)))`.

For large result sets, **Select** streams results. Read the streamed result in the flow so the
connection can return to the pool. A connection stays checked out until the flow ends or the stream
is fully consumed. An active transaction keeps the connection checked out after the result stream is
consumed, until the transaction ends.

**Stored procedure** streams results only when the JDBC driver supports multiple open results.
Otherwise the connector reads the results into memory. See
[Execute Stored Procedures Examples](database-stored-procedure).

Limit how much data moves with **Fetch size** and **Max rows**. See
[Stream Large Results](database-connector-select#stream-large-results).

The following example sets a finite pool wait, MySQL driver timeouts, cursor fetching, and a
statement timeout:

```xml
<db:config name="Database_Config">
    <db:my-sql-connection host="localhost" port="3306" user="myuser" password="mypass" database="mydb">
        <db:pooling-profile maxPoolSize="20" minPoolSize="2" maxWait="30" maxWaitUnit="SECONDS"/>
        <db:connection-properties>
            <db:connection-property key="connectTimeout" value="10000"/>
            <db:connection-property key="socketTimeout" value="60000"/>
            <db:connection-property key="useCursorFetch" value="true"/>
        </db:connection-properties>
    </db:my-sql-connection>
</db:config>

<flow name="selectFlow">
    <db:select config-ref="Database_Config" queryTimeout="60" queryTimeoutUnit="SECONDS" fetchSize="200" maxRows="1000">
        <db:sql>SELECT * FROM large_table</db:sql>
    </db:select>
</flow>
```

`connectTimeout="10000"` gives the driver 10 seconds to open a socket. `socketTimeout="60000"` gives
it 60 seconds for a socket read. `queryTimeout="60"` asks the driver to cancel a statement that
still runs after 60 seconds.

MySQL Connector/J buffers a result in memory unless `useCursorFetch` is `true`. With cursor fetching
enabled, `fetchSize="200"` sets how many rows the driver retrieves in each batch. Mule can still
paginate a result that the driver has already buffered.

### Configure Connection Pooling for the IBM i JT400 Driver

Use this guidance when you connect to IBM i (AS/400) with the IBM Toolbox for Java JDBC driver
(JT400). A **Generic Connection** pools connections with C3P0 when you set a pooling profile. A
**Data Source Reference Connection** uses the data source you supply and bypasses the connector’s
C3P0 factory. The Toolbox driver also pools connections when you use a managed data source. If the
connector pool and the driver pool are both active, IBM i can open more `QZDASOINIT` jobs than **Max
pool size** allows. Those jobs stay in `TIMW` until each pool releases its connections.

An elevated `QZDASOINIT` count alone doesn’t establish that both pools are active. If the number of
`QZDASOINIT` jobs grows, first attribute the active connections to the Mule app. Check whether the
app uses multiple pools or whether its configured pool retains idle connections.

Use the Database Connector pool only:

- Set **Driver class name** to `com.ibm.as400.access.AS400JDBCDriver`.

- Keep `com.ibm.as400.access.AS400JDBCManagedDataSource`,
  `com.ibm.as400.access.AS400JDBCManagedConnectionPoolDataSource`, and
  `com.ibm.as400.access.AS400JDBCConnectionPool` out of this configuration. Those classes keep a
  second pool inside the driver.

- If you use a **Data Source Reference Connection**, configure pooling on that data source and leave
  the connector **Pooling profile** unset.

Tune the C3P0 pool so unused and aging connections close, and so the pool validates a connection
before your app uses it. In **Pooling profile**, set these fields:

- **Max idle time** is the number of seconds an unused connection can stay in the pool. The default
  `0` keeps idle connections, and their `QZDASOINIT` jobs, until the app stops. Set a timeout that
  matches how long idle IBM i jobs should remain, for example `300`.

- Leave **Test connection on checkout** selected (`true`). The pool runs a validation query each
  time it checks out a connection, and replaces the connection if IBM i has ended the `QZDASOINIT`
  job.

- **Prepared statement cache size** defaults to `5`. Leave that default unless a procedure that uses
  `QTEMP` returns stale output parameters. See [Stored Procedures That Use QTEMP](#jt400-qtemp).

**Max connection age** and the validation query aren’t connector fields. Add them as **Additional
properties**. These properties don’t override fields you already set on the pooling profile.
`maxConnectionAge` retires a connection only after it returns to the pool. C3P0 doesn’t interrupt an
operation that still has the connection checked out.

<table><colgroup><col> <col></colgroup><thead><tr><th>Key</th><th>Value</th></tr></thead><tbody><tr><td><p><code>maxConnectionAge</code></p></td><td><p>Seconds before C3P0 retires an available pooled connection, including a connection that hasn’t been idle long enough for <strong>Max idle time</strong> to apply. For example, <code>1800</code>. Use <code>0</code> for no age limit. C3P0 applies this limit only after the connection returns to the pool.</p></td></tr><tr><td><p><code>preferredTestQuery</code></p></td><td><p>A query IBM i can run to validate the connection. For example, <code>SELECT 1 FROM SYSIBM.SYSDUMMY1</code>.</p></td></tr></tbody></table>

1.  In Studio, open the **Database Config** window and set **Connection** to **Generic Connection**.

2.  Click **Configure** and add the JT400 JDBC driver. For driver visibility, see
    [Configure Driver Visibility using Mule Maven Plugin](database-connector-driver-configuration).

3.  Set **Driver class name** to `com.ibm.as400.access.AS400JDBCDriver`.

4.  Set **URL** to the IBM i host, for example `jdbc:as400://host;prompt=false`.

5.  Set **User** to `${ibmi.user}` and **Password** to `${secure::ibmi.password}`.

    With `prompt=false`, the driver doesn’t prompt for a sign-on. A remote JT400 connection needs
    these credentials from the app. Replacing `host` alone leaves the connection unable to sign in.

6.  On the **Advanced** tab, for **Pooling profile** select **Edit inline**.

7.  Set **Max idle time** to `300` and leave **Test connection on checkout** selected.

8.  Leave **Prepared statement cache size** at the default of `5`. Change it only when you retest
    the stale-output case in [Stored Procedures That Use QTEMP](#jt400-qtemp).

9.  Under **Additional properties**, add key `maxConnectionAge` with value `1800`, and key
    `preferredTestQuery` with value `SELECT 1 FROM SYSIBM.SYSDUMMY1`.

In the XML editor, the configuration looks like this:

```xml
<db:config name="Database_Config">
    <db:generic-connection driverClassName="com.ibm.as400.access.AS400JDBCDriver"
                           url="jdbc:as400://host;prompt=false"
                           user="${ibmi.user}"
                           password="${secure::ibmi.password}">
        <db:pooling-profile maxPoolSize="10"
                            maxIdleTime="300"
                            testConnectionOnCheckout="true">
            <db:additional-properties>
                <db:additional-property key="maxConnectionAge" value="1800"/>
                <db:additional-property key="preferredTestQuery" value="SELECT 1 FROM SYSIBM.SYSDUMMY1"/>
            </db:additional-properties>
        </db:pooling-profile>
    </db:generic-connection>
</db:config>
```

Replace `host` with your IBM i host name. `user` and `password` supply the IBM i credentials that
`prompt=false` no longer prompts for.

#### Stored Procedures That Use QTEMP

On IBM i, the `QTEMP` library belongs to the server job. Each pooled JT400 connection keeps the same
`QZDASOINIT` job, so objects in `QTEMP` stay until that connection closes.

C3P0 caches callable statements on the connection when **Prepared statement cache size** is greater
than `0`.

If a procedure that uses `QTEMP` returns stale output parameters, try setting **Prepared statement
cache size** to `0` and retest. With **Max statements** left at its default of `0`, that setting
disables C3P0’s callable statement cache. The pooled connection and the job-scoped `QTEMP` objects
can still be reused, so disabling the cache doesn’t guarantee fresh output. If each call requires
fresh temporary state, have the procedure reset the `QTEMP` objects it uses.

```xml
<db:pooling-profile preparedStatementCacheSize="0"/>
```

## Configure an Oracle Connection with TNS Names

The following example shows how to configure the **Generic Connection** field to connect to an
Oracle database that relies on the `tnsnames.ora` file. If a firewall separates your Mule runtime
engine from the database, use the `ENABLE=BROKEN` parameter to enable a keep-alive connection at the
TNS connection. If a keep-alive connection is not set, the connection can drop traffic due to
expiring inactivity timers.

1.  In Studio, navigate to the **Global Elements** view.

2.  Click **Create** to open the **Choose Global Type** view.

3.  In the **Filter** field, type `database`, select **Database Config** and click **OK**.

4.  In the **Database Config** window, for the **Connection** field, select **Generic Connection**.

5.  Click **Configure** to add the required JDBC driver and select either:

    - **Use local file**  
      Install the library using a local file.

    - **Add Maven dependency**  
      Install a Maven dependency to add to the project.

6.  Set the connection **URL** to
    `jdbc:oracle:thin:${oracle.user}/${oracle.password}@(DESCRIPTION=(ENABLE=BROKEN)(FAILOVER=ON)(ADDRESS_LIST=(ADDRESS=(PROTOCOL=TCP)(HOST=${oracle.host1})(PORT=${oracle.port}))(ADDRESS=(PROTOCOL=TCP)(HOST=${oracle.host2})(PORT=${oracle.port})))(CONNECT_DATA=(SERVICE_NAME=${oracle.service})))`.

7.  Set **Driver class name** to `oracle.jdbc.driver.OracleDriver`.

8.  Click **Test Connection** to validate the connection with the database.

9.  Click **OK**.

The following screenshot shows the configuration in Studio:

![The Oracle database with TNS configuration](_images/database-oracle-tns.png)

Figure 10. Oracle with TNS configuration

In the XML editor, the configuration looks like this:

```xml
<db:config name="Database_Config">
    <db:generic-connection driverClassName="oracle.jdbc.driver.OracleDriver"
    url="jdbc:oracle:thin:${oracle.user}/${oracle.password}@(DESCRIPTION=(ENABLE=BROKEN)(FAILOVER=ON)(ADDRESS_LIST=(ADDRESS=(PROTOCOL=TCP)(HOST=${oracle.host1})(PORT=${oracle.port}))(ADDRESS=(PROTOCOL=TCP)(HOST=${oracle.host2})(PORT=${oracle.port}))(CONNECT_DATA=(SERVICE_NAME=${oracle.service})))` and *Driver class name* to `oracle.jdbc.driver.OracleDriver"/>
</db:config>
```

## Configure Cache Query Template Size

The following example shows how to configure the **Cache Query Template Size** field for the
connection.

1.  In Studio, open the Database Global Configuration window.

2.  Select the **Advanced** tab.

3.  Set the **Cache Query Template Size** field to your desired value.

![Cache Query Template Size field set to 50](_images/database-cachequery.png)

## See Also

- [Database Connector Reference](database-documentation)

- [Salesforce Help](https://help.salesforce.com)
