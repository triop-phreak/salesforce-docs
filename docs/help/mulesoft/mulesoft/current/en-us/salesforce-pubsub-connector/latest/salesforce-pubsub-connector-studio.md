---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 86aa83d99011d8b7200b8df58c0647aa580175ac6d2b47a1e369273cf84f23ff
title: Using Anypoint Studio to Configure Salesforce Pub/Sub Connector 1.5
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/salesforce-pubsub-connector/latest/salesforce-pubsub-connector-studio.md
canonical_url: https://docs.mulesoft.com/salesforce-pubsub-connector/latest/salesforce-pubsub-connector-studio
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 6df8764177018b52a27243254f9758eae3f53236affd09b928e6a540e9971b8e
description: MuleSoft Documentation Site
products:
  - Salesforce Pub/Sub Connector
release: "1.5"
latest: true
---
---
product: Salesforce Pub/Sub Connector
version: 1.5
is-latest-version: true
---

# Using Anypoint Studio to Configure Salesforce Pub/Sub Connector 1.5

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
If, after reading this topic, you need additional information about the connector fields, refer to
the [Salesforce Pub/Sub Connector Reference](https://docs.mulesoft.com/salesforce-pubsub-connector/latest/salesforce-pubsub-connector-reference).

## Create a Mule Project

In Studio, create a new Mule project in which to add and configure the connector:

1.  In Studio, select **File > New > Mule Project**.

2.  Enter a name for your Mule project and click **Finish**.

## Add the Connector to Your Mule Project

Add Salesforce Pub/Sub Connector to your Mule project to automatically populate the XML code with
the connector’s namespace and schema location and add the required dependencies to the project’s
`pom.xml` file:

1.  In **Mule Palette**, click **(X) Search in Exchange**.

2.  In **Add Dependencies to Project**, type `Salesforce Pub/Sub` in the search field.

3.  Click <Salesforce Pub/Sub> in **Available modules**.

4.  Click **Add**.

5.  Click **Finish**.

Adding a connector to a Mule project in Studio does not make that connector available to other
projects in your Studio workspace.

## Configure a Source

A source initiates a flow when a specified condition is met. You can configure one of these sources
to use with Salesforce Pub/Sub Connector:

- Subscribe Channel Listener  
  Subscribes to a streaming channel. This source provides channel-related notification settings for
  new events that occur after you subscribe.

  > [!NOTE] A channel must be published to Salesforce before a subscription to the channel is
  > created.

- HTTP Listener  
  Initiates a flow each time it receives a request on the configured host and port

- Scheduler  
  Initiates a flow when a time-based condition is met

For example, to configure a **Subscribe channel listener** source, follow these steps:

1.  In the **Mule Palette** view, select **Subscribe channel listener**.

2.  Drag **Subscribe channel listener** to the Studio canvas.

3.  Optionally change the value of the **Display Name** field.

4.  Select a **Channel Name** from the dropdown field.

5.  Select a **Replay Option** from the four types available:

    - `Latest`

      Subscriber receives new events that are broadcast after the client subscribes.

    - `Earliest`

      Subscriber receives all events, including past events that are within the retention window of
      the server and new events sent after subscription.

    - `Custom replay id`

      Subscriber receives only events with a replay ID higher than the specified value.

    - `Replay id from object store`

      Subscriber receives only events with a replay ID higher than the specified value in object
      store. If no value is found, it defaults to `Earliest`. Provide values for the **Object Store
      Name** and the **Object Store Key** fields to connect to the desired object store and retrieve
      the replay ID value. For more information on how to use `Replay id from object store`, refer
      to [Store the Replay ID in the Object Store](#store-objectstore).

6.  Optionally, specify a value for the **Batch events size** field.

7.  Click the plus sign (**+**) next to the **Connector configuration** field to configure a global
    element that can be used by all instances of the **Subscribe channel listener** source in the
    app.

8.  In the **Security** tab, optionally specify the TLS information for the connector.

9.  In the **Advanced** tab, optionally specify reconnection information, including a reconnection
    strategy. For gRPC stream closures and idle connection drops, see
    [Handle gRPC Connection Drops](#handle-grpc-connection-drops).

10. Click **Test Connection** to confirm that Mule can connect with the specified server.

11. Click **OK**.

### Store the Replay ID in the Object Store

To use the `Replay id from object store` option for the **Subscribe channel listener** source, you
must first save the replay ID value in the object store:

1.  Add the **Subscribe channel listener** source, as described in
    [Configure a Source](#configure-source), to the Studio flow.

2.  In the **Mule Palette** view, select **Store** from **Object Store Connector**.

3.  Drag **Store** to the Studio canvas.

4.  Optionally change the value of the **Display Name** field.

5.  Add a value for the **Key** field, such as replay ID. This is the key that is used later, when
    retrieving the replay ID from the object store.

6.  Set a value for the **Value** field. This is the replay ID value that you want to store. In this
    example, it is `payload.replayId`.

7.  Optionally, change the default values for the **Fail if present** and **Fail on null value**
    fields. The value for **Fail if present** must always be `false` as you must use the same key to
    store a new value for the replay ID.

8.  Click the plus sign (**+**) next to the **Object store** field to configure the object store.
    This is the object store in which the replay ID value is stored and from where the source
    retrieves the replay ID value.

9.  The values declared here for the **Object store** and **Key** fields are the same values that
    are used for the `Replay id from object store` option on the source.

## Add a Connector Operation to the Flow

When you add a connector operation to your flow, you are specifying an action for that connector to
perform.

To add an operation for Salesforce Pub/Sub Connector, follow these steps:

1.  In **Mule Palette**, select **Salesforce Pub/Sub** and then select the desired operation.

2.  Drag the operation onto the Studio canvas, next to the input source.

## Configure a Global Element for the Connector

When you configure a connector, configure a global element that all instances of that connector in
the app can use. Configuring a global element requires you to provide the authentication credentials
that the connector requires to access the target Salesforce Pub/Sub system. Salesforce Pub/Sub
Connector supports Basic Authentication, OAuth v2.0, OAuth JWT, OAuth Client Credentials, OAuth
Username Password, and OAuth SAML.

> [!NOTE] The `Basic Authentication` connection type is only supported for Salesforce API v64.0 and
> earlier versions.

To configure the global element for Salesforce Pub/Sub Connector, follow these steps:

1.  Select the operation in the Studio canvas.

2.  In the **General** configuration screen for the operation, click the **Add** icon to access the
    global element configuration fields.

3.  In the **General** tab, in **Connection**, select the authentication method to configure:

    - [Basic Authentication](#basic-authentication)

    - [OAuth v2.0](#oauth2)

    - [OAuth JWT](#oauth-jwt)

    - [OAuth Client Credentials](#oauth-client-credentials)

    - [OAuth Username Password](#oauth-username-password)

    - [OAuth SAML](#oauth-saml)

    You can reference a configuration file that contains ANT-style property placeholders
    (recommended), or you can enter your authorization credentials in the global configuration
    properties. For information about the benefits of using property placeholders and how to
    configure them, refer to
    [Anypoint Connector Configuration](https://docs.mulesoft.com/connectors/introduction/intro-connector-configuration-overview).

4.  In the **Advanced** tab, optionally specify reconnection information, including a reconnection
    strategy.

5.  Click **Test Connection** to confirm that Mule can connect with the specified server.

6.  Click **OK**.

### Basic Authentication

Enter the following information in the **General** tab of the **Global Element Properties** screen
to configure Basic Authentication:

<table><colgroup><col> <col></colgroup><thead><tr><th>Field</th><th>User Action</th></tr></thead><tbody><tr><td><p><strong>Name</strong></p></td><td><div><div><p>Enter the configuration name.</p></div></div></td></tr><tr><td><p><strong>Connection</strong></p></td><td><div><div><p>Select <strong>Basic Authentication</strong>.</p></div></div></td></tr></tbody></table>

The following image shows an example of configuring Basic Authentication:

![Basic Authentication selected in the Connection section and authentication fields completed in the General tab](/mulesoft/current/en-us/salesforce-pubsub-connector/latest/_images/basic-authentication.png)

### OAuth v2.0

Use OAuth 2.0 to delegate user authentication to the service hosting the user account. For more
information, refer to
[Configuring OAuth 2.0 for Connectors](https://docs.mulesoft.com/connectors/introduction/intro-config-oauth2),
[Configuring OAuth 2.0 for Connectors on CloudHub](https://docs.mulesoft.com/connectors/introduction/intro-config-oauth2-cloudhub),
or [OAuth Support in the SDK](https://docs.mulesoft.com/mule-sdk/latest/oauth).

Enter the following information on the **General** tab of the global element configuration screen to
configure OAuth v2.0 authentication:

<table><colgroup><col> <col></colgroup><thead><tr><th>Field</th><th>User Action</th></tr></thead><tbody><tr><td><p><strong>Name</strong></p></td><td><div><div><p>Enter the configuration name.</p></div></div></td></tr><tr><td><p><strong>Connection</strong></p></td><td><div><div><p>Select <strong>OAuth v2.0</strong>.</p></div></div></td></tr><tr><td><p><strong>Consumer Key</strong></p></td><td><div><div><p>Enter the OAuth consumer key, as registered with the service provider.</p></div></div></td></tr><tr><td><p><strong>Consumer Secret</strong></p></td><td><div><div><p>Enter the OAuth consumer secret, as registered with the service provider.</p></div></div></td></tr><tr><td><p><strong>Listener Config</strong></p></td><td><div><div><p>Enter the configuration for the HTTP listener that listens for requests on the access token callback endpoint.</p></div></div></td></tr><tr><td><p><strong>Callback Path</strong></p></td><td><div><div><p>Enter the path of the access token callback endpoint.</p></div></div></td></tr><tr><td><p><strong>Authorize Path</strong></p></td><td><div><div><p>Enter the path of the local HTTP endpoint that triggers the OAuth dance.</p></div></div></td></tr></tbody></table>

The following image shows an example of configuring OAuth v2.0 authentication:

![OAuth v2.0 selected in the Connection section and authentication fields completed in the General tab](/mulesoft/current/en-us/salesforce-pubsub-connector/latest/_images/oauth2.png)

### OAuth JWT

Use OAuth 2.0 to delegate user authentication to the service hosting the user account. For more
information, refer to
[Configuring OAuth 2.0 for Connectors](https://docs.mulesoft.com/connectors/introduction/intro-config-oauth2),
[Configuring OAuth 2.0 for Connectors on CloudHub](https://docs.mulesoft.com/connectors/introduction/intro-config-oauth2-cloudhub),
or [OAuth Support in the SDK](https://docs.mulesoft.com/mule-sdk/latest/oauth).

> [!NOTE] When configuring a Salesforce external client app for OAuth JWT authentication, disable
> **Issue JSON Web Token (JWT)-based access tokens for named users** so that Salesforce returns an
> opaque access token instead of a JWT-formatted access token.

Each reconnection attempt for this connection performs a new OAuth login. A strategy set on the
listener overrides the strategy on the global element. For login rate limits and **Reconnect
Forever**, refer to
[OAuth JWT Connection Type](https://docs.mulesoft.com/salesforce-pubsub-connector/latest/salesforce-pubsub-connector-reference#PubsubConfig_Jwt) and
[Reconnection](https://docs.mulesoft.com/salesforce-pubsub-connector/latest/salesforce-pubsub-connector-reference#Reconnection).

Enter the following information on the **General** tab of the global element configuration screen to
configure OAuth JWT authentication:

<table><colgroup><col> <col></colgroup><thead><tr><th>Field</th><th>User Action</th></tr></thead><tbody><tr><td><p><strong>Name</strong></p></td><td><div><div><p>Enter the configuration name.</p></div></div></td></tr><tr><td><p><strong>Connection</strong></p></td><td><div><div><p>Select <strong>OAuth JWT</strong>.</p></div></div></td></tr><tr><td><p><strong>Consumer Key</strong></p></td><td><div><div><p>Enter the consumer key for the Salesforce connected app.</p></div></div></td></tr><tr><td><p><strong>Key Store</strong></p></td><td><div><div><p>Enter the path to the keystore used to sign data during authentication.</p></div></div></td></tr><tr><td><p><strong>Store Password</strong></p></td><td><div><div><p>Enter the password of the keystore.</p></div></div></td></tr><tr><td><p><strong>Principal</strong></p></td><td><div><div><p>Enter the username of the desired Salesforce user to take action on behalf of.</p></div></div></td></tr></tbody></table>

The following image shows an example of configuring OAuth JWT authentication:

![OAuth JWT selected in the Connection section and authentication fields completed in the General tab](/mulesoft/current/en-us/salesforce-pubsub-connector/latest/_images/oauth-jwt.png)

### OAuth Client Credentials

Use OAuth 2.0 to delegate user authentication to the service hosting the user account. For more
information, refer to
[Configuring OAuth 2.0 for Connectors](https://docs.mulesoft.com/connectors/introduction/intro-config-oauth2),
[Configuring OAuth 2.0 for Connectors on CloudHub](https://docs.mulesoft.com/connectors/introduction/intro-config-oauth2-cloudhub),
or [OAuth Support in the SDK](https://docs.mulesoft.com/mule-sdk/latest/oauth).

Enter the following information on the **General** tab of the global element configuration screen to
configure OAuth Client Credentials authentication:

<table><colgroup><col> <col></colgroup><thead><tr><th>Field</th><th>User Action</th></tr></thead><tbody><tr><td><p><strong>Name</strong></p></td><td><div><div><p>Enter the configuration name.</p></div></div></td></tr><tr><td><p><strong>Connection</strong></p></td><td><div><div><p>Select <strong>OAuth Client Credentials</strong>.</p></div></div></td></tr><tr><td><p><strong>Client Id</strong></p></td><td><div><div><p>Enter the OAuth client ID, as registered with the service provider.</p></div></div></td></tr><tr><td><p><strong>Client Secret</strong></p></td><td><div><div><p>Enter the OAuth client secret, as registered with the service provider.</p></div></div></td></tr><tr><td><p><strong>Token Url</strong></p></td><td><div><div><p>Enter the URL of the service provider’s token endpoint. The token endpoint must be the org’s My-Domain endpoint.</p></div></div></td></tr></tbody></table>

The following image shows an example of configuring OAuth Client Credentials authentication:

![OAuth Client Credentials selected in the Connection section and authentication fields completed in the General tab](/mulesoft/current/en-us/salesforce-pubsub-connector/latest/_images/oauth-client-credentials.png)

### OAuth Username Password

Enter the following information on the **General** tab of the global element configuration screen to
configure OAuth Username Password authentication:

<table><colgroup><col> <col></colgroup><thead><tr><th>Field</th><th>User Action</th></tr></thead><tbody><tr><td><p><strong>Name</strong></p></td><td><div><div><p>Enter the configuration name.</p></div></div></td></tr><tr><td><p><strong>Connection</strong></p></td><td><div><div><p>Select <strong>OAuth Username Password</strong>.</p></div></div></td></tr><tr><td><p><strong>Consumer Key</strong></p></td><td><div><div><p>Enter the consumer key for the Salesforce connected app.</p></div></div></td></tr><tr><td><p><strong>Consumer Secret</strong></p></td><td><div><div><p>Enter your application’s client secret (consumer secret in Remote Access Detail).</p></div></div></td></tr><tr><td><p><strong>Username</strong></p></td><td><div><div><p>Enter the username used to initialize the session.</p></div></div></td></tr><tr><td><p><strong>Password</strong></p></td><td><div><div><p>Enter the password used to authenticate the user.</p></div></div></td></tr><tr><td><p><strong>Principal</strong></p></td><td><div><div><p>Enter the username of the desired Salesforce user to take action on behalf of.</p></div></div></td></tr></tbody></table>

The following image shows an example of configuring OAuth Username Password authentication:

![OAuth Username Password is selected in the Connection section and authentication fields completed in the General tab](/mulesoft/current/en-us/salesforce-pubsub-connector/latest/_images/oauth-username-password.png)

### OAuth SAML

Use OAuth 2.0 to delegate user authentication to the service hosting the user account. For more
information, refer to
[Configuring OAuth 2.0 for Connectors](https://docs.mulesoft.com/connectors/introduction/intro-config-oauth2),
[Configuring OAuth 2.0 for Connectors on CloudHub](https://docs.mulesoft.com/connectors/introduction/intro-config-oauth2-cloudhub),
or [OAuth Support in the SDK](https://docs.mulesoft.com/mule-sdk/latest/oauth).

Enter the following information on the **General** tab of the global element configuration screen to
configure OAuth SAML authentication:

<table><colgroup><col> <col></colgroup><thead><tr><th>Field</th><th>User Action</th></tr></thead><tbody><tr><td><p><strong>Name</strong></p></td><td><div><div><p>Enter the configuration name.</p></div></div></td></tr><tr><td><p><strong>Connection</strong></p></td><td><div><div><p>Select <strong>OAuth SAML</strong>.</p></div></div></td></tr><tr><td><p><strong>Consumer Key</strong></p></td><td><div><div><p>Enter the consumer key for the Salesforce connected app.</p></div></div></td></tr><tr><td><p><strong>Key Store</strong></p></td><td><div><div><p>Enter the path to the keystore used to sign data during authentication.</p></div></div></td></tr><tr><td><p><strong>Store Password</strong></p></td><td><div><div><p>Enter the password of the keystore.</p></div></div></td></tr><tr><td><p><strong>Principal</strong></p></td><td><div><div><p>Enter the username of the desired Salesforce user to take action on behalf of.</p></div></div></td></tr></tbody></table>

The following image shows an example of configuring OAuth SAML authentication:

![OAuth SAML selected in the Connection section and authentication fields completed in the General tab](/mulesoft/current/en-us/salesforce-pubsub-connector/latest/_images/oauth-saml.png)

## Configure Additional Connector Fields

After you configure a global element for Salesforce Pub/Sub Connector, configure the other required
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

## Handle gRPC Connection Drops

**Subscribe channel listener** and **Publish event** can fail when intermediate network
infrastructure, such as a proxy, load balancer, or firewall, closes an idle gRPC connection. The app
log can show errors similar to these:

```text
io.grpc.StatusRuntimeException: INTERNAL: RST_STREAM closed stream
```

```text
UNAVAILABLE: upstream connect error or disconnect/reset before headers
```

A reconnection strategy restores the connection to Salesforce. It might not re-establish the channel
subscription, so a subscriber can appear connected and stop receiving events. Configure the
inactivity watchdog and a reconnection strategy so the connector can detect a stalled subscription
and recover without restarting the Mule app.

### Recover a Stalled Subscription

On the connection used by **Subscribe channel listener**, set **Inactivity Watchdog Scheduler
Frequency**. The scheduler stays disabled when the frequency is unset, `0`, or less. If you leave
**Inactivity Watchdog Scheduler Time Unit** unset, the connector uses seconds.

The scheduler checks each subscriber at the frequency you set. When the gRPC stream has been silent
for more than 5 minutes, the connector starts a controlled resubscription so event delivery can
resume. An empty response counts as activity, including a keep-alive sent when the channel has no
platform events, so a quiet channel that still receives keep-alives is not resubscribed. A frequency
of 5 minutes is a useful starting point.

For field descriptions, see
[Basic Authentication Connection Type](https://docs.mulesoft.com/salesforce-pubsub-connector/latest/salesforce-pubsub-connector-reference#PubsubConfig_Basic).

This example enables the watchdog on a Basic Authentication connection and retries the listener
after a connectivity error. **Frequency (ms)** is the wait between reconnection attempts, in
milliseconds. A count of 10 to 20 is a practical starting point when you want retries to stop after
repeated failures.

```xml
<salesforce-pub-sub:pubsub-config name="Salesforce_PubSub_Config">
    <salesforce-pub-sub:basic-connection username="${m4-config.username}" password="${m4-config.password}" securityToken="${m4-config.securityToken}" url="${m4-config.url}" inactivityWatchdogSchedulerFrequency="5" inactivityWatchdogSchedulerFrequencyUnit="MINUTES">
        <reconnection>
            <reconnect frequency="2000" count="10"/>
        </reconnection>
    </salesforce-pub-sub:basic-connection>
</salesforce-pub-sub:pubsub-config>

<flow name="subscribe-channel">
    <salesforce-pub-sub:subscribe-channel-listener channelName="/event/Order_Event__e" config-ref="Salesforce_PubSub_Config" eventBatchSize="100">
        <salesforce-pub-sub:replay-option>
            <salesforce-pub-sub:latest/>
        </salesforce-pub-sub:replay-option>
        <reconnection>
            <reconnect frequency="2000" count="10"/>
        </reconnection>
    </salesforce-pub-sub:subscribe-channel-listener>
</flow>
```

To keep retrying transient failures for as long as the app runs, select the **Forever** reconnection
strategy, or use `reconnect-forever` in the XML, and set **Frequency (ms)**.

### Publish Events After a Dropped Connection

**Publish event** can wait indefinitely when the gRPC stream resets and no deadline is set.
**Publish Request Timeout** on the connection defaults to `0`, which means the client doesn’t apply
a deadline. Set **Publish Request Timeout** to a positive value, such as `30` seconds. For an
example, see
[Configure Publish Request Timeout](https://docs.mulesoft.com/salesforce-pubsub-connector/latest/salesforce-pubsub-connector-examples#publish-request).

Also set a response timeout and a reconnection strategy on the **Publish event** operation. A
transient failure then times out and the operation retries:

```xml
<salesforce-pub-sub:publish-event config-ref="Salesforce_PubSub_Config" topic="/event/Order_Event__e" responseTimeout="30" responseTimeoutUnit="SECONDS">
    <reconnection>
        <reconnect frequency="2000" count="10"/>
    </reconnection>
</salesforce-pub-sub:publish-event>
```

## See Also

- [Introduction to Anypoint Connectors](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)

- [Using Anypoint Studio to Configure a Connector](https://docs.mulesoft.com/connectors/introduction/intro-config-use-studio)

- [Salesforce Pub/Sub Connector Reference](https://docs.mulesoft.com/salesforce-pubsub-connector/latest/salesforce-pubsub-connector-reference)

- [Salesforce Help](https://help.salesforce.com)
