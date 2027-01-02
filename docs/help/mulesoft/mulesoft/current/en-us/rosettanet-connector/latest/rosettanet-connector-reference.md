---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: f60a943ca0bfc81797d500a1c327f2993f785bb755a9c710003eb7533232c3e3
title: RosettaNet Connector 3.2 Reference
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/rosettanet-connector/latest/rosettanet-connector-reference.md
canonical_url: https://docs.mulesoft.com/rosettanet-connector/latest/rosettanet-connector-reference
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 6b1f64b9833182ea39599340960328be70fd8bf01cb651f463d697b0522d5888
description: MuleSoft Documentation Site
products:
  - RosettaNet Connector
release: "3.2"
latest: true
---
---
product: RosettaNet Connector
version: 3.2
is-latest-version: true
---

# RosettaNet Connector 3.2 Reference

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Anypoint Connector for RosettaNet (Rosettanet Connector) provides B2B functionality that uses the
RosettaNet Information Framework (RNIF) for the information exchange of RosettaNet Partner Interface
Process (PIP) messages.

Release Notes:
[RosettaNet Connector Release Notes](https://docs.mulesoft.com/release-notes/connector/rosettanet-connector-release-notes-mule-4)

## Configurations

Configuration for RosettaNet Connector.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of this configuration. Connectors reference the configuration with this name.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Global HTTP Listener</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Reference to the global HTTP Listener definition for the service endpoint used by the partner for action and signal messages.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Service Endpoint Path</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Service endpoint path, appended to the base path of HTTP Listener.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Global HTTP Request</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Global HTTP request definition for the partner service endpoint. This value is used when sending action and signal messages.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Request Endpoint Path</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Partner endpoint path, appended to the base path on an HTTP request.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Require secure transport</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>When HTTPS is active, the system verifies its usage and records the <strong>isSecureTransportRequired</strong> field in the <code>DeliveryHeader</code> as <strong>Yes</strong>. The connector generates an error for any insecure channel it detects during messaging between partners.</p></div></div></td><td><div><div><p>false</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Keystore path</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Keystore that contains trusted partner certificates and the connector’s private signing key and certificate (JKS format).</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Keystore access password</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Access password for the keystore.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Signing key password</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Private signing key password (required if signing action and signal messages).</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Override message signing</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><div><div><p>Turns message signing on or off. Setting this value to <code>ALWAYS</code> overrides the signing configured by the PIP definition.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Signing algorithm</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>SHA256</p></li><li><p>SHA1</p></li></ul></div></div></td><td><div><div><p>Algorithm used to sign S/MIME messages.</p></div></div></td><td><div><div><p>SHA1</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Content transfer encoding</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>BASE64</p></li><li><p>BINARY</p></li><li><p>QUOTED_PRINTABLE</p></li></ul></div></div></td><td><div><div><p>Content transfer encoding for S/MIME messages.</p></div></div></td><td><div><div><p>QUOTED_PRINTABLE</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Service-Content Compression</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>GZIP</p></li><li><p>ZLIB</p></li><li><p>NONE</p></li></ul></div></div></td><td><div><div><p>Algorithm to use to compress service-content part of S/MIME messages.</p></div></div></td><td><div><div><p>NONE</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Global usage code</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>Test</p></li><li><p>Production</p></li></ul></div></div></td><td><div><div><p>Whether to operate in test mode or production mode.</p></div></div></td><td><div><div><p><code>Production</code></p></div></div></td><td><div></div></td></tr><tr><td><div><div><p>Object store reference</p></div></div></td><td><div><div><p>Object Store</p></div></div></td><td><div><div><p>Object store configuration reference:</p></div><div><ul><li><p>If specified, the connector uses the referenced object store configuration to retain sent messages for acknowledgments and retries.</p></li><li><p>If not specified, the connector uses the default persistent object store to retain sent messages for acknowledgments and retries.</p></li></ul></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Mule DUNS identifier</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>DUNS business identifier for the organization.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><div><div><p>Mule location identifier</p></div></div></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Location identifier for the organization:</p></div><div><ul><li><p>If specified, this value is included in all sent messages and verified in all received messages.</p></li><li><p>If not specified, no value is sent, and received values are ignored.</p></li></ul></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Partner DUNS identifier</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Expected DUNS business identifier for the partner organization.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Partner location identifier</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Expected location identifier for the partner organization.</p></div><div><ul><li><p>If specified, this value is included in all sent messages and verified in all received messages.</p></li><li><p>If not specified, no value is sent and received values are ignored.</p></li></ul></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Role in PIP</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>INITIATOR</p></li><li><p>RESPONDER</p></li></ul></div></div></td><td><div><div><p>Connector’s role in the PIP.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>PIP definition path</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>PIP file path.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Listener mode</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>DEDICATED</p></li><li><p>SHARED</p></li></ul></div></div></td><td><div><div><p>Config to use for incoming messages. Listener mode references:</p></div><div><ul><li><p>DEDICATED: The listener runs in a dedicated mode, allowing a single HTTP Listener to receive messages only from a specific partner that matches Partner DUNS Identifier and Mule Location Identifier.</p></li><li><p>SHARED: The listener runs in a shared mode, allowing a single HTTP listener endpoint to receive messages from multiple partners. Accepts a list of partners, each with its Partner DUNS Identifier, Partner Name, Partner Location identifiers. <strong>Send action</strong> isn’t supported with <code>SHARED</code> listener mode; use a <code>DEDICATED</code> configuration for outbound actions.</p></li></ul></div></div></td><td><div><div><p>DEDICATED</p></div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Shared Mode - Partners</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>None</p></li><li><p>Expression</p></li><li><p>Inline</p></li></ul></div></div></td><td><div><div><p>Indicates whether to add partner information by using an expression or by entering values inline. Use None in DEDICATED mode.</p></div></div></td><td><div><div><p>None</p></div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Shared mode - Partners - Partner name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the partner.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Shared mode - Partners - Partner DUNS identifier</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The DUNS identifier of the partner.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Shared mode - Partners - Partner location identifier</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The location identifier of the partner.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Shared mode - Partners - X.509 certificate alias</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Certificate, private key alias, or both in the keystore.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Shared mode - Partners - Partner HTTP Request</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>HTTP request definition for the partner service endpoint. This value is used when sending action and signal messages.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Shared mode - Partners - Partner Request Endpoint Path</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Path to the partner’s request endpoint.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Expiration Policy</strong></p></td><td><div><div><p><a href="#ExpirationPolicy">Expiration Policy</a></p></div></div></td><td><div><div><p>Configures the minimum amount of time that a dynamic configuration instance can remain idle before Mule considers it eligible for expiration. This doesn’t mean that the platform expires the instance at the exact moment that it becomes eligible. Mule purges the instances as appropriate.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

## Sources

- [Action source](#actionSource)

- [Completion source](#completionSource)

### Action source

`<rosetta:action-source>`

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Primary Node Only</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Determines whether to execute this source on only the primary node when running Mule instances in a cluster.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Streaming Strategy</strong></p></td><td><div><div><ul><li><p><a href="#repeatable-in-memory-stream">Repeatable In Memory Stream</a></p></li><li><p><a href="#repeatable-file-store-stream">Repeatable File Store Stream</a></p></li><li><p><a href="#non-repeatable-stream">Non-repeatable Stream</a></p></li></ul></div></div></td><td><div><div><p>Configures how Mule processes streams. By default, Mule uses repeatable streams.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Redelivery Policy</strong></p></td><td><div><div><p><a href="#RedeliveryPolicy">Redelivery Policy</a></p></div></div></td><td><div><div><p>Configures a policy for processing the redelivery of the same message.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Binary</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#MessageAttributes">Message Attributes</a></p></div></div></td></tr></tbody></table>

#### For Configurations

- [Configurations](#config)

### Completion source

`<rosetta:completion-source>`

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Primary Node Only</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Whether this source should be executed only on the primary node when running in a cluster.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Redelivery Policy</strong></p></td><td><div><div><p><a href="#RedeliveryPolicy">Redelivery Policy</a></p></div></div></td><td><div><div><p>Configures a policy for processing the redelivery of the same message.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p><a href="#Completion">Completion</a></p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#MessageAttributes">Message Attributes</a></p></div></div></td></tr></tbody></table>

#### For Configurations

- [Configurations](#config)

## Operations

- [Send Action](#sendAction)

### Send Action

`<rosetta:send-action>`

Transmits the relevant electronic document to a trading partner. Use this operation only with a
configuration that has `DEDICATED` listener mode.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Initiating action</strong></p></td><td><div><div><p><a href="#ReplyAttributes">Reply Attributes</a></p></div></div></td><td><div><div><p>Lists the reply attributes to send inside the Service header in the MIME message.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Content</strong></p></td><td><div><div><p>Binary</p></div></div></td><td><div><div><p>Contents of the business document being exchanged between trading partners.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Streaming Strategy</strong></p></td><td><div><div><ul><li><p><a href="#repeatable-in-memory-stream">Repeatable In Memory Stream</a></p></li><li><p><a href="#repeatable-file-store-stream">Repeatable File Store Stream</a></p></li><li><p><a href="#non-repeatable-stream">Non-repeatable Stream</a></p></li></ul></div></div></td><td><div><div><p>Configures how Mule processes streams. By default, Mule uses repeatable streams.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable that stores the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong> field.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Binary</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#MessageAttributes">Message Attributes</a></p></div></div></td></tr></tbody></table>

#### For Configurations

- [Configurations](#config)

#### Throws

- ROSETTA:WRITE

- ROSETTA:CONFIGURATION

- ROSETTA:PARSE

- ROSETTA:UNKNOWN

## Object Types

### Completion

Completion status and details for the **Completion source** source.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Completion Code</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>SUCCESS</p></li><li><p>FAILURE</p></li><li><p>EXCEPTION</p></li></ul></div></div></td><td><div><div><p>Type of completion for the action message. Valid values are:</p></div><div><ul><li><p>SUCCESS: An acknowledgment signal was received from the partner.</p></li><li><p>EXCEPTION: An exception signal was received from the partner.</p></li><li><p>FAILURE: No response signal was received from the partner after the number of transmission attempts defined in the PIP configuration.</p></li></ul></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Exception Detail</strong></p></td><td><div><div><p><a href="#ExceptionDetail">Exception Detail</a></p></div></div></td><td><div><div><p>Details of the received exception signal. Present if the completion code is <code>EXCEPTION</code>.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Mime Data</strong></p></td><td><div><div><p>Binary</p></div></div></td><td><div><div><p>Received MIME signal message provided to the application in support of signed acknowledgment signals. Present if the completion code is <code>SUCCESS</code> or <code>EXCEPTION</code>.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Exception Detail

Details of the received exception signal.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Exception Code</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Error code.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Exception Error Description</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Error description.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Exception Component Code</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Code that identifies the transaction for which the error occurred.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Exception Type</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Error category.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr></tbody></table>

### Expiration Policy

Configures an expiration policy strategy.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Max Idle Time</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Configures the maximum amount of time that a dynamic configuration instance can remain idle before Mule considers it eligible for expiration.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Time Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><div><div><p>A time unit that qualifies <strong>Max Idle Time</strong>.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Message Attributes

Output of the **Action source** source, **Completion source** source, or **Send Action** operation.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Message Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Unique identifier of the message.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Partner Business Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Unique identifier of the trading partner.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Partner Location Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Identifier that represents the trading partner’s location.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Reply Attributes</strong></p></td><td><div><div><p><a href="#ReplyAttributes">Reply Attributes</a></p></div></div></td><td><div><div><p>Identifier values used when generating an action message in reply to another action. The <strong>Action source</strong> source sets this value.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Mime Data</strong></p></td><td><div><div><p>Binary</p></div></div></td><td><div><div><p>MIME action or signal message, including the signature, if signing is used. The app supplies this value to support non-repudiation.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Acknowledge Data</strong></p></td><td><div><div><p>Binary</p></div></div></td><td><div><div><p>MIME acknowledgment signal returned to the sender, including the signature, if signing is used. The <strong>Action source</strong> source sets this value.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr></tbody></table>

### Non-repeatable Stream

Disables the repeatable stream functionality and uses non-repeatable streams to have less
performance overhead, memory use, and cost.

### Reconnect

Configures a standard reconnection strategy, which specifies how often to reconnect and how many
reconnection attempts the connector source or operation can make.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Frequency</p></td><td><div><div><p>Number</p></div></div></td><td><p>How often in milliseconds to reconnect.</p></td><td></td><td></td></tr><tr><td><p>Count</p></td><td><div><div><p>Number</p></div></div></td><td><p>How many reconnection attempts to make.</p></td><td></td><td></td></tr><tr><td><p>blocking</p></td><td><p>Boolean</p></td><td><p>If <code>false</code>, the reconnection strategy runs in a separate, non-blocking thread.</p></td><td><p><code>true</code></p></td><td></td></tr></tbody></table>

### Reconnect Forever

Configures a forever reconnection strategy by which the connector source or operation attempts to
reconnect at a specified frequency for as long as the Mule app runs.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Frequency</p></td><td><div><div><p>Number</p></div></div></td><td><p>How often in milliseconds to reconnect.</p></td><td></td><td></td></tr><tr><td><p>blocking</p></td><td><p>Boolean</p></td><td><p>If false, the reconnection strategy runs in a separate, non-blocking thread.</p></td><td><p><code>true</code></p></td><td></td></tr></tbody></table>

### Redelivery Policy

Configures the redelivery policy for executing requests that generate errors. You can add a
redelivery policy to any source in a flow.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Max Redelivery Count</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Maximum number of times that a message can be redelivered and processed unsuccessfully before triggering a <code>process-failed-message</code>.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Use Secure Hash</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Whether to use a secure hash algorithm to identify a redelivered message.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Message Digest Algorithm</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Secure hashing algorithm to use if <strong>Use Secure Hash</strong> is <code>true</code>. If the payload of the message is a Java object, Mule ignores this value and returns the value that the payload’s <code>hashCode()</code> returned.</p></div></div></td><td><div><div><p><code>SHA-256</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Id Expression</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>One or more expressions that determine when a message was redelivered. This property can be set only if <strong>Use Secure Hash</strong> is <code>false</code>.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Object Store</strong></p></td><td><div><div><p>Object Store</p></div></div></td><td><div><div><p>Configures the object store that stores the redelivery counter for each message.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Repeatable File Store Stream

Configures the repeatable file-store streaming strategy by which Mule keeps a portion of the stream
content in memory. If the stream content is larger than the configured buffer size, Mule backs up
the buffer’s content to disk and then clears the memory.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Max In Memory Size</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Maximum amount of memory that the stream can use for data. If the amount of memory exceeds this value, Mule buffers the content to disk. To optimize performance:</p></div><div><ul><li><p>Configure a larger buffer size to reduce how often Mule writes the buffer to disk. This increases performance, but it also limits the number of concurrent requests your application can process, because it requires additional memory.</p></li><li><p>Configure a smaller buffer size to decrease memory load at the expense of response time.</p></li></ul></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Buffer Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>BYTE</p></li><li><p>KB</p></li><li><p>MB</p></li><li><p>GB</p></li></ul></div></div></td><td><div><div><p>Unit for <strong>Max In Memory Size</strong>.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Repeatable In Memory Stream

Configures the in-memory streaming strategy by which the request fails if the data exceeds the
maximum buffer size. Always run performance tests to find the optimal buffer size for your specific
use case.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Initial Buffer Size</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Initial amount of memory to allocate to the data stream. If the streamed data exceeds this value, the buffer expands by <strong>Buffer Size Increment</strong>, with an upper limit of <strong>Max Buffer Size</strong> value.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Buffer Size Increment</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Amount by which the buffer size expands if it exceeds its initial size. Setting a value of <code>0</code> or lower specifies that the buffer can’t expand.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Max Buffer Size</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Maximum size of the buffer. If the buffer size exceeds this value, Mule raises a <code>STREAM_MAXIMUM_SIZE_EXCEEDED</code> error. A value of less than or equal to <code>0</code> means no limit.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Buffer Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>BYTE</p></li><li><p>KB</p></li><li><p>MB</p></li><li><p>GB</p></li></ul></div></div></td><td><div><div><p>Unit for the <strong>Initial Buffer Size</strong>, <strong>Buffer Size Increment</strong>, and <strong>Max Buffer Size</strong> fields.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Reply Attributes

Configures the values used when generating an action message in reply to another action.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Message Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Identifier of the message associated with the response.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Action Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Identifier that indicates the type of response.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Pip Instance Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Identifier associated with an instance of a PIP.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr></tbody></table>

## See Also

- [Anypoint Connectors Overview](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)

- [Salesforce Help](https://help.salesforce.com)
