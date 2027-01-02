---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 03e1419aaf6b79b389c5633c2238dceb9069ffd1ccbc7c658ed041f3cf3f00ff
title: Azure Event Hubs Connector Reference 1.2
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/azure-event-hubs-connector/latest/azure-event-hubs-connector-reference.md
canonical_url: https://docs.mulesoft.com/azure-event-hubs-connector/latest/azure-event-hubs-connector-reference
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 035eb85d9e11f945da75b73c1e911dc3d173a645725ecfdfd81fea40c806c616
description: MuleSoft Documentation Site
products:
  - Azure Event Hubs Connector
release: "1.2"
latest: true
---
---
product: Azure Event Hubs Connector
version: 1.2
is-latest-version: true
---

# Azure Event Hubs Connector Reference 1.2

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Anypoint Connector for Azure Event Hubs (Azure Event Hubs Connector) enables support for event
producing and consuming.

## Configurations

---

### Azure Event Hubs

This class represents an extension configuration, values set in this class are commonly used across
multiple operations since they represent something core from the extension.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Name</p></td><td><p>String</p></td><td><p>Name for this configuration. Connectors reference the configuration with this name.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Connection</p></td><td><div><div><ul><li><p><a href="#AzureEventhubs_ActiveDirectoryAuthentication">Active Directory Authentication</a></p></li><li><p><a href="#AzureEventhubs_SasAuthentication">SAS Authentication</a></p></li></ul></div></div></td><td><p>Connection types for this configuration.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Name</p></td><td><div><div><p>String</p></div></div></td><td><p>ID used to reference this configuration.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Expiration Policy</p></td><td><div><div><p><a href="#ExpirationPolicy">Expiration Policy</a></p></div></div></td><td><p>Configures an expiration policy for the configuration.</p></td><td></td><td></td></tr></tbody></table>

#### Connection Types

##### Active Directory Authentication

Azure Event Hubs Connector offers two mechanisms to connect to Azure Event Hubs using Active
Directory:

- Connect with Token Credentials Properties (TenantId, ClientId, and ClientSecret) via service
  principal authentication.

- Connect using DefaultAzureCredential that belong to Azure.Identity library.

###### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Token Credential Properties</p></td><td><div><div><p><a href="#TokenCredentialProperties">Token Credential Properties</a></p></div></div></td><td><p>Acquires a token via service principal authentication.</p></td><td></td><td></td></tr><tr><td><p>Use Azure Default Credential</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Use DefaultAzureCredentials mechanism.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Namespace</p></td><td><div><div><p>String</p></div></div></td><td><p>Event Hubs namespace name.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Azure Endpoint</p></td><td><div><div><p>String</p></div></div></td><td><p>Fully qualified domain name of the Event Hubs namespace.</p></td><td><p>servicebus.windows.net</p></td><td></td></tr><tr><td><p>Authority Host</p></td><td><div><div><p>String</p></div></div></td><td><p>Specifies the Azure active directory host.</p></td><td><p>https://login.microsoftonline.com/</p></td><td></td></tr><tr><td><p>Event Hub Name</p></td><td><div><div><p>String</p></div></div></td><td><p>Event Hub name.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Share Connection</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Toggles the builder to use the same connection for producers or consumers.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Checkpoint Store Type</p></td><td><div><div><p>One of:</p></div><div><ul><li><p><a href="#AzureBlobStorageSasAuthentication">Azure Blob Storage SAS Authentication</a></p></li><li><p><a href="#AzureBlobStorageActiveDirectoryAuthentication">Azure Blob Storage Active Directory Authentication</a></p></li></ul></div></div></td><td><p>Select the checkpointing connection provider.</p></td><td></td><td></td></tr><tr><td><p>Reconnection</p></td><td><div><div><p><a href="#reconnection">Reconnection</a></p></div></div></td><td><p>Configures a reconnection strategy to use when a connector operation fails to connect to an external server.</p></td><td></td><td></td></tr></tbody></table>

##### SAS Authentication

A shared access signature (SAS) enables you to grant limited access to resources in your event hubs
namespace. SAS guards access to Event Hubs resources based on authorization rules. Configure these
rules either on a namespace or an event hub.

###### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Namespace</p></td><td><div><div><p>String</p></div></div></td><td><p>Event Hubs namespace name.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Shared Access Key Name</p></td><td><div><div><p>String</p></div></div></td><td><p>Shared access key name given by Azure.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Shared Access Key</p></td><td><div><div><p>String</p></div></div></td><td><p>Shared access key value given by Azure.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Event Hub Name</p></td><td><div><div><p>String</p></div></div></td><td><p>Event Hub name.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Share Connection</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Toggles the builder to use the same connection for producers or consumers.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Checkpoint Store Type</p></td><td><div><div><p>One of:</p></div><div><ul><li><p><a href="#AzureBlobStorageSasAuthentication">Azure Blob Storage SAS Authentication</a></p></li><li><p><a href="#AzureBlobStorageActiveDirectoryAuthentication">Azure Blob Storage Active Directory Authentication</a></p></li></ul></div></div></td><td><p>Select Azure blob storage connection provider.</p></td><td></td><td></td></tr><tr><td><p>Reconnection</p></td><td><div><div><p><a href="#reconnection">Reconnection</a></p></div></div></td><td><p>Configures a reconnection strategy to use when a connector operation fails to connect to an external server.</p></td><td></td><td></td></tr></tbody></table>

## Supported Operations

- [Publish in bulk](#BulkPublish)

- [Send a single event](#Publish)

## Associated Sources

- [Partition Listener](#PartitionListener)

- [Eventhub Listener](#EventhubListener)

## Operations

## Publish in bulk

`<azure-eventhubs:bulk-publish>`

Sends an event in bulk to a specified event hub.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>ID used to reference this configuration.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Events</p></td><td><div><div><p>Array of <a href="#Event">Event</a></p></div></div></td><td><p>The event’s content.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Correlation Id</p></td><td><div><div><p>String</p></div></div></td><td><p>Correlation ID.</p></td><td></td><td></td></tr><tr><td><p>Content Type</p></td><td><div><div><p>String</p></div></div></td><td><p>A MIME type describing the data contained in the EventBody, intended to allow consumers to make informed decisions for inspecting and processing the event.</p></td><td></td><td></td></tr><tr><td><p>Max Batch Size In Bytes</p></td><td><div><div><p>Number</p></div></div></td><td><p>Allow numbers greater than 24. If not configured, takes the default value configured in the Azure account.</p></td><td><p>0</p></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>Name of the configuration to use to execute this component.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Partition Id</p></td><td><div><div><p>String</p></div></div></td><td><p>Partition ID.</p></td><td></td><td></td></tr><tr><td><p>Partition Key</p></td><td><div><div><p>String</p></div></div></td><td><p>Partition key.</p></td><td></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>Retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

### For Configurations

- [Azure Event Hubs](#AzureEventhubs)

### Throws

- AZURE-EVENTHUBS:AEH\_ERROR

- AZURE-EVENTHUBS:AUTHENTICATION

- AZURE-EVENTHUBS:CONNECTIVITY

- AZURE-EVENTHUBS:INVALID\_INPUT

- AZURE-EVENTHUBS:RETRY\_EXHAUSTED

## Send a single event

`<azure-eventhubs:publish>`

Sends an event to a specified event hub.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Event</p></td><td><div><div><p><a href="#Event">Event</a></p></div></div></td><td><p>The event’s content</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Correlation Id</p></td><td><div><div><p>String</p></div></div></td><td><p>Correlation ID.</p></td><td></td><td></td></tr><tr><td><p>Content Type</p></td><td><div><div><p>String</p></div></div></td><td><p>A MIME type describing the data contained in the EventBody, intended to allow consumers to make informed decisions for inspecting and processing the event.</p></td><td></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>Name of the configuration to use to execute this component.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Partition Id</p></td><td><div><div><p>String</p></div></div></td><td><p>Partition ID.</p></td><td></td><td></td></tr><tr><td><p>Partition Key</p></td><td><div><div><p>String</p></div></div></td><td><p>Partition key.</p></td><td></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>Retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

### For Configurations

- [Azure Event Hubs](#AzureEventhubs)

### Throws

- AZURE-EVENTHUBS:AEH\_ERROR

- AZURE-EVENTHUBS:AUTHENTICATION

- AZURE-EVENTHUBS:CONNECTIVITY

- AZURE-EVENTHUBS:INVALID\_INPUT

- AZURE-EVENTHUBS:RETRY\_EXHAUSTED

## Sources

## Partition Listener

`<azure-eventhubs:partition-listener>`

Reads events from a specific event hub partition in a namespace.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>ID used to reference this configuration.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Partition Id</p></td><td><div><div><p>String</p></div></div></td><td><p>Partition ID of the event hub.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Consumer Group</p></td><td><div><div><p>String</p></div></div></td><td><p>The consumer group to belong to.</p></td><td></td><td></td></tr><tr><td><p>Event Position Type</p></td><td><div><div><p>One of:</p></div><div><ul><li><p><a href="#OffSet">Off Set</a></p></li><li><p>Earliest</p></li><li><p>Latest</p></li><li><p><a href="#Sequence">Sequence</a></p></li><li><p><a href="#EnqueuedTime">Enqueued Time</a></p></li></ul></div></div></td><td><p>Defines the position of an event in an Event Hub partition. The position can be an enqueued time, offset, sequence number, the start of the stream, or the end of the stream.</p></td><td></td><td></td></tr><tr><td><p>Output Mime Type</p></td><td><div><div><p>String</p></div></div></td><td><p>The mime type of the payload that this operation outputs.</p></td><td></td><td></td></tr><tr><td><p>Output Encoding</p></td><td><div><div><p>String</p></div></div></td><td><p>The encoding of the payload that this operation outputs.</p></td><td></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>Name of the configuration to use to execute this component.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Primary Node Only</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Determines whether to execute this source on only the primary node when running Mule instances in a cluster.</p></td><td><p>true</p></td><td></td></tr><tr><td><p>On Capacity Overload</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>DROP</p></li><li><p>WAIT</p></li></ul></div></div></td><td><p>Strategy that Mule applies when the flow receives more messages than it has the capacity to manage.</p></td><td><p>DROP</p></td><td></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configures how Mule processes streams. Repeatable streams are the default behavior.</p></td><td></td><td></td></tr><tr><td><p>Redelivery Policy</p></td><td><div><div><p><a href="#RedeliveryPolicy">Redelivery Policy</a></p></div></div></td><td><p>Defines a policy for processing the redelivery of the same message.</p></td><td></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>Reconnection strategy to use.</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#EventAttributes">Event Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Azure Event Hubs](#AzureEventhubs)

## Eventhub Listener

`<azure-eventhubs:eventhub-listener>`

Reads events from an event hub in a namespace.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>ID used to reference this configuration.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Consumer Group</p></td><td><div><div><p>String</p></div></div></td><td><p>The consumer group to belong to.</p></td><td></td><td></td></tr><tr><td><p>Event Position Type</p></td><td><div><div><p>One of:</p></div><div><ul><li><p>Earliest</p></li><li><p>Latest</p></li><li><p><a href="#EnqueuedTime">Enqueued Time</a></p></li></ul></div></div></td><td><p>Defines the position of an event in an Event Hub partition. The position can be an enqueued time, the start of the stream, or the end of the stream.</p></td><td></td><td></td></tr><tr><td><p>Checkpoint Frequency</p></td><td><div><div><p>Number</p></div></div></td><td><p>Frequency of updating the checkpoint. For instance, every 1000 events received.</p></td><td></td><td></td></tr><tr><td><p>Output Mime Type</p></td><td><div><div><p>String</p></div></div></td><td><p>Mime type of the payload that this operation outputs.</p></td><td></td><td></td></tr><tr><td><p>Output Encoding</p></td><td><div><div><p>String</p></div></div></td><td><p>Encoding of the payload that this operation outputs.</p></td><td></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>Name of the configuration to use to execute this component.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Primary Node Only</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Determines whether to execute this source on only the primary node when running Mule instances in a cluster.</p></td><td></td><td></td></tr><tr><td><p>On Capacity Overload</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>DROP</p></li><li><p>WAIT</p></li></ul></div></div></td><td><p>Strategy that Mule applies when the flow receives more messages than it has the capacity to manage.</p></td><td><p>DROP</p></td><td></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configures how Mule processes streams. Repeatable streams are the default behavior.</p></td><td></td><td></td></tr><tr><td><p>Redelivery Policy</p></td><td><div><div><p><a href="#RedeliveryPolicy">Redelivery Policy</a></p></div></div></td><td><p>Defines a policy for processing the redelivery of the same message.</p></td><td></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>Reconnection strategy to use.</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#EventAttributes">Event Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Azure Event Hubs](#AzureEventhubs)

## Types

### Token Credential Properties

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Tenant Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Tenant ID.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Client Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Client ID.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Client Secret</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Client secret.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Reconnection

Configures a reconnection strategy for an operation.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Fails Deployment</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>When the application is deployed, a connectivity test is performed on all connectors. If set to true, deployment fails if the test doesn’t pass after exhausting the associated reconnection strategy.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>Reconnection strategy to use.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Reconnect

Configures a standard reconnection strategy, which specifies how often to reconnect and how many
reconnection attempts the connector source or operation can make.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Frequency</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>How often to attempt to reconnect, in milliseconds.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Blocking</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>If <code>false</code>, the reconnection strategy runs in a separate, non-blocking thread.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Count</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>How many reconnection attempts the Mule app can make.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Reconnect Forever

Configures a forever reconnection strategy by which the connector source or operation attempts to
reconnect at a specified frequency for as long as the Mule app runs.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Frequency</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>How often to attempt to reconnect, in milliseconds.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Blocking</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>If <code>false</code>, the reconnection strategy runs in a separate, non-blocking thread.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Expiration Policy

Configures an expiration policy strategy.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Max Idle Time</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Configures the maximum amount of time that a dynamic configuration instance can remain idle before Mule considers it eligible for expiration.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Time Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><div><div><p>Time unit for the <strong>Max Idle Time</strong> field.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Event Attributes

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Content Type</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>A MIME type describing the data contained in the EventBody, intended to allow consumers to make informed decisions for inspecting and processing the event.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Correlation Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Correlation ID.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Enqueued Time</strong></p></td><td><div><div><p>DateTime</p></div></div></td><td><div><div><p>The date and time, in UTC, of when the event was enqueued in the Event Hub partition.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Message Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An application-defined value that uniquely identifies the event. The identifier is a free-form value and can reflect a GUID or an identifier derived from the application context.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Metadata</strong></p></td><td><div><div><p>Object</p></div></div></td><td><div><div><p>Custom data added to the Event, it exists only for coordination between event publishers and consumers.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Offset</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>An offset is the position of an event within a partition.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Sequence Number</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The sequence number assigned to the event when it was enqueued in the associated Event Hub partition.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Repeatable In Memory Stream

Configures the in-memory streaming strategy by which the request fails if the data exceeds the MAX
buffer size. Always run performance tests to find the optimal buffer size for your specific use
case.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Initial Buffer Size</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Initial amount of memory to allocate to the data stream. If the streamed data exceeds this value, the buffer expands by <strong>Buffer Size Increment</strong>, with an upper limit of <strong>Max In Memory Size value</strong>.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Buffer Size Increment</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>This is by how much the buffer size expands if it exceeds its initial size. Setting a value of zero or lower means that the buffer should not expand, meaning that a STREAM_MAXIMUM_SIZE_EXCEEDED error is raised when the buffer gets full.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Max Buffer Size</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Maximum size of the buffer. If the buffer size exceeds this value, Mule raises a <code>STREAM_MAXIMUM_SIZE_EXCEEDED</code> error. A value of less than or equal to <code>0</code> means no limit.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Buffer Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>BYTE</p></li><li><p>KB</p></li><li><p>MB</p></li><li><p>GB</p></li></ul></div></div></td><td><div><div><p>Unit for the <strong>Initial Buffer Size</strong>, <strong>Buffer Size Increment</strong>, and <strong>Buffer Unit</strong> fields.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Repeatable File Store Stream

Configures the repeatable file-store streaming strategy by which Mule keeps a portion of the stream
content in memory. If the stream content is larger than the configured buffer size, Mule backs up
the buffer’s content to disk and then clears the memory.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>In Memory Size</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Maximum amount of memory that the stream can use for data. If the amount of memory exceeds this value, Mule buffers the content to disk. To optimize performance:</p></div><div><ul><li><p>Configure a larger buffer size to avoid the number of times Mule needs to write the buffer on disk. This increases performance, but it also limits the number of concurrent requests your application can process, because it requires additional memory.</p></li><li><p>Configure a smaller buffer size to decrease memory load at the expense of response time.</p></li></ul></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Buffer Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>BYTE</p></li><li><p>KB</p></li><li><p>MB</p></li><li><p>GB</p></li></ul></div></div></td><td><div><div><p>Unit for the <strong>In Memory Size</strong> field.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Redelivery Policy

Configures the redelivery policy for executing requests that generate errors. You can add a
redelivery policy to any source in a flow.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Max Redelivery Count</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Maximum number of times that a redelivered request can be processed unsuccessfully before returning a REDELIVERY_EXHAUSTED error.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Message Digest Algorithm</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Secure hashing algorithm to use if the <strong>Use Secure Hash</strong> field is <code>true</code>. If the payload of the message is a Java object, Mule ignores this value and returns the value that the payload’s <code>hashCode()</code> returned.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Message Identifier</strong></p></td><td><div><div><p><a href="#RedeliveryPolicyMessageIdentifier">Redelivery Policy Message Identifier</a></p></div></div></td><td><div><div><p>One or more expressions that determine if a message was redelivered. This property can be set only if the <strong>Use Secure Hash</strong> field is <code>false</code>.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Object Store</strong></p></td><td><div><div><p>ObjectStore</p></div></div></td><td><div><div><p>Configures the object store that stores the redelivery counter for each message.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Redelivery Policy Message Identifier

Configures how to identify a redelivered message and how to find out when the message was
redelivered.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Use Secure Hash</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>If <code>true</code>, Mule uses a secure hash algorithm to identify a redelivered message.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Id Expression</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>One or more expressions that determine when a message was redelivered. You can set this property only if the <strong>Use Secure Hash</strong> field is <code>false</code>.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Event

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Body</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Body of the event.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Metadata</strong></p></td><td><div><div><p>Object</p></div></div></td><td><div><div><p>Metadata of the event.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Off Set

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Offset</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>An offset is the position of an event within a partition.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr></tbody></table>

### Sequence

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Sequence</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The sequence number assigned to the event when it was enqueued in the associated Event Hub partition.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr></tbody></table>

### Enqueued Time

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Instant</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Selects the enqueue time to start looking for an event.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr></tbody></table>

### Azure Blob Storage SAS Authentication

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Container Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Container name.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Account Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Account name of the Azure account.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Account Key</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Account key of the Azure account.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr></tbody></table>

### Azure Blob Storage Active Directory Authentication

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Token Credential Properties</strong></p></td><td><div><div><p><a href="#TokenCredentialProperties">Token Credential Properties</a></p></div></div></td><td><div><div><p>Acquires a token via service principal authentication.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Use Azure Default Credential</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Setting this flag to <code>true</code>, DefaultAzureCredential Class(Azure.Identity) is created to get a token to authenticate.</p></div></div></td><td><div><div><p>false</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Container Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Container name.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Account Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Account name of the Azure account.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Authority Host</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Specifies the Azure active directory host.</p></div></div></td><td><div><div><p>https://login.microsoftonline.com/</p></div></div></td><td><div></div></td></tr></tbody></table>

### SAS Authentication

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Namespace</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Event Hubs namespace name.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Shared Access Key Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Shared access key name given by Azure</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Shared Access Key</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Shared access key value given by Azure.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Event Hub Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Event Hub name.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Share Connection</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Toggles the builder to use the same connection for producers or consumers.</p></div></div></td><td><div><div><p>false</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Checkpoint Store Type</strong></p></td><td><div><div><p>One of:</p></div><div><ul><li><p><a href="#AzureBlobStorageSasAuthentication">Azure Blob Storage SAS Authentication</a></p></li><li><p><a href="#AzureBlobStorageActiveDirectoryAuthentication">Azure Blob Storage Active Directory Authentication</a></p></li></ul></div></div></td><td><div><div><p>Select the checkpointing connection provider.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Active Directory Authentication

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Token Credential Properties</strong></p></td><td><div><div><p><a href="#TokenCredentialProperties">Token Credential Properties</a></p></div></div></td><td><div><div><p>Acquires a token via service principal authentication.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Use Azure Default Credential</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Setting this flag to <code>true</code>, DefaultAzureCredential Class(Azure.Identity) is created to get a token to authenticate.</p></div></div></td><td><div><div><p>false</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Namespace</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Event Hubs namespace name.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Authority Host</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Specifies the Azure active directory host.</p></div></div></td><td><div><div><p>https://login.microsoftonline.com/</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Event Hub Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Event Hub name.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Share Connection</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Toggles the builder to use the same connection for producers or consumers.</p></div></div></td><td><div><div><p>false</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Checkpoint Store Type</strong></p></td><td><div><div><p>One of:</p></div><div><ul><li><p><a href="#AzureBlobStorageSasAuthentication">Azure Blob Storage SAS Authentication</a></p></li><li><p><a href="#AzureBlobStorageActiveDirectoryAuthentication">Azure Blob Storage Active Directory Authentication</a></p></li></ul></div></div></td><td><div><div><p>Select the checkpointing connection provider.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>
