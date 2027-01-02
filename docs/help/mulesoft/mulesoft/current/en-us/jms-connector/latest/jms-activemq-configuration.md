---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: f5613122fc34fa6d9a283e5c9c48360e54b1990b095010beb90729b092e5555b
title: Configure an ActiveMQ Connection for JMS Connector
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/jms-connector/latest/jms-activemq-configuration.md
canonical_url: https://docs.mulesoft.com/jms-connector/latest/jms-activemq-configuration
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 9e91cc23d270d49347ca98abc8a8b819aab558090d90746781a5b9ca07bd49cc
description: MuleSoft Documentation Site
products:
  - JMS Connector
release: "2.0"
latest: true
---
---
product: JMS Connector
version: 2.0
is-latest-version: true
keywords: jms, connector, jms_1.0.2b, jms_1.1, jms_2.0, activemq
---

# Configure an ActiveMQ Connection for JMS Connector

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Anypoint Connector for JMS (JMS Connector) includes an ActiveMQ connection configuration, which
provides support for ActiveMQ 5. Using this connection, you can set JMS 1.1 (default), JMS 1.0.2b,
or JMS 2.0 specifications, and you can configure not only all of the general connection parameters
for JMS but also the custom parameters that are present only in ActiveMQ.

## Configure an ActiveMQ Connection

After you declare the ActiveMQ connection, customize **Connection Factory** to your desired
configuration. Every parameter in the connection comes with a default value, meaning that you are
required to configure only the parameters relevant for your use case. Also, the ActiveMQ connection
exposes parameters that are exclusive to the ActiveMQ implementation, like **Initial redelivery
delay**.

In the following example, you configure an **ActiveMQ Connection**:

1.  In Studio, navigate to the **Global Elements** tab.

2.  Click **Create**.

3.  In the filter box type `jms` and select **JMS Config**.

4.  Click **OK**.

5.  In the **Connection** field select **ActiveMQ Connection**.

6.  In the **Factory configuration** field, select **Edit Inline**.

7.  Set the **Broker url** field value to the address of the broker to connect to, for example,
    `tcp://localhost:61616`.

8.  Click **OK**.

