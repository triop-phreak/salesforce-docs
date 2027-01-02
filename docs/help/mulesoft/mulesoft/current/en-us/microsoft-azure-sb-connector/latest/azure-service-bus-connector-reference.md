---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 1e63020403e074a15965c11134f291fbaaf2bd812d7ffb794a5da76212bc7a7d
title: Azure Service Bus Connector 3.8 Reference
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/microsoft-azure-sb-connector/latest/azure-service-bus-connector-reference.md
canonical_url: https://docs.mulesoft.com/microsoft-azure-sb-connector/latest/azure-service-bus-connector-reference
source_site: docs.mulesoft.com
content_type: documentation
content_hash: cbe4619549683ca20b0de5af0b1357fe2c81726197346c4840bfd7dc409a67a1
description: MuleSoft Documentation Site
products:
  - Azure Service Bus Connector
release: "3.8"
latest: true
---
---
product: Azure Service Bus Connector
version: 3.8
is-latest-version: true
---

# Azure Service Bus Connector 3.8 Reference

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Anypoint Connector for Azure Service Bus (Azure Service Bus Connector) enables message integration
with Azure Service Bus on the cloud.

---

## Configurations

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name for this configuration. Connectors reference the configuration with this name.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Connection</strong></p></td><td><div><div><ul><li><p><a href="#config_sas-connection">Shared Access Signature</a></p></li><li><p><a href="#config_aad-connection">Azure Active Directory</a></p></li></ul></div></div></td><td><div><div><p>The connection types to provide to this configuration.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Send Correlation Strategy</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><div><div><p>Whether to specify a correlation ID when publishing messages. This applies both for custom correlation IDs specified at the operation level and for default correlation IDs taken from the current event.</p></div></div></td><td><div><div><p>AUTO</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Zone Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Zone ID property is used to identify the rules used to convert between an Instant and LocalDateTime. If the Zone ID equals <code>Z</code>, UTC is used. If the Zone ID is not specified, the system default Zone ID is used.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID used to reference this configuration.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Expiration Policy</strong></p></td><td><div><div><p><a href="#ExpirationPolicy">Expiration Policy</a></p></div></div></td><td><div><div><p>Configures the minimum amount of time that a dynamic configuration instance can remain idle before Mule considers it eligible for expiration.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Connection Types

##### Shared Access Signature

The SAS connection type uses the SAS Key Name and the SAS Key to generate a token, which is used by
the Azure Service Bus SDK to establish the connection to the Service Bus instance.

###### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Service namespace</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The namespace contains the resources to which the connector can establish a connection.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Shared access key name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the Shared Access key</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Shared access key</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Shared Access key</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Response Timeout</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Amount of time to wait for the operation to execute before throwing an error. This value is qualified by the Response Timeout TimeUnit.</p></div></div></td><td><div><div><p>30</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Response Timeout Time Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><div><div><p>A time unit that qualifies the Response Timeout value</p></div></div></td><td><div><div><p>SECONDS</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Minimum Retry Backoff</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The minimum backoff interval for the retry. This must be a positive integer and setting it to zero results in ineffective retry behavior.</p></div></div></td><td><div><div><p>1</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Minimum Retry Backoff Time Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><div><div><p>A time unit that qualifies the Minimum Retry Backoff value</p></div></div></td><td><div><div><p>SECONDS</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Maximum Retry Backoff</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The maximum backoff interval for the retry</p></div></div></td><td><div><div><p>30</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Maximum Retry Backoff Time Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><div><div><p>A time unit which qualifies the Maximum Retry Backoff value</p></div></div></td><td><div><div><p>SECONDS</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Retries</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The maximum amount of retries that the connector will attempt</p></div></div></td><td><div><div><p>10</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Increased Wait On Server Busy (Deprecated)</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Amount of additional time to wait whenever there’s a ServerBusyException</p></div></div></td><td><div><div><p>0</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Increased Wait On Server Busy Time Unit (Deprecated)</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><div><div><p>A time unit which qualifies the Increased wait on server busy value</p></div></div></td><td><div><div><p>SECONDS</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Cache Producers</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>When checked the producer for a given destination is cached</p></div></div></td><td><div><div><p><code>true</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection</strong></p></td><td><div><div><p><a href="#Reconnection">Reconnection</a></p></div></div></td><td><div><div><p>When the application is deployed, a connectivity test is performed on all connectors. If set to <code>true</code>, deployment fails if the test does not pass after exhausting the associated reconnection strategy.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

