---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 971074f263da86e0926c11f43898cf70997a46849fa5778a6f989146bfb09b6d
title: TRADACOMS EDI Connector 3.0 Reference
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/tradacoms-edi-connector/latest/tradacoms-edi-connector-reference.md
canonical_url: https://docs.mulesoft.com/tradacoms-edi-connector/latest/tradacoms-edi-connector-reference
source_site: docs.mulesoft.com
content_type: documentation
content_hash: e46dcc60f279b1de833e99e05cc8ad75d7d58298a25356848ed854951bc06441
description: MuleSoft Documentation Site
products:
  - TRADACOMS EDI Connector
release: "3.0"
latest: true
---
---
product: TRADACOMS EDI Connector
version: 3.0
is-latest-version: true
---

# TRADACOMS EDI Connector 3.0 Reference

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## Default Configuration

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Name</p></td><td><p>String</p></td><td><p>The name for this configuration. Connectors reference the configuration with this name.</p></td><td><p>None</p></td><td><p>None</p></td></tr><tr><td><p>Expiration Policy</p></td><td><div><div><p>ExpirationPolicy</p></div></div></td><td><p>Configures the minimum amount of time that a dynamic configuration instance can remain idle before the runtime considers it eligible for expiration. This doesn’t mean that the platform expires the instance at the exact moment that it becomes eligible. The runtime purges the instances as it sees fit.</p></td><td><p>None</p></td><td><p>None</p></td></tr><tr><td><p>Schema definitions</p></td><td><div><div><p>Array of String</p></div></div></td><td><p>List of paths for schemas that the module uses. The paths can be for the file system or the classpath.</p></td><td><p>None</p></td><td><p>None</p></td></tr><tr><td><p>Partner Code</p></td><td><div><div><p>String</p></div></div></td><td><p>Code used to identify the partner. If you specify this value, it’s used to validate the Transmission Sender Code in received transmissions and to set the Transmission Recipient Code in sent transmissions (if map data doesn’t specify it). If you don’t specify this value, the Transmission Sender Code isn’t checked in received transmissions.</p></td><td><p>None</p></td><td><p>None</p></td></tr><tr><td><p>Partner Name</p></td><td><div><div><p>String</p></div></div></td><td><p>Name used to identify the partner. If you specify this value, it’s used to validate the Transmission Sender Name in received transmissions and to set the Transmission Recipient Name in sent transmissions (if map data doesn’t specify it). If you don’t specify this value, the Transmission Sender Name isn’t checked in received transmissions.</p></td><td><p>None</p></td><td><p>None</p></td></tr><tr><td><p>Mule Code</p></td><td><div><div><p>String</p></div></div></td><td><p>Code used to identify the Mule app. If you specify this value, it’s used to validate the Transmission Recipient Code in received transmissions and to set the Transmission Sender Code in sent transmissions (if map data doesn’t specify it). If you don’t specify this value, the Transmission Recipient Code isn’t checked in received transmissions.</p></td><td><p>None</p></td><td><p>None</p></td></tr><tr><td><p>Mule Name</p></td><td><div><div><p>String</p></div></div></td><td><p>Name used to identify the Mule app. If you specify this value, it’s used to validate the Transmission Recipient Name in received transmissions and to set the Transmission Sender Name in sent transmissions (if map data doesn’t specify it). If you don’t specify this value, the Transmission Recipient Name isn’t checked in received transmissions.</p></td><td><p>None</p></td><td><p>None</p></td></tr><tr><td><p>Enforce length limits</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Enforce minimum and maximum lengths for receive values. If true, a transmission with values that are too long or too short is rejected. If false, the values are used and the transmission isn’t rejected. In either case the error is logged and included in the error list.</p></td><td><p>true</p></td><td><p>None</p></td></tr><tr><td><p>Allow unknown segments</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Allow unknown segments in a message. If false, a transmission containing any unknown segments is rejected. If true, unknown segments are ignored and the transmission isn’t rejected. In either case the error is logged and included in the error list.</p></td><td><p>false</p></td><td><p>None</p></td></tr><tr><td><p>Allow unused segments</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Allow segments marked as 'Unused' in a message. If false, a message containing segments marked as unused in the schema is rejected. If true, the message isn’t rejected and the unused segments are ignored. In either case the error is reported in CONTRL functional acknowledgments.</p></td><td><p>true</p></td><td><p>None</p></td></tr><tr><td><p>Enforce segment order</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Enforce segment order in a message. If true, a message with segments out of order is rejected. If false and the segment can be reordered, the message isn’t rejected. In either case the error is reported in CONTRL functional acknowledgments.</p></td><td><p>true</p></td><td><p>None</p></td></tr><tr><td><p>Transmission Reference</p></td><td><div><div><p>String</p></div></div></td><td><p>Default Sender’s Transmission Reference used when writing a transmission. If specified, this value is used as a default if the required Sender’s Transmission Reference value is not specified in map data for a send transmission (write operation).</p></td><td><p>None</p></td><td><p>None</p></td></tr><tr><td><p>Recipient Reference</p></td><td><div><div><p>String</p></div></div></td><td><p>Default Recipient’s Transmission Reference used when writing a transmission. If specified, this value is used as a default if an optional Recipient’s Transmission Reference value is not specified in map data for a send transmission (write operation).</p></td><td><p>None</p></td><td><p>None</p></td></tr><tr><td><p>Application Reference</p></td><td><div><div><p>String</p></div></div></td><td><p>Default Application Reference used when writing a transmission. If specified, this value is used as a default if an optional Application Reference value is not specified in map data for a send transmission (write operation).</p></td><td><p>None</p></td><td><p>None</p></td></tr><tr><td><p>Priority Code</p></td><td><div><div><p>String</p></div></div></td><td><p>Default Transmission Priority Code used when writing a transmission. If specified, this value is used as a default if an optional Transmission Priority Code value is not specified in map data for a send transmission (write operation).</p></td><td><p>None</p></td><td><p>None</p></td></tr></tbody></table>

