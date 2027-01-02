---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 4f6da88c77dafe271bce33178befb44b9fe783d17179ca2263b8ff43d6ec16b9
title: Microsoft Service Bus Connector 3.0 Reference
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/microsoft-service-bus-connector/latest/ms-service-bus-connector-reference.md
canonical_url: https://docs.mulesoft.com/microsoft-service-bus-connector/latest/ms-service-bus-connector-reference
source_site: docs.mulesoft.com
content_type: documentation
content_hash: ae2084cf48b61635dcb429e5be4974b8bd70ba99161c6f5822363cbef87f6991
description: MuleSoft Documentation Site
products:
  - Microsoft Service Bus Connector
release: "3.0"
latest: true
---
---
product: Microsoft Service Bus Connector
version: 3.0
is-latest-version: true
---

# Microsoft Service Bus Connector 3.0 Reference

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Release Notes:
[Microsoft Service Bus Connector Release Notes](https://docs.mulesoft.com/release-notes/connector/ms-service-bus-connector-release-notes-mule-4)

> [!NOTE] This connector supports connecting only to the Microsoft Windows Service Bus on-premises
> solution. To connect to Microsoft Azure Service Bus, use
> [Anypoint Connector for Azure Service Bus](https://www.mulesoft.com/exchange/com.mulesoft.connectors/mule-azure-service-bus-connector).

## Configurations

---

### Default Configuration

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Name</p></td><td><p>String</p></td><td><p>Name for this configuration. Connectors reference the configuration with this name.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Connection</p></td><td><div><div><ul><li><p><a href="#config_shared-access-signature">Shared Access Signature</a></p></li><li><p><a href="#config_username-password">Username Password</a></p></li><li><p><a href="#config_windows">Windows</a></p></li></ul></div></div></td><td><p>Connection types to provide to this configuration</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Encoding</p></td><td><div><div><p>String</p></div></div></td><td><p>Default encoding of the Message body to use if the message doesn’t communicate it</p></td><td></td><td></td></tr><tr><td><p>Content Type</p></td><td><div><div><p>String</p></div></div></td><td><p>Default contentType of the Message body to use if the message doesn’t communicate it</p></td><td><p>*/*</p></td><td></td></tr><tr><td><p>Expiration Policy</p></td><td><div><div><p><a href="#ExpirationPolicy">Expiration Policy</a></p></div></div></td><td><p>Configures the minimum amount of time that a dynamic configuration instance can remain idle before Mule considers it eligible for expiration. This does not mean that the instance expires at the exact moment that it becomes eligible. Mule purges the instances as appropriate.</p></td><td></td><td></td></tr><tr><td><p>Ack Mode</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>IMMEDIATE</p></li><li><p>AUTO</p></li><li><p>MANUAL</p></li><li><p>DUPS_OK</p></li></ul></div></div></td><td><p>The <code>org.mule.jms.commons.api.config.ConsumerAckMode</code> to use when consuming a message. Override this setting at the message source level. This attribute must be <code>IMMEDIATE</code> if <code>transactionType</code> is <code>LOCAL</code> or <code>MULTI</code></p></td><td><p><code>AUTO</code></p></td><td></td></tr><tr><td><p>Consumer Type</p></td><td><div><div><p>One of:</p></div><div><ul><li><p><a href="#topic-consumer">Topic Consumer</a></p></li><li><p><a href="#ServiceBusQueueConsumer">Service Bus Queue Consumer</a></p></li></ul></div></div></td><td><p>The ConsumerType to use by default when consuming a Message. Override this setting at the message source level.</p></td><td></td><td></td></tr><tr><td><p>Selector</p></td><td><div><div><p>String</p></div></div></td><td><p>Default JMS selector used to filter incoming messages.</p></td><td></td><td></td></tr><tr><td><p>Persistent Delivery</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Sets the default value for the Message#getJMSDeliveryMode. If true, the DeliveryMode#PERSISTENT mode is used, which instructs the JMS provider to take extra care to insure the message is not lost in transit due to a JMS provider failure.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Priority</p></td><td><div><div><p>Number</p></div></div></td><td><p>Defines the default Message#getJMSPriority to use when sending messages</p></td><td><p>4</p></td><td></td></tr><tr><td><p>Time To Live</p></td><td><div><div><p>Number</p></div></div></td><td><p>Defines the default time the message is in the broker before it expires and is discarded</p></td><td><p>0</p></td><td></td></tr><tr><td><p>Time To Live Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>A TimeUnit which qualifies the #timeToLive attribute. Defaults to MILLISECONDS</p></td><td><p>MILLISECONDS</p></td><td></td></tr><tr><td><p>Disable Message Id</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Defines the default value to use when producing messages, for disabling the Message#getJMSMessageID generation in the broker. Depending on the provider it may or may not have effect</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Disable Message Timestamp</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Defines the default value to use, when producing messages, for disable Message#getJMSTimestamp generation in the broker. Depending on the provider it may or may not have effect.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Delivery Delay</p></td><td><div><div><p>Number</p></div></div></td><td><p>Determines the Message delivery delay time which is calculated by adding the deliveryDelay value specified on the send method to the time the message was sent. Only used in JMS_2_0</p></td><td></td><td></td></tr><tr><td><p>Delivery Delay Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>A TimeUnit which qualifies the #deliveryDelay attribute. Defaults to MILLISECONDS</p></td><td><p>MILLISECONDS</p></td><td></td></tr><tr><td><p>Jms Type</p></td><td><div><div><p>String</p></div></div></td><td><p>A message JMSType identifier supplied by a client when a message is sent.</p></td><td></td><td></td></tr></tbody></table>

#### Connection Types

##### Shared Access Signature (Deprecated)

###### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Skip connectivity test</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>(Optional) Skips the connectivity test at connector startup (use this if your access policy is restricted).</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Caching Strategy</p></td><td><div><div><p>One of:</p></div><div><ul><li><p>no-caching</p></li><li><p><a href="#default-caching">Default Caching</a></p></li></ul></div></div></td><td><p>Strategy to use for caching sessions and connections</p></td><td></td><td></td></tr><tr><td><p>Queue Prefetch</p></td><td><div><div><p>Number</p></div></div></td><td><p>How many messages the remote peer can send to the client and hold in a prefetch buffer for each consumer instance.</p></td><td><p>1000</p></td><td></td></tr><tr><td><p>Service Namespace</p></td><td><div><div><p>String</p></div></div></td><td><p>Namespace for the Azure Service Bus service in your subscription.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Storage Account Name</p></td><td><div><div><p>String</p></div></div></td><td><p>(Optional) The account name of the Blob Storage to use to store large messages.</p></td><td></td><td></td></tr><tr><td><p>Storage Access Key</p></td><td><div><div><p>String</p></div></div></td><td><p>(Optional) The account key of the Blob Storage to use to store large messages.</p></td><td></td><td></td></tr><tr><td><p>Container Name</p></td><td><div><div><p>String</p></div></div></td><td><p>(Optional) The container name in the Blob Storage to use to store large messages. If this parameter is not provided, a default container is created.</p></td><td></td><td></td></tr><tr><td><p>Shared Access Signature</p></td><td><div><div><p>String</p></div></div></td><td><p>Unique security token that sets up one security profile for access to all your service resources. When the token expires, the connector cannot reconnect automatically, so you must stop the flow to update this configuration setting with a new token.</p></td><td></td><td></td></tr><tr><td><p>SAS tokens provider</p></td><td><div><div><p>SharedAccessSignatureProvider</p></div></div></td><td><p>Provider instance that provides SAS tokens when required.</p></td><td></td><td></td></tr><tr><td><p>SAS tokens list</p></td><td><div><div><p>Array of String</p></div></div></td><td><p>List of SAS tokens to use when required.</p></td><td></td><td></td></tr><tr><td><p>Max redeliveries</p></td><td><div><div><p>Number</p></div></div></td><td><p>Controls when an incoming message is rejected based on the number of times it was redelivered. The default value is -1 (disabled). A value of <code>0</code> means that no message redeliveries are accepted. A value of <code>5</code> means that a message is redelivered five times, and so forth.</p></td><td><p>-1</p></td><td></td></tr><tr><td><p>Outcome</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>ACCEPTED</p></li><li><p>REJECTED</p></li><li><p>RELEASED</p></li><li><p>MODIFIED_FAILED</p></li><li><p>MODIFIED_FAILED_UNDELIVERABLE</p></li></ul></div></div></td><td><p>Controls the outcome to apply to a message that is rejected due to exceeding the configured maxRedeliveries value.</p></td><td><p>MODIFIED_FAILED_UNDELIVERABLE</p></td><td></td></tr><tr><td><p>Host</p></td><td><div><div><p>String</p></div></div></td><td><p>Hostname or IP address of the proxy server.</p></td><td></td><td></td></tr><tr><td><p>Port</p></td><td><div><div><p>Number</p></div></div></td><td><p>Port of the proxy server.</p></td><td></td><td></td></tr><tr><td><p>Username</p></td><td><div><div><p>String</p></div></div></td><td><p>Username to authenticate against the proxy server.</p></td><td></td><td></td></tr><tr><td><p>Password</p></td><td><div><div><p>String</p></div></div></td><td><p>Password to authenticate against the proxy server.</p></td><td></td><td></td></tr><tr><td><p>Read Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>How long a client waits for a response before timing out. <code>0</code> specifies that the client waits indefinitely.</p></td><td><p>60000</p></td><td></td></tr><tr><td><p>Read Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit for the <strong>Read Timeout</strong> field.</p></td><td><p>MILLISECONDS</p></td><td></td></tr><tr><td><p>Connection Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>How long the connector waits before timing out when establishing a connection to the remote service.</p></td><td><p>60000</p></td><td></td></tr><tr><td><p>Connection Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit for the <strong>Connection Timeout</strong> field.</p></td><td><p>MILLISECONDS</p></td><td></td></tr><tr><td><p>Security</p></td><td><div><div><p><a href="#Tls">TLS</a></p></div></div></td><td><p>Points to the <a href="#Tls">TLS</a> type.</p></td><td></td><td></td></tr><tr><td><p>Reconnection</p></td><td><div><div><p><a href="#Reconnection">Reconnection</a></p></div></div></td><td><p>When the application is deployed, a connectivity test is performed on all connectors. If set to <code>true</code>, deployment fails if the test doesn’t pass after exhausting the associated reconnection strategy.</p></td><td></td><td></td></tr></tbody></table>

##### Username Password (Deprecated)

###### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Skip connectivity test</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>(Optional) Skips the connectivity test at connector startup (use this if your access policy is restricted).</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Caching Strategy</p></td><td><div><div><p>One of:</p></div><div><ul><li><p>no-caching</p></li><li><p><a href="#default-caching">Default Caching</a></p></li></ul></div></div></td><td><p>The strategy to use for caching sessions and connections</p></td><td></td><td></td></tr><tr><td><p>Queue Prefetch</p></td><td><div><div><p>Number</p></div></div></td><td><p>How many messages the remote peer can send to the client and hold in a prefetch buffer for each consumer instance.</p></td><td><p>1000</p></td><td></td></tr><tr><td><p>Service Namespace</p></td><td><div><div><p>String</p></div></div></td><td><p>Namespace for the Azure Service Bus service in your subscription.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Storage Account Name</p></td><td><div><div><p>String</p></div></div></td><td><p>(Optional) The account name of the Blob Storage to use to store large messages</p></td><td></td><td></td></tr><tr><td><p>Storage Access Key</p></td><td><div><div><p>String</p></div></div></td><td><p>(Optional) The account key of the Blob Storage to use to store large messages.</p></td><td></td><td></td></tr><tr><td><p>Container Name</p></td><td><div><div><p>String</p></div></div></td><td><p>(Optional) The container name in the Blob Storage to use to store large messages. If this parameter is not provided, a default container is created.</p></td><td></td><td></td></tr><tr><td><p>Shared Access Key Name</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the access key configured on the namespace. Any access key created at a lower level, such as a topic level shared key, does not work with this option, unless you disable the connectivity test at startup.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Shared Access Key</p></td><td><div><div><p>String</p></div></div></td><td><p>256-bit primary key.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Max redeliveries</p></td><td><div><div><p>Number</p></div></div></td><td><p>Controls when an incoming message is rejected based on the number of times it was redelivered. The default value is -1 (disabled). A value of <code>0</code> means that no message redeliveries are accepted. A value of <code>5</code> means that a message is redelivered five times, and so forth.</p></td><td><p>-1</p></td><td></td></tr><tr><td><p>Outcome</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>ACCEPTED</p></li><li><p>REJECTED</p></li><li><p>RELEASED</p></li><li><p>MODIFIED_FAILED</p></li><li><p>MODIFIED_FAILED_UNDELIVERABLE</p></li></ul></div></div></td><td><p>Controls the outcome to apply to a message that is rejected due to exceeding the configured maxRedeliveries value.</p></td><td><p>MODIFIED_FAILED_UNDELIVERABLE</p></td><td></td></tr><tr><td><p>Host</p></td><td><div><div><p>String</p></div></div></td><td><p>Hostname or IP address of the proxy server.</p></td><td></td><td></td></tr><tr><td><p>Port</p></td><td><div><div><p>Number</p></div></div></td><td><p>Port of the proxy server.</p></td><td></td><td></td></tr><tr><td><p>Username</p></td><td><div><div><p>String</p></div></div></td><td><p>Username to authenticate against the proxy server.</p></td><td></td><td></td></tr><tr><td><p>Password</p></td><td><div><div><p>String</p></div></div></td><td><p>Password to authenticate against the proxy server.</p></td><td></td><td></td></tr><tr><td><p>Read Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>How long a client waits for a response before timing out. <code>0</code> specifies that the client waits indefinitely.</p></td><td><p>60000</p></td><td></td></tr><tr><td><p>Read Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit for the <strong>Read Timeout</strong> field.</p></td><td><p>MILLISECONDS</p></td><td></td></tr><tr><td><p>Connection Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>How long the connector waits before timing out when establishing a connection to the remote service.</p></td><td><p>60000</p></td><td></td></tr><tr><td><p>Connection Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit for the <strong>Connection Timeout</strong> field.</p></td><td><p>MILLISECONDS</p></td><td></td></tr><tr><td><p>Security</p></td><td><div><div><p><a href="#Tls">TLS</a></p></div></div></td><td><p>Points to the <a href="#Tls">TLS</a> type.</p></td><td></td><td></td></tr><tr><td><p>Reconnection</p></td><td><div><div><p><a href="#Reconnection">Reconnection</a></p></div></div></td><td><p>When the application is deployed, a connectivity test is performed on all connectors. If set to <code>true</code>, deployment fails if the test doesn’t pass after exhausting the associated reconnection strategy.</p></td><td></td><td></td></tr></tbody></table>

##### Windows

###### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Skip connectivity test</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>(Optional) Skips the connectivity test at connector startup (use this if your access policy is restricted).</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Caching Strategy</p></td><td><div><div><p>One of:</p></div><div><ul><li><p>no-caching</p></li><li><p><a href="#default-caching">Default Caching</a></p></li></ul></div></div></td><td><p>The strategy to use for caching sessions and connections</p></td><td></td><td></td></tr><tr><td><p>Queue Prefetch</p></td><td><div><div><p>Number</p></div></div></td><td><p>How many messages the remote peer can send to the client and hold in a prefetch buffer for each consumer instance.</p></td><td><p>1000</p></td><td></td></tr><tr><td><p>Service Namespace</p></td><td><div><div><p>String</p></div></div></td><td><p>Namespace for the Azure Service Bus service in your subscription.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Username</p></td><td><div><div><p>String</p></div></div></td><td><p>Username used for authentication.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Password</p></td><td><div><div><p>String</p></div></div></td><td><p>Password used for authentication.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Fully Qualified Domain Name</p></td><td><div><div><p>String</p></div></div></td><td><p>Fully qualified domain name of your Windows Service Bus server.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Port</p></td><td><div><div><p>String</p></div></div></td><td><p>Server port number.</p></td><td><p>9355</p></td><td></td></tr><tr><td><p>Disable SSL certificate validation</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Set to <code>true</code> when using a self-signed SSL certificate.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Idle timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The idle timeout in milliseconds after which the connection fails if the peer sends no AMQP frames.</p></td><td><p>60000</p></td><td></td></tr><tr><td><p>Max redeliveries</p></td><td><div><div><p>Number</p></div></div></td><td><p>Controls when an incoming message is rejected based on the number of times it was redelivered. The default value is -1 (disabled). A value of <code>0</code> means that no message redeliveries are accepted. A value of <code>5</code> means that a message is redelivered five times, and so forth.</p></td><td><p>-1</p></td><td></td></tr><tr><td><p>Outcome</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>ACCEPTED</p></li><li><p>REJECTED</p></li><li><p>RELEASED</p></li><li><p>MODIFIED_FAILED</p></li><li><p>MODIFIED_FAILED_UNDELIVERABLE</p></li></ul></div></div></td><td><p>Controls the outcome to apply to a message that is rejected due to exceeding the configured maxRedeliveries value.</p></td><td><p>MODIFIED_FAILED_UNDELIVERABLE</p></td><td></td></tr><tr><td><p>Host</p></td><td><div><div><p>String</p></div></div></td><td><p>Hostname or IP address of the proxy server.</p></td><td></td><td></td></tr><tr><td><p>Port</p></td><td><div><div><p>Number</p></div></div></td><td><p>Port of the proxy server. This field is separate from the Service Bus server port.</p></td><td></td><td></td></tr><tr><td><p>Username</p></td><td><div><div><p>String</p></div></div></td><td><p>Username to authenticate against the proxy server. This field is separate from the Service Bus username.</p></td><td></td><td></td></tr><tr><td><p>Password</p></td><td><div><div><p>String</p></div></div></td><td><p>Password to authenticate against the proxy server. This field is separate from the Service Bus password.</p></td><td></td><td></td></tr><tr><td><p>Read Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>How long a client waits for a response before timing out. <code>0</code> specifies that the client waits indefinitely.</p></td><td><p>60000</p></td><td></td></tr><tr><td><p>Read Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit for the <strong>Read Timeout</strong> field.</p></td><td><p>MILLISECONDS</p></td><td></td></tr><tr><td><p>Connection Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>How long the connector waits before timing out when establishing a connection to the remote service.</p></td><td><p>60000</p></td><td></td></tr><tr><td><p>Connection Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit for the <strong>Connection Timeout</strong> field.</p></td><td><p>MILLISECONDS</p></td><td></td></tr><tr><td><p>Security</p></td><td><div><div><p><a href="#Tls">TLS</a></p></div></div></td><td><p>Points to the <a href="#Tls">TLS</a> type.</p></td><td></td><td></td></tr><tr><td><p>Reconnection</p></td><td><div><div><p><a href="#Reconnection">Reconnection</a></p></div></div></td><td><p>When the application is deployed, a connectivity test is performed on all connectors. If set to <code>true</code>, deployment fails if the test doesn’t pass after exhausting the associated reconnection strategy.</p></td><td></td><td></td></tr></tbody></table>

## Associated Operations

- [Ack](#ack)

- [Queue Create](#queueCreate)

- [Queue Delete](#queueDelete)

- [Queue Get](#queueGet)

- [Queue Send](#queueSend)

- [Queue Update](#queueUpdate)

- [Queues](#queues)

- [Recover Session](#recoverSession)

- [Rule Create](#ruleCreate)

- [Rule Delete](#ruleDelete)

- [Rule Get](#ruleGet)

- [Rule Update](#ruleUpdate)

- [Rules](#rules)

- [Subscription Create](#subscriptionCreate)

- [Subscription Delete](#subscriptionDelete)

- [Subscription Get](#subscriptionGet)

- [Subscription Update](#subscriptionUpdate)

- [Subscriptions](#subscriptions)

- [Topic Create](#topicCreate)

- [Topic Delete](#topicDelete)

- [Topic Get](#topicGet)

- [Topic Send](#topicSend)

- [Topic Update](#topicUpdate)

- [Topics](#topics)

## Associated Sources

- [Listener](#listener)

## Operations

### Ack

`<servicebus:ack>`

Allows the user to perform an ACK when the JmsAckMode#MANUAL mode is elected while consuming the
Message. As per JMS Spec, performing an ACK over a single Message automatically works as an ACK for
all the Messages produced in the same JmsSession.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Ack Id</p></td><td><div><div><p>String</p></div></div></td><td><p>The AckId of the Message to ACK</p></td><td><p><code>#[payload]</code></p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

### For Configurations

- [Default Configuration](#config)

#### Throws

- SERVICEBUS:AMQP\_ERROR

- SERVICEBUS:CONNECTION\_EXCEPTION

- SERVICEBUS:CONNECTIVITY

- SERVICEBUS:DESTINATION\_NOT\_FOUND

- SERVICEBUS:ILLEGAL\_BODY

- SERVICEBUS:INVALID\_TOKEN

- SERVICEBUS:PUBLISHING

- SERVICEBUS:REST\_ERROR

- SERVICEBUS:RETRY\_EXHAUSTED

- SERVICEBUS:SECURITY

- SERVICEBUS:UNKNOWN

### Queue Create

`<servicebus:queue-create>`

Creates a queue in the service bus instance

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Queue Path</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of the queue</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Queue Description</p></td><td><div><div><p><a href="#ServiceBusQueueDescription">Service Bus Queue Description</a></p></div></div></td><td><p>An InternalQueueDescription object containing the desired values of the queue’s properties to create</p></td><td><p><code>#[payload]</code></p></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of a variable that stores the operation’s output</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression that evaluates the operation’s output. The expression outcome is stored in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p><a href="#ServiceBusQueue">Service Bus Queue</a></p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#ResponseAttributes">Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Default Configuration](#config)

#### Throws

- SERVICEBUS:AMQP\_ERROR

- SERVICEBUS:CONNECTION\_EXCEPTION

- SERVICEBUS:CONNECTIVITY

- SERVICEBUS:DESTINATION\_NOT\_FOUND

- SERVICEBUS:ILLEGAL\_BODY

- SERVICEBUS:INVALID\_TOKEN

- SERVICEBUS:PUBLISHING

- SERVICEBUS:REST\_ERROR

- SERVICEBUS:RETRY\_EXHAUSTED

- SERVICEBUS:SECURITY

- SERVICEBUS:UNKNOWN

### Queue Delete

`<servicebus:queue-delete>`

Deletes the specified queue in the service bus instance

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Queue Path</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the queue</p></td><td><p><code>#[payload]</code></p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>Retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### For Configurations

- [Default Configuration](#config)

#### Throws

- SERVICEBUS:AMQP\_ERROR

- SERVICEBUS:CONNECTION\_EXCEPTION

- SERVICEBUS:CONNECTIVITY

- SERVICEBUS:DESTINATION\_NOT\_FOUND

- SERVICEBUS:ILLEGAL\_BODY

- SERVICEBUS:INVALID\_TOKEN

- SERVICEBUS:PUBLISHING

- SERVICEBUS:REST\_ERROR

- SERVICEBUS:RETRY\_EXHAUSTED

- SERVICEBUS:SECURITY

- SERVICEBUS:UNKNOWN

### Queue Get

`<servicebus:queue-get>`

This operation retrieves the specified queue from the Service Bus instance.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Queue Path</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the queue</p></td><td><p><code>#[payload]</code></p></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of a variable that stores the operation’s output</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression that evaluates the operation’s output. The expression outcome is stored in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>Retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p><a href="#ServiceBusQueue">Service Bus Queue</a></p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#ResponseAttributes">Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Default Configuration](#config)

#### Throws

- SERVICEBUS:AMQP\_ERROR

- SERVICEBUS:CONNECTION\_EXCEPTION

- SERVICEBUS:CONNECTIVITY

- SERVICEBUS:DESTINATION\_NOT\_FOUND

- SERVICEBUS:ILLEGAL\_BODY

- SERVICEBUS:INVALID\_TOKEN

- SERVICEBUS:PUBLISHING

- SERVICEBUS:REST\_ERROR

- SERVICEBUS:RETRY\_EXHAUSTED

- SERVICEBUS:SECURITY

- SERVICEBUS:UNKNOWN

### Queue Send

`<servicebus:queue-send>`

This operation sends a message to a queue.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Destination Queue</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of the queue.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Transactional Action</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>ALWAYS_JOIN</p></li><li><p>JOIN_IF_POSSIBLE</p></li><li><p>NOT_SUPPORTED</p></li></ul></div></div></td><td><p>Type of transactional action.</p></td><td><p>NOT_SUPPORTED</p></td><td></td></tr><tr><td><p>Send Correlation Id</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><p>Correlation strategy id for operation.</p></td><td><p>AUTO</p></td><td></td></tr><tr><td><p>Body</p></td><td><div><div><p>Any</p></div></div></td><td><p>The body of the Message</p></td><td><p><code>#[payload]</code></p></td><td></td></tr><tr><td><p>JMS Type</p></td><td><div><div><p>String</p></div></div></td><td><p>The JMSType identifier header of the Message</p></td><td></td><td></td></tr><tr><td><p>Correlation ID</p></td><td><div><div><p>String</p></div></div></td><td><p>The JMSCorrelationID header of the Message</p></td><td></td><td></td></tr><tr><td><p>Send Content Type</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Whether or not the body content type should be sent as a property</p></td><td><p>true</p></td><td></td></tr><tr><td><p>Content Type</p></td><td><div><div><p>String</p></div></div></td><td><p>The content type of the message’s body</p></td><td></td><td></td></tr><tr><td><p>Send Encoding</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Whether or not the body outboundEncoding should be sent as a Message property</p></td><td><p>true</p></td><td></td></tr><tr><td><p>Encoding</p></td><td><div><div><p>String</p></div></div></td><td><p>The encoding of the message’s body</p></td><td></td><td></td></tr><tr><td><p>Reply To</p></td><td><div><div><p><a href="#ServiceBusJmsDestination">Service Bus JMS Destination</a></p></div></div></td><td><p>The destination where a reply to this Message should be sent</p></td><td></td><td></td></tr><tr><td><p>User Properties</p></td><td><div><div><p>Object</p></div></div></td><td><p>The custom user properties to set for this message</p></td><td></td><td></td></tr><tr><td><p>JMSX Properties</p></td><td><div><div><p><a href="#JmsxProperties">JMSX Properties</a></p></div></div></td><td><p>The JMSX properties to set for this message</p></td><td></td><td></td></tr><tr><td><p>Persistent Delivery</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>If true, the Message is sent using the PERSISTENT JMSDeliveryMode.</p></td><td></td><td></td></tr><tr><td><p>Priority</p></td><td><div><div><p>Number</p></div></div></td><td><p>The default JMSPriority value to use when sending the message.</p></td><td></td><td></td></tr><tr><td><p>Time To Live</p></td><td><div><div><p>Number</p></div></div></td><td><p>Defines the default time the message is in the broker before it expires and is discarded.</p></td><td></td><td></td></tr><tr><td><p>Time To Live Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit to use in the timeToLive configurations.</p></td><td></td><td></td></tr><tr><td><p>Disable Message Id</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>If true, flags the message to avoid generating its MessageID.</p></td><td></td><td></td></tr><tr><td><p>Disable Message Timestamp</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>If true, flags the message to avoid generating its sent Timestamp.</p></td><td></td><td></td></tr><tr><td><p>Delivery Delay</p></td><td><div><div><p>Number</p></div></div></td><td><p>Only used by JMS 2.0. Sets the delivery delay to apply to postpone the message delivery.</p></td><td></td><td></td></tr><tr><td><p>Delivery Delay Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit to use in the deliveryDelay configurations.</p></td><td></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

### For Configurations

- [Default Configuration](#config)

#### Throws

- SERVICEBUS:AMQP\_ERROR

- SERVICEBUS:CONNECTION\_EXCEPTION

- SERVICEBUS:CONNECTIVITY

- SERVICEBUS:DESTINATION\_NOT\_FOUND

- SERVICEBUS:ILLEGAL\_BODY

- SERVICEBUS:INVALID\_TOKEN

- SERVICEBUS:PUBLISHING

- SERVICEBUS:REST\_ERROR

- SERVICEBUS:RETRY\_EXHAUSTED

- SERVICEBUS:SECURITY

- SERVICEBUS:UNKNOWN

### Queue Update

`<servicebus:queue-update>`

This operation updates the specified queue in the Service Bus instance.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Queue Path</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of the queue</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Queue Description</p></td><td><div><div><p><a href="#ServiceBusQueueDescription">Service Bus Queue Description</a></p></div></div></td><td><p>An InternalQueueDescription oject containing the desired values of the queue’s properties that will be updated</p></td><td><p><code>#[payload]</code></p></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression that evaluates the operation’s output. The expression outcome is stored in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p><a href="#ServiceBusQueue">Service Bus Queue</a></p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#ResponseAttributes">Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Default Configuration](#config)

#### Throws

- SERVICEBUS:AMQP\_ERROR

- SERVICEBUS:CONNECTION\_EXCEPTION

- SERVICEBUS:CONNECTIVITY

- SERVICEBUS:DESTINATION\_NOT\_FOUND

- SERVICEBUS:ILLEGAL\_BODY

- SERVICEBUS:INVALID\_TOKEN

- SERVICEBUS:PUBLISHING

- SERVICEBUS:REST\_ERROR

- SERVICEBUS:RETRY\_EXHAUSTED

- SERVICEBUS:SECURITY

- SERVICEBUS:UNKNOWN

### Queues

`<servicebus:queues>`

This operation retrieves all existing queues from the Service Bus instance. The connector requests
every page of results. If it can’t read a page, the operation fails with `SERVICEBUS:REST_ERROR` and
doesn’t return a partial list.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression that evaluates the operation’s output. The expression outcome is stored in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Array of <a href="#ServiceBusQueue">Service Bus Queue</a></p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#ResponseAttributes">Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Default Configuration](#config)

#### Throws

- SERVICEBUS:AMQP\_ERROR

- SERVICEBUS:CONNECTION\_EXCEPTION

- SERVICEBUS:CONNECTIVITY

- SERVICEBUS:DESTINATION\_NOT\_FOUND

- SERVICEBUS:ILLEGAL\_BODY

- SERVICEBUS:INVALID\_TOKEN

- SERVICEBUS:PUBLISHING

- SERVICEBUS:REST\_ERROR

- SERVICEBUS:RETRY\_EXHAUSTED

- SERVICEBUS:SECURITY

- SERVICEBUS:UNKNOWN

### Recover Session

`<servicebus:recover-session>`

Allows the user to recover a session when the JmsAckMode#MANUAL mode is elected while consuming the
message. Per the JMS Spec, performing a session recover automatically redelivers all the consumed
messages that were not acknowledged before the recover.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Ack Id</p></td><td><div><div><p>String</p></div></div></td><td><p>The AckId of the Message Session to recover</p></td><td><p><code>#[payload]</code></p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>Retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### For Configurations

- [Default Configuration](#config)

#### Throws

- SERVICEBUS:AMQP\_ERROR

- SERVICEBUS:CONNECTION\_EXCEPTION

- SERVICEBUS:CONNECTIVITY

- SERVICEBUS:DESTINATION\_NOT\_FOUND

- SERVICEBUS:ILLEGAL\_BODY

- SERVICEBUS:INVALID\_TOKEN

- SERVICEBUS:PUBLISHING

- SERVICEBUS:REST\_ERROR

- SERVICEBUS:RETRY\_EXHAUSTED

- SERVICEBUS:SECURITY

- SERVICEBUS:UNKNOWN

### Rule Create

`<servicebus:rule-create>`

This operation creates a rule for the specified topic and subscription.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Rule Path</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the rule to create</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Rule Description</p></td><td><div><div><p><a href="#ServiceBusRuleDescription">Service Bus Rule Description</a></p></div></div></td><td><p>An InternalRuleDescription object containing the desired values of the new rule’s properties</p></td><td><p><code>#[payload]</code></p></td><td></td></tr><tr><td><p>Topic Path</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the topic that contains the subscription for which to create a rule</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Subscription Path</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the subscription that contains the new rule</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of a variable that stores the operation’s output</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Expression that evaluates the operation’s output. The expression outcome is stored in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p><a href="#ServiceBusRule">Service Bus Rule</a></p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#ResponseAttributes">Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Default Configuration](#config)

#### Throws

- SERVICEBUS:AMQP\_ERROR

- SERVICEBUS:CONNECTION\_EXCEPTION

- SERVICEBUS:CONNECTIVITY

- SERVICEBUS:DESTINATION\_NOT\_FOUND

- SERVICEBUS:ILLEGAL\_BODY

- SERVICEBUS:INVALID\_TOKEN

- SERVICEBUS:PUBLISHING

- SERVICEBUS:REST\_ERROR

- SERVICEBUS:RETRY\_EXHAUSTED

- SERVICEBUS:SECURITY

- SERVICEBUS:UNKNOWN

### Rule Delete

`<servicebus:rule-delete>`

This operation deletes a rule from the specified topic and subscription.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Topic Path</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the topic that contains the subscription from which to delete the rule</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Subscription Path</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the subscription from which to delete the rule</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Rule Path</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the rule to delete</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>Retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### For Configurations

- [Default Configuration](#config)

#### Throws

- SERVICEBUS:AMQP\_ERROR

- SERVICEBUS:CONNECTION\_EXCEPTION

- SERVICEBUS:CONNECTIVITY

- SERVICEBUS:DESTINATION\_NOT\_FOUND

- SERVICEBUS:ILLEGAL\_BODY

- SERVICEBUS:INVALID\_TOKEN

- SERVICEBUS:PUBLISHING

- SERVICEBUS:REST\_ERROR

- SERVICEBUS:RETRY\_EXHAUSTED

- SERVICEBUS:SECURITY

- SERVICEBUS:UNKNOWN

### Rule Get

`<servicebus:rule-get>`

This operation retrieves a rule from the specified topic and subscription.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Topic Path</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the topic that contains the subscription from which to retrieve the rule</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Subscription Path</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the subscription from which to retrieve the rule</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Rule Path</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the rule to retrieve</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of a variable that stores the operation’s output</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression that evaluates the operation’s output. The expression outcome is stored in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p><a href="#ServiceBusRule">Service Bus Rule</a></p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#ResponseAttributes">Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Default Configuration](#config)

#### Throws

- SERVICEBUS:AMQP\_ERROR

- SERVICEBUS:CONNECTION\_EXCEPTION

- SERVICEBUS:CONNECTIVITY

- SERVICEBUS:DESTINATION\_NOT\_FOUND

- SERVICEBUS:ILLEGAL\_BODY

- SERVICEBUS:INVALID\_TOKEN

- SERVICEBUS:PUBLISHING

- SERVICEBUS:REST\_ERROR

- SERVICEBUS:RETRY\_EXHAUSTED

- SERVICEBUS:SECURITY

- SERVICEBUS:UNKNOWN

### Rule Update

`<servicebus:rule-update>`

This operation updates a rule from the specified topic and subscription.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Rule Description</p></td><td><div><div><p><a href="#ServiceBusRuleDescription">Service Bus Rule Description</a></p></div></div></td><td><p>An InternalRuleDescription object containing the desired values for the rule’s updated properties</p></td><td><p><code>#[payload]</code></p></td><td></td></tr><tr><td><p>Topic Path</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of the topic that contains the subscription for which to update the rule</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Subscription Path</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of the subscription for which to update the rule</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Rule Path</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of the rule to update</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable that stores the operation’s output</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression that evaluates the operation’s output. The expression outcome is stored in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p><a href="#ServiceBusRule">Service Bus Rule</a></p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#ResponseAttributes">Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Default Configuration](#config)

#### Throws

- SERVICEBUS:AMQP\_ERROR

- SERVICEBUS:CONNECTION\_EXCEPTION

- SERVICEBUS:CONNECTIVITY

- SERVICEBUS:DESTINATION\_NOT\_FOUND

- SERVICEBUS:ILLEGAL\_BODY

- SERVICEBUS:INVALID\_TOKEN

- SERVICEBUS:PUBLISHING

- SERVICEBUS:REST\_ERROR

- SERVICEBUS:RETRY\_EXHAUSTED

- SERVICEBUS:SECURITY

- SERVICEBUS:UNKNOWN

### Rules

`<servicebus:rules>`

Retrieves all rules from the specified topic and subscription. The connector requests every page of
results. If it can’t read a page, the operation fails with `SERVICEBUS:REST_ERROR` and doesn’t
return a partial list.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Topic Path</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of the topic that contains the subscription from which to retrieve all rules</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Subscription Path</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of the subscription from which to retrieve all rules</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable that stores the operation’s output</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression that evaluates the operation’s output. The expression outcome is stored in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Array of <a href="#ServiceBusRule">Service Bus Rule</a></p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#ResponseAttributes">Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Default Configuration](#config)

#### Throws

- SERVICEBUS:AMQP\_ERROR

- SERVICEBUS:CONNECTION\_EXCEPTION

- SERVICEBUS:CONNECTIVITY

- SERVICEBUS:DESTINATION\_NOT\_FOUND

- SERVICEBUS:ILLEGAL\_BODY

- SERVICEBUS:INVALID\_TOKEN

- SERVICEBUS:PUBLISHING

- SERVICEBUS:REST\_ERROR

- SERVICEBUS:RETRY\_EXHAUSTED

- SERVICEBUS:SECURITY

- SERVICEBUS:UNKNOWN

### Subscription Create

`<servicebus:subscription-create>`

Creates a subscription in the specified topic

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Topic Path</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of the topic to contain the new subscription</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Subscription Path</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of the subscription to create</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Subscription Description</p></td><td><div><div><p><a href="#ServiceBusSubscriptionDescription">Service Bus Subscription Description</a></p></div></div></td><td><p>An InternalSubscriptionDescription object containing the desired values of the new subscription’s properties</p></td><td><p><code>#[payload]</code></p></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable that stores the operation’s output</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression that evaluates the operation’s output. The expression outcome is stored in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p><a href="#ServiceBusSubscription">Service Bus Subscription</a></p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#ResponseAttributes">Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Default Configuration](#config)

#### Throws

- SERVICEBUS:AMQP\_ERROR

- SERVICEBUS:CONNECTION\_EXCEPTION

- SERVICEBUS:CONNECTIVITY

- SERVICEBUS:DESTINATION\_NOT\_FOUND

- SERVICEBUS:ILLEGAL\_BODY

- SERVICEBUS:INVALID\_TOKEN

- SERVICEBUS:PUBLISHING

- SERVICEBUS:REST\_ERROR

- SERVICEBUS:RETRY\_EXHAUSTED

- SERVICEBUS:SECURITY

- SERVICEBUS:UNKNOWN

### Subscription Delete

`<servicebus:subscription-delete>`

Deletes a subscription from the specified topic

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Topic Path</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of the topic from which to delete the subscription</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Subscription Path</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of the subscription to delete</p></td><td></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### For Configurations

- [Default Configuration](#config)

#### Throws

- SERVICEBUS:AMQP\_ERROR

- SERVICEBUS:CONNECTION\_EXCEPTION

- SERVICEBUS:CONNECTIVITY

- SERVICEBUS:DESTINATION\_NOT\_FOUND

- SERVICEBUS:ILLEGAL\_BODY

- SERVICEBUS:INVALID\_TOKEN

- SERVICEBUS:PUBLISHING

- SERVICEBUS:REST\_ERROR

- SERVICEBUS:RETRY\_EXHAUSTED

- SERVICEBUS:SECURITY

- SERVICEBUS:UNKNOWN

### Subscription Get

`<servicebus:subscription-get>`

Retrieves a subscription from the specified topic

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Topic Path</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of the topic from which to retrieve the subscription</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Subscription Path</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of the subscription to retrieve</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable that stores the operation’s output</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression that evaluates the operation’s output. The expression outcome is stored in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p><a href="#ServiceBusSubscription">Service Bus Subscription</a></p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#ResponseAttributes">Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Default Configuration](#config)

#### Throws

- SERVICEBUS:AMQP\_ERROR

- SERVICEBUS:CONNECTION\_EXCEPTION

- SERVICEBUS:CONNECTIVITY

- SERVICEBUS:DESTINATION\_NOT\_FOUND

- SERVICEBUS:ILLEGAL\_BODY

- SERVICEBUS:INVALID\_TOKEN

- SERVICEBUS:PUBLISHING

- SERVICEBUS:REST\_ERROR

- SERVICEBUS:RETRY\_EXHAUSTED

- SERVICEBUS:SECURITY

- SERVICEBUS:UNKNOWN

### Subscription Update

`<servicebus:subscription-update>`

Updates a subscription from the specified topic

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Subscription Description</p></td><td><div><div><p><a href="#ServiceBusSubscriptionDescription">Service Bus Subscription Description</a></p></div></div></td><td><p>An InternalSubscriptionDescription object containing the desired values of the subscription’s updated properties</p></td><td><p><code>#[payload]</code></p></td><td></td></tr><tr><td><p>Topic Path</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of the topic from which to update the subscription</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Subscription Path</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of the subscription to update</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable that stores the operation’s output</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression that evaluates the operation’s output. The expression outcome is stored in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p><a href="#ServiceBusSubscription">Service Bus Subscription</a></p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#ResponseAttributes">Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Default Configuration](#config)

#### Throws

- SERVICEBUS:AMQP\_ERROR

- SERVICEBUS:CONNECTION\_EXCEPTION

- SERVICEBUS:CONNECTIVITY

- SERVICEBUS:DESTINATION\_NOT\_FOUND

- SERVICEBUS:ILLEGAL\_BODY

- SERVICEBUS:INVALID\_TOKEN

- SERVICEBUS:PUBLISHING

- SERVICEBUS:REST\_ERROR

- SERVICEBUS:RETRY\_EXHAUSTED

- SERVICEBUS:SECURITY

- SERVICEBUS:UNKNOWN

### Subscriptions

`<servicebus:subscriptions>`

Retrieves all subscriptions from the specified topic. The connector requests every page of results.
If it can’t read a page, the operation fails with `SERVICEBUS:REST_ERROR` and doesn’t return a
partial list.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Topic Path</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of the topic from which to retrieve all subscriptions</p></td><td><p><code>#[payload]</code></p></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable that stores the operation’s output</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression that evaluates the operation’s output. The expression outcome is stored in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Array of <a href="#ServiceBusSubscription">Service Bus Subscription</a></p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#ResponseAttributes">Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Default Configuration](#config)

#### Throws

- SERVICEBUS:AMQP\_ERROR

- SERVICEBUS:CONNECTION\_EXCEPTION

- SERVICEBUS:CONNECTIVITY

- SERVICEBUS:DESTINATION\_NOT\_FOUND

- SERVICEBUS:ILLEGAL\_BODY

- SERVICEBUS:INVALID\_TOKEN

- SERVICEBUS:PUBLISHING

- SERVICEBUS:REST\_ERROR

- SERVICEBUS:RETRY\_EXHAUSTED

- SERVICEBUS:SECURITY

- SERVICEBUS:UNKNOWN

### Topic Create

`<servicebus:topic-create>`

Creates a topic in the service bus instance

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Topic Path</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of the topic</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Topic Description</p></td><td><div><div><p><a href="#ServiceBusTopicDescription">Service Bus Topic Description</a></p></div></div></td><td><p>An InternalTopicDescription object containing the desired values of the topic’s properties that will be created.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression that evaluates the operation’s output. The expression outcome is stored in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p><a href="#ServiceBusTopic">Service Bus Topic</a></p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#ResponseAttributes">Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Default Configuration](#config)

#### Throws

- SERVICEBUS:AMQP\_ERROR

- SERVICEBUS:CONNECTION\_EXCEPTION

- SERVICEBUS:CONNECTIVITY

- SERVICEBUS:DESTINATION\_NOT\_FOUND

- SERVICEBUS:ILLEGAL\_BODY

- SERVICEBUS:INVALID\_TOKEN

- SERVICEBUS:PUBLISHING

- SERVICEBUS:REST\_ERROR

- SERVICEBUS:RETRY\_EXHAUSTED

- SERVICEBUS:SECURITY

- SERVICEBUS:UNKNOWN

### Topic Delete

`<servicebus:topic-delete>`

Deletes the specified topic from the service bus instance

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Topic Path</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of the topic</p></td><td><p><code>#[payload]</code></p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

### For Configurations

- [Default Configuration](#config)

#### Throws

- SERVICEBUS:AMQP\_ERROR

- SERVICEBUS:CONNECTION\_EXCEPTION

- SERVICEBUS:CONNECTIVITY

- SERVICEBUS:DESTINATION\_NOT\_FOUND

- SERVICEBUS:ILLEGAL\_BODY

- SERVICEBUS:INVALID\_TOKEN

- SERVICEBUS:PUBLISHING

- SERVICEBUS:REST\_ERROR

- SERVICEBUS:RETRY\_EXHAUSTED

- SERVICEBUS:SECURITY

- SERVICEBUS:UNKNOWN

### Topic Get

`<servicebus:topic-get>`

Retrieves the specified topic from the service bus instance

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Topic Path</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of the topic</p></td><td><p><code>#[payload]</code></p></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression that evaluates the operation’s output. The expression outcome is stored in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p><a href="#ServiceBusTopic">Service Bus Topic</a></p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#ResponseAttributes">Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Default Configuration](#config)

#### Throws

- SERVICEBUS:AMQP\_ERROR

- SERVICEBUS:CONNECTION\_EXCEPTION

- SERVICEBUS:CONNECTIVITY

- SERVICEBUS:DESTINATION\_NOT\_FOUND

- SERVICEBUS:ILLEGAL\_BODY

- SERVICEBUS:INVALID\_TOKEN

- SERVICEBUS:PUBLISHING

- SERVICEBUS:REST\_ERROR

- SERVICEBUS:RETRY\_EXHAUSTED

- SERVICEBUS:SECURITY

- SERVICEBUS:UNKNOWN

### Topic Send

`<servicebus:topic-send>`

Sends a message to a Topic

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Destination Topic</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of the topic.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Transactional Action</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>ALWAYS_JOIN</p></li><li><p>JOIN_IF_POSSIBLE</p></li><li><p>NOT_SUPPORTED</p></li></ul></div></div></td><td><p>Type of transactional action.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Send Correlation Id</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><p>Correlation strategy id for operation.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Body</p></td><td><div><div><p>Any</p></div></div></td><td><p>The body of the Message</p></td><td><p><code>#[payload]</code></p></td><td></td></tr><tr><td><p>JMS Type</p></td><td><div><div><p>String</p></div></div></td><td><p>The JMSType identifier header of the Message</p></td><td></td><td></td></tr><tr><td><p>Correlation ID</p></td><td><div><div><p>String</p></div></div></td><td><p>The JMSCorrelationID header of the Message</p></td><td></td><td></td></tr><tr><td><p>Send Content Type</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Whether or not the body content type should be sent as a property</p></td><td><p>true</p></td><td></td></tr><tr><td><p>Content Type</p></td><td><div><div><p>String</p></div></div></td><td><p>The content type of the message’s body</p></td><td></td><td></td></tr><tr><td><p>Send Encoding</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Whether or not the body outboundEncoding should be sent as a Message property</p></td><td><p>true</p></td><td></td></tr><tr><td><p>Encoding</p></td><td><div><div><p>String</p></div></div></td><td><p>The encoding of the message’s body</p></td><td></td><td></td></tr><tr><td><p>Reply To</p></td><td><div><div><p><a href="#ServiceBusJmsDestination">Service Bus JMS Destination</a></p></div></div></td><td><p>The destination where a reply to this Message should be sent</p></td><td></td><td></td></tr><tr><td><p>User Properties</p></td><td><div><div><p>Object</p></div></div></td><td><p>The custom user properties to set for this message</p></td><td></td><td></td></tr><tr><td><p>JMSX Properties</p></td><td><div><div><p><a href="#JmsxProperties">JMSX Properties</a></p></div></div></td><td><p>The JMSX properties to set for this message</p></td><td></td><td></td></tr><tr><td><p>Persistent Delivery</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>If true, the Message is sent using the PERSISTENT JMSDeliveryMode.</p></td><td></td><td></td></tr><tr><td><p>Priority</p></td><td><div><div><p>Number</p></div></div></td><td><p>The default JMSPriority value to use when sending the message.</p></td><td></td><td></td></tr><tr><td><p>Time To Live</p></td><td><div><div><p>Number</p></div></div></td><td><p>Defines the default time the message is in the broker before it expires and is discarded.</p></td><td></td><td></td></tr><tr><td><p>Time To Live Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit to use in the timeToLive configurations.</p></td><td></td><td></td></tr><tr><td><p>Disable Message Id</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>If true, flags the message to avoid generating its MessageID.</p></td><td></td><td></td></tr><tr><td><p>Disable Message Timestamp</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>If true, flags the message to avoid generating its sent Timestamp.</p></td><td></td><td></td></tr><tr><td><p>Delivery Delay</p></td><td><div><div><p>Number</p></div></div></td><td><p>Only used by JMS 2.0. Sets the delivery delay to apply to postpone the message delivery.</p></td><td></td><td></td></tr><tr><td><p>Delivery Delay Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit to use in the deliveryDelay configurations.</p></td><td></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

### For Configurations

- [Default Configuration](#config)

#### Throws

- SERVICEBUS:AMQP\_ERROR

- SERVICEBUS:CONNECTION\_EXCEPTION

- SERVICEBUS:CONNECTIVITY

- SERVICEBUS:DESTINATION\_NOT\_FOUND

- SERVICEBUS:ILLEGAL\_BODY

- SERVICEBUS:INVALID\_TOKEN

- SERVICEBUS:PUBLISHING

- SERVICEBUS:REST\_ERROR

- SERVICEBUS:RETRY\_EXHAUSTED

- SERVICEBUS:SECURITY

- SERVICEBUS:UNKNOWN

### Topic Update

`<servicebus:topic-update>`

Updates the specified topic from the service bus instance

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Topic Path</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of the topic</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Topic Description</p></td><td><div><div><p><a href="#ServiceBusTopicDescription">Service Bus Topic Description</a></p></div></div></td><td><p>An InternalTopicDescription object containing the desired values of the topic’s properties that will be updated.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression that evaluates the operation’s output. The expression outcome is stored in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p><a href="#ServiceBusTopic">Service Bus Topic</a></p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#ResponseAttributes">Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Default Configuration](#config)

#### Throws

- SERVICEBUS:AMQP\_ERROR

- SERVICEBUS:CONNECTION\_EXCEPTION

- SERVICEBUS:CONNECTIVITY

- SERVICEBUS:DESTINATION\_NOT\_FOUND

- SERVICEBUS:ILLEGAL\_BODY

- SERVICEBUS:INVALID\_TOKEN

- SERVICEBUS:PUBLISHING

- SERVICEBUS:REST\_ERROR

- SERVICEBUS:RETRY\_EXHAUSTED

- SERVICEBUS:SECURITY

- SERVICEBUS:UNKNOWN

### Topics

`<servicebus:topics>`

Retrieves all existing topics from the service bus instance. The connector requests every page of
results. If it can’t read a page, the operation fails with `SERVICEBUS:REST_ERROR` and doesn’t
return a partial list.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression that evaluates the operation’s output. The expression outcome is stored in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Array of <a href="#ServiceBusTopic">Service Bus Topic</a></p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#ResponseAttributes">Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Default Configuration](#config)

#### Throws

- SERVICEBUS:AMQP\_ERROR

- SERVICEBUS:CONNECTION\_EXCEPTION

- SERVICEBUS:CONNECTIVITY

- SERVICEBUS:DESTINATION\_NOT\_FOUND

- SERVICEBUS:ILLEGAL\_BODY

- SERVICEBUS:INVALID\_TOKEN

- SERVICEBUS:PUBLISHING

- SERVICEBUS:REST\_ERROR

- SERVICEBUS:RETRY\_EXHAUSTED

- SERVICEBUS:SECURITY

- SERVICEBUS:UNKNOWN

## Sources

### Listener

`<servicebus:listener>`

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Ack Mode</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>IMMEDIATE</p></li><li><p>AUTO</p></li><li><p>MANUAL</p></li><li><p>DUPS_OK</p></li></ul></div></div></td><td><p>The Session ACK mode to use when consuming a message</p></td><td></td><td></td></tr><tr><td><p>Selector</p></td><td><div><div><p>String</p></div></div></td><td><p>JMS selector used to filter incoming messages for this source.</p></td><td></td><td></td></tr><tr><td><p>Number Of Consumers</p></td><td><div><div><p>Number</p></div></div></td><td><p>The number of concurrent consumers to use to receive JMS Messages</p></td><td><p>1</p></td><td></td></tr><tr><td><p>Primary Node Only</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Whether this source should be executed only on the primary node when running in a cluster</p></td><td></td><td></td></tr><tr><td><p>Redelivery Policy</p></td><td><div><div><p><a href="#RedeliveryPolicy">Redelivery Policy</a></p></div></div></td><td><p>Defines a policy for processing the redelivery of the same message</p></td><td></td><td></td></tr><tr><td><p>Source Type</p></td><td><div><div><p>String</p></div></div></td><td><p>Indicates whether to retrieve messages from a queue or topic.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Destination</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the destination queue, topic, or custom destination type from which to retrieve messages.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Subscription</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the subscription used when subscribing to topics. If the destination is a queue, select&nbsp;<code>NONE</code>.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr><tr><td><p>Body</p></td><td><div><div><p>Any</p></div></div></td><td><p>The body of the Message</p></td><td><p><code>#[payload]</code></p></td><td></td></tr><tr><td><p>JMS Type</p></td><td><div><div><p>String</p></div></div></td><td><p>The JMSType identifier header of the Message</p></td><td></td><td></td></tr><tr><td><p>Correlation ID</p></td><td><div><div><p>String</p></div></div></td><td><p>The JMSCorrelationID header of the Message</p></td><td></td><td></td></tr><tr><td><p>Send Content Type</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Whether or not the body content type should be sent as a property</p></td><td><p>true</p></td><td></td></tr><tr><td><p>Content Type</p></td><td><div><div><p>String</p></div></div></td><td><p>Content type of the message body.</p></td><td></td><td></td></tr><tr><td><p>Send Encoding</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Whether or not the body outboundEncoding should be sent as a Message property</p></td><td><p>true</p></td><td></td></tr><tr><td><p>Encoding</p></td><td><div><div><p>String</p></div></div></td><td><p>Encoding of the message body.</p></td><td></td><td></td></tr><tr><td><p>Reply To</p></td><td><div><div><p><a href="#ServiceBusJmsDestination">Service Bus JMS Destination</a></p></div></div></td><td><p>The destination where a reply to this Message should be sent</p></td><td></td><td></td></tr><tr><td><p>User Properties</p></td><td><div><div><p>Object</p></div></div></td><td><p>The custom user properties to set for this message</p></td><td></td><td></td></tr><tr><td><p>JMSX Properties</p></td><td><div><div><p><a href="#JmsxProperties">JMSX Properties</a></p></div></div></td><td><p>The JMSX properties to set for this message</p></td><td></td><td></td></tr><tr><td><p>Persistent Delivery</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Whether or not the delivery should be done with a persistent configuration</p></td><td></td><td></td></tr><tr><td><p>Priority</p></td><td><div><div><p>Number</p></div></div></td><td><p>The default JMSPriority value to use when sending the message</p></td><td></td><td></td></tr><tr><td><p>Time To Live</p></td><td><div><div><p>Number</p></div></div></td><td><p>Defines the default time the message is in the broker before it expires and is discarded</p></td><td></td><td></td></tr><tr><td><p>Time To Live Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit to use in the timeToLive configurations</p></td><td></td><td></td></tr><tr><td><p>Disable Message Id</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>If true, flags the message to avoid generating its MessageID</p></td><td></td><td></td></tr><tr><td><p>Disable Message Timestamp</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>If true, flags the message to avoid generating its sent Timestamp</p></td><td></td><td></td></tr><tr><td><p>Delivery Delay</p></td><td><div><div><p>Number</p></div></div></td><td><p>Only used by JMS 2.0. Sets the delivery delay to apply to postpone the message delivery.</p></td><td></td><td></td></tr><tr><td><p>Delivery Delay Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit to use in the deliveryDelay configurations</p></td><td></td><td></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Message</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#ServiceBusJmsAttributes">Service Bus JMS Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Default Configuration](#config)

## Types

### TLS

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Enabled Protocols</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Comma-separated list of protocols enabled for this context.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Enabled Cipher Suites</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Comma-separated list of cipher suites enabled for this context.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Trust Store</strong></p></td><td><div><div><p><a href="#TrustStore">Truststore</a></p></div></div></td><td><div><div><p>Configures the TLS truststore.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Key Store</strong></p></td><td><div><div><p><a href="#KeyStore">Keystore</a></p></div></div></td><td><div><div><p>Configures the TLS keystore.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Revocation Check</strong></p></td><td><div><div><ul><li><p><a href="#standard-revocation-check">Standard Revocation Check</a></p></li><li><p><a href="#custom-ocsp-responder">Custom OCSP Responder</a></p></li><li><p><a href="#crl-file">CRL File</a></p></li></ul></div></div></td><td><div><div><p>Configures a revocation checking mechanism.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Truststore

Configures the truststore for TLS.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Path</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Path to the truststore. Mule resolves the path relative to the current classpath and file system, if possible.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Password</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Password used to protect the truststore.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Type</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Type of truststore.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Algorithm</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Encryption algorithm that the truststore uses.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Insecure</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>If <code>true</code>, Mule stops performing certificate validations. Setting this to <code>true</code> can make connections vulnerable to attacks.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Keystore

Configures the keystore for the TLS protocol. The keystore you generate contains a private key and a
public certificate.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Path</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Path to the keystore. Mule resolves the path relative to the current classpath and file system, if possible.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Type</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Type of store used.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Alias</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Alias of the key to use when the keystore contains multiple private keys. By default, Mule uses the first key in the file.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Key Password</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Password used to protect the private key.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Password</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Password used to protect the keystore.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Algorithm</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Encryption algorithm that the keystore uses.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Standard Revocation Check

Configures standard revocation checks for TLS certificates.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Only End Entities</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Which elements to verify in the certificate chain:</p></div><div><ul><li><p><code>true</code></p></li></ul></div><div><p>Verify only the last element in the certificate chain.</p></div><div><ul><li><p><code>false</code></p></li></ul></div><div><p>Verify all elements in the certificate chain.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Prefer Crls</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>How to check certificate validity:</p></div><div><ul><li><p><code>true</code></p></li></ul></div><div><p>Check the Certification Revocation List (CRL) for certificate validity.</p></div><div><ul><li><p><code>false</code></p></li></ul></div><div><p>Use the Online Certificate Status Protocol (OCSP) to check certificate validity.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>No Fallback</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Whether to use the secondary method to check certificate validity:</p></div><div><ul><li><p><code>true</code></p></li></ul></div><div><p>Use the method that wasn’t specified in the <strong>Prefer Crls</strong> field (the secondary method) to check certificate validity.</p></div><div><ul><li><p><code>false</code></p></li></ul></div><div><p>Do not use the secondary method to check certificate validity.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Soft Fail</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>What to do if the revocation server can’t be reached or is busy:</p></div><div><ul><li><p><code>true</code></p></li></ul></div><div><p>Avoid verification failure.</p></div><div><ul><li><p><code>false</code></p></li></ul></div><div><p>Allow the verification to fail.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Custom OCSP Responder

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Url</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The URL of the OCSP responder.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Cert Alias</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Alias of the signing certificate for the OCSP response. The certificate must be in the truststore if this alias is set.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### CRL File

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Path</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The path to the CRL file.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Reconnection

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Fails Deployment</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>When the application is deployed, a connectivity test is performed on all connectors. If set to true, deployment fails if the test doesn’t pass after exhausting the associated reconnection strategy.</p></td><td></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>The reconnection strategy to use.</p></td><td></td><td></td></tr></tbody></table>

### Reconnect

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Frequency</p></td><td><div><div><p>Number</p></div></div></td><td><p>How often in milliseconds to reconnect.</p></td><td></td><td></td></tr><tr><td><p>Count</p></td><td><div><div><p>Number</p></div></div></td><td><p>How many reconnection attempts to make.</p></td><td></td><td></td></tr><tr><td><p>blocking</p></td><td><p>Boolean</p></td><td><p>If false, the reconnection strategy runs in a separate, non-blocking thread.</p></td><td><p>true</p></td><td></td></tr></tbody></table>

### Reconnect Forever

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Frequency</p></td><td><div><div><p>Number</p></div></div></td><td><p>How often in milliseconds to reconnect.</p></td><td></td><td></td></tr><tr><td><p>blocking</p></td><td><p>Boolean</p></td><td><p>If false, the reconnection strategy runs in a separate, non-blocking thread.</p></td><td><p>true</p></td><td></td></tr></tbody></table>

### Expiration Policy

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Max Idle Time</p></td><td><div><div><p>Number</p></div></div></td><td><p>A scalar time value for the maximum amount of time a dynamic configuration instance should be allowed to be idle before it’s considered eligible for expiration</p></td><td></td><td></td></tr><tr><td><p>Time Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>A time unit that qualifies the maxIdleTime attribute</p></td><td></td><td></td></tr></tbody></table>

### Service Bus JMS Attributes

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Properties</p></td><td><div><div><p><a href="#JmsMessageProperties">JMS Message Properties</a></p></div></div></td><td><p>Container element for all the properties present in a JMS Message.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Headers</p></td><td><div><div><p><a href="#JmsHeaders">JMS Headers</a></p></div></div></td><td><p>All the possible headers of a JMS message.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Ack Id</p></td><td><div><div><p>String</p></div></div></td><td><p>Session ackID that acknowledges the current message if available. If not, the ackID is null.</p></td><td></td><td></td></tr></tbody></table>

### JMS Message Properties

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>All</p></td><td><div><div><p>Object</p></div></div></td><td><p>All the properties of the JMS message as a flattened map.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>User Properties</p></td><td><div><div><p>Object</p></div></div></td><td><p>User-provided properties of the JMS message.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Jms Properties</p></td><td><div><div><p>Object</p></div></div></td><td><p>JMS message broker and provider properties.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Jmsx Properties</p></td><td><div><div><p><a href="#JmsxProperties">JMSX Properties</a></p></div></div></td><td><p>JMSX properties of the JMS message.</p></td><td></td><td><p>x</p></td></tr></tbody></table>

### JMSX Properties

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Jmsx User ID</p></td><td><div><div><p>String</p></div></div></td><td><p>User identity that sends the message.</p></td><td></td><td></td></tr><tr><td><p>Jmsx App ID</p></td><td><div><div><p>String</p></div></div></td><td><p>Identity of the application that sends the message.</p></td><td></td><td></td></tr><tr><td><p>Jmsx Delivery Count</p></td><td><div><div><p>Number</p></div></div></td><td><p>Number of message delivery attempts.</p></td><td></td><td></td></tr><tr><td><p>Jmsx Group ID</p></td><td><div><div><p>String</p></div></div></td><td><p>Message group identity of the message.</p></td><td></td><td></td></tr><tr><td><p>Jmsx Group Seq</p></td><td><div><div><p>Number</p></div></div></td><td><p>Sequence number of the message in the group.</p></td><td></td><td></td></tr><tr><td><p>Jmsx Producer TXID</p></td><td><div><div><p>String</p></div></div></td><td><p>Identifier of the transaction that produced the message.</p></td><td></td><td></td></tr><tr><td><p>Jmsx Consumer TXID</p></td><td><div><div><p>String</p></div></div></td><td><p>Identifier of the transaction that consumed the message.</p></td><td></td><td></td></tr><tr><td><p>Jmsx Rcv Timestamp</p></td><td><div><div><p>Number</p></div></div></td><td><p>The time JMS delivered the message to the consumer.</p></td><td></td><td></td></tr></tbody></table>

### JMS Headers

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Destination</p></td><td><div><div><p><a href="#ServiceBusJmsDestination">Service Bus JMS Destination</a></p></div></div></td><td><p>Destination of the sent message.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Delivery Mode</p></td><td><div><div><p>Number</p></div></div></td><td><p>Delivery mode of the message.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Expiration</p></td><td><div><div><p>Number</p></div></div></td><td><p>Expiration time of the message, expressed in number of milliseconds elapsed since midnight January 1, 1970, UTC. If set to <code>0</code>, the message does not expire.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Priority</p></td><td><div><div><p>Number</p></div></div></td><td><p>Priority of the message, from 0-9. Higher numbers signify a higher priority.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Message Id</p></td><td><div><div><p>String</p></div></div></td><td><p>Unique ID of the message.</p></td><td></td><td></td></tr><tr><td><p>Timestamp</p></td><td><div><div><p>Number</p></div></div></td><td><p>Time a message is handed to a JMS provider to be sent, expressed in number of milliseconds elapsed since midnight January 1, 1970, UTC.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Correlation Id</p></td><td><div><div><p>String</p></div></div></td><td><p>JMSCorrelationID header of the message.</p></td><td></td><td></td></tr><tr><td><p>Reply To</p></td><td><div><div><p><a href="#ServiceBusJmsDestination">Service Bus JMS Destination</a></p></div></div></td><td><p>Destination of where a reply to this message is sent.</p></td><td></td><td></td></tr><tr><td><p>Type</p></td><td><div><div><p>String</p></div></div></td><td><p>Type of this destination.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Redelivered</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Set to <code>true</code> when the JMS provider has delivered the message at least once before.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Delivery Time</p></td><td><div><div><p>Number</p></div></div></td><td><p>Time the message is delivered.</p></td><td></td><td></td></tr></tbody></table>

### Redelivery Policy

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Max Redelivery Count</p></td><td><div><div><p>Number</p></div></div></td><td><p>The maximum number of times a message can be redelivered and processed unsuccessfully before triggering process-failed-message</p></td><td></td><td></td></tr><tr><td><p>Message Digest Algorithm</p></td><td><div><div><p>String</p></div></div></td><td><p>The secure hashing algorithm to use. If you don’t set this value, the connector uses SHA-256.</p></td><td><p>SHA-256</p></td><td></td></tr><tr><td><p>Message Identifier</p></td><td><div><div><p><a href="#RedeliveryPolicyMessageIdentifier">Redelivery Policy Message Identifier</a></p></div></div></td><td><p>Defines which strategy is used to identify the messages.</p></td><td></td><td></td></tr><tr><td><p>Object Store</p></td><td><div><div><p>Object Store</p></div></div></td><td><p>The object store where the redelivery counter for each message is going to be stored.</p></td><td></td><td></td></tr></tbody></table>

### Redelivery Policy Message Identifier

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Use Secure Hash</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Whether to use a secure hash algorithm to identify a redelivered message.</p></td><td></td><td></td></tr><tr><td><p>Id Expression</p></td><td><div><div><p>String</p></div></div></td><td><p>Defines one or more expressions used to determine when a message has been redelivered. This property can be set only when <strong>Use Secure Hash</strong> is false.</p></td><td></td><td></td></tr></tbody></table>

### Service Bus JMS Destination

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Destination</p></td><td><div><div><p>String</p></div></div></td><td><p>Name that identifies the destination of where to send a reply to the message.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Destination Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>QUEUE</p></li><li><p>TOPIC</p></li></ul></div></div></td><td><p>Type of this destination.</p></td><td><p>QUEUE</p></td><td></td></tr></tbody></table>

### Service Bus Queue

The queue is represented by an object containing the following fields:

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Author</p></td><td><div><div><p>String</p></div></div></td><td><p>Author of the ServiceBusQueue object.</p></td><td></td><td></td></tr><tr><td><p>Id</p></td><td><div><div><p>String</p></div></div></td><td><p>Unique identifier of the ServiceBusQueue object.</p></td><td></td><td></td></tr><tr><td><p>Link</p></td><td><div><div><p>String</p></div></div></td><td><p>Link of the ServiceBusQueue object.</p></td><td></td><td></td></tr><tr><td><p>Published</p></td><td><div><div><p>DateTime</p></div></div></td><td><p>Date when the ServiceBusQueue object is published, expressed in number of milliseconds elapsed since midnight January 1, 1970, UTC.</p></td><td></td><td></td></tr><tr><td><p>Queue Description</p></td><td><div><div><p><a href="#ServiceBusQueueDescription">Service Bus Queue Description</a></p></div></div></td><td><p>ServiceBusQueueDescription object containing the desired values of the queue’s properties that is created.</p></td><td></td><td></td></tr><tr><td><p>Title</p></td><td><div><div><p>String</p></div></div></td><td><p>Title of the ServiceBusQueue object.</p></td><td></td><td></td></tr><tr><td><p>Updated</p></td><td><div><div><p>DateTime</p></div></div></td><td><p>Date when the ServiceBusQueue object is updated, expressed in number of milliseconds elapsed since midnight January 1, 1970, UTC.</p></td><td></td><td></td></tr></tbody></table>

### Service Bus Queue Description

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Lock Duration</p></td><td><div><div><p>String</p></div></div></td><td><p>Determines the amount of time in seconds in which a message should be locked for processing by a receiver. After this period, the message is unlocked and available for consumption by the next receiver. Settable only at queue creation time. Valid values: Range: 0 - 5 minutes. 0 means that the message is not locked. Format: PTx3Mx4S, where x1 number of days, x2 number of hours, x3 number of minutes, x4 number of seconds (Examples: PT5M (5 minutes), PT1M30S (1 minute, 30 seconds)).</p></td><td><p>PT1M</p></td><td></td></tr><tr><td><p>Max Size In Megabytes</p></td><td><div><div><p>Number</p></div></div></td><td><p>Specifies the maximum queue size in megabytes. Any attempt to enqueue a message that causes the queue to exceed this value fails. Valid values are: 1024, 2048, 3072, 4096, 5120</p></td><td><p>1024</p></td><td></td></tr><tr><td><p>Requires Duplicate Detection</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Settable only at queue creation time.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Requires Session</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Settable only at queue creation time. If set to true, the queue will be session-aware and only SessionReceiver will be supported. Session-aware queues are not supported through REST.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Dead Lettering On Message Expiration</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>This field controls how the Service Bus handles a message with an expired TTL. If it is enabled and a message expires, Service Bus moves the message from the queue into the queue’s dead-letter sub-queue. If disabled, message is permanently deleted from the queue. Settable only at queue creation time.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Enable Batched Operations</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Enables or disables service-side batching behavior when performing operations for the specific queue. When enabled, Service Bus collects or batches multiple operations to the back end, to be more efficient with the connection. If you want lower operation latency, you can disable this feature.</p></td><td><p>true</p></td><td></td></tr><tr><td><p>Default Message Time To Live</p></td><td><div><div><p>String</p></div></div></td><td><p>Depending on whether DeadLettering is enabled, a message is automatically moved to the DeadLetterQueue or deleted if it has been stored in the queue for longer than the specified time. This value is overwritten by a TTL specified on the message if and only if the message TTL is smaller than the TTL set on the queue. This value is immutable after the queue has been created. Format: Px1DTx2Hx3Mx4S, where x1 number of days, x2 number of hours, x3 number of minutes, x4 number of seconds (Examples: PT10M (10 minutes), P1DT2H (1 day, 2 hours)</p></td><td><p>P10675199DT2H48M5.4775807S</p></td><td></td></tr><tr><td><p>Duplicate Detection History Time Window</p></td><td><div><div><p>String</p></div></div></td><td><p>Specifies the time span during which Service Bus detects message duplication Valid values: Range: 1 second - 7 days. Format: Px1DTx2Hx3Mx4S, where x1 number of days, x2 number of hours, x3 number of minutes, x4 number of seconds (Examples: PT10M (10 minutes), P1DT2H (1 day, 2 hours)).</p></td><td><p>PT10M</p></td><td></td></tr><tr><td><p>Max Delivery Count</p></td><td><div><div><p>Number</p></div></div></td><td><p>The maximum number of times Service Bus tries to deliver a message before being dead-lettered or discarded.</p></td><td><p>10</p></td><td></td></tr></tbody></table>

### Response Attributes

Attributes of a management API response. For a result that spans more than one page, these
attributes come from the last page.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Headers</p></td><td><div><div><p>Object</p></div></div></td><td><p>Headers returned by the management API.</p></td><td></td><td></td></tr><tr><td><p>Status Code</p></td><td><div><div><p>Number</p></div></div></td><td><p>HTTP status code returned by the management API.</p></td><td></td><td></td></tr></tbody></table>

### Service Bus Rule

Represents a rule for processing messages. Service Bus matches messages with the filter represented
by its `Filter` property and performs actions represented by its `Action` property, against the
messages that match the filter.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Id</p></td><td><div><div><p>String</p></div></div></td><td><p>Unique identifier of the ServiceBusRule object.</p></td><td></td><td></td></tr><tr><td><p>Link</p></td><td><div><div><p>String</p></div></div></td><td><p>Link of the ServiceBusRule object.</p></td><td></td><td></td></tr><tr><td><p>Published</p></td><td><div><div><p>DateTime</p></div></div></td><td><p>Date when the ServiceBusRule object is published, expressed in number of milliseconds elapsed since midnight January 1, 1970, UTC.</p></td><td></td><td></td></tr><tr><td><p>Rule Description</p></td><td><div><div><p><a href="#ServiceBusRuleDescription">Service Bus Rule Description</a></p></div></div></td><td><p>ServiceBusRuleDescription object containing the desired values of the properties of the rule that is created.</p></td><td></td><td></td></tr><tr><td><p>Title</p></td><td><div><div><p>String</p></div></div></td><td><p>Title of the ServiceBusRule object.</p></td><td></td><td></td></tr><tr><td><p>Updated</p></td><td><div><div><p>DateTime</p></div></div></td><td><p>Date when the ServiceBusRule object is updated, expressed in number of milliseconds elapsed since midnight January 1, 1970, UTC.</p></td><td></td><td></td></tr></tbody></table>

### Service Bus Rule Description

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Action</p></td><td><div><div><p><a href="#ServiceBusRuleAction">Service Bus Rule Action</a></p></div></div></td><td><p>The action that the rule performs</p></td><td></td><td></td></tr><tr><td><p>Filter</p></td><td><div><div><p><a href="#ServiceBusRuleFilter">Service Bus Rule Filter</a></p></div></div></td><td><p>The filter for the associated subscription</p></td><td></td><td></td></tr></tbody></table>

### Service Bus Rule Action

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Sql Expression</p></td><td><div><div><p>String</p></div></div></td><td><p>The SQL expression for the action to perform</p></td><td></td><td></td></tr><tr><td><p>Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>SqlRuleAction</p></li></ul></div><div><p>A type of FilterAction that represents an SQL expression.</p></div><div><ul><li><p>EmptyRuleAction</p></li></ul></div><div><p>A type of FilterAction that represents an empty action.</p></div></div></td><td><p>Type of the ServiceBusRuleAction object.</p></td><td></td><td></td></tr></tbody></table>

### Service Bus Rule Filter

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Correlation Id</p></td><td><div><div><p>String</p></div></div></td><td><p>The ID to match if this filter is a correlation filter</p></td><td></td><td></td></tr><tr><td><p>Sql Expression</p></td><td><div><div><p>String</p></div></div></td><td><p>The SQL expression for the action to perform</p></td><td></td><td></td></tr><tr><td><p>Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>SqlFilter</p></li></ul></div><div><p>A type of filter that represents an SQL expression.</p></div><div><ul><li><p>TrueFilter</p></li></ul></div><div><p>Shortcut for returning <code>true</code>. It is a type of SqlFilter.</p></div><div><ul><li><p>FalseFilter</p></li></ul></div><div><p>Shortcut for returning <code>false</code>. It is a type of SqlFilter.</p></div><div><ul><li><p>CorrelationFilter</p></li></ul></div><div><p>A type of filter that matches the correlationId property of BrokeredMessage.</p></div></div></td><td><p>Type of the ServiceBusRuleFilter object.</p></td><td></td><td></td></tr></tbody></table>

### Service Bus Subscription

The subscription is represented by an object containing the following fields:

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Id</p></td><td><div><div><p>String</p></div></div></td><td><p>Unique identifier of the ServiceBusSubscription object.</p></td><td></td><td></td></tr><tr><td><p>Link</p></td><td><div><div><p>String</p></div></div></td><td><p>Link of the ServiceBusSubscription object.</p></td><td></td><td></td></tr><tr><td><p>Published</p></td><td><div><div><p>DateTime</p></div></div></td><td><p>Date when the ServiceBusSubscription object is published, expressed in number of milliseconds elapsed since midnight January 1, 1970, UTC.</p></td><td></td><td></td></tr><tr><td><p>Subscription Description</p></td><td><div><div><p><a href="#ServiceBusSubscriptionDescription">Service Bus Subscription Description</a></p></div></div></td><td><p>ServiceBusSubscriptionDescription object containing the desired values of the properties of the subscription that is created.</p></td><td></td><td></td></tr><tr><td><p>Title</p></td><td><div><div><p>String</p></div></div></td><td><p>Title of the ServiceBusSubscription object.</p></td><td></td><td></td></tr><tr><td><p>Updated</p></td><td><div><div><p>DateTime</p></div></div></td><td><p>Date when the ServiceBusSubscription object is updated, expressed in number of milliseconds elapsed since midnight January 1, 1970, UTC.</p></td><td></td><td></td></tr></tbody></table>

### Service Bus Subscription Description

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Lock Duration</p></td><td><div><div><p>String</p></div></div></td><td><p>The default lock duration is applied to subscriptions that do not define a lock duration. You can only set this property at subscription creation time. Valid values: Range: 0 - 5 minutes. 0 means that the message is not locked. Format: PTx3Mx4S, where x1 number of days, x2 number of hours, x3 number of minutes, x4 number of seconds (Examples: PT5M (5 minutes), PT1M30S (1 minute, 30 seconds)).</p></td><td><p>PT1M</p></td><td></td></tr><tr><td><p>Requires Session</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>You can only set this property at subscription creation time. If set to true, the subscription will be session-aware and only SessionReceiver will be supported. Session-aware subscriptions are not supported through REST.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Dead Lettering On Message Expiration</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>This field controls how Service Bus handles a message with an expired TTL. If it is enabled and a message expires, Service Bus moves the message from the queue into the subscription’s dead-letter sub-queue. If disabled, message is permanently deleted from the subscription’s main queue. Settable only at subscription creation time.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Dead Lettering On Filter Evaluation Exceptions</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Determines how Service Bus handles a message that causes an exception during a subscription’s filter evaluation. If the value is set to true, the message that caused the exception is moved to the subscription’s dead-letter queue. Otherwise, it is discarded. By default, this parameter is set to true, enabling you to investigate the cause of the exception. It can occur from a malformed message or some incorrect assumptions being made in the filter about the form of the message. Settable only at subscription creation time.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Enable Batched Operations</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Enables or disables service-side batching behavior when performing operations for the specific queue. When enabled, Service Bus will collect/batch multiple operations to the backend to be more connection efficient. If you want lower operation latency, then you can disable this feature.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Default Message Time To Live</p></td><td><div><div><p>String</p></div></div></td><td><p>Determines how long a message lives in the subscription. Based on whether dead-lettering is enabled, a message whose Time To Live (TTL) has expired is either moved to the subscription’s associated DeadLetterQueue, or permanently deleted. If the topic specifies a smaller TTL than the subscription, the topic TTL is applied. Format: Px1DTx2Hx3Mx4S, where x1 number of days, x2 number of hours, x3 number of minutes, x4 number of seconds (Examples: PT10M (10 minutes), P1DT2H (1 day, 2 hours)</p></td><td><p>P10675199DT2H48M5.4775807S</p></td><td></td></tr><tr><td><p>Max Delivery Count</p></td><td><div><div><p>Number</p></div></div></td><td><p>The maximum number of times Service Bus tries to deliver a message before that message is dead lettered or discarded.</p></td><td><p>10</p></td><td></td></tr></tbody></table>

### Service Bus Topic

The topic is represented by an object containing the following fields:

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Author</p></td><td><div><div><p>String</p></div></div></td><td><p>Author of the ServiceBusTopic object.</p></td><td></td><td></td></tr><tr><td><p>Id</p></td><td><div><div><p>String</p></div></div></td><td><p>Unique identifier of the ServiceBusTopic object.</p></td><td></td><td></td></tr><tr><td><p>Link</p></td><td><div><div><p>String</p></div></div></td><td><p>Link of the ServiceBusTopic object.</p></td><td></td><td></td></tr><tr><td><p>Published</p></td><td><div><div><p>DateTime</p></div></div></td><td><p>Date when the ServiceBusTopic object is published, expressed in number of milliseconds elapsed since midnight January 1, 1970, UTC.</p></td><td></td><td></td></tr><tr><td><p>Title</p></td><td><div><div><p>String</p></div></div></td><td><p>Title of the ServiceBusTopic object.</p></td><td></td><td></td></tr><tr><td><p>Topic Description</p></td><td><div><div><p><a href="#ServiceBusTopicDescription">Service Bus Topic Description</a></p></div></div></td><td><p>ServiceBusTopicDescription object containing the desired values of the properties of the topic that is created.</p></td><td></td><td></td></tr><tr><td><p>Updated</p></td><td><div><div><p>DateTime</p></div></div></td><td><p>Date when the ServiceBusTopic object is updated, expressed in number of milliseconds elapsed since midnight January 1, 1970, UTC.</p></td><td></td><td></td></tr></tbody></table>

### Service Bus Topic Description

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Max Size In Megabytes</p></td><td><div><div><p>Number</p></div></div></td><td><p>Specifies the maximum queue size in megabytes. Any attempt to enqueue a message that will cause the queue to exceed this value fails. Valid values are: 1024, 2048, 3072, 4096, 5120</p></td><td><p>1024</p></td><td></td></tr><tr><td><p>Requires Duplicate Detection</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>If enabled, the topic detects duplicate messages within the time span specified by the DuplicateDetectionHistoryTimeWindow property. Settable only at topic creation time.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Enable Batched Operations</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Enables or disables service side batching behavior when performing operations for the specific queue. When enabled, Service Bus collects/batches multiple operations to the back end to be more connection efficient. If you want lower operation latency, you can disable this feature.</p></td><td><p>true</p></td><td></td></tr><tr><td><p>Default Message Time To Live</p></td><td><div><div><p>String</p></div></div></td><td><p>Determines how long a message lives in the associated subscriptions. Subscriptions inherit the TTL from the topic unless they are created explicitly with a smaller TTL. Based on whether dead-lettering is enabled, a message whose TTL has expired will either be moved to the subscription’s associated DeadLetterQueue or will be permanently deleted. Format: Px1DTx2Hx3Mx4S, where x1 number of days, x2 number of hours, x3 number of minutes, x4 number of seconds (Examples: PT10M (10 minutes), P1DT2H (1 day, 2 hours)).</p></td><td><p>P10675199DT2H48M5.4775807S</p></td><td></td></tr><tr><td><p>Duplicate Detection History Time Window</p></td><td><div><div><p>String</p></div></div></td><td><p>Specifies the time span during which Service Bus detects message duplication Valid values: Range: 1 second - 7 days. Format: Px1DTx2Hx3Mx4S, where x1 number of days, x2 number of hours, x3 number of minutes, x4 number of seconds (Examples: PT10M (10 minutes), P1DT2H (1 day, 2 hours)).</p></td><td><p>PT10M</p></td><td></td></tr></tbody></table>

### Default Caching

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Session Cache Size</p></td><td><div><div><p>Number</p></div></div></td><td><p>Number of sessions to cache.</p></td><td></td><td></td></tr><tr><td><p>Cache Producers</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>true if the ConnectionFactory should cache the MessageProducers</p></td><td><p>true</p></td><td></td></tr><tr><td><p>Cache Consumers</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>true if the ConnectionFactory should cache the MessageConsumers</p></td><td><p>true</p></td><td></td></tr></tbody></table>

### Topic Consumer

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Topic Consumer</p></td><td><div><div><p><a href="#topic-consumer">Topic Consumer</a></p></div></div></td><td><p>Points to the <a href="#topic-consumer">Topic Consumer</a> type.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Topic Subscription</p></td><td><div><div><p><a href="#TopicSubscription">Topic Subscription</a></p></div></div></td><td><p>Points to the <a href="#TopicSubscription">Topic Subscription</a> type.</p></td><td></td><td><p>x</p></td></tr></tbody></table>

### Topic Subscription

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Topic Path</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the topic where the subscription is created.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Subscription Path</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the subscription that is created.</p></td><td></td><td></td></tr></tbody></table>

### Service Bus Queue Consumer

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Queue Consumer</p></td><td><div><div><p>queue-consumer</p></div></div></td><td><p>ConsumerType that marks the consumed destination as a queue.</p></td><td></td><td></td></tr><tr><td><p>Source Queue</p></td><td><div><div><p>String</p></div></div></td><td><p>Queue that receives events.</p></td><td></td><td></td></tr><tr><td><p>Number Of Consumers</p></td><td><div><div><p>Number</p></div></div></td><td><p>The number of concurrent consumers to use to receive JMS Messages</p></td><td><p>4</p></td><td></td></tr></tbody></table>

## See Also

[Salesforce Help](https://help.salesforce.com)