##### Azure Active Directory

The Azure Active Directory (Azure AD) connection type provides role-based access control (RBAC), in
which users can use
[Azure AD app registrations](https://learn.microsoft.com/en-us/azure/service-bus-messaging/authenticate-application)
to generate a **Client Id** and a **Client Secret** for authentication.

###### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Service namespace</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Namespace that contains resources to which the connector establishes a connection.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Azure endpoint</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Constructs the complete URL that the connector uses to establish a connection.</p></div></div></td><td><div><div><p>servicebus.windows.net</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Tenant Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Tenant in which the app registration and the Azure Service Bus instance are running.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Client Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID of the app registration.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Client Secret</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Secret key of the app registration.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Response Timeout</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>How long to wait for an operation to execute before throwing an error.</p></div></div></td><td><div><div><p>30</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Response Timeout Time Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><div><div><p>Time unit for the <strong>Response Timeout</strong> field.</p></div></div></td><td><div><div><p>SECONDS</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Minimum Retry Backoff</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Minimum backoff interval for the retry. This must be a positive integer and setting it to zero results in ineffective retry behavior.</p></div></div></td><td><div><div><p>1</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Minimum Retry Backoff Time Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><div><div><p>Time unit for the <strong>Minimum Retry Backoff</strong> field.</p></div></div></td><td><div><div><p>SECONDS</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Maximum Retry Backoff</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Maximum backoff interval for the retry.</p></div></div></td><td><div><div><p>30</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Maximum Retry Backoff Time Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><div><div><p>Time unit for the <strong>Maximum Retry Backoff</strong> field.</p></div></div></td><td><div><div><p>SECONDS</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Retries</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Maximum number of retries that the connector attempts.</p></div></div></td><td><div><div><p>10</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Increased Wait On Server Busy (Deprecated)</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Amount of additional time to wait whenever there’s a ServerBusyException</p></div></div></td><td><div><div><p>0</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Increased Wait On Server Busy Time Unit (Deprecated)</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><div><div><p>A time unit which qualifies the Increased wait on server busy value</p></div></div></td><td><div><div><p>SECONDS</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Cache Producers</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>When checked the producer for a given destination is cached</p></div></div></td><td><div><div><p><code>true</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection</strong></p></td><td><div><div><p><a href="#Reconnection">Reconnection</a></p></div></div></td><td><div><div><p>When the application is deployed, a connectivity test is performed on all connectors. If set to <code>true</code>, deployment fails if the test does not pass after exhausting the associated reconnection strategy.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

## List of Operations

- [Abandon](#abandonMessage)

- [Complete](#completeMessage)

- [Dead Letter](#deadLetterMessage)

- [Receive](#receive)

- [Receive Batch](#receiveBatch)

- [Send](#send)

- [Send batch of messages](#sendMessageBatch)

## List of Sources

- [Message Listener](#message-listener)

## Operations

### Abandon

`<azure-service-bus-messaging:abandon-message>`

Abandon message stored in the current receiver (This is equivalent to a NACK operation). This
operation can be used only from inside a flow that also includes a **Message Listener Source**
operation.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Lock Token</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Lock Token from the message to abandon. This represents a UUID for a message.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Config Ref</strong></p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><div><div><p>Name of the configuration to use to execute this component.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>Retry strategy in case of connectivity errors</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### For Configurations

- [Configurations](#config)

#### Throws

- AZURE-SERVICE-BUS-MESSAGING:LOCK\_TOKEN\_NOT\_FOUND

- AZURE-SERVICE-BUS-MESSAGING:OPERATION\_TIMEOUT

- AZURE-SERVICE-BUS-MESSAGING:CONNECTIVITY

- AZURE-SERVICE-BUS-MESSAGING:RETRY\_EXHAUSTED

- AZURE-SERVICE-BUS-MESSAGING:ANY

### Complete

`<azure-service-bus-messaging:complete-message>`

This operation completes a message received from within a flow with a Message Listener operation in
the current source. This is the same as an acknowledge.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Lock Token</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Lock Token from the message to ACK. This represents a UUID for a message.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Config Ref</strong></p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><div><div><p>Name of the configuration to use to execute this component.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>Retry strategy in case of connectivity errors</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### For Configurations

- [Configurations](#config)

#### Throws

- AZURE-SERVICE-BUS-MESSAGING:LOCK\_TOKEN\_NOT\_FOUND

- AZURE-SERVICE-BUS-MESSAGING:TOKEN\_EXPIRED

- AZURE-SERVICE-BUS-MESSAGING:OPERATION\_TIMEOUT

- AZURE-SERVICE-BUS-MESSAGING:CONNECTIVITY

- AZURE-SERVICE-BUS-MESSAGING:RETRY\_EXHAUSTED

- AZURE-SERVICE-BUS-MESSAGING:ANY

### Dead Letter

`<azure-service-bus-messaging:dead-letter-message>`

Sends the message associated with the Lock Token to the entity’s native dead-letter sub-queue,
recording an optional reason and description on the dead-lettered message. This operation can be
used only from inside a flow that also includes a **Message Listener** source.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Lock Token</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Lock Token from the message to dead-letter. This represents a UUID for a message.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Dead Letter Reason</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Reason recorded on the dead-lettered message describing why it was dead-lettered</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Dead Letter Description</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Human-readable description recorded on the dead-lettered message providing further detail about the dead-lettering</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Properties To Modify</strong></p></td><td><div><div><p>Object</p></div></div></td><td><div><div><p>Map of properties to stamp onto the dead-lettered message as application properties</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### For Configurations

- [Configurations](#config)

#### Throws

- AZURE-SERVICE-BUS-MESSAGING:LOCK\_TOKEN\_NOT\_FOUND

- AZURE-SERVICE-BUS-MESSAGING:TOKEN\_EXPIRED

- AZURE-SERVICE-BUS-MESSAGING:OPERATION\_TIMEOUT

- AZURE-SERVICE-BUS-MESSAGING:ANY

### Receive

`<azure-service-bus-messaging:receive>`

This operation receives a message from a specific queue or subscription. In this version of the
connector, only Immediate Receive Mode (`RECEIVEANDDELETE`) is supported.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Output Mime Type</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>MIME type of the payload that this operation outputs</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Output Encoding</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Encoding of the payload that this operation outputs</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Config Ref</strong></p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><div><div><p>Name of the configuration to use to execute this component.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Destination Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the destination from which messages are received</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Subscription Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the subscription from which messages are received</p></div></div></td><td><div><div><p>NONE</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable in which to store the operation’s output</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></div></div></td><td><div><div><p>#[payload]</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>Retry strategy in case of connectivity errors</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Binary</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#AttributesWithoutLockToken">Attributes Without Lock Token</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Configurations](#config)

#### Throws

- AZURE-SERVICE-BUS-MESSAGING:OPERATION\_TIMEOUT

- AZURE-SERVICE-BUS-MESSAGING:CONNECTIVITY

- AZURE-SERVICE-BUS-MESSAGING:DESTINATION\_NOT\_FOUND

- AZURE-SERVICE-BUS-MESSAGING:INVALID\_SIGNATURE

- AZURE-SERVICE-BUS-MESSAGING:NOT\_ENOUGH\_PERMITS

- AZURE-SERVICE-BUS-MESSAGING:RETRY\_EXHAUSTED

- AZURE-SERVICE-BUS-MESSAGING:ANY

### Receive Batch

`<azure-service-bus-messaging:receive-batch>`

This operation attempts to receive up to maxMessageCount messages from a specific queue or
subscription. In this version of the connector, only Immediate Receive Mode (`RECEIVEANDDELETE`) is
supported.

Due to the design of the Azure-provided SDK that Azure Service Bus Connector uses, the actual number
of messages received may be fewer or more than the maxMessageCount specified. This behavior occurs
because the Azure-provided SDK treats maxMessageCount as an approximation rather than a strict
limit. Additionally, a null value may be returned if the operation exceeds the specified timeout or
if there are no more messages to receive.

> [!IMPORTANT] To ensure that all available messages are received, you might need to call this
> operation multiple times.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Max Message Count</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Maximum number of messages that can be received</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Output Mime Type</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>MIME type of the payload that this operation outputs</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Output Encoding</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Encoding of the payload that this operation outputs</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Config Ref</strong></p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><div><div><p>Name of the configuration to use to execute this component.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Destination Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the destination from which messages are received</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Subscription Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the subscription from which messages are received</p></div></div></td><td><div><div><p>NONE</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable in which to store the operation’s output</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></div></div></td><td><div><div><p>#[payload]</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>Retry strategy in case of connectivity errors</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Array of Message of [Binary] payload and [<a href="#AttributesWithoutLockToken">Attributes Without Lock Token</a>] attributes</p></td></tr></tbody></table>

### For Configurations

- [Configurations](#config)

#### Throws

- AZURE-SERVICE-BUS-MESSAGING:OPERATION\_TIMEOUT

- AZURE-SERVICE-BUS-MESSAGING:CONNECTIVITY

- AZURE-SERVICE-BUS-MESSAGING:DESTINATION\_NOT\_FOUND

- AZURE-SERVICE-BUS-MESSAGING:INVALID\_SIGNATURE

- AZURE-SERVICE-BUS-MESSAGING:NOT\_ENOUGH\_PERMITS

- AZURE-SERVICE-BUS-MESSAGING:RETRY\_EXHAUSTED

- AZURE-SERVICE-BUS-MESSAGING:ANY

### Send

`<azure-service-bus-messaging:send>`

This operation sends a message to a Queue or Topic.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Destination Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Destination name to which to send the message</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Body</strong></p></td><td><div><div><p>Binary</p></div></div></td><td><div><div><p>Body of this message</p></div></div></td><td><div><div><p>#[payload]</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Config Ref</strong></p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><div><div><p>Name of the configuration to use to execute this component.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Message Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Message identifier is an application-defined value that uniquely identifies the message and its payload</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Send Correlation Strategy</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><div><div><p>Lists the possible strategies to determine the correlation ID to send on an outbound operation that supports correlation</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Correlation Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Allows an application to specify a context for the message for the purposes of correlation</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Message Session Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Session identifier for a session-aware entity</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reply To</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the destination to which to send the message reply</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reply To Session Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The ID of the Session associated with the message.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Label</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Enables the application to indicate the purpose of the message to the receiver</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Partition Key</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>For partitioned entities, setting this value enables assigning related messages to the same internal partition, so that the submission sequence order is correctly recorded.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Time To Live</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Relative duration, in milliseconds, after which the message expires, starting from the instant the message is accepted and stored by the broker</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Time To Live Time Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><div><div><p>Time unit for the Write Concern Timeout</p></div></div></td><td><div><div><p>SECONDS</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Scheduled Enqueue Time Utc</strong></p></td><td><div><div><p>DateTime</p></div></div></td><td><div><div><p>Defines the UTC instant at which the message is logically enqueued, sequenced, and therefore made available for retrieval</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Properties</strong></p></td><td><div><div><p>Object</p></div></div></td><td><div><div><p>Map of user application properties set on the message</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>Retry strategy in case of connectivity errors</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### For Configurations

- [Configurations](#config)

#### Throws

- AZURE-SERVICE-BUS-MESSAGING:PAYLOAD\_SIZE\_EXCEEDED

- AZURE-SERVICE-BUS-MESSAGING:OPERATION\_TIMEOUT

- AZURE-SERVICE-BUS-MESSAGING:INVALID\_SIGNATURE

- AZURE-SERVICE-BUS-MESSAGING:NOT\_ENOUGH\_PERMITS

- AZURE-SERVICE-BUS-MESSAGING:CONNECTIVITY

- AZURE-SERVICE-BUS-MESSAGING:DESTINATION\_NOT\_FOUND

- AZURE-SERVICE-BUS-MESSAGING:INVALID\_PARAMS

- AZURE-SERVICE-BUS-MESSAGING:RETRY\_EXHAUSTED

- AZURE-SERVICE-BUS-MESSAGING:ANY

### Send batch of messages

`<azure-service-bus-messaging:send-message-batch>`

This operation sends a list of messages to a queue or topic.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Destination Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Destination name to which to send the message</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Messages</strong></p></td><td><div><div><p>Array of Any</p></div></div></td><td><div><div><p>Messages to send</p></div></div></td><td><div><div><p>#[payload]</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Config Ref</strong></p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><div><div><p>Name of the configuration to use to execute this component.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>Retry strategy in case of connectivity errors</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### For Configurations

- [Configurations](#config)

#### Throws

- AZURE-SERVICE-BUS-MESSAGING:PAYLOAD\_SIZE\_EXCEEDED

- AZURE-SERVICE-BUS-MESSAGING:OPERATION\_TIMEOUT

- AZURE-SERVICE-BUS-MESSAGING:INVALID\_SIGNATURE

- AZURE-SERVICE-BUS-MESSAGING:NOT\_ENOUGH\_PERMITS

- AZURE-SERVICE-BUS-MESSAGING:CONNECTIVITY

- AZURE-SERVICE-BUS-MESSAGING:DESTINATION\_NOT\_FOUND

- AZURE-SERVICE-BUS-MESSAGING:INVALID\_PARAMS

- AZURE-SERVICE-BUS-MESSAGING:RETRY\_EXHAUSTED

- AZURE-SERVICE-BUS-MESSAGING:ANY

## Sources

### Message Listener

`<azure-service-bus-messaging:message-listener>`

Listens for messages from an Azure Service Bus queue or topic subscription. The source consumes
messages and dispatches them to the flow for processing. Supports PeekLock and ReceiveAndDelete
receive modes, session-aware receivers, configurable auto-lock renewal, and dead-letter queue
consumption.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Acknowledgement mode</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>IMMEDIATE</p></li><li><p>AUTO</p></li><li><p>MANUAL</p></li></ul></div></div></td><td><div><div><p>Specifies the way to acknowledge received messages. AUTO and MANUAL uses the PeekLock mode. IMMEDIATE uses the ReceiveAndDelete mode.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Prefetch Count</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>When Prefetch is enabled, the receiver quietly acquires more messages, up to the PrefetchCount limit, beyond what the application initially requested. Setting this value to zero (<code>0</code>) disables prefetching.</p></div></div></td><td><div><div><p>0</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Message Session Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Message session ID. Must be omitted when <strong>Enable Dynamic Sessions</strong> is <code>true</code>.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Number Of Consumers</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Number of concurrent consumers to use to receive messages</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Buffered Mode</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Buffered mode is the default. In buffered mode, consumers send the message to the flow and immediately receive the next one. When disabled, consumers do not receive the next message until the current message exits the flow.</p></div></div></td><td><div><div><p>true</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Enable Auto Lock Renewal</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Specifies whether the source should automatically renew message locks for session-aware queues, which prevents lock expiration during long-running message processing. The message lock renewal duration defaults to 5 minutes (hardcoded per Azure SDK). Flows exceeding 5 minutes of processing time experience lock expiration.</p></div></div></td><td><div><div><p>true</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Max Auto Lock Renew Duration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Maximum duration for which the SDK keeps renewing the message lock automatically, expressed as an ISO-8601 duration (for example, <code>PT5M</code>, <code>PT30M</code>, <code>PT2H</code>). Only applies when <strong>Enable Auto Lock Renewal</strong> is enabled. Raise it for flows whose processing legitimately exceeds the broker-side lock duration. Longer values delay broker redelivery if the consumer hangs.</p></div></div></td><td><div><div><p>PT5M</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Primary Node Only</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Whether this source should be executed only on the primary node when running in a cluster</p></div></div></td><td><div><div><p>true</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Redelivery Policy</strong></p></td><td><div><div><p><a href="#RedeliveryPolicy">Redelivery Policy</a></p></div></div></td><td><div><div><p>Defines a policy for processing the redelivery of the same message</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Destination Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the destination from which messages are received</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Subscription Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the subscription from which messages are received</p></div></div></td><td><div><div><p>NONE</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Consume From Dead Letter Queue</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>When enabled, the listener consumes messages from the entity’s native dead-letter sub-queue (<code>$deadletterqueue</code>) instead of the main entity. Cannot be combined with a fixed <strong>Message Session Id</strong> or with <strong>Enable Dynamic Sessions</strong>, since dead-letter queue messages are session-less.</p></div></div></td><td><div><div><p>false</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Enable Dynamic Sessions</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>When enabled, the listener continuously accepts the next available Service Bus session instead of a fixed <strong>Message Session Id</strong>, draining each session and rolling to the next. Use this for session-enabled entities whose session IDs are generated dynamically and not known in advance. <strong>Number Of Consumers</strong> controls how many sessions are processed concurrently. Cannot be combined with a fixed <strong>Message Session Id</strong> or with <strong>Consume From Dead Letter Queue</strong>.</p></div></div></td><td><div><div><p>false</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Session Idle Timeout</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Applies only when <strong>Enable Dynamic Sessions</strong> is enabled. Maximum time a consumer waits for the next message within the currently locked session before treating the session as idle, releasing it, and rolling to the next available session. Expressed as an ISO-8601 duration (for example, <code>PT30S</code>, <code>PT1M</code>). Lower values roll off quiet sessions faster for better fairness across many sessions. Higher values keep active sessions locked longer with less lock churn.</p></div></div></td><td><div><div><p>PT30S</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Output Mime Type</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>MIME type of the payload that this operation outputs</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Output Encoding</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Encoding of the payload that this operation outputs</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Config Ref</strong></p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><div><div><p>Name of the configuration to use to execute this component.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>Retry strategy in case of connectivity errors</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Session Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Session identifier for a session-aware entity</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Body</strong></p></td><td><div><div><p>Binary</p></div></div></td><td><div><div><p>Body of the message</p></div></div></td><td><div><div><p>#[payload]</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Message Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Message identifier is an application-defined value that uniquely identifies the message and its payload</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Send Correlation Strategy</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><div><div><p>Lists the possible strategies to determine the correlation ID to send on an outbound operation that supports correlation</p></div></div></td><td><div><div><p>AUTO</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Correlation Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Allows an application to specify a context for the message for the purposes of correlation</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reply To</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Standard way to express a reply path to the receiver of the message</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reply To Session Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Session identifier for a session-aware entity</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Label</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Enables the application to indicate the purpose of the message to the receiver</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Partition Key</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>For partitioned entities, setting this value enables assigning related messages to the same internal partition, so that the submission sequence order is correctly recorded.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Time To Live</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Relative duration after which the message expires, starting from the instant the message is accepted and stored by the broker</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Time To Live Time Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><div><div><p>Time unit for the <strong>Time To Live</strong> field.</p></div></div></td><td><div><div><p>SECONDS</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Scheduled Enqueue Time Utc</strong></p></td><td><div><div><p>DateTime</p></div></div></td><td><div><div><p>Defines the UTC instant at which the message is logically enqueued, sequenced, and therefore made available for retrieval</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Properties</strong></p></td><td><div><div><p>Object</p></div></div></td><td><div><div><p>Map of user application properties set on the message</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#AzureMessageAttributes">Azure Message Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Configurations](#config)

## Types

### Reconnection

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Fails Deployment</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>When the application is deployed, a connectivity test is performed on all connectors. If set to true, deployment fails if the test doesn’t pass after exhausting the associated reconnection strategy.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>Reconnection strategy to use.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Reconnect

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Frequency</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>How often in milliseconds to reconnect</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Blocking</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>If <code>false</code>, the reconnection strategy runs in a separate, non-blocking thread.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Count</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>How many reconnection attempts to make</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Reconnect Forever

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Frequency</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>How often in milliseconds to reconnect</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Blocking</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>If <code>false</code>, the reconnection strategy runs in a separate, non-blocking thread.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Expiration Policy

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Max Idle Time</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>A scalar time value for the maximum amount of time a dynamic configuration instance is allowed to be idle before it’s considered eligible for expiration</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Time Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><div><div><p>A time unit that qualifies the maxIdleTime attribute</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Azure Message Attributes

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Correlation Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Specifies a context for the message for correlation purposes</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Dead Letter Error Description</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Read-only, human-readable error description recorded on the dead-lettered message. Only populated when consuming from a dead-letter sub-queue.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Dead Letter Reason</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Read-only reason recorded on the dead-lettered message describing why it was dead-lettered. Only populated when consuming from a dead-letter sub-queue.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Dead Letter Source</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Read-only property that indicates the entity in which the message was unable to be delivered</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Delivery Count</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Number of times message delivery was attempted. When a message lock expires, or when the message is abandoned by the receiver, delivery count increases.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Enqueued Time Utc</strong></p></td><td><div><div><p>DateTime</p></div></div></td><td><div><div><p>The instant in UTC time when the message is accepted and stored in the entity</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Expires At</strong></p></td><td><div><div><p>DateTime</p></div></div></td><td><div><div><p>The instant in UTC time when the message is marked for removal and no longer able to be retrieved from the entity because of its expiration, which is controlled by <strong>Time to Live</strong>.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Label</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>States the purpose of the message to the receiver</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Lock Token</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Lock token for the message. Used for MANUAL acknowledgment operations (Complete, Abandon, Dead Letter).</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Locked Until Utc</strong></p></td><td><div><div><p>DateTime</p></div></div></td><td><div><div><p>UTC instant until which the message is kept locked in the queue or subscription</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Message Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Uniquely identifies the message and its payload</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Partition Key</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Used for partitioned entities to enable related messages to be assigned to the same internal partition so that submission sequence order of the messages is recorded correctly</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Properties</strong></p></td><td><div><div><p>Object</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reply To</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Path for where the receiver of the message can reply</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reply To Session Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Specify the specific session ID for where the application can receive messages</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Scheduled Enqueue Time Utc</strong></p></td><td><div><div><p>DateTime</p></div></div></td><td><div><div><p>Schedule the UTC time for when the message will appear in the queue</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Sequence Number</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Unique 64-bit integer that is assigned to a message when the message is accepted and stored by the broker, and which functions as the message’s true ID</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Session Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Specifies the session association of the message for session-aware entities</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Time To Live</strong></p></td><td><div><div><p>Any</p></div></div></td><td><div><div><p>Relative duration after which time the message expires, starting at the moment the message is accepted and stored by the broker, as defined in Enqueued Time UTC</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>To</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Reserved for future use in routing scenarios and currently ignored by the broker. Can be used by applications in rule-driven, auto-forward chaining interactions to specify the intended logical destination of the message</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Via Partition Key</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Selects the transfer queue partition when a message is sent through a transfer queue in the scope of a transaction</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Redelivery Policy

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Max Redelivery Count</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Maximum number of times a message can be redelivered and processed unsuccessfully before triggering a process-failed-message</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Use Secure Hash</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Whether to use a secure hash algorithm to identify a redelivered message.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Message Digest Algorithm</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Secure hashing algorithm to use if the <strong>Use Secure Hash</strong> field is <code>true</code>. If the payload of the message is a Java object, Mule ignores this value and returns the value that the payload’s <code>hashCode()</code> returns. If not set, the default is SHA-256.</p></div></div></td><td><div><div><p>SHA-256</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Message Identifier</strong></p></td><td><div><div><p><a href="#RedeliveryPolicyMessageIdentifier">Redelivery Policy Message Identifier</a></p></div></div></td><td><div><div><p>Defines one or more expressions that determine whether a message was redelivered. This property can be set only if the <strong>Use Secure Hash</strong> field is <code>false</code>.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Id Expression</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Defines one or more expressions to use to determine when a message is redelivered. This property can be set only if useSecureHash is false.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Object Store</strong></p></td><td><div><div><p>ObjectStore</p></div></div></td><td><div><div><p>Object store where the redelivery counter for each message is stored</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Redelivery Policy Message Identifier

Configures how to identify a redelivered message and how to find out when the message was
redelivered.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Use Secure Hash</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>If <code>true</code>, Mule uses a secure hash algorithm to identify a redelivered message.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Id Expression</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Defines one or more expressions that determine when a message was redelivered. You can set this property only if the <strong>Use Secure Hash</strong> field is <code>false</code>.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Attributes Without Lock Token

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Correlation Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Specifies a context for the message for correlation purposes</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Dead Letter Error Description</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Read-only, human-readable error description recorded on the dead-lettered message. Only populated when consuming from a dead-letter sub-queue.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Dead Letter Reason</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Read-only reason recorded on the dead-lettered message describing why it was dead-lettered. Only populated when consuming from a dead-letter sub-queue.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Dead Letter Source</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Read-only property that indicates the entity in which the message was unable to be delivered</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Delivery Count</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Number of times message delivery was attempted. When a message lock expires, or when the message is abandoned by the receiver, delivery count increases.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Enqueued Time Utc</strong></p></td><td><div><div><p>DateTime</p></div></div></td><td><div><div><p>The instant in UTC time when the message is accepted and stored in the entity</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Expires At</strong></p></td><td><div><div><p>DateTime</p></div></div></td><td><div><div><p>The instant in UTC time when the message is marked for removal and no longer able to be retrieved from the entity because of its expiration, which is controlled by <strong>Time to Live</strong>.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Label</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>States the purpose of the message to the receiver</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Locked Until Utc</strong></p></td><td><div><div><p>DateTime</p></div></div></td><td><div><div><p>UTC instant until which the message is kept locked in the queue or subscription</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Message Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Uniquely identifies the message and its payload</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Partition Key</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Used for partitioned entities to enable related messages to be assigned to the same internal partition so that submission sequence order of the messages is recorded correctly</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Properties</strong></p></td><td><div><div><p>Object</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reply To</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Path for where the receiver of the message can reply</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reply To Session Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Specify the specific session ID for where the application can receive messages</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Scheduled Enqueue Time Utc</strong></p></td><td><div><div><p>DateTime</p></div></div></td><td><div><div><p>Schedule the UTC time for when the message will appear in the queue</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Sequence Number</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Unique 64-bit integer that is assigned to a message when the message is accepted and stored by the broker, and which functions as the message’s true ID</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Session Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Specifies the session association of the message for session-aware entities</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Time To Live</strong></p></td><td><div><div><p>Any</p></div></div></td><td><div><div><p>Relative duration after which time the message expires, starting at the moment the message is accepted and stored by the broker, as defined in Enqueued Time UTC</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>To</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Reserved for future use in routing scenarios and currently ignored by the broker. Can be used by applications in rule-driven, auto-forward chaining interactions to specify the intended logical destination of the message</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Via Partition Key</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Selects the transfer queue partition when a message is sent through a transfer queue in the scope of a transaction</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

## See Also

- [Introduction to Anypoint Connectors](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)

- [Azure Service Bus Connector Release Notes](https://docs.mulesoft.com/release-notes/connector/azure-service-bus-connector-release-notes-mule-4)

- [Salesforce Help](https://help.salesforce.com)