## Associated Operations

- read

- write

## Read

`<tradacoms:read>`

Transforms an EDI text input stream into a structure of maps and lists.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td><p>None</p></td><td><p>None</p></td></tr><tr><td><p>Read Content</p></td><td><div><div><p>Binary</p></div></div></td><td></td><td><p><code>#[payload]</code></p></td><td><p>None</p></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the variable that stores the operation output.</p></td><td><p>None</p></td><td><p>None</p></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Expression that’s evaluated against the operation output. The outcome is stored in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td><p>None</p></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Object</p></td></tr></tbody></table>

### For Configurations

- config

### Throws

- TRADACOMS:UNKNOWN

- TRADACOMS:SCHEMA

- TRADACOMS:PARSE

- TRADACOMS:WRITE

## Write

`<tradacoms:write>`

Transforms a maps-and-lists structure of EDI data into an EDI text stream.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td><p>None</p></td><td><p>None</p></td></tr><tr><td><p>Write Content</p></td><td><div><div><p>Object</p></div></div></td><td></td><td><p><code>#[payload]</code></p></td><td><p>None</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p>repeatable-in-memory-stream</p></li><li><p>repeatable-file-store-stream</p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configures whether to use repeatable streams and how they behave.</p></td><td><p>None</p></td><td><p>None</p></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the variable that stores the operation output.</p></td><td><p>None</p></td><td><p>None</p></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Expression that’s evaluated against the operation output. The outcome is stored in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td><p>None</p></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Binary</p></td></tr></tbody></table>

### For Configurations

- config

### Throws

- TRADACOMS:UNKNOWN

- TRADACOMS:SCHEMA

- TRADACOMS:PARSE

- TRADACOMS:WRITE

## Types

### Expiration Policy

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Max Idle Time</p></td><td><div><div><p>Number</p></div></div></td><td><p>Maximum time that a dynamic configuration instance can remain idle before Mule considers it eligible for expiration.</p></td><td><p>None</p></td><td><p>None</p></td></tr><tr><td><p>Time Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit that qualifies the maxIdleTime attribute.</p></td><td><p>None</p></td><td><p>None</p></td></tr></tbody></table>

### Repeatable In-Memory Stream

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Initial Buffer Size</p></td><td><div><div><p>Number</p></div></div></td><td><p>Amount of memory to allocate to consume the stream and provide random access to it. If the stream contains more data than can fit into this buffer, then the buffer expands according to the bufferSizeIncrement attribute, with an upper limit of maxInMemorySize.</p></td><td><p>None</p></td><td><p>None</p></td></tr><tr><td><p>Buffer Size Increment</p></td><td><div><div><p>Number</p></div></div></td><td><p>How much the buffer size expands if it exceeds its initial size. Setting a value of zero or lower means that the buffer doesn’t expand. When the buffer gets full, a STREAM_MAXIMUM_SIZE_EXCEEDED error is raised.</p></td><td><p>None</p></td><td><p>None</p></td></tr><tr><td><p>Max Buffer Size</p></td><td><div><div><p>Number</p></div></div></td><td><p>Maximum amount of memory used. If more than that is used, a STREAM_MAXIMUM_SIZE_EXCEEDED error is raised. A value of zero or less means no limit.</p></td><td><p>None</p></td><td><p>None</p></td></tr><tr><td><p>Buffer Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>BYTE</p></li><li><p>KB</p></li><li><p>MB</p></li><li><p>GB</p></li></ul></div></div></td><td><p>The unit in which all these attributes are expressed.</p></td><td><p>None</p></td><td><p>None</p></td></tr></tbody></table>

### Repeatable File Store Stream

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Max In Memory Size</p></td><td><div><div><p>Number</p></div></div></td><td><p>Maximum memory that the stream uses to keep data in memory. If more than that is consumed, the stream starts to buffer the content on disk.</p></td><td><p>None</p></td><td><p>None</p></td></tr><tr><td><p>Buffer Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>BYTE</p></li><li><p>KB</p></li><li><p>MB</p></li><li><p>GB</p></li></ul></div></div></td><td><p>The unit in which maxInMemorySize is expressed.</p></td><td><p>None</p></td><td><p>None</p></td></tr></tbody></table>

## See Also

[Salesforce Help](https://help.salesforce.com)