![ActiveMQ Connection Configuration window in Studio with Broker URL field set to tcp://localhost:61616](/mulesoft/current/en-us/jms-connector/latest/_images/jms-activemq-configuration.png)

In the XML editor, the `<jms:active-mq-connection>` and `<jms:factory-configuration>` configuration
looks like this:

```xml
 <jms:config name="JMS_Config">
  <jms:active-mq-connection >
   <jms:factory-configuration brokerUrl="tcp://localhost:61616" />
  </jms:active-mq-connection>
 </jms:config>
```

## Configure an ActiveMQ XA Connection

Use **ActiveMQ XA Connection** to configure a connection that participates in Extended Architecture
Transactions (XA transactions). This connection type is dedicated to XA scenarios and requires Mule
runtime 4.10.0 or later.

If you previously enabled XA on an **ActiveMQ Connection**, migrate to **ActiveMQ XA Connection** as
described in [Upgrading and Migrating JMS Connector](https://docs.mulesoft.com/jms-connector/latest/jms-connector-upgrade-migrate).

In the following example, you configure an **ActiveMQ XA Connection**:

1.  In Studio, navigate to the **Global Elements** tab.

2.  Click **Create**.

3.  In the filter box type `jms` and select **JMS Config**.

4.  Click **OK**.

5.  In the **Connection** field select **ActiveMQ XA Connection**.

6.  In the **Factory configuration** field, select **Edit Inline**.

7.  Set the **Broker url** field value to the address of the broker to connect to, for example,
    `tcp://localhost:61616`.

8.  In the **Advanced** tab, optionally configure the **XA connection pool** fields for **Max pool
    size** and **Max idle seconds**.

9.  Click **OK**.

In the XML editor, the `<jms:active-mq-xa-connection>` and `<jms:factory-configuration>`
configuration looks like this:

```xml
<jms:config name="JMS_Config">
  <jms:active-mq-xa-connection>
    <jms:factory-configuration brokerUrl="tcp://localhost:61616" />
    <jms:xa-connection-pool maxPoolSize="32"
                            maxIdleSeconds="60"/>
  </jms:active-mq-xa-connection>
</jms:config>
```

For a complete example of how to use this connection type with XA transactions, see
[Configuring XA Transactions in JMS Connector](https://docs.mulesoft.com/jms-connector/latest/jms-xa-transactions).

## Configure the Required Libraries

When you configure any connection type, you must always configure a library containing the JMS
client implementation, because JMS Connector is not bound to any particular implementation.
Configure ActiveMQ external libraries in the global elements view of Studio or manually add the
library dependency in your `pom.xml` file. These libraries are required for both ActiveMQ connection
types, **ActiveMQ Connection** and **ActiveMQ XA Connection**.

- **ActiveMQ KahaDB**  
  The `activemq-kahadb-store` dependency is required only when using an persistent in-memory broker
  based on the VM transport (such as `vm://localhost?broker.persistent=true`). This dependency
  provides a valid `org.apache.activemq.store.kahadb.KahaDBPersistenceAdapter` implementation. This
  dependency is also required for persistent message delivery.

  In your `pom.xml` file in Studio, adding the dependency looks like this:

  ```xml
  <dependency>
      <groupId>org.apache.activemq</groupId>
      <artifactId>activemq-kahadb-store</artifactId>
      <version>5.14.4</version>
  </dependency>
  ```

- **ActiveMQ Broker**  
  The `activemq-broker` dependency is required only when using an in-memory broker based on the VM
  transport (which is the one configured by default). This dependency provides a valid
  `org.apache.activemq.broker.Broker` implementation.

  In your `pom.xml` file in Studio, adding the dependency looks like this:

  ```xml
  <dependency>
      <groupId>org.apache.activemq</groupId>
      <artifactId>activemq-broker</artifactId>
      <version>5.14.4</version>
  </dependency>
  ```

- **ActiveMQ Client**  
  The `activemq-client` dependency is always required to use ActiveMQ connections. Choose one that
  provides a valid `org.apache.activemq.ActiveMQConnectionFactory` implementation.

In your `pom.xml` file in Studio, adding the dependency looks like this:

-

```xml
<dependency>
     <groupId>org.apache.activemq</groupId>
     <artifactId>activemq-client</artifactId>
     <version>5.14.4</version>
 </dependency>
```

To configure these libraries in the Global Element view, follow these steps:

1.  In Studio, navigate to the **Global Elements** tab.

2.  Click **Create**.

3.  In the filter box, type `jms` and select **JMS Config**.

4.  Click **OK**.

5.  In the **Connection** field, select **ActiveMQ Connection**.

6.  In the **Required Libraries** section that shows the **ActiveMQ KahaDB**, **ActiveMQ Broker**
    and **ActiveMQ Client** libraries, click the **Configure…​** button to install the dependency.

7.  Select any of the following install options:

    - **Add recommended library** Installs the recommended library.

    - **Use local file** Browse to a local file for the required engine library and install it.

    - **Add Maven dependency** Browse to the dependency and install it.

![Click the Configure button to install the dependencies](/mulesoft/current/en-us/jms-connector/latest/_images/jms-activemq-libaries.png)

Figure 1. JMS Connector Libraries configuration

## Configure the In-Memory Broker

By default, Anypoint Connector for ActiveMQ (ActiveMQ Connector) uses an in-memory broker, which
makes it easy to start building an application without configuring a connection against an external
broker. The in-memory broker is required to configure both the **ActiveMQ KahaDB** and **ActiveMQ
Broker** libraries. The default URL is:

`vm://localhost?broker.persistent=false&broker.useJmx=false`

To configure the in-memory broker in Studio, follow these steps:

1.  In Studio, open the **JMS Config** global element window.

2.  In the **Connection Factory** section, set the **Factory configuration** field to **Edit
    inline**.

3.  Set the **Broker url** field to the address of the broker to connect, for example,
    `vm://localhost?broker.persistent=false&broker.useJmx=false` .

4.  Click **OK**.

![Set the Broker url field to the address of the broker to connect](/mulesoft/current/en-us/jms-connector/latest/_images/jms-activemq-broker.png)

Figure 2. JMS Connector In-Memory Broker Configuration

In the XML editor, the `brokerUrl` configuration looks like this:

```xml
<jms:config name="JMS_Config" doc:name="JMS Config">
		<jms:active-mq-connection >
			<jms:factory-configuration brokerUrl="vm://localhost?broker.persistent=false&amp;broker.useJmx=false"/>
		</jms:active-mq-connection>
	</jms:config>
```

## Configure Message Redelivery

When a message cannot be processed correctly, it’s not acknowledged. The message is then redelivered
and probably again not processed correctly, which causes the cycle to execute indefinitely.

To prevent a message from endless redelivery, configure the **Max redelivery** field.  
By default, JMS Connector uses a maximum redelivery value of `0`, which means that messages won’t be
redelivered, regardless of whether the message is recovered or rolled back from a transaction. If
the message has persistent delivery set, ActiveMQ sends the message to a `DLQ.QUEUE` (a dead letter
queue).

ActiveMQ also enables you to configure a client-side redelivery.

- The **Initial redelivery delay** field enables you to configure, in milliseconds, how much time to
  wait before the first message redelivers.

- The **Redelivery delay** field enables you to configure, in milliseconds, how much time to wait
  until the message is subsequently redelivered after the first redelivery.

To configure these fields in Studio, follow these steps:

1.  In Studio, open the **JMS Config** global element window.

2.  In the **Connection Factory** section, set the **Factory configuration** field to **Edit
    inline**.

3.  Set the **Initial redelivery delay** field to `1000`.

4.  Set the **Redelivery delay** field to `100`.

5.  Set the **Max redelivery** field to `10`.

6.  Click **OK**.

![Set the Max redelivery field to 10](/mulesoft/current/en-us/jms-connector/latest/_images/jms-activemq-redelivery.png)

Figure 3. JMS Connector Redelivery configuration

In the XML editor, the `maxRedelivery`,`redeliveryDelay`, and `initialRedeliveryDelay`
configurations look like this:

```xml
<jms:config name="JMS_Config">
  <jms:active-mq-connection>
    <jms:factory-configuration maxRedelivery="10"
      redeliveryDelay="100"
      initialRedeliveryDelay="1000"/>
  </jms:active-mq-connection>
</jms:config>
```

## Configure Trusted Packages

ActiveMQ versions 5.12.2, 5.13.0, and later restrict the classes that can be serialized and
deserialized, helping to prevent the execution of a malicious payload on the host system.

For ActiveMQ, JMS Connector enables by default only the JDK and JRE provided classes, so if you need
to exchange object messages, you must add the packages your applications use by activating the
**Trusted packages** field.  
Even though you can also enable the **Trust all packages** field to allow the serialization of more
classes by allowing any object to be serialized and deserialized, this is not as secure as leaving
it disabled in most cases. Keep this parameter disabled to improve the security and help prevent
malicious attacks.

In the following example, you configure the connection to enable only users who are compliant with
the `com.mulesoft.someapp` and `com.mulesoft.someapp.model` packages to consume and produce
ObjectMessages:

1.  In Studio, open the **JMS Config** global element window.

2.  In the **Connection Factory** section, set the **Factory configuration** field to **Edit
    inline**.

3.  Select the **Trusted packages** field.

4.  Click the plus sign to add a new package.

5.  In the **Trusted package** window, set the **Value** field to `com.mulesoft.someapp`.

6.  Click **Finish**.

7.  Repeat Step 4.

8.  In the **Trusted package** window, set the **Value** field to `com.mulesoft.someapp.model`.

9.  Click **Finish**.

10. Select the **Trust all packages** field.

11. Click **OK**.

![Select the Trusted packages and Trust all packages field](/mulesoft/current/en-us/jms-connector/latest/_images/jms-activemq-packages.png)

Figure 4. JMS Connector Trusted Packages configuration

In the XML editor, the `<jms:trusted-packages>` and `trustAllPackages` configurations look like
this:

```xml
<jms:config name="JMS_Config">
  <jms:active-mq-connection>
    <jms:factory-configuration trustAllPackages="true">
      <jms:trusted-packages >
        <jms:trusted-package value="com.mulesoft.someapp" />
        <jms:trusted-package value="com.mulesoft.someapp.model" />
      </jms:trusted-packages>
    </jms:factory-configuration>
  </jms:active-mq-connection>
</jms:config>
```

## Configure SSL Connections

JMS Connector version 1.3.0 and later enables you to configure ActiveMQ connections with SSL
configurations to establish secure and encrypted connections against the ActiveMQ broker:

1.  In Studio, navigate to the **Global Elements** tab.

2.  Click **Create**.

3.  In the filter box type `jms` and select **JMS Config**.

4.  Click **OK**.

5.  In the **Connection** field select **ActiveMQ Connection**.

6.  Navigate to the **TLS/SSL** tab.

7.  In the **TLS Configuration** field, select **Edit Inline**

8.  In the **Trust Store Configuration** section, set the following fields:

    - **Path**: `client.ts`

    - **Password**: `password`

9.  In the **Key Store Configuration** section, set the following fields:

    - **Path**: `client.ks`

    - **Alias**: `client`

    - **Key Password**: `password`

    - **Password**: `password`

10. Click **OK**.

![SSL Configuration.](/mulesoft/current/en-us/jms-connector/latest/_images/jms-activemq-ssl.png)

Figure 5. JMS Connector SSK Configuration

In the XML editor, the `<jms:active-mq-connection>`, `<tls:trust-store>`, and `<tls:key-store>`
configuration looks like this:

```xml
<jms:config name="JMS_Config">
  <jms:active-mq-connection>
   <tls:context>
    <tls:trust-store
      path="client.ts"
      password="password" />
    <tls:key-store
      path="client.ks"
      password="password"
      keyPassword="password"
      alias="client" />
   </tls:context>
  </jms:active-mq-connection>
</jms:config>
```

JMS Connector can also reference global TLS context configurations to reuse and share the same TLS
context between connectors as shown in the following example with Anypoint Connector for HTTP (HTTP
Connector):

```xml
<!--  HTTP Requester Configuration -->
<http:request-config name="HTTP_Request_configuration">
  <http:request-connection tlsContext="TLS_Context" />
</http:request-config>

<!--  JMS Configuration -->
<jms:config name="JMS_Config">
  <jms:active-mq-connection tlsContext="TLS_Context"/>
</jms:config>

<!--  Reusable TLS Context -->
<tls:context name="TLS_Context">
 <tls:trust-store
  path="client.ts"
  password="password" />
<tls:key-store
  path="client.ks"
  password="password"
  keyPassword="password"
  alias="client" />
</tls:context>
```

## See Also

- [Configuring XA Transactions in JMS Connector](https://docs.mulesoft.com/jms-connector/latest/jms-xa-transactions)

- [Upgrading and Migrating JMS Connector](https://docs.mulesoft.com/jms-connector/latest/jms-connector-upgrade-migrate)

- [JMS Connector Reference](https://docs.mulesoft.com/jms-connector/latest/jms-connector-reference)
