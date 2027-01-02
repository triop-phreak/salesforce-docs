---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 6871585a02d3742437e39df72e061ce8643db43eb7bb2e1c868e12439a6685ed
title: NetSuite REST Connector 1.1 Reference
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/netsuite-rest-connector/latest/netsuite-rest-connector-reference.md
canonical_url: https://docs.mulesoft.com/netsuite-rest-connector/latest/netsuite-rest-connector-reference
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 42c7405d1613e8c8bfd1b058d2214d76139fd2e86d6b44947ca700c389bd38f7
description: MuleSoft Documentation Site
products:
  - NetSuite REST Connector
release: "1.1"
latest: true
---
---
product: NetSuite REST Connector
version: 1.1
is-latest-version: true
---

# NetSuite REST Connector 1.1 Reference

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Anypoint Connector for NetSuite REST (NetSuite REST Connector) uses the NetSuite REST Record Web
Services API to create, read, update, delete, query, and transform NetSuite records, run SuiteQL
queries, manage batch and asynchronous jobs, and listen for record changes.

## Configurations

### Config

Default configuration. Timeout defaults set here are inherited by operations and sources unless you
override them on the connection, operation, or source.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Name</p></td><td><p>String</p></td><td><p>Name for this configuration. Connectors reference the configuration with this name.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Connection</p></td><td><div><div><p><a href="#Config_Connection">OAuth 2.0 Client Credentials (JWT Bearer)</a></p></div></div></td><td><p>The connection types to provide to this configuration.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Read Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>Default maximum time to wait for a response from NetSuite. Interpreted with <strong>Read Timeout Unit</strong>. You can override this value per connection, operation, or source.</p></td><td><p>60</p></td><td></td></tr><tr><td><p>Read Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit for the <strong>Read Timeout</strong> field.</p></td><td><p>SECONDS</p></td><td></td></tr><tr><td><p>Connection Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>Default maximum time to wait for a TCP connection to be established. Interpreted with <strong>Connection Timeout Unit</strong>. You can override this value per connection.</p></td><td><p>60</p></td><td></td></tr><tr><td><p>Connection Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit for the <strong>Connection Timeout</strong> field.</p></td><td><p>SECONDS</p></td><td></td></tr><tr><td><p>Encoding</p></td><td><div><div><p>String</p></div></div></td><td><p>Charset for the record payloads the connector emits to the flow, including paginated and SuiteQL item explosion and the CDC sources. If blank, the connector falls back to the runtime encoding (UTF-8 by default). Wire traffic to NetSuite remains UTF-8.</p></td><td></td><td></td></tr><tr><td><p>Name</p></td><td><div><div><p>String</p></div></div></td><td><p>ID used to reference this configuration.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Expiration Policy</p></td><td><div><div><p><a href="#ExpirationPolicy">Expiration Policy</a></p></div></div></td><td><p>Configures the minimum amount of time that a dynamic configuration instance can remain idle before Mule considers it eligible for expiration.</p></td><td></td><td></td></tr></tbody></table>

#### Connection Types

##### OAuth 2.0 Client Credentials (JWT Bearer)

Use OAuth 2.0 client credentials with a JWT bearer assertion, signed with a private key registered
in NetSuite, to authenticate to NetSuite REST.

###### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Token Object Store</p></td><td><div><div><p>ObjectStore</p></div></div></td><td><p>Object Store for OAuth token persistence across cluster nodes. When unset, a persistent, config-name-keyed store is created automatically.</p></td><td></td><td></td></tr><tr><td><p>Account ID</p></td><td><div><div><p>String</p></div></div></td><td><p>NetSuite account ID (for example, TSTDRV1234567 or 1234567_SB1).</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Client ID</p></td><td><div><div><p>String</p></div></div></td><td><p>OAuth 2.0 Client ID from the integration record in NetSuite.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Certificate ID</p></td><td><div><div><p>String</p></div></div></td><td><p>The certificate ID (kid) registered in NetSuite for JWT signing.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Private Key (PEM)</p></td><td><div><div><p>String</p></div></div></td><td><p>PKCS#8 PEM-encoded private key (BEGIN PRIVATE KEY; EC P-256 for ES256, EC P-384 for ES384, EC P-521 for ES512, or RSA for PS256, PS384, or PS512). SEC1 keys (BEGIN EC PRIVATE KEY) are not supported.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Signature Algorithm</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>ES256</p></li><li><p>ES384</p></li><li><p>ES512</p></li><li><p>PS256</p></li><li><p>PS384</p></li><li><p>PS512</p></li></ul></div></div></td><td><p>JWT signing algorithm: ES512 (recommended), ES256, ES384, PS256, PS384, or PS512.</p></td><td><p>ES512</p></td><td></td></tr><tr><td><p>Reconnection</p></td><td><div><div><p><a href="#Reconnection">Reconnection</a></p></div></div></td><td><p>When the application is deployed, a connectivity test is performed on all connectors. If set to true, deployment fails if the test doesn’t pass after exhausting the associated reconnection strategy.</p></td><td></td><td></td></tr><tr><td><p>Default Headers</p></td><td><div><div><p>Array of <a href="#DefaultHeader">Default Header</a></p></div></div></td><td><p>HTTP headers added to every request. Operation-level <strong>Custom Headers</strong> override a connection default with the same name. The connector always controls <code>Authorization</code>, <code>Content-Type</code>, and <code>Prefer</code>.</p></td><td></td><td></td></tr><tr><td><p>Query Parameters</p></td><td><div><div><p>Array of <a href="#DefaultQueryParam">Default Query Param</a></p></div></div></td><td><p>Query parameters added to every request. Operation-level <strong>Custom Query Parameters</strong> override a connection default with the same name.</p></td><td></td><td></td></tr><tr><td><p>Max Connections</p></td><td><div><div><p>Number</p></div></div></td><td><p>Maximum number of outbound HTTP connections. -1 means unlimited.</p></td><td><p>-1</p></td><td></td></tr><tr><td><p>Read Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>Maximum time to wait for a response from NetSuite. Interpreted with <strong>Read Timeout Unit</strong>.</p></td><td><p>60</p></td><td></td></tr><tr><td><p>Read Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Unit for the <strong>Read Timeout</strong> field.</p></td><td><p>SECONDS</p></td><td></td></tr><tr><td><p>Connection Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>Maximum time to wait for a TCP connection to be established. Interpreted with <strong>Connection Timeout Unit</strong>.</p></td><td><p>60</p></td><td></td></tr><tr><td><p>Connection Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Unit for the <strong>Connection Timeout</strong> field.</p></td><td><p>SECONDS</p></td><td></td></tr><tr><td><p>Concurrency Management Strategy</p></td><td><div><div><p>One of:</p></div><div><ul><li><p><a href="#RandomizedExponentialBackoff">Randomized Exponential Backoff</a></p></li></ul></div></div></td><td><p>A strategy for dealing with HTTP 429 (Too Many Requests) and 503 (Service Unavailable) responses. Defaults to no retry when unspecified.</p></td><td></td><td></td></tr><tr><td><p>TLS Configuration</p></td><td><div><div><p><a href="#Tls">TLS</a></p></div></div></td><td><p>Optional TLS context (custom truststore or keystore) for connections to NetSuite, which always uses HTTPS. Defaults to the JVM default truststore when unspecified.</p></td><td></td><td></td></tr><tr><td><p>Host</p></td><td><div><div><p>String</p></div></div></td><td><p>Hostname of the HTTP proxy (for example, <code>\localhost</code>). Required when <strong>Port</strong> is set.</p></td><td></td><td></td></tr><tr><td><p>Port</p></td><td><div><div><p>Number</p></div></div></td><td><p>Port of the HTTP proxy (for example, <code>3128</code>). Required when <strong>Host</strong> is set. The value must be between 1 and 65535.</p></td><td></td><td></td></tr><tr><td><p>Username</p></td><td><div><div><p>String</p></div></div></td><td><p>Username for an authenticated HTTP proxy.</p></td><td></td><td></td></tr><tr><td><p>Password</p></td><td><div><div><p>String</p></div></div></td><td><p>Password for an authenticated HTTP proxy.</p></td><td></td><td></td></tr><tr><td><p>Non proxied hosts</p></td><td><div><div><p>String</p></div></div></td><td><p>Comma-separated list of hosts that bypass the proxy.</p></td><td></td><td></td></tr></tbody></table>

## Supported Operations

- [Add List](#AddList)

- [Attach Record](#AttachRecord)

- [Create Form](#CreateForm)

- [Create Record](#CreateRecord)

- [Delete List](#DeleteList)

- [Delete Record](#DeleteRecord)

- [Detach Record](#DetachRecord)

- [Edit Form](#EditForm)

- [Get All Records](#GetAllRecords)

- [Get Async Job Status](#GetAsyncJobStatus)

- [Get Async Job Task List](#GetAsyncJobTaskList)

- [Get Async Job Task Result](#GetAsyncJobTaskResult)

- [Get Governance Limits](#GetGovernanceLimits)

- [Get List](#GetList)

- [Get Record](#GetRecord)

- [Get Record Metadata](#GetRecordMetadata)

- [Get Record Types Catalog](#GetRecordTypesCatalog)

- [Get Select Value](#GetSelectValue)

- [Get Server Time](#GetServerTime)

- [Initialize Record (Transform)](#InitializeRecord)

- [SuiteQL Query](#SuiteqlQuery)

- [Transform Record](#TransformRecord)

- [Update List](#UpdateList)

- [Update Record](#UpdateRecord)

- [Upsert List](#UpsertList)

- [Upsert Record](#UpsertRecord)

## Associated Sources

- [On Deleted Object](#DeletedObjectListener)

- [On Modified Object](#ModifiedObjectListener)

- [On New Object](#NewObjectListener)

## Operations

### Add List

`<ms-netsuite-rest:add-list>`

Submits an asynchronous batch create request for up to 100 records. The operation returns
immediately with a job ID. Record creation runs asynchronously on the NetSuite server. Use
[Get Async Job Status](#GetAsyncJobStatus) to poll for completion and
[Get Async Job Task Result](#GetAsyncJobTaskResult) to retrieve per-record results. This operation
sends an HTTP `POST` to `/record/v1/{recordType}` with the `Prefer: respond-async` header.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Record Type</p></td><td><div><div><p>String</p></div></div></td><td><p>The NetSuite record type for every item in the batch.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Body</p></td><td><div><div><p>Any</p></div></div></td><td><p>Pre-formatted batch body as {"items": [..]} with at most 100 records.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Idempotency Key</p></td><td><div><div><p>String</p></div></div></td><td><p>Optional UUID (RFC 4122) for idempotent submission. Sent as the <code>X-NetSuite-Idempotency-Key</code> header. A duplicate UUID returns HTTP 409.</p></td><td></td><td></td></tr><tr><td><p>Output Mime Type</p></td><td><div><div><p>String</p></div></div></td><td><p>The MIME type of the payload that this operation outputs.</p></td><td></td><td></td></tr><tr><td><p>Output Encoding</p></td><td><div><div><p>String</p></div></div></td><td><p>The encoding of the payload that this operation outputs.</p></td><td></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>Name of the configuration to use to execute this component.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configures how Mule processes streams. Repeatable streams are the default behavior.</p></td><td></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td><p>HTTP headers sent with this operation. If a header name matches a connection default header, this value is used.</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td><p>Query parameters sent with this operation. If a parameter name matches a connection default query parameter, this value is used.</p></td><td></td><td></td></tr><tr><td><p>Read Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>Maximum time to wait for a response from NetSuite. Interpreted with <strong>Read Timeout Unit</strong>. Overrides the config default when set.</p></td><td></td><td></td></tr><tr><td><p>Read Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit for the <strong>Read Timeout</strong> field.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Error Mappings</p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><p>Set of error mappings.</p></td><td></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>Retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Binary</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#NetSuiteRestAttributes">NetSuite REST Attributes</a></p></div></div></td></tr></tbody></table>

#### For Configurations

- [Config](#Config)

#### Throws

- MS-NETSUITE-REST:BAD\_REQUEST

- MS-NETSUITE-REST:CONFLICT

- MS-NETSUITE-REST:CONNECTIVITY

- MS-NETSUITE-REST:FORBIDDEN

- MS-NETSUITE-REST:INTERNAL\_SERVER\_ERROR

- MS-NETSUITE-REST:NETSUITE\_ERROR

- MS-NETSUITE-REST:NOT\_FOUND

- MS-NETSUITE-REST:RETRY\_EXHAUSTED

- MS-NETSUITE-REST:SERVICE\_UNAVAILABLE

- MS-NETSUITE-REST:TOO\_MANY\_REQUESTS

- MS-NETSUITE-REST:UNAUTHORIZED

- MS-NETSUITE-REST:VALIDATION

### Attach Record

`<ms-netsuite-rest:attach-record>`

Attaches a contact or file to another record. The NetSuite REST API officially supports attaching
contacts and files. When attaching a contact, you can specify the role in the body. For files, omit
the body or send an empty JSON object. Both return HTTP `204 No Content` on success. Both record IDs
support the external ID format `eid:EXTERNAL_ID`. Endpoint:
`POST /services/rest/record/v1/{recordType}/{recordId}/!attach/{attachRecordType}/{attachRecordId}`.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Record Type</p></td><td><div><div><p>String</p></div></div></td><td><p>Type of record to attach to (for example, customer, opportunity).</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Record ID</p></td><td><div><div><p>String</p></div></div></td><td><p>Internal ID or external ID (use 'eid:EXTERNAL_ID' format) of record to attach to.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Attach Record Type</p></td><td><div><div><p>String</p></div></div></td><td><p>Type of record being attached. Supported values are <code>contact</code> and <code>file</code>.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Attach Record ID</p></td><td><div><div><p>String</p></div></div></td><td><p>Internal ID or external ID (use 'eid:EXTERNAL_ID' format) of record being attached.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Attach Body</p></td><td><div><div><p>Any</p></div></div></td><td><p>Optional JSON body for contact role (for example, <code>{"role":{"id":"-10"}}</code>). Omit for file attachments.</p></td><td></td><td></td></tr><tr><td><p>Output Mime Type</p></td><td><div><div><p>String</p></div></div></td><td><p>The MIME type of the payload that this operation outputs.</p></td><td></td><td></td></tr><tr><td><p>Output Encoding</p></td><td><div><div><p>String</p></div></div></td><td><p>The encoding of the payload that this operation outputs.</p></td><td></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>Name of the configuration to use to execute this component.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configures how Mule processes streams. Repeatable streams are the default behavior.</p></td><td></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td><p>HTTP headers sent with this operation. If a header name matches a connection default header, this value is used.</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td><p>Query parameters sent with this operation. If a parameter name matches a connection default query parameter, this value is used.</p></td><td></td><td></td></tr><tr><td><p>Read Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>Maximum time to wait for a response from NetSuite. Interpreted with <strong>Read Timeout Unit</strong>. Overrides the config default when set.</p></td><td></td><td></td></tr><tr><td><p>Read Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit for the <strong>Read Timeout</strong> field.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Error Mappings</p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><p>Set of error mappings.</p></td><td></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>Retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Binary</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#NetSuiteRestAttributes">NetSuite REST Attributes</a></p></div></div></td></tr></tbody></table>

#### For Configurations

- [Config](#Config)

#### Throws

- MS-NETSUITE-REST:BAD\_REQUEST

- MS-NETSUITE-REST:CONFLICT

- MS-NETSUITE-REST:CONNECTIVITY

- MS-NETSUITE-REST:FORBIDDEN

- MS-NETSUITE-REST:INTERNAL\_SERVER\_ERROR

- MS-NETSUITE-REST:NETSUITE\_ERROR

- MS-NETSUITE-REST:NOT\_FOUND

- MS-NETSUITE-REST:RETRY\_EXHAUSTED

- MS-NETSUITE-REST:SERVICE\_UNAVAILABLE

- MS-NETSUITE-REST:TOO\_MANY\_REQUESTS

- MS-NETSUITE-REST:UNAUTHORIZED

- MS-NETSUITE-REST:VALIDATION

### Create Form

`<ms-netsuite-rest:create-form>`

Retrieves a prefilled create form for a new record of the specified type, with NetSuite defaults
applied. You can optionally seed the form with field values (for example, entity or subsidiary) to
trigger server-side defaulting. The form is not submitted. Use the returned data as a template for a
subsequent [Create Record](#CreateRecord) call. Endpoint:
`POST /services/rest/record/v1/{recordType}` with
`Accept: application/vnd.oracle.resource+json; type=create-form`.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Record Type</p></td><td><div><div><p>String</p></div></div></td><td><p>The NetSuite record type (for example, customer, salesOrder, invoice).</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Record Body</p></td><td><div><div><p>Any</p></div></div></td><td><p>Optional JSON body with seed field values (for example, <code>{"entity":{"id":107}}</code>). When omitted or null, an empty JSON object is sent, representing a blank new-record context.</p></td><td></td><td></td></tr><tr><td><p>Output Mime Type</p></td><td><div><div><p>String</p></div></div></td><td><p>The MIME type of the payload that this operation outputs.</p></td><td></td><td></td></tr><tr><td><p>Output Encoding</p></td><td><div><div><p>String</p></div></div></td><td><p>The encoding of the payload that this operation outputs.</p></td><td></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>Name of the configuration to use to execute this component.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configures how Mule processes streams. Repeatable streams are the default behavior.</p></td><td></td><td></td></tr><tr><td><p>Expand Sub-Resources</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>If true, inline sublists and sub-records via <code>?expandSubResources=true</code>.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Expand</p></td><td><div><div><p>String</p></div></div></td><td><p>Comma-separated list of specific sublists or subrecords to expand inline (for example, addressBook,currency).</p></td><td></td><td></td></tr><tr><td><p>Fields</p></td><td><div><div><p>String</p></div></div></td><td><p>Comma-separated list of field names to include. When set, only these fields are returned (for example, companyName,email).</p></td><td></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td><p>HTTP headers sent with this operation. If a header name matches a connection default header, this value is used.</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td><p>Query parameters sent with this operation. If a parameter name matches a connection default query parameter, this value is used.</p></td><td></td><td></td></tr><tr><td><p>Read Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>Maximum time to wait for a response from NetSuite. Interpreted with <strong>Read Timeout Unit</strong>. Overrides the config default when set.</p></td><td></td><td></td></tr><tr><td><p>Read Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit for the <strong>Read Timeout</strong> field.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Error Mappings</p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><p>Set of error mappings.</p></td><td></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>Retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Binary</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#NetSuiteRestAttributes">NetSuite REST Attributes</a></p></div></div></td></tr></tbody></table>

#### For Configurations

- [Config](#Config)

#### Throws

- MS-NETSUITE-REST:BAD\_REQUEST

- MS-NETSUITE-REST:CONFLICT

- MS-NETSUITE-REST:CONNECTIVITY

- MS-NETSUITE-REST:FORBIDDEN

- MS-NETSUITE-REST:INTERNAL\_SERVER\_ERROR

- MS-NETSUITE-REST:NETSUITE\_ERROR

- MS-NETSUITE-REST:NOT\_FOUND

- MS-NETSUITE-REST:RETRY\_EXHAUSTED

- MS-NETSUITE-REST:SERVICE\_UNAVAILABLE

- MS-NETSUITE-REST:TOO\_MANY\_REQUESTS

- MS-NETSUITE-REST:UNAUTHORIZED

- MS-NETSUITE-REST:VALIDATION

### Create Record

`<ms-netsuite-rest:create-record>`

Creates a new record of the specified type in NetSuite. This operation sends an HTTP `POST` to
`/record/v1/{recordType}`. To help avoid duplicate records, consider using
[Upsert Record](#UpsertRecord) with an external ID instead.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Record Type</p></td><td><div><div><p>String</p></div></div></td><td><p>The NetSuite record type (for example, customer, salesOrder, invoice).</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Record Body</p></td><td><div><div><p>Any</p></div></div></td><td><p>JSON body containing the field values for the new record.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Output Mime Type</p></td><td><div><div><p>String</p></div></div></td><td><p>The MIME type of the payload that this operation outputs.</p></td><td></td><td></td></tr><tr><td><p>Output Encoding</p></td><td><div><div><p>String</p></div></div></td><td><p>The encoding of the payload that this operation outputs.</p></td><td></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>Name of the configuration to use to execute this component.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configures how Mule processes streams. Repeatable streams are the default behavior.</p></td><td></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td><p>HTTP headers sent with this operation. If a header name matches a connection default header, this value is used.</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td><p>Query parameters sent with this operation. If a parameter name matches a connection default query parameter, this value is used.</p></td><td></td><td></td></tr><tr><td><p>Read Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>Maximum time to wait for a response from NetSuite. Interpreted with <strong>Read Timeout Unit</strong>. Overrides the config default when set.</p></td><td></td><td></td></tr><tr><td><p>Read Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit for the <strong>Read Timeout</strong> field.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Error Mappings</p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><p>Set of error mappings.</p></td><td></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>Retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Binary</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#NetSuiteRestAttributes">NetSuite REST Attributes</a></p></div></div></td></tr></tbody></table>

#### For Configurations

- [Config](#Config)

#### Throws

- MS-NETSUITE-REST:BAD\_REQUEST

- MS-NETSUITE-REST:CONFLICT

- MS-NETSUITE-REST:CONNECTIVITY

- MS-NETSUITE-REST:FORBIDDEN

- MS-NETSUITE-REST:INTERNAL\_SERVER\_ERROR

- MS-NETSUITE-REST:NETSUITE\_ERROR

- MS-NETSUITE-REST:NOT\_FOUND

- MS-NETSUITE-REST:RETRY\_EXHAUSTED

- MS-NETSUITE-REST:SERVICE\_UNAVAILABLE

- MS-NETSUITE-REST:TOO\_MANY\_REQUESTS

- MS-NETSUITE-REST:UNAUTHORIZED

- MS-NETSUITE-REST:VALIDATION

### Delete List

`<ms-netsuite-rest:delete-list>`

Submits an asynchronous batch delete request for up to 100 records by ID. Accepts a comma-separated
list of internal IDs or external IDs. For external IDs, use the `eid:` prefix (for example,
`eid:CUST-EXT-001`). This operation sends an HTTP `DELETE` to `/record/v1/{recordType}?ids=…​` with
the `Prefer: respond-async` header.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Record Type</p></td><td><div><div><p>String</p></div></div></td><td><p>The NetSuite record type for every ID in the batch (single record type per batch).</p></td><td></td><td><p>x</p></td></tr><tr><td><p>IDs</p></td><td><div><div><p>String</p></div></div></td><td><p>Comma-separated internal IDs or external IDs with the <code>eid:</code> prefix (for example, 123,eid:ext1,456). External IDs that contain spaces must be quoted (for example, eid:'ext ID with spaces'). Maximum 100 IDs.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Idempotency Key</p></td><td><div><div><p>String</p></div></div></td><td><p>Optional UUID (RFC 4122) for idempotent submission. Sent as the <code>X-NetSuite-Idempotency-Key</code> header. A duplicate UUID returns HTTP 409.</p></td><td></td><td></td></tr><tr><td><p>Output Mime Type</p></td><td><div><div><p>String</p></div></div></td><td><p>The MIME type of the payload that this operation outputs.</p></td><td></td><td></td></tr><tr><td><p>Output Encoding</p></td><td><div><div><p>String</p></div></div></td><td><p>The encoding of the payload that this operation outputs.</p></td><td></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>Name of the configuration to use to execute this component.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configures how Mule processes streams. Repeatable streams are the default behavior.</p></td><td></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td><p>HTTP headers sent with this operation. If a header name matches a connection default header, this value is used.</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td><p>Query parameters sent with this operation. If a parameter name matches a connection default query parameter, this value is used.</p></td><td></td><td></td></tr><tr><td><p>Read Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>Maximum time to wait for a response from NetSuite. Interpreted with <strong>Read Timeout Unit</strong>. Overrides the config default when set.</p></td><td></td><td></td></tr><tr><td><p>Read Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit for the <strong>Read Timeout</strong> field.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Error Mappings</p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><p>Set of error mappings.</p></td><td></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>Retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Binary</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#NetSuiteRestAttributes">NetSuite REST Attributes</a></p></div></div></td></tr></tbody></table>

#### For Configurations

- [Config](#Config)

#### Throws

- MS-NETSUITE-REST:BAD\_REQUEST

- MS-NETSUITE-REST:CONFLICT

- MS-NETSUITE-REST:CONNECTIVITY

- MS-NETSUITE-REST:FORBIDDEN

- MS-NETSUITE-REST:INTERNAL\_SERVER\_ERROR

- MS-NETSUITE-REST:NETSUITE\_ERROR

- MS-NETSUITE-REST:NOT\_FOUND

- MS-NETSUITE-REST:RETRY\_EXHAUSTED

- MS-NETSUITE-REST:SERVICE\_UNAVAILABLE

- MS-NETSUITE-REST:TOO\_MANY\_REQUESTS

- MS-NETSUITE-REST:UNAUTHORIZED

- MS-NETSUITE-REST:VALIDATION

### Delete Record

`<ms-netsuite-rest:delete-record>`

Deletes a record by its internal ID. This operation sends an HTTP `DELETE` to
`/record/v1/{recordType}/{id}`.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Record Type</p></td><td><div><div><p>String</p></div></div></td><td><p>The NetSuite record type (for example, customer, salesOrder, invoice).</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Internal ID</p></td><td><div><div><p>String</p></div></div></td><td><p>The internal ID of the record to delete.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Output Mime Type</p></td><td><div><div><p>String</p></div></div></td><td><p>The MIME type of the payload that this operation outputs.</p></td><td></td><td></td></tr><tr><td><p>Output Encoding</p></td><td><div><div><p>String</p></div></div></td><td><p>The encoding of the payload that this operation outputs.</p></td><td></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>Name of the configuration to use to execute this component.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configures how Mule processes streams. Repeatable streams are the default behavior.</p></td><td></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td><p>HTTP headers sent with this operation. If a header name matches a connection default header, this value is used.</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td><p>Query parameters sent with this operation. If a parameter name matches a connection default query parameter, this value is used.</p></td><td></td><td></td></tr><tr><td><p>Read Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>Maximum time to wait for a response from NetSuite. Interpreted with <strong>Read Timeout Unit</strong>. Overrides the config default when set.</p></td><td></td><td></td></tr><tr><td><p>Read Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit for the <strong>Read Timeout</strong> field.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Error Mappings</p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><p>Set of error mappings.</p></td><td></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>Retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Binary</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#NetSuiteRestAttributes">NetSuite REST Attributes</a></p></div></div></td></tr></tbody></table>

#### For Configurations

- [Config](#Config)

#### Throws

- MS-NETSUITE-REST:BAD\_REQUEST

- MS-NETSUITE-REST:CONFLICT

- MS-NETSUITE-REST:CONNECTIVITY

- MS-NETSUITE-REST:FORBIDDEN

- MS-NETSUITE-REST:INTERNAL\_SERVER\_ERROR

- MS-NETSUITE-REST:NETSUITE\_ERROR

- MS-NETSUITE-REST:NOT\_FOUND

- MS-NETSUITE-REST:RETRY\_EXHAUSTED

- MS-NETSUITE-REST:SERVICE\_UNAVAILABLE

- MS-NETSUITE-REST:TOO\_MANY\_REQUESTS

- MS-NETSUITE-REST:UNAUTHORIZED

- MS-NETSUITE-REST:VALIDATION

### Detach Record

`<ms-netsuite-rest:detach-record>`

Detaches a record (for example, a contact, employee, file, or invoice) from another record. Both
record IDs support the external ID format `eid:EXTERNAL_ID`. Endpoint:
`POST /services/rest/record/v1/{recordType}/{recordId}/!detach/{detachRecordType}/{detachRecordId}`.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Record Type</p></td><td><div><div><p>String</p></div></div></td><td><p>Type of record to detach from (for example, customer, opportunity).</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Record ID</p></td><td><div><div><p>String</p></div></div></td><td><p>Internal ID or external ID (use 'eid:EXTERNAL_ID' format) of record to detach from.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Detach Record Type</p></td><td><div><div><p>String</p></div></div></td><td><p>Type of record being detached (for example, contact, employee, file, or invoice).</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Detach Record ID</p></td><td><div><div><p>String</p></div></div></td><td><p>Internal ID or external ID (use 'eid:EXTERNAL_ID' format) of record being detached.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Output Mime Type</p></td><td><div><div><p>String</p></div></div></td><td><p>The MIME type of the payload that this operation outputs.</p></td><td></td><td></td></tr><tr><td><p>Output Encoding</p></td><td><div><div><p>String</p></div></div></td><td><p>The encoding of the payload that this operation outputs.</p></td><td></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>Name of the configuration to use to execute this component.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configures how Mule processes streams. Repeatable streams are the default behavior.</p></td><td></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td><p>HTTP headers sent with this operation. If a header name matches a connection default header, this value is used.</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td><p>Query parameters sent with this operation. If a parameter name matches a connection default query parameter, this value is used.</p></td><td></td><td></td></tr><tr><td><p>Read Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>Maximum time to wait for a response from NetSuite. Interpreted with <strong>Read Timeout Unit</strong>. Overrides the config default when set.</p></td><td></td><td></td></tr><tr><td><p>Read Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit for the <strong>Read Timeout</strong> field.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Error Mappings</p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><p>Set of error mappings.</p></td><td></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>Retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Binary</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#NetSuiteRestAttributes">NetSuite REST Attributes</a></p></div></div></td></tr></tbody></table>

#### For Configurations

- [Config](#Config)

#### Throws

- MS-NETSUITE-REST:BAD\_REQUEST

- MS-NETSUITE-REST:CONFLICT

- MS-NETSUITE-REST:CONNECTIVITY

- MS-NETSUITE-REST:FORBIDDEN

- MS-NETSUITE-REST:INTERNAL\_SERVER\_ERROR

- MS-NETSUITE-REST:NETSUITE\_ERROR

- MS-NETSUITE-REST:NOT\_FOUND

- MS-NETSUITE-REST:RETRY\_EXHAUSTED

- MS-NETSUITE-REST:SERVICE\_UNAVAILABLE

- MS-NETSUITE-REST:TOO\_MANY\_REQUESTS

- MS-NETSUITE-REST:UNAUTHORIZED

- MS-NETSUITE-REST:VALIDATION

### Edit Form

`<ms-netsuite-rest:edit-form>`

Retrieves a recalculated edit form for an existing record with proposed changes applied. The record
is not modified. The response shows what the record would look like if the changes were saved. Use
this to preview server-side calculations such as tax, totals, and dependent fields before you commit
an update. Endpoint: `PATCH /services/rest/record/v1/{recordType}/{id}` with
`Accept: application/vnd.oracle.resource+json; type=edit-form`.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Record Type</p></td><td><div><div><p>String</p></div></div></td><td><p>The NetSuite record type (for example, customer, salesOrder, invoice).</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Internal ID</p></td><td><div><div><p>String</p></div></div></td><td><p>The internal ID of the record to preview changes on.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Record Body</p></td><td><div><div><p>Any</p></div></div></td><td><p>JSON body of the record changes used to preview the update without committing it to NetSuite.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Output Mime Type</p></td><td><div><div><p>String</p></div></div></td><td><p>The MIME type of the payload that this operation outputs.</p></td><td></td><td></td></tr><tr><td><p>Output Encoding</p></td><td><div><div><p>String</p></div></div></td><td><p>The encoding of the payload that this operation outputs.</p></td><td></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>Name of the configuration to use to execute this component.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configures how Mule processes streams. Repeatable streams are the default behavior.</p></td><td></td><td></td></tr><tr><td><p>Expand Sub-Resources</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>If true, inline sublists and sub-records via <code>?expandSubResources=true</code>.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Expand</p></td><td><div><div><p>String</p></div></div></td><td><p>Comma-separated list of specific sublists or subrecords to expand inline (for example, addressBook,currency).</p></td><td></td><td></td></tr><tr><td><p>Fields</p></td><td><div><div><p>String</p></div></div></td><td><p>Comma-separated list of field names to include. When set, only these fields are returned (for example, companyName,email).</p></td><td></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td><p>HTTP headers sent with this operation. If a header name matches a connection default header, this value is used.</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td><p>Query parameters sent with this operation. If a parameter name matches a connection default query parameter, this value is used.</p></td><td></td><td></td></tr><tr><td><p>Read Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>Maximum time to wait for a response from NetSuite. Interpreted with <strong>Read Timeout Unit</strong>. Overrides the config default when set.</p></td><td></td><td></td></tr><tr><td><p>Read Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit for the <strong>Read Timeout</strong> field.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Error Mappings</p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><p>Set of error mappings.</p></td><td></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>Retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Binary</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#NetSuiteRestAttributes">NetSuite REST Attributes</a></p></div></div></td></tr></tbody></table>

#### For Configurations

- [Config](#Config)

#### Throws

- MS-NETSUITE-REST:BAD\_REQUEST

- MS-NETSUITE-REST:CONFLICT

- MS-NETSUITE-REST:CONNECTIVITY

- MS-NETSUITE-REST:FORBIDDEN

- MS-NETSUITE-REST:INTERNAL\_SERVER\_ERROR

- MS-NETSUITE-REST:NETSUITE\_ERROR

- MS-NETSUITE-REST:NOT\_FOUND

- MS-NETSUITE-REST:RETRY\_EXHAUSTED

- MS-NETSUITE-REST:SERVICE\_UNAVAILABLE

- MS-NETSUITE-REST:TOO\_MANY\_REQUESTS

- MS-NETSUITE-REST:UNAUTHORIZED

- MS-NETSUITE-REST:VALIDATION

### Get All Records

`<ms-netsuite-rest:get-all-records>`

Retrieves a collection of records with automatic pagination and optional filtering. Returns ID
stubs. Use [Get Record](#GetRecord) to fetch full record bodies. Use a For Each scope to process
individual records. Pagination attributes such as `hasMore`, `offset`, and `links` are available on
each item’s message attributes. Endpoint: `GET /services/rest/record/v1/{recordType}`.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Record Type</p></td><td><div><div><p>String</p></div></div></td><td><p>The NetSuite record type (for example, customer, salesOrder, invoice).</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Filter Query</p></td><td><div><div><p>String</p></div></div></td><td><p>NetSuite filter expression (for example, 'email IS john@example.com'). Uses the same endpoint as Record Collection Query; use SuiteQL for complex queries.</p></td><td></td><td></td></tr><tr><td><p>Page Size</p></td><td><div><div><p>Number</p></div></div></td><td><p>Number of records per page (maps to REST API limit param; default: 100).</p></td><td><p>100</p></td><td></td></tr><tr><td><p>Max Total Results</p></td><td><div><div><p>Number</p></div></div></td><td><p>Maximum total records to return across all pages (-1 = unlimited; default: -1).</p></td><td><p>-1</p></td><td></td></tr><tr><td><p>Output Mime Type</p></td><td><div><div><p>String</p></div></div></td><td><p>The MIME type of the payload that this operation outputs.</p></td><td></td><td></td></tr><tr><td><p>Output Encoding</p></td><td><div><div><p>String</p></div></div></td><td><p>The encoding of the payload that this operation outputs.</p></td><td></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>Name of the configuration to use to execute this component.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryIterable">Repeatable In Memory Iterable</a></p></li><li><p><a href="#RepeatableFileStoreIterable">Repeatable File Store Iterable</a></p></li><li><p>non-repeatable-iterable</p></li></ul></div></div></td><td><p>Configures how Mule processes streams. Repeatable streams are the default behavior.</p></td><td></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td><p>HTTP headers sent with this operation. If a header name matches a connection default header, this value is used.</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td><p>Query parameters sent with this operation. If a parameter name matches a connection default query parameter, this value is used.</p></td><td></td><td></td></tr><tr><td><p>Read Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>Maximum time to wait for a response from NetSuite. Interpreted with <strong>Read Timeout Unit</strong>. Overrides the config default when set.</p></td><td></td><td></td></tr><tr><td><p>Read Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit for the <strong>Read Timeout</strong> field.</p></td><td></td><td></td></tr><tr><td><p>Encoding</p></td><td><div><div><p>String</p></div></div></td><td><p>Character set used to encode the record payloads this operation emits (for example, <code>UTF-8</code> or <code>Shift_JIS</code>). When set, this value overrides the configuration default.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Error Mappings</p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><p>Set of error mappings.</p></td><td></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>Retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Array of Message of Binary payload and <a href="#NetSuiteRestAttributes">NetSuite REST Attributes</a> attributes</p></td></tr></tbody></table>

#### For Configurations

- [Config](#Config)

#### Throws

- MS-NETSUITE-REST:BAD\_REQUEST

- MS-NETSUITE-REST:CONFLICT

- MS-NETSUITE-REST:CONNECTIVITY

- MS-NETSUITE-REST:FORBIDDEN

- MS-NETSUITE-REST:INTERNAL\_SERVER\_ERROR

- MS-NETSUITE-REST:NETSUITE\_ERROR

- MS-NETSUITE-REST:NOT\_FOUND

- MS-NETSUITE-REST:RETRY\_EXHAUSTED

- MS-NETSUITE-REST:SERVICE\_UNAVAILABLE

- MS-NETSUITE-REST:TOO\_MANY\_REQUESTS

- MS-NETSUITE-REST:UNAUTHORIZED

- MS-NETSUITE-REST:VALIDATION

### Get Async Job Status

`<ms-netsuite-rest:get-async-job-status>`

Retrieves the current status of an asynchronous job. Poll this operation until `completed` is
`true`. While the job is in progress, `progress` is `processing`. On success it becomes `succeeded`.
`endTime` is absent until the job finishes. When `completed` is `true`, use
[Get Async Job Task List](#GetAsyncJobTaskList) to retrieve task IDs, then
[Get Async Job Task Result](#GetAsyncJobTaskResult) for per-record results. This operation sends an
HTTP `GET` to `/async/v1/job/{jobId}`.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Job ID</p></td><td><div><div><p>String</p></div></div></td><td><p>The async job ID returned by a batch operation (for example, <strong>Add List</strong>, <strong>Update List</strong>, or <strong>Get List</strong>).</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Output Mime Type</p></td><td><div><div><p>String</p></div></div></td><td><p>The MIME type of the payload that this operation outputs.</p></td><td></td><td></td></tr><tr><td><p>Output Encoding</p></td><td><div><div><p>String</p></div></div></td><td><p>The encoding of the payload that this operation outputs.</p></td><td></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>Name of the configuration to use to execute this component.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configures how Mule processes streams. Repeatable streams are the default behavior.</p></td><td></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td><p>HTTP headers sent with this operation. If a header name matches a connection default header, this value is used.</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td><p>Query parameters sent with this operation. If a parameter name matches a connection default query parameter, this value is used.</p></td><td></td><td></td></tr><tr><td><p>Read Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>Maximum time to wait for a response from NetSuite. Interpreted with <strong>Read Timeout Unit</strong>. Overrides the config default when set.</p></td><td></td><td></td></tr><tr><td><p>Read Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit for the <strong>Read Timeout</strong> field.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Error Mappings</p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><p>Set of error mappings.</p></td><td></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>Retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Binary</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#NetSuiteRestAttributes">NetSuite REST Attributes</a></p></div></div></td></tr></tbody></table>

#### For Configurations

- [Config](#Config)

#### Throws

- MS-NETSUITE-REST:BAD\_REQUEST

- MS-NETSUITE-REST:CONFLICT

- MS-NETSUITE-REST:CONNECTIVITY

- MS-NETSUITE-REST:FORBIDDEN

- MS-NETSUITE-REST:INTERNAL\_SERVER\_ERROR

- MS-NETSUITE-REST:NETSUITE\_ERROR

- MS-NETSUITE-REST:NOT\_FOUND

- MS-NETSUITE-REST:RETRY\_EXHAUSTED

- MS-NETSUITE-REST:SERVICE\_UNAVAILABLE

- MS-NETSUITE-REST:TOO\_MANY\_REQUESTS

- MS-NETSUITE-REST:UNAUTHORIZED

- MS-NETSUITE-REST:VALIDATION

### Get Async Job Task List

`<ms-netsuite-rest:get-async-job-task-list>`

Retrieves the list of tasks for a completed asynchronous job. Call this after
[Get Async Job Status](#GetAsyncJobStatus) reports `completed: true`. The response contains a
`links` array. Extract task IDs from the last path segment of each `href` (for example,
`/async/v1/job/{jobId}/task/{taskId}`). This operation sends an HTTP `GET` to
`/async/v1/job/{jobId}/task/`.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Job ID</p></td><td><div><div><p>String</p></div></div></td><td><p>The async job ID whose tasks should be listed.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Output Mime Type</p></td><td><div><div><p>String</p></div></div></td><td><p>The MIME type of the payload that this operation outputs.</p></td><td></td><td></td></tr><tr><td><p>Output Encoding</p></td><td><div><div><p>String</p></div></div></td><td><p>The encoding of the payload that this operation outputs.</p></td><td></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>Name of the configuration to use to execute this component.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configures how Mule processes streams. Repeatable streams are the default behavior.</p></td><td></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td><p>HTTP headers sent with this operation. If a header name matches a connection default header, this value is used.</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td><p>Query parameters sent with this operation. If a parameter name matches a connection default query parameter, this value is used.</p></td><td></td><td></td></tr><tr><td><p>Read Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>Maximum time to wait for a response from NetSuite. Interpreted with <strong>Read Timeout Unit</strong>. Overrides the config default when set.</p></td><td></td><td></td></tr><tr><td><p>Read Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit for the <strong>Read Timeout</strong> field.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Error Mappings</p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><p>Set of error mappings.</p></td><td></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>Retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Binary</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#NetSuiteRestAttributes">NetSuite REST Attributes</a></p></div></div></td></tr></tbody></table>

#### For Configurations

- [Config](#Config)

#### Throws

- MS-NETSUITE-REST:BAD\_REQUEST

- MS-NETSUITE-REST:CONFLICT

- MS-NETSUITE-REST:CONNECTIVITY

- MS-NETSUITE-REST:FORBIDDEN

- MS-NETSUITE-REST:INTERNAL\_SERVER\_ERROR

- MS-NETSUITE-REST:NETSUITE\_ERROR

- MS-NETSUITE-REST:NOT\_FOUND

- MS-NETSUITE-REST:RETRY\_EXHAUSTED

- MS-NETSUITE-REST:SERVICE\_UNAVAILABLE

- MS-NETSUITE-REST:TOO\_MANY\_REQUESTS

- MS-NETSUITE-REST:UNAUTHORIZED

- MS-NETSUITE-REST:VALIDATION

### Get Async Job Task Result

`<ms-netsuite-rest:get-async-job-task-result>`

Retrieves the result of a single task within an asynchronous job. Call this for each task ID from
[Get Async Job Task List](#GetAsyncJobTaskList). Successful tasks return an empty body `{}`. Failed
tasks return a body that describes the failure. Check `attributes.statusCode` to distinguish success
(`2xx`) from failure (`4xx`/`5xx`). This operation sends an HTTP `GET` to
`/async/v1/job/{jobId}/task/{taskId}/result`.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Job ID</p></td><td><div><div><p>String</p></div></div></td><td><p>The async job ID.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Task ID</p></td><td><div><div><p>String</p></div></div></td><td><p>The task ID whose result should be retrieved. Extract this ID from the <a href="#GetAsyncJobTaskList">Get Async Job Task List</a> response.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Output Mime Type</p></td><td><div><div><p>String</p></div></div></td><td><p>The MIME type of the payload that this operation outputs.</p></td><td></td><td></td></tr><tr><td><p>Output Encoding</p></td><td><div><div><p>String</p></div></div></td><td><p>The encoding of the payload that this operation outputs.</p></td><td></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>Name of the configuration to use to execute this component.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configures how Mule processes streams. Repeatable streams are the default behavior.</p></td><td></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td><p>HTTP headers sent with this operation. If a header name matches a connection default header, this value is used.</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td><p>Query parameters sent with this operation. If a parameter name matches a connection default query parameter, this value is used.</p></td><td></td><td></td></tr><tr><td><p>Read Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>Maximum time to wait for a response from NetSuite. Interpreted with <strong>Read Timeout Unit</strong>. Overrides the config default when set.</p></td><td></td><td></td></tr><tr><td><p>Read Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit for the <strong>Read Timeout</strong> field.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Error Mappings</p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><p>Set of error mappings.</p></td><td></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>Retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Binary</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#NetSuiteRestAttributes">NetSuite REST Attributes</a></p></div></div></td></tr></tbody></table>

#### For Configurations

- [Config](#Config)

#### Throws

- MS-NETSUITE-REST:BAD\_REQUEST

- MS-NETSUITE-REST:CONFLICT

- MS-NETSUITE-REST:CONNECTIVITY

- MS-NETSUITE-REST:FORBIDDEN

- MS-NETSUITE-REST:INTERNAL\_SERVER\_ERROR

- MS-NETSUITE-REST:NETSUITE\_ERROR

- MS-NETSUITE-REST:NOT\_FOUND

- MS-NETSUITE-REST:RETRY\_EXHAUSTED

- MS-NETSUITE-REST:SERVICE\_UNAVAILABLE

- MS-NETSUITE-REST:TOO\_MANY\_REQUESTS

- MS-NETSUITE-REST:UNAUTHORIZED

- MS-NETSUITE-REST:VALIDATION

### Get Governance Limits

`<ms-netsuite-rest:get-governance-limits>`

Retrieves governance concurrency limits for the current account and integration. Returns
account-level limits (total and unallocated) and integration-level limits (allocated concurrency and
limit type). Requires admin-level permissions. The `integrationConcurrencyLimit` field is present
only when `integrationLimitType` is `integrationSpecific`. Endpoint:
`GET /services/rest/system/v1/governanceLimits`.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Output Mime Type</p></td><td><div><div><p>String</p></div></div></td><td><p>The MIME type of the payload that this operation outputs.</p></td><td></td><td></td></tr><tr><td><p>Output Encoding</p></td><td><div><div><p>String</p></div></div></td><td><p>The encoding of the payload that this operation outputs.</p></td><td></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>Name of the configuration to use to execute this component.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configures how Mule processes streams. Repeatable streams are the default behavior.</p></td><td></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td><p>HTTP headers sent with this operation. If a header name matches a connection default header, this value is used.</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td><p>Query parameters sent with this operation. If a parameter name matches a connection default query parameter, this value is used.</p></td><td></td><td></td></tr><tr><td><p>Read Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>Maximum time to wait for a response from NetSuite. Interpreted with <strong>Read Timeout Unit</strong>. Overrides the config default when set.</p></td><td></td><td></td></tr><tr><td><p>Read Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit for the <strong>Read Timeout</strong> field.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Error Mappings</p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><p>Set of error mappings.</p></td><td></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>Retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Binary</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#NetSuiteRestAttributes">NetSuite REST Attributes</a></p></div></div></td></tr></tbody></table>

#### For Configurations

- [Config](#Config)

#### Throws

- MS-NETSUITE-REST:BAD\_REQUEST

- MS-NETSUITE-REST:CONFLICT

- MS-NETSUITE-REST:CONNECTIVITY

- MS-NETSUITE-REST:FORBIDDEN

- MS-NETSUITE-REST:INTERNAL\_SERVER\_ERROR

- MS-NETSUITE-REST:NETSUITE\_ERROR

- MS-NETSUITE-REST:NOT\_FOUND

- MS-NETSUITE-REST:RETRY\_EXHAUSTED

- MS-NETSUITE-REST:SERVICE\_UNAVAILABLE

- MS-NETSUITE-REST:TOO\_MANY\_REQUESTS

- MS-NETSUITE-REST:UNAUTHORIZED

- MS-NETSUITE-REST:VALIDATION

### Get List

`<ms-netsuite-rest:get-list>`

Submits an asynchronous batch read request for up to 100 records by ID. Accepts a comma-separated
list of internal IDs or external IDs. For external IDs, use the `eid:` prefix. Quote external IDs
that contain spaces (for example, `eid:'ext ID with spaces'`). When Expand Records is `true`, full
record bodies are included. Otherwise only metadata is returned. This operation sends an HTTP `GET`
to `/record/v1/{recordType}?ids=…​&expandRecords=…​` with the `Prefer: respond-async` header.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Record Type</p></td><td><div><div><p>String</p></div></div></td><td><p>The NetSuite record type for every ID in the batch (single record type per batch).</p></td><td></td><td><p>x</p></td></tr><tr><td><p>IDs</p></td><td><div><div><p>String</p></div></div></td><td><p>Comma-separated internal IDs or external IDs with the <code>eid:</code> prefix (for example, 123,eid:ext1,456). External IDs that contain spaces must be quoted (for example, eid:'ext ID with spaces'). Maximum 100 IDs.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Idempotency Key</p></td><td><div><div><p>String</p></div></div></td><td><p>Optional UUID (RFC 4122) for idempotent submission. Sent as the <code>X-NetSuite-Idempotency-Key</code> header. A duplicate UUID returns HTTP 409.</p></td><td></td><td></td></tr><tr><td><p>Output Mime Type</p></td><td><div><div><p>String</p></div></div></td><td><p>The MIME type of the payload that this operation outputs.</p></td><td></td><td></td></tr><tr><td><p>Output Encoding</p></td><td><div><div><p>String</p></div></div></td><td><p>The encoding of the payload that this operation outputs.</p></td><td></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>Name of the configuration to use to execute this component.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configures how Mule processes streams. Repeatable streams are the default behavior.</p></td><td></td><td></td></tr><tr><td><p>Expand Sub-Resources</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>If true, inline sublists and sub-records via <code>?expandSubResources=true</code>.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Expand</p></td><td><div><div><p>String</p></div></div></td><td><p>Comma-separated list of specific sublists or subrecords to expand inline (for example, addressBook,currency).</p></td><td></td><td></td></tr><tr><td><p>Fields</p></td><td><div><div><p>String</p></div></div></td><td><p>Comma-separated list of field names to include. When set, only these fields are returned (for example, companyName,email).</p></td><td></td><td></td></tr><tr><td><p>Expand Records</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Whether to include full record bodies in each task result.</p></td><td><p>true</p></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td><p>HTTP headers sent with this operation. If a header name matches a connection default header, this value is used.</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td><p>Query parameters sent with this operation. If a parameter name matches a connection default query parameter, this value is used.</p></td><td></td><td></td></tr><tr><td><p>Read Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>Maximum time to wait for a response from NetSuite. Interpreted with <strong>Read Timeout Unit</strong>. Overrides the config default when set.</p></td><td></td><td></td></tr><tr><td><p>Read Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit for the <strong>Read Timeout</strong> field.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Error Mappings</p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><p>Set of error mappings.</p></td><td></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>Retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Binary</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#NetSuiteRestAttributes">NetSuite REST Attributes</a></p></div></div></td></tr></tbody></table>

#### For Configurations

- [Config](#Config)

#### Throws

- MS-NETSUITE-REST:BAD\_REQUEST

- MS-NETSUITE-REST:CONFLICT

- MS-NETSUITE-REST:CONNECTIVITY

- MS-NETSUITE-REST:FORBIDDEN

- MS-NETSUITE-REST:INTERNAL\_SERVER\_ERROR

- MS-NETSUITE-REST:NETSUITE\_ERROR

- MS-NETSUITE-REST:NOT\_FOUND

- MS-NETSUITE-REST:RETRY\_EXHAUSTED

- MS-NETSUITE-REST:SERVICE\_UNAVAILABLE

- MS-NETSUITE-REST:TOO\_MANY\_REQUESTS

- MS-NETSUITE-REST:UNAUTHORIZED

- MS-NETSUITE-REST:VALIDATION

### Get Record

`<ms-netsuite-rest:get-record>`

Retrieves a record by internal ID or external ID. Provide exactly one of Internal ID or External ID.
When Expand Sub-Resources is `true`, sublists and sub-records (for example, addressBook and
contacts) are inlined in the response instead of returned as links. This operation sends an HTTP
`GET` to `/record/v1/{recordType}/{id}` or `/record/v1/{recordType}/eid:{externalId}`.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Record Type</p></td><td><div><div><p>String</p></div></div></td><td><p>The NetSuite record type (for example, customer, salesOrder, invoice).</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Expand Sub-Resources</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>If true, inline sublists and sub-records (addressBook, contacts, etc.) via <code>?expandSubResources=true</code>. If false (default), they are returned as links.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Output Mime Type</p></td><td><div><div><p>String</p></div></div></td><td><p>The MIME type of the payload that this operation outputs.</p></td><td></td><td></td></tr><tr><td><p>Output Encoding</p></td><td><div><div><p>String</p></div></div></td><td><p>The encoding of the payload that this operation outputs.</p></td><td></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>Name of the configuration to use to execute this component.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configures how Mule processes streams. Repeatable streams are the default behavior.</p></td><td></td><td></td></tr><tr><td><p>Internal ID</p></td><td><div><div><p>String</p></div></div></td><td><p>The internal ID of the record to retrieve.</p></td><td></td><td></td></tr><tr><td><p>External ID</p></td><td><div><div><p>String</p></div></div></td><td><p>The external ID of the record to retrieve (alternative to Internal ID).</p></td><td></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td><p>HTTP headers sent with this operation. If a header name matches a connection default header, this value is used.</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td><p>Query parameters sent with this operation. If a parameter name matches a connection default query parameter, this value is used.</p></td><td></td><td></td></tr><tr><td><p>Read Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>Maximum time to wait for a response from NetSuite. Interpreted with <strong>Read Timeout Unit</strong>. Overrides the config default when set.</p></td><td></td><td></td></tr><tr><td><p>Read Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit for the <strong>Read Timeout</strong> field.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Error Mappings</p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><p>Set of error mappings.</p></td><td></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>Retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Binary</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#NetSuiteRestAttributes">NetSuite REST Attributes</a></p></div></div></td></tr></tbody></table>

#### For Configurations

- [Config](#Config)

#### Throws

- MS-NETSUITE-REST:BAD\_REQUEST

- MS-NETSUITE-REST:CONFLICT

- MS-NETSUITE-REST:CONNECTIVITY

- MS-NETSUITE-REST:FORBIDDEN

- MS-NETSUITE-REST:INTERNAL\_SERVER\_ERROR

- MS-NETSUITE-REST:NETSUITE\_ERROR

- MS-NETSUITE-REST:NOT\_FOUND

- MS-NETSUITE-REST:RETRY\_EXHAUSTED

- MS-NETSUITE-REST:SERVICE\_UNAVAILABLE

- MS-NETSUITE-REST:TOO\_MANY\_REQUESTS

- MS-NETSUITE-REST:UNAUTHORIZED

- MS-NETSUITE-REST:VALIDATION

### Get Record Metadata

`<ms-netsuite-rest:get-record-metadata>`

Retrieves the OpenAPI metadata schema for a record type, including field definitions, data types,
required fields, and valid select values. You can use this metadata for validation or documentation.
This operation sends an HTTP `GET` to `/record/v1/metadata-catalog/{recordType}` with
`Accept: application/swagger+json`.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Record Type</p></td><td><div><div><p>String</p></div></div></td><td><p>The NetSuite record type (for example, customer, salesOrder).</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Output Mime Type</p></td><td><div><div><p>String</p></div></div></td><td><p>The MIME type of the payload that this operation outputs.</p></td><td></td><td></td></tr><tr><td><p>Output Encoding</p></td><td><div><div><p>String</p></div></div></td><td><p>The encoding of the payload that this operation outputs.</p></td><td></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>Name of the configuration to use to execute this component.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configures how Mule processes streams. Repeatable streams are the default behavior.</p></td><td></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td><p>HTTP headers sent with this operation. If a header name matches a connection default header, this value is used.</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td><p>Query parameters sent with this operation. If a parameter name matches a connection default query parameter, this value is used.</p></td><td></td><td></td></tr><tr><td><p>Read Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>Maximum time to wait for a response from NetSuite. Interpreted with <strong>Read Timeout Unit</strong>. Overrides the config default when set.</p></td><td></td><td></td></tr><tr><td><p>Read Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit for the <strong>Read Timeout</strong> field.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Error Mappings</p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><p>Set of error mappings.</p></td><td></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>Retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Binary</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#NetSuiteRestAttributes">NetSuite REST Attributes</a></p></div></div></td></tr></tbody></table>

#### For Configurations

- [Config](#Config)

#### Throws

- MS-NETSUITE-REST:BAD\_REQUEST

- MS-NETSUITE-REST:CONFLICT

- MS-NETSUITE-REST:CONNECTIVITY

- MS-NETSUITE-REST:FORBIDDEN

- MS-NETSUITE-REST:INTERNAL\_SERVER\_ERROR

- MS-NETSUITE-REST:NETSUITE\_ERROR

- MS-NETSUITE-REST:NOT\_FOUND

- MS-NETSUITE-REST:RETRY\_EXHAUSTED

- MS-NETSUITE-REST:SERVICE\_UNAVAILABLE

- MS-NETSUITE-REST:TOO\_MANY\_REQUESTS

- MS-NETSUITE-REST:UNAUTHORIZED

- MS-NETSUITE-REST:VALIDATION

### Get Record Types Catalog

`<ms-netsuite-rest:get-record-types-catalog>`

Retrieves the list of available record types from the metadata catalog, including standard and
custom types with their internal names and labels. When **Select** has a single value (for example,
`customer`), the API returns a single record-type object instead of an `items` collection. For
reliable results, use a single **Select** value. This operation sends an HTTP `GET` to
`/record/v1/metadata-catalog/`, optionally with `?select=type`.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Select</p></td><td><div><div><p>String</p></div></div></td><td><p>Optional comma-separated record type names to retrieve from the catalog (for example, <code>customer</code> or <code>assemblybuild,customer,journalEntry</code>). When omitted, all record types are returned as an items array.</p></td><td></td><td></td></tr><tr><td><p>As Swagger Spec</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>When <code>true</code>, sends <code>Accept: application/swagger+json</code> so NetSuite returns a combined OpenAPI 3.0 specification for all selected record types. Required for a multi-value Select to return the documented combined spec; without it, NetSuite returns a single HATEOAS link object regardless of how many types are listed. When <code>false</code> (default), the original JSON behavior is preserved.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Output Mime Type</p></td><td><div><div><p>String</p></div></div></td><td><p>The MIME type of the payload that this operation outputs.</p></td><td></td><td></td></tr><tr><td><p>Output Encoding</p></td><td><div><div><p>String</p></div></div></td><td><p>The encoding of the payload that this operation outputs.</p></td><td></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>Name of the configuration to use to execute this component.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configures how Mule processes streams. Repeatable streams are the default behavior.</p></td><td></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td><p>HTTP headers sent with this operation. If a header name matches a connection default header, this value is used.</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td><p>Query parameters sent with this operation. If a parameter name matches a connection default query parameter, this value is used.</p></td><td></td><td></td></tr><tr><td><p>Read Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>Maximum time to wait for a response from NetSuite. Interpreted with <strong>Read Timeout Unit</strong>. Overrides the config default when set.</p></td><td></td><td></td></tr><tr><td><p>Read Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit for the <strong>Read Timeout</strong> field.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Error Mappings</p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><p>Set of error mappings.</p></td><td></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>Retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Binary</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#NetSuiteRestAttributes">NetSuite REST Attributes</a></p></div></div></td></tr></tbody></table>

#### For Configurations

- [Config](#Config)

#### Throws

- MS-NETSUITE-REST:BAD\_REQUEST

- MS-NETSUITE-REST:CONFLICT

- MS-NETSUITE-REST:CONNECTIVITY

- MS-NETSUITE-REST:FORBIDDEN

- MS-NETSUITE-REST:INTERNAL\_SERVER\_ERROR

- MS-NETSUITE-REST:NETSUITE\_ERROR

- MS-NETSUITE-REST:NOT\_FOUND

- MS-NETSUITE-REST:RETRY\_EXHAUSTED

- MS-NETSUITE-REST:SERVICE\_UNAVAILABLE

- MS-NETSUITE-REST:TOO\_MANY\_REQUESTS

- MS-NETSUITE-REST:UNAUTHORIZED

- MS-NETSUITE-REST:VALIDATION

### Get Select Value

`<ms-netsuite-rest:get-select-value>`

Retrieves select-option metadata for one or more fields on a record type, with automatic pagination.
Each For Each iteration yields one select-option object (for example,
`{"id": 16, "refName": "Active"}`), with page attributes copied onto each item. Endpoint:
`POST /services/rest/record/v1/{recordType}`.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Record Type</p></td><td><div><div><p>String</p></div></div></td><td><p>The NetSuite record type (for example, customer, salesOrder, invoice).</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Fields</p></td><td><div><div><p>String</p></div></div></td><td><p>Comma-separated list of field names to retrieve select options for, passed as the <code>fields</code> URL query parameter, not as a body field. Supports dot notation for sublist fields (for example, line.dueToFromSubsidiary). Multiple fields are supported (for example, entitystatus,category).</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Page Size</p></td><td><div><div><p>Number</p></div></div></td><td><p>Number of select options per page (maps to REST API limit param; default: 100).</p></td><td><p>100</p></td><td></td></tr><tr><td><p>Max Total Results</p></td><td><div><div><p>Number</p></div></div></td><td><p>Maximum total select options to return across all pages (-1 = unlimited; default: -1).</p></td><td><p>-1</p></td><td></td></tr><tr><td><p>Record Body</p></td><td><div><div><p>Any</p></div></div></td><td><p>Optional JSON body that provides record context used to filter the returned select options (for example, based on parent record state).</p></td><td></td><td></td></tr><tr><td><p>Output Mime Type</p></td><td><div><div><p>String</p></div></div></td><td><p>The MIME type of the payload that this operation outputs.</p></td><td></td><td></td></tr><tr><td><p>Output Encoding</p></td><td><div><div><p>String</p></div></div></td><td><p>The encoding of the payload that this operation outputs.</p></td><td></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>Name of the configuration to use to execute this component.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryIterable">Repeatable In Memory Iterable</a></p></li><li><p><a href="#RepeatableFileStoreIterable">Repeatable File Store Iterable</a></p></li><li><p>non-repeatable-iterable</p></li></ul></div></div></td><td><p>Configures how Mule processes streams. Repeatable streams are the default behavior.</p></td><td></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td><p>HTTP headers sent with this operation. If a header name matches a connection default header, this value is used.</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td><p>Query parameters sent with this operation. If a parameter name matches a connection default query parameter, this value is used.</p></td><td></td><td></td></tr><tr><td><p>Read Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>Maximum time to wait for a response from NetSuite. Interpreted with <strong>Read Timeout Unit</strong>. Overrides the config default when set.</p></td><td></td><td></td></tr><tr><td><p>Read Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit for the <strong>Read Timeout</strong> field.</p></td><td></td><td></td></tr><tr><td><p>Encoding</p></td><td><div><div><p>String</p></div></div></td><td><p>Character set used to encode the record payloads this operation emits (for example, <code>UTF-8</code> or <code>Shift_JIS</code>). When set, this value overrides the configuration default.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Error Mappings</p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><p>Set of error mappings.</p></td><td></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>Retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Array of Message of Binary payload and <a href="#NetSuiteRestAttributes">NetSuite REST Attributes</a> attributes</p></td></tr></tbody></table>

#### For Configurations

- [Config](#Config)

#### Throws

- MS-NETSUITE-REST:BAD\_REQUEST

- MS-NETSUITE-REST:CONFLICT

- MS-NETSUITE-REST:CONNECTIVITY

- MS-NETSUITE-REST:FORBIDDEN

- MS-NETSUITE-REST:INTERNAL\_SERVER\_ERROR

- MS-NETSUITE-REST:NETSUITE\_ERROR

- MS-NETSUITE-REST:NOT\_FOUND

- MS-NETSUITE-REST:RETRY\_EXHAUSTED

- MS-NETSUITE-REST:SERVICE\_UNAVAILABLE

- MS-NETSUITE-REST:TOO\_MANY\_REQUESTS

- MS-NETSUITE-REST:UNAUTHORIZED

- MS-NETSUITE-REST:VALIDATION

### Get Server Time

`<ms-netsuite-rest:get-server-time>`

Retrieves the current NetSuite server time in UTC, regardless of the user’s time zone. Useful for
synchronization that must compare against server time rather than client time. Endpoint:
`GET /services/rest/system/v1/serverTime`.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Output Mime Type</p></td><td><div><div><p>String</p></div></div></td><td><p>The MIME type of the payload that this operation outputs.</p></td><td></td><td></td></tr><tr><td><p>Output Encoding</p></td><td><div><div><p>String</p></div></div></td><td><p>The encoding of the payload that this operation outputs.</p></td><td></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>Name of the configuration to use to execute this component.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configures how Mule processes streams. Repeatable streams are the default behavior.</p></td><td></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td><p>HTTP headers sent with this operation. If a header name matches a connection default header, this value is used.</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td><p>Query parameters sent with this operation. If a parameter name matches a connection default query parameter, this value is used.</p></td><td></td><td></td></tr><tr><td><p>Read Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>Maximum time to wait for a response from NetSuite. Interpreted with <strong>Read Timeout Unit</strong>. Overrides the config default when set.</p></td><td></td><td></td></tr><tr><td><p>Read Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit for the <strong>Read Timeout</strong> field.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Error Mappings</p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><p>Set of error mappings.</p></td><td></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>Retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Binary</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#NetSuiteRestAttributes">NetSuite REST Attributes</a></p></div></div></td></tr></tbody></table>

#### For Configurations

- [Config](#Config)

#### Throws

- MS-NETSUITE-REST:BAD\_REQUEST

- MS-NETSUITE-REST:CONFLICT

- MS-NETSUITE-REST:CONNECTIVITY

- MS-NETSUITE-REST:FORBIDDEN

- MS-NETSUITE-REST:INTERNAL\_SERVER\_ERROR

- MS-NETSUITE-REST:NETSUITE\_ERROR

- MS-NETSUITE-REST:NOT\_FOUND

- MS-NETSUITE-REST:RETRY\_EXHAUSTED

- MS-NETSUITE-REST:SERVICE\_UNAVAILABLE

- MS-NETSUITE-REST:TOO\_MANY\_REQUESTS

- MS-NETSUITE-REST:UNAUTHORIZED

- MS-NETSUITE-REST:VALIDATION

### Initialize Record (Transform)

`<ms-netsuite-rest:initialize-record>`

Transforms a source record into a target record type and pre-populates fields (for example,
salesOrder to invoice). Returns a prefilled form that isn’t submitted. Modify the form, then use
[Transform Record](#TransformRecord) to submit it. Endpoint:
`POST /services/rest/record/v1/{sourceType}/{id}/!transform/{targetType}` with
`Accept: application/vnd.oracle.resource+json; type=create-form`.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Source Record Type</p></td><td><div><div><p>String</p></div></div></td><td><p>The source record type (for example, salesOrder).</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Source Internal ID</p></td><td><div><div><p>String</p></div></div></td><td><p>The internal ID of the source record.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Target Record Type</p></td><td><div><div><p>String</p></div></div></td><td><p>Target record type to transform into (for example, invoice).</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Override Fields</p></td><td><div><div><p>Any</p></div></div></td><td><p>Optional JSON body with field overrides to apply on top of the prefilled defaults.</p></td><td></td><td></td></tr><tr><td><p>Output Mime Type</p></td><td><div><div><p>String</p></div></div></td><td><p>The MIME type of the payload that this operation outputs.</p></td><td></td><td></td></tr><tr><td><p>Output Encoding</p></td><td><div><div><p>String</p></div></div></td><td><p>The encoding of the payload that this operation outputs.</p></td><td></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>Name of the configuration to use to execute this component.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configures how Mule processes streams. Repeatable streams are the default behavior.</p></td><td></td><td></td></tr><tr><td><p>Expand Sub-Resources</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>If true, inline sublists and sub-records via <code>?expandSubResources=true</code>.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Expand</p></td><td><div><div><p>String</p></div></div></td><td><p>Comma-separated list of specific sublists or subrecords to expand inline (for example, addressBook,currency).</p></td><td></td><td></td></tr><tr><td><p>Fields</p></td><td><div><div><p>String</p></div></div></td><td><p>Comma-separated list of field names to include. When set, only these fields are returned (for example, companyName,email).</p></td><td></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td><p>HTTP headers sent with this operation. If a header name matches a connection default header, this value is used.</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td><p>Query parameters sent with this operation. If a parameter name matches a connection default query parameter, this value is used.</p></td><td></td><td></td></tr><tr><td><p>Read Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>Maximum time to wait for a response from NetSuite. Interpreted with <strong>Read Timeout Unit</strong>. Overrides the config default when set.</p></td><td></td><td></td></tr><tr><td><p>Read Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit for the <strong>Read Timeout</strong> field.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Error Mappings</p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><p>Set of error mappings.</p></td><td></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>Retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Binary</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#NetSuiteRestAttributes">NetSuite REST Attributes</a></p></div></div></td></tr></tbody></table>

#### For Configurations

- [Config](#Config)

#### Throws

- MS-NETSUITE-REST:BAD\_REQUEST

- MS-NETSUITE-REST:CONFLICT

- MS-NETSUITE-REST:CONNECTIVITY

- MS-NETSUITE-REST:FORBIDDEN

- MS-NETSUITE-REST:INTERNAL\_SERVER\_ERROR

- MS-NETSUITE-REST:NETSUITE\_ERROR

- MS-NETSUITE-REST:NOT\_FOUND

- MS-NETSUITE-REST:RETRY\_EXHAUSTED

- MS-NETSUITE-REST:SERVICE\_UNAVAILABLE

- MS-NETSUITE-REST:TOO\_MANY\_REQUESTS

- MS-NETSUITE-REST:UNAUTHORIZED

- MS-NETSUITE-REST:VALIDATION

### SuiteQL Query

`<ms-netsuite-rest:suiteql-query>`

Runs a SuiteQL query against NetSuite data with automatic pagination. SuiteQL is a SQL-like query
language that provides direct access to NetSuite records without needing structured search criteria.
This operation uses Mule’s PagingProvider framework. Use a For Each scope to process individual rows
(each page’s items array is exploded). Pagination attributes are available on each item’s message
attributes. This is a REST-only operation with no direct SOAP equivalent. The closest SOAP analog is
the search operation, but they use fundamentally different approaches: SOAP uses structured XML
criteria with metadata resolution, while SuiteQL uses raw SQL-like query strings. Endpoint:
`POST /services/rest/query/v1/suiteql`.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Query</p></td><td><div><div><p>String</p></div></div></td><td><p>SuiteQL query string (for example, SELECT id, companyname FROM customer WHERE companyname LIKE 'A%').</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Page Size</p></td><td><div><div><p>Number</p></div></div></td><td><p>Number of rows per page (maps to REST API limit param; default: 100).</p></td><td><p>100</p></td><td></td></tr><tr><td><p>Max Total Results</p></td><td><div><div><p>Number</p></div></div></td><td><p>Maximum total rows to return across all pages. The default of 100000 matches NetSuite’s hard cap per query. Set to <code>-1</code> for unlimited, but NetSuite returns an error if the result set exceeds 100,000 rows.</p></td><td><p>100000</p></td><td></td></tr><tr><td><p>Output Mime Type</p></td><td><div><div><p>String</p></div></div></td><td><p>The MIME type of the payload that this operation outputs.</p></td><td></td><td></td></tr><tr><td><p>Output Encoding</p></td><td><div><div><p>String</p></div></div></td><td><p>The encoding of the payload that this operation outputs.</p></td><td></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>Name of the configuration to use to execute this component.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryIterable">Repeatable In Memory Iterable</a></p></li><li><p><a href="#RepeatableFileStoreIterable">Repeatable File Store Iterable</a></p></li><li><p>non-repeatable-iterable</p></li></ul></div></div></td><td><p>Configures how Mule processes streams. Repeatable streams are the default behavior.</p></td><td></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td><p>HTTP headers sent with this operation. If a header name matches a connection default header, this value is used.</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td><p>Query parameters sent with this operation. If a parameter name matches a connection default query parameter, this value is used.</p></td><td></td><td></td></tr><tr><td><p>Read Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>Maximum time to wait for a response from NetSuite. Interpreted with <strong>Read Timeout Unit</strong>. Overrides the config default when set.</p></td><td></td><td></td></tr><tr><td><p>Read Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit for the <strong>Read Timeout</strong> field.</p></td><td></td><td></td></tr><tr><td><p>Encoding</p></td><td><div><div><p>String</p></div></div></td><td><p>Character set used to encode the record payloads this operation emits (for example, <code>UTF-8</code> or <code>Shift_JIS</code>). When set, this value overrides the configuration default.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Error Mappings</p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><p>Set of error mappings.</p></td><td></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>Retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Array of Message of Binary payload and <a href="#NetSuiteRestAttributes">NetSuite REST Attributes</a> attributes</p></td></tr></tbody></table>

#### For Configurations

- [Config](#Config)

#### Throws

- MS-NETSUITE-REST:BAD\_REQUEST

- MS-NETSUITE-REST:CONFLICT

- MS-NETSUITE-REST:CONNECTIVITY

- MS-NETSUITE-REST:FORBIDDEN

- MS-NETSUITE-REST:INTERNAL\_SERVER\_ERROR

- MS-NETSUITE-REST:NETSUITE\_ERROR

- MS-NETSUITE-REST:NOT\_FOUND

- MS-NETSUITE-REST:RETRY\_EXHAUSTED

- MS-NETSUITE-REST:SERVICE\_UNAVAILABLE

- MS-NETSUITE-REST:TOO\_MANY\_REQUESTS

- MS-NETSUITE-REST:UNAUTHORIZED

- MS-NETSUITE-REST:VALIDATION

### Transform Record

`<ms-netsuite-rest:transform-record>`

Creates a target record from a source record (for example, salesOrder to invoice). Unlike
[Initialize Record (Transform)](#InitializeRecord), this operation creates the record instead of
returning a preview. **Record Body** is optional. When you set it, those values are applied on top
of the fields derived from the source record.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Source Record Type</p></td><td><div><div><p>String</p></div></div></td><td><p>The source record type (for example, <code>salesOrder</code>).</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Source Internal ID</p></td><td><div><div><p>String</p></div></div></td><td><p>The internal ID of the source record.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Target Record Type</p></td><td><div><div><p>String</p></div></div></td><td><p>The record type to create (for example, <code>invoice</code>).</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Record Body</p></td><td><div><div><p>Any</p></div></div></td><td><p>Optional JSON edits for the target record. When omitted, the connector uses the values derived from the source record.</p></td><td></td><td></td></tr><tr><td><p>Output Mime Type</p></td><td><div><div><p>String</p></div></div></td><td><p>The MIME type of the payload that this operation outputs.</p></td><td></td><td></td></tr><tr><td><p>Output Encoding</p></td><td><div><div><p>String</p></div></div></td><td><p>The encoding of the payload that this operation outputs.</p></td><td></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>Name of the configuration to use to execute this component.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configures how Mule processes streams. Repeatable streams are the default behavior.</p></td><td></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td><p>HTTP headers sent with this operation. If a header name matches a connection default header, this value is used.</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td><p>Query parameters sent with this operation. If a parameter name matches a connection default query parameter, this value is used.</p></td><td></td><td></td></tr><tr><td><p>Read Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>Maximum time to wait for a response from NetSuite. Interpreted with <strong>Read Timeout Unit</strong>. Overrides the config default when set.</p></td><td></td><td></td></tr><tr><td><p>Read Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit for the <strong>Read Timeout</strong> field.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Error Mappings</p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><p>Set of error mappings.</p></td><td></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>Retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Binary</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#NetSuiteRestAttributes">NetSuite REST Attributes</a></p></div></div></td></tr></tbody></table>

#### For Configurations

- [Config](#Config)

#### Throws

- MS-NETSUITE-REST:BAD\_REQUEST

- MS-NETSUITE-REST:CONFLICT

- MS-NETSUITE-REST:CONNECTIVITY

- MS-NETSUITE-REST:FORBIDDEN

- MS-NETSUITE-REST:INTERNAL\_SERVER\_ERROR

- MS-NETSUITE-REST:NETSUITE\_ERROR

- MS-NETSUITE-REST:NOT\_FOUND

- MS-NETSUITE-REST:RETRY\_EXHAUSTED

- MS-NETSUITE-REST:SERVICE\_UNAVAILABLE

- MS-NETSUITE-REST:TOO\_MANY\_REQUESTS

- MS-NETSUITE-REST:UNAUTHORIZED

- MS-NETSUITE-REST:VALIDATION

### Update List

`<ms-netsuite-rest:update-list>`

Submits an asynchronous batch update request for up to 100 records. Each item must include `id` or
`externalId` to identify the record. Only fields included in each item are updated (merge-patch
semantics). This operation sends an HTTP `PATCH` to `/record/v1/{recordType}` with the
`Prefer: respond-async` header.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Record Type</p></td><td><div><div><p>String</p></div></div></td><td><p>The NetSuite record type for every item in the batch (single record type per batch).</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Body</p></td><td><div><div><p>Any</p></div></div></td><td><p>Request body in NetSuite format: {"items": [..]}. Each item must have ID or externalId. Max 100 items per request.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Idempotency Key</p></td><td><div><div><p>String</p></div></div></td><td><p>Optional UUID (RFC 4122) for idempotent submission. Sent as the <code>X-NetSuite-Idempotency-Key</code> header. A duplicate UUID returns HTTP 409.</p></td><td></td><td></td></tr><tr><td><p>Output Mime Type</p></td><td><div><div><p>String</p></div></div></td><td><p>The MIME type of the payload that this operation outputs.</p></td><td></td><td></td></tr><tr><td><p>Output Encoding</p></td><td><div><div><p>String</p></div></div></td><td><p>The encoding of the payload that this operation outputs.</p></td><td></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>Name of the configuration to use to execute this component.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configures how Mule processes streams. Repeatable streams are the default behavior.</p></td><td></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td><p>HTTP headers sent with this operation. If a header name matches a connection default header, this value is used.</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td><p>Query parameters sent with this operation. If a parameter name matches a connection default query parameter, this value is used.</p></td><td></td><td></td></tr><tr><td><p>Read Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>Maximum time to wait for a response from NetSuite. Interpreted with <strong>Read Timeout Unit</strong>. Overrides the config default when set.</p></td><td></td><td></td></tr><tr><td><p>Read Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit for the <strong>Read Timeout</strong> field.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Error Mappings</p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><p>Set of error mappings.</p></td><td></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>Retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Binary</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#NetSuiteRestAttributes">NetSuite REST Attributes</a></p></div></div></td></tr></tbody></table>

#### For Configurations

- [Config](#Config)

#### Throws

- MS-NETSUITE-REST:BAD\_REQUEST

- MS-NETSUITE-REST:CONFLICT

- MS-NETSUITE-REST:CONNECTIVITY

- MS-NETSUITE-REST:FORBIDDEN

- MS-NETSUITE-REST:INTERNAL\_SERVER\_ERROR

- MS-NETSUITE-REST:NETSUITE\_ERROR

- MS-NETSUITE-REST:NOT\_FOUND

- MS-NETSUITE-REST:RETRY\_EXHAUSTED

- MS-NETSUITE-REST:SERVICE\_UNAVAILABLE

- MS-NETSUITE-REST:TOO\_MANY\_REQUESTS

- MS-NETSUITE-REST:UNAUTHORIZED

- MS-NETSUITE-REST:VALIDATION

### Update Record

`<ms-netsuite-rest:update-record>`

Updates an existing record with a partial update (merge-patch semantics). Only fields in the request
body are updated. Omitted fields are left unchanged. This operation sends an HTTP `PATCH` to
`/record/v1/{recordType}/{id}`.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Record Type</p></td><td><div><div><p>String</p></div></div></td><td><p>The NetSuite record type (for example, customer, salesOrder, invoice).</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Internal ID</p></td><td><div><div><p>String</p></div></div></td><td><p>The internal ID of the record to update.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Record Body</p></td><td><div><div><p>Any</p></div></div></td><td><p>JSON body of the record fields to update. Set a field to <code>null</code> to clear it.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Output Mime Type</p></td><td><div><div><p>String</p></div></div></td><td><p>The MIME type of the payload that this operation outputs.</p></td><td></td><td></td></tr><tr><td><p>Output Encoding</p></td><td><div><div><p>String</p></div></div></td><td><p>The encoding of the payload that this operation outputs.</p></td><td></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>Name of the configuration to use to execute this component.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configures how Mule processes streams. Repeatable streams are the default behavior.</p></td><td></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td><p>HTTP headers sent with this operation. If a header name matches a connection default header, this value is used.</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td><p>Query parameters sent with this operation. If a parameter name matches a connection default query parameter, this value is used.</p></td><td></td><td></td></tr><tr><td><p>Read Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>Maximum time to wait for a response from NetSuite. Interpreted with <strong>Read Timeout Unit</strong>. Overrides the config default when set.</p></td><td></td><td></td></tr><tr><td><p>Read Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit for the <strong>Read Timeout</strong> field.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Error Mappings</p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><p>Set of error mappings.</p></td><td></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>Retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Binary</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#NetSuiteRestAttributes">NetSuite REST Attributes</a></p></div></div></td></tr></tbody></table>

#### For Configurations

- [Config](#Config)

#### Throws

- MS-NETSUITE-REST:BAD\_REQUEST

- MS-NETSUITE-REST:CONFLICT

- MS-NETSUITE-REST:CONNECTIVITY

- MS-NETSUITE-REST:FORBIDDEN

- MS-NETSUITE-REST:INTERNAL\_SERVER\_ERROR

- MS-NETSUITE-REST:NETSUITE\_ERROR

- MS-NETSUITE-REST:NOT\_FOUND

- MS-NETSUITE-REST:RETRY\_EXHAUSTED

- MS-NETSUITE-REST:SERVICE\_UNAVAILABLE

- MS-NETSUITE-REST:TOO\_MANY\_REQUESTS

- MS-NETSUITE-REST:UNAUTHORIZED

- MS-NETSUITE-REST:VALIDATION

### Upsert List

`<ms-netsuite-rest:upsert-list>`

Submits an asynchronous batch upsert request for up to 100 records. Each item must have `externalId`
or `id`. If both are provided, the internal ID takes precedence. If a matching record exists, it is
updated. Otherwise a new record is created. This operation sends an HTTP `PUT` to
`/record/v1/{recordType}` with the `Prefer: respond-async` header.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Record Type</p></td><td><div><div><p>String</p></div></div></td><td><p>The NetSuite record type for every item in the batch (single record type per batch).</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Body</p></td><td><div><div><p>Any</p></div></div></td><td><p>Request body in NetSuite format: {"items": [..]}. Each item must have <code>externalId</code> or <code>id</code>. If both are present, the internal ID takes precedence. Max 100 items per request.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Idempotency Key</p></td><td><div><div><p>String</p></div></div></td><td><p>Optional UUID (RFC 4122) for idempotent submission. Sent as the <code>X-NetSuite-Idempotency-Key</code> header. A duplicate UUID returns HTTP 409.</p></td><td></td><td></td></tr><tr><td><p>Output Mime Type</p></td><td><div><div><p>String</p></div></div></td><td><p>The MIME type of the payload that this operation outputs.</p></td><td></td><td></td></tr><tr><td><p>Output Encoding</p></td><td><div><div><p>String</p></div></div></td><td><p>The encoding of the payload that this operation outputs.</p></td><td></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>Name of the configuration to use to execute this component.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configures how Mule processes streams. Repeatable streams are the default behavior.</p></td><td></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td><p>HTTP headers sent with this operation. If a header name matches a connection default header, this value is used.</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td><p>Query parameters sent with this operation. If a parameter name matches a connection default query parameter, this value is used.</p></td><td></td><td></td></tr><tr><td><p>Read Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>Maximum time to wait for a response from NetSuite. Interpreted with <strong>Read Timeout Unit</strong>. Overrides the config default when set.</p></td><td></td><td></td></tr><tr><td><p>Read Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit for the <strong>Read Timeout</strong> field.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Error Mappings</p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><p>Set of error mappings.</p></td><td></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>Retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Binary</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#NetSuiteRestAttributes">NetSuite REST Attributes</a></p></div></div></td></tr></tbody></table>

#### For Configurations

- [Config](#Config)

#### Throws

- MS-NETSUITE-REST:BAD\_REQUEST

- MS-NETSUITE-REST:CONFLICT

- MS-NETSUITE-REST:CONNECTIVITY

- MS-NETSUITE-REST:FORBIDDEN

- MS-NETSUITE-REST:INTERNAL\_SERVER\_ERROR

- MS-NETSUITE-REST:NETSUITE\_ERROR

- MS-NETSUITE-REST:NOT\_FOUND

- MS-NETSUITE-REST:RETRY\_EXHAUSTED

- MS-NETSUITE-REST:SERVICE\_UNAVAILABLE

- MS-NETSUITE-REST:TOO\_MANY\_REQUESTS

- MS-NETSUITE-REST:UNAUTHORIZED

- MS-NETSUITE-REST:VALIDATION

### Upsert Record

`<ms-netsuite-rest:upsert-record>`

Creates or updates a record by using its external ID. If a record with that external ID exists, it
is updated. Otherwise a new record is created. This operation uses HTTP `PUT` semantics and requires
all mandatory fields in the body. This operation sends an HTTP `PUT` to
`/record/v1/{recordType}/eid:{externalId}`.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Record Type</p></td><td><div><div><p>String</p></div></div></td><td><p>The NetSuite record type (for example, customer, salesOrder, invoice).</p></td><td></td><td><p>x</p></td></tr><tr><td><p>External ID</p></td><td><div><div><p>String</p></div></div></td><td><p>The external ID of the record. Creates the record if it is not found and updates it if it exists. Because an external ID is required, upsert is supported only for record types that have an external ID field.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Record Body</p></td><td><div><div><p>Any</p></div></div></td><td><p>JSON body containing field values. Must include all mandatory fields for creation.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Output Mime Type</p></td><td><div><div><p>String</p></div></div></td><td><p>The MIME type of the payload that this operation outputs.</p></td><td></td><td></td></tr><tr><td><p>Output Encoding</p></td><td><div><div><p>String</p></div></div></td><td><p>The encoding of the payload that this operation outputs.</p></td><td></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>Name of the configuration to use to execute this component.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configures how Mule processes streams. Repeatable streams are the default behavior.</p></td><td></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td><p>HTTP headers sent with this operation. If a header name matches a connection default header, this value is used.</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td><p>Query parameters sent with this operation. If a parameter name matches a connection default query parameter, this value is used.</p></td><td></td><td></td></tr><tr><td><p>Read Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>Maximum time to wait for a response from NetSuite. Interpreted with <strong>Read Timeout Unit</strong>. Overrides the config default when set.</p></td><td></td><td></td></tr><tr><td><p>Read Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit for the <strong>Read Timeout</strong> field.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Error Mappings</p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><p>Set of error mappings.</p></td><td></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>Retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Binary</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#NetSuiteRestAttributes">NetSuite REST Attributes</a></p></div></div></td></tr></tbody></table>

#### For Configurations

- [Config](#Config)

#### Throws

- MS-NETSUITE-REST:BAD\_REQUEST

- MS-NETSUITE-REST:CONFLICT

- MS-NETSUITE-REST:CONNECTIVITY

- MS-NETSUITE-REST:FORBIDDEN

- MS-NETSUITE-REST:INTERNAL\_SERVER\_ERROR

- MS-NETSUITE-REST:NETSUITE\_ERROR

- MS-NETSUITE-REST:NOT\_FOUND

- MS-NETSUITE-REST:RETRY\_EXHAUSTED

- MS-NETSUITE-REST:SERVICE\_UNAVAILABLE

- MS-NETSUITE-REST:TOO\_MANY\_REQUESTS

- MS-NETSUITE-REST:UNAUTHORIZED

- MS-NETSUITE-REST:VALIDATION

## Sources

### On Deleted Object

`<ms-netsuite-rest:deleted-object-listener>`

Polls NetSuite for deleted-record metadata and emits an event for each deletion found. Queries the
`deletedrecord` SuiteQL table filtered on `deleteddate` and the case-sensitive uppercase `type`
column. Emitted rows are deletion metadata (for example, record ID, type, and deleted date), not the
deleted record’s full body. If the `deletedrecord` table is unavailable, the connector raises a
typed connector error instead of a raw SuiteQL parse error.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Record Type</p></td><td><div><div><p>String</p></div></div></td><td><p>NetSuite record type to poll (for example, customer). For <strong>On Deleted Object</strong>, this is matched case-insensitively against the deletedrecord 'type' column.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Start Date</p></td><td><div><div><p>String</p></div></div></td><td><p>Calendar-day lower bound for the first poll when no watermark has been stored yet (for example, 2025-01-15). Only the date portion is used. If omitted, the source defaults to today in the configured <strong>Start Timezone</strong> (or UTC if that is also omitted).</p></td><td></td><td></td></tr><tr><td><p>Start Timezone</p></td><td><div><div><p>String</p></div></div></td><td><p>IANA timezone used to compute today when neither a stored watermark nor a <strong>Start Date</strong> is present (for example, America/Los_Angeles).</p></td><td><p>UTC</p></td><td></td></tr><tr><td><p>Page Size</p></td><td><div><div><p>Number</p></div></div></td><td><p>Rows fetched per SuiteQL page (1-1000). The source paginates until a short/last page is reached.</p></td><td><p>100</p></td><td></td></tr><tr><td><p>Output Mime Type</p></td><td><div><div><p>String</p></div></div></td><td><p>The MIME type of the payload that this operation outputs.</p></td><td></td><td></td></tr><tr><td><p>Output Encoding</p></td><td><div><div><p>String</p></div></div></td><td><p>The encoding of the payload that this operation outputs.</p></td><td></td><td></td></tr><tr><td><p>Primary Node Only</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Determines whether to execute this source on only the primary node when running Mule instances in a cluster.</p></td><td><p>true</p></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>Name of the configuration to use to execute this component.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Scheduling Strategy</p></td><td><div><div><p>SchedulingStrategy</p></div></div></td><td><p>Configures the scheduler that triggers the polling.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configures how Mule processes streams. Repeatable streams are the default behavior.</p></td><td></td><td></td></tr><tr><td><p>Redelivery Policy</p></td><td><div><div><p><a href="#RedeliveryPolicy">Redelivery Policy</a></p></div></div></td><td><p>Defines a policy for processing the redelivery of the same message.</p></td><td></td><td></td></tr><tr><td><p>Read Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>Maximum time to wait for a response from NetSuite. Interpreted with <strong>Read Timeout Unit</strong>. Overrides the config default when set.</p></td><td></td><td></td></tr><tr><td><p>Read Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit for the <strong>Read Timeout</strong> field.</p></td><td></td><td></td></tr><tr><td><p>Encoding</p></td><td><div><div><p>String</p></div></div></td><td><p>Character set used to encode the record payloads this source emits (for example, <code>UTF-8</code> or <code>Shift_JIS</code>). When set, this value overrides the configuration default.</p></td><td></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>Retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#NetSuiteRestAttributes">NetSuite REST Attributes</a></p></div></div></td></tr></tbody></table>

#### For Configurations

- [Config](#Config)

### On Modified Object

`<ms-netsuite-rest:modified-object-listener>`

Polls NetSuite for records of a specified type that were created or updated since the last poll and
emits an event for each one found. Filters on `lastmodifieddate`, which is set on insert and on
update, so this source includes both new and later-modified records. Cluster and watermark behavior
matches [On New Object](#NewObjectListener).

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Record Type</p></td><td><div><div><p>String</p></div></div></td><td><p>NetSuite record type to poll (for example, customer).</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Start Date</p></td><td><div><div><p>String</p></div></div></td><td><p>Calendar-day lower bound for the first poll when no watermark has been stored yet (for example, 2025-01-15). Only the date portion is used. If omitted, the source defaults to today in the configured <strong>Start Timezone</strong> (or UTC if that is also omitted).</p></td><td></td><td></td></tr><tr><td><p>Start Timezone</p></td><td><div><div><p>String</p></div></div></td><td><p>IANA timezone used to compute today when neither a stored watermark nor a <strong>Start Date</strong> is present (for example, America/Los_Angeles).</p></td><td><p>UTC</p></td><td></td></tr><tr><td><p>Page Size</p></td><td><div><div><p>Number</p></div></div></td><td><p>Rows fetched per SuiteQL page (1-1000). The source paginates until a short/last page is reached.</p></td><td><p>100</p></td><td></td></tr><tr><td><p>Output Mime Type</p></td><td><div><div><p>String</p></div></div></td><td><p>The MIME type of the payload that this operation outputs.</p></td><td></td><td></td></tr><tr><td><p>Output Encoding</p></td><td><div><div><p>String</p></div></div></td><td><p>The encoding of the payload that this operation outputs.</p></td><td></td><td></td></tr><tr><td><p>Primary Node Only</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Determines whether to execute this source on only the primary node when running Mule instances in a cluster.</p></td><td><p>true</p></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>Name of the configuration to use to execute this component.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Scheduling Strategy</p></td><td><div><div><p>SchedulingStrategy</p></div></div></td><td><p>Configures the scheduler that triggers the polling.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configures how Mule processes streams. Repeatable streams are the default behavior.</p></td><td></td><td></td></tr><tr><td><p>Redelivery Policy</p></td><td><div><div><p><a href="#RedeliveryPolicy">Redelivery Policy</a></p></div></div></td><td><p>Defines a policy for processing the redelivery of the same message.</p></td><td></td><td></td></tr><tr><td><p>Read Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>Maximum time to wait for a response from NetSuite. Interpreted with <strong>Read Timeout Unit</strong>. Overrides the config default when set.</p></td><td></td><td></td></tr><tr><td><p>Read Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit for the <strong>Read Timeout</strong> field.</p></td><td></td><td></td></tr><tr><td><p>Encoding</p></td><td><div><div><p>String</p></div></div></td><td><p>Character set used to encode the record payloads this source emits (for example, <code>UTF-8</code> or <code>Shift_JIS</code>). When set, this value overrides the configuration default.</p></td><td></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>Retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#NetSuiteRestAttributes">NetSuite REST Attributes</a></p></div></div></td></tr></tbody></table>

#### For Configurations

- [Config](#Config)

### On New Object

`<ms-netsuite-rest:new-object-listener>`

Polls NetSuite for records of a specified type that were created since the last poll and emits an
event for each one found. Filters on `datecreated`. In a cluster, only the primary node polls by
default. The watermark ObjectStore is shared so a failover can resume from the persisted boundary
day with at-least-once delivery.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Record Type</p></td><td><div><div><p>String</p></div></div></td><td><p>NetSuite record type to poll (for example, customer).</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Start Date</p></td><td><div><div><p>String</p></div></div></td><td><p>Calendar-day lower bound for the first poll when no watermark has been stored yet (for example, 2025-01-15). Only the date portion is used. If omitted, the source defaults to today in the configured <strong>Start Timezone</strong> (or UTC if that is also omitted).</p></td><td></td><td></td></tr><tr><td><p>Start Timezone</p></td><td><div><div><p>String</p></div></div></td><td><p>IANA timezone used to compute today when neither a stored watermark nor a <strong>Start Date</strong> is present (for example, America/Los_Angeles).</p></td><td><p>UTC</p></td><td></td></tr><tr><td><p>Page Size</p></td><td><div><div><p>Number</p></div></div></td><td><p>Rows fetched per SuiteQL page (1-1000). The source paginates until a short/last page is reached.</p></td><td><p>100</p></td><td></td></tr><tr><td><p>Output Mime Type</p></td><td><div><div><p>String</p></div></div></td><td><p>The MIME type of the payload that this operation outputs.</p></td><td></td><td></td></tr><tr><td><p>Output Encoding</p></td><td><div><div><p>String</p></div></div></td><td><p>The encoding of the payload that this operation outputs.</p></td><td></td><td></td></tr><tr><td><p>Primary Node Only</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Determines whether to execute this source on only the primary node when running Mule instances in a cluster.</p></td><td><p>true</p></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>Name of the configuration to use to execute this component.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Scheduling Strategy</p></td><td><div><div><p>SchedulingStrategy</p></div></div></td><td><p>Configures the scheduler that triggers the polling.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configures how Mule processes streams. Repeatable streams are the default behavior.</p></td><td></td><td></td></tr><tr><td><p>Redelivery Policy</p></td><td><div><div><p><a href="#RedeliveryPolicy">Redelivery Policy</a></p></div></div></td><td><p>Defines a policy for processing the redelivery of the same message.</p></td><td></td><td></td></tr><tr><td><p>Read Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>Maximum time to wait for a response from NetSuite. Interpreted with <strong>Read Timeout Unit</strong>. Overrides the config default when set.</p></td><td></td><td></td></tr><tr><td><p>Read Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit for the <strong>Read Timeout</strong> field.</p></td><td></td><td></td></tr><tr><td><p>Encoding</p></td><td><div><div><p>String</p></div></div></td><td><p>Character set used to encode the record payloads this source emits (for example, <code>UTF-8</code> or <code>Shift_JIS</code>). When set, this value overrides the configuration default.</p></td><td></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>Retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#NetSuiteRestAttributes">NetSuite REST Attributes</a></p></div></div></td></tr></tbody></table>

#### For Configurations

- [Config](#Config)

## Types

### Reconnection

Configures a reconnection strategy for an operation.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Fails Deployment</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>When the application is deployed, a connectivity test is performed on all connectors. If set to true, deployment fails if the test doesn’t pass after exhausting the associated reconnection strategy.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>Reconnection strategy to use.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Reconnect

Configures a standard reconnection strategy, which specifies how often to reconnect and how many
reconnection attempts the connector source or operation can make.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Frequency</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>How often to attempt to reconnect, in milliseconds.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Blocking</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>If <code>false</code>, the reconnection strategy runs in a separate, non-blocking thread.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Count</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>How many reconnection attempts the Mule app can make.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Reconnect Forever

Configures a forever reconnection strategy by which the connector source or operation attempts to
reconnect at a specified frequency for as long as the Mule app runs.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Frequency</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>How often to attempt to reconnect, in milliseconds.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Blocking</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>If <code>false</code>, the reconnection strategy runs in a separate, non-blocking thread.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Default Header

HTTP header added to every outbound request from the connection.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Key</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the header.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Value of the header.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr></tbody></table>

### Default Query Param

Query parameter added to every outbound request from the connection.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Key</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the query parameter.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Value of the query parameter.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr></tbody></table>

### TLS

Configures TLS to provide secure communications for the Mule app.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Enabled Protocols</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Comma-separated list of protocols enabled for this context.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Enabled Cipher Suites</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Comma-separated list of cipher suites enabled for this context.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Trust Store</strong></p></td><td><div><div><p><a href="#TrustStore">Truststore</a></p></div></div></td><td><div><div><p>Configures the TLS truststore.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Key Store</strong></p></td><td><div><div><p><a href="#KeyStore">Keystore</a></p></div></div></td><td><div><div><p>Configures the TLS keystore.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Revocation Check</strong></p></td><td><div><div><ul><li><p><a href="#StandardRevocationCheck">Standard Revocation Check</a></p></li><li><p><a href="#CustomOcspResponder">Custom OCSP Responder</a></p></li><li><p><a href="#CrlFile">CRL File</a></p></li></ul></div></div></td><td><div><div><p>Configures a revocation checking mechanism.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Truststore

Configures the truststore for TLS.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Path</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Path to the truststore. Mule resolves the path relative to the current classpath and file system.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Password</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Password used to protect the truststore.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Type</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Type of store.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Algorithm</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Algorithm that the truststore uses.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Insecure</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>If <code>true</code>, Mule stops performing certificate validations. Setting this to <code>true</code> can make connections vulnerable to attacks.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Keystore

Configures the keystore for the TLS protocol. The keystore you generate contains a private key and a
public certificate.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Path</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Path to the keystore. Mule resolves the path relative to the current classpath and file system.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Type</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Type of store.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Alias</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Alias of the key to use when the keystore contains multiple private keys. By default, Mule uses the first key in the file.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Key Password</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Password used to protect the private key.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Password</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Password used to protect the keystore.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Algorithm</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Algorithm that the keystore uses.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Standard Revocation Check

Configures standard revocation checks for TLS certificates.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Only End Entities</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Which elements to verify in the certificate chain:</p></div><div><ul><li><p><code>true</code></p></li></ul></div><div><p>Verify only the last element in the certificate chain.</p></div><div><ul><li><p><code>false</code></p></li></ul></div><div><p>Verify all elements in the certificate chain.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Prefer Crls</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>How to check certificate validity:</p></div><div><ul><li><p><code>true</code></p></li></ul></div><div><p>Check the Certification Revocation List (CRL) for certificate validity.</p></div><div><ul><li><p><code>false</code></p></li></ul></div><div><p>Use the Online Certificate Status Protocol (OCSP) to check certificate validity.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>No Fallback</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Whether to use the secondary method to check certificate validity:</p></div><div><ul><li><p><code>true</code></p></li></ul></div><div><p>Use the method that wasn’t specified in the <strong>Prefer Crls</strong> field (the secondary method) to check certificate validity.</p></div><div><ul><li><p><code>false</code></p></li></ul></div><div><p>Do not use the secondary method to check certificate validity.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Soft Fail</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>What to do if the revocation server can’t be reached or is busy:</p></div><div><ul><li><p><code>true</code></p></li></ul></div><div><p>Avoid verification failure.</p></div><div><ul><li><p><code>false</code></p></li></ul></div><div><p>Allow the verification to fail.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Custom OCSP Responder

Configures a custom OCSP responder for certification revocation checks.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Url</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>URL of the OCSP responder.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Cert Alias</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Alias of the signing certificate for the OCSP response. If specified, the alias must be in the truststore.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### CRL File

Specifies the location of the certification revocation list (CRL) file.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Path</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Path to the CRL file.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Expiration Policy

Configures an expiration policy strategy.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Max Idle Time</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Configures the maximum amount of time that a dynamic configuration instance can remain idle before Mule considers it eligible for expiration.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Time Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><div><div><p>Time unit for the <strong>Max Idle Time</strong> field.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### NetSuite REST Attributes

Provides metadata about a NetSuite REST API response, such as pagination details, HATEOAS links, and
the ID of the record that the operation acted on.

For Create Record (`POST`), the `Location` header contains the new record’s URL (for example,
`/record/v1/customer/123`). The connector parses that value into **Record Id** when present.

For collection, SuiteQL, and select-value operations, the pagination fields from the JSON envelope
(`hasMore`, `offset`, `totalResults`, and the HATEOAS links map) are copied onto each exploded item
so DataWeave can read `attributes.hasMore` and `attributes.links['next']` without re-parsing the
payload. On singular-record, empty (`204`), non-paged, or non-JSON responses, **Has More** defaults
to `false`, numeric fields are null, and **Links** is an empty map.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Has More</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Whether more results are available beyond the current page.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Headers</strong></p></td><td><div><div><p>Object</p></div></div></td><td><div><div><p>Map of HTTP headers in the message.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Links</strong></p></td><td><div><div><p>Object</p></div></div></td><td><div><div><p>Map of HATEOAS links related to the record.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Offset</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Offset of the current page of results.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Record Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Internal ID of the record that the operation acted on.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Status Code</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>HTTP status code of the response.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Total Results</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Total number of results available across all pages.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Repeatable In Memory Stream

Configures the in-memory streaming strategy by which the request fails if the data exceeds the MAX
buffer size. Always run performance tests to find the optimal buffer size for your specific use
case.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Initial Buffer Size</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Initial amount of memory to allocate to the data stream. If the streamed data exceeds this value, the buffer expands by <strong>Buffer Size Increment</strong>, with an upper limit of <strong>Max Buffer Size</strong> value.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Buffer Size Increment</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>This is by how much the buffer size expands if it exceeds its initial size. Setting a value of zero or lower means that the buffer should not expand, meaning that a STREAM_MAXIMUM_SIZE_EXCEEDED error is raised when the buffer gets full.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Max Buffer Size</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Maximum size of the buffer. If the buffer size exceeds this value, Mule raises a <code>STREAM_MAXIMUM_SIZE_EXCEEDED</code> error. A value of less than or equal to <code>0</code> means no limit.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Buffer Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>BYTE</p></li><li><p>KB</p></li><li><p>MB</p></li><li><p>GB</p></li></ul></div></div></td><td><div><div><p>Unit for the <strong>Initial Buffer Size</strong>, <strong>Buffer Size Increment</strong>, and <strong>Max Buffer Size</strong> fields.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Repeatable File Store Stream

Configures the repeatable file-store streaming strategy by which Mule keeps a portion of the stream
content in memory. If the stream content is larger than the configured buffer size, Mule backs up
the buffer’s content to disk and then clears the memory.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>In Memory Size</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Maximum amount of memory that the stream can use for data. If the amount of memory exceeds this value, Mule buffers the content to disk. To optimize performance:</p></div><div><ul><li><p>Configure a larger buffer size to avoid the number of times Mule needs to write the buffer on disk. This increases performance, but it also limits the number of concurrent requests your application can process, because it requires additional memory.</p></li><li><p>Configure a smaller buffer size to decrease memory load at the expense of response time.</p></li></ul></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Buffer Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>BYTE</p></li><li><p>KB</p></li><li><p>MB</p></li><li><p>GB</p></li></ul></div></div></td><td><div><div><p>Unit for the <strong>In Memory Size</strong> field.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Redelivery Policy

Configures the redelivery policy for executing requests that generate errors. You can add a
redelivery policy to any source in a flow.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Max Redelivery Count</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Maximum number of times that a redelivered request can be processed unsuccessfully before returning a REDELIVERY_EXHAUSTED error.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Message Digest Algorithm</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Secure hashing algorithm to use if the <strong>Use Secure Hash</strong> field is <code>true</code>. If the payload of the message is a Java object, Mule ignores this value and returns the value that the payload’s <code>hashCode()</code> returned. If not set, the default is SHA-256.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Message Identifier</strong></p></td><td><div><div><p><a href="#RedeliveryPolicyMessageIdentifier">Redelivery Policy Message Identifier</a></p></div></div></td><td><div><div><p>One or more expressions that determine if a message was redelivered. This property can be set only if the <strong>Use Secure Hash</strong> field is <code>false</code>.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Object Store</strong></p></td><td><div><div><p>ObjectStore</p></div></div></td><td><div><div><p>Configures the object store that stores the redelivery counter for each message.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Redelivery Policy Message Identifier

Configures how to identify a redelivered message and how to find out when the message was
redelivered.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Use Secure Hash</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>If <code>true</code>, Mule uses a secure hash algorithm to identify a redelivered message.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Id Expression</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>One or more expressions that determine when a message was redelivered. You can set this property only if the <strong>Use Secure Hash</strong> field is <code>false</code>.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Error Mapping

Maps an error type thrown by the operation to a different Mule error type that your app can catch.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Source</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>ANY</p></li><li><p>REDELIVERY_EXHAUSTED</p></li><li><p>TRANSFORMATION</p></li><li><p>EXPRESSION</p></li><li><p>SECURITY</p></li><li><p>CLIENT_SECURITY</p></li><li><p>SERVER_SECURITY</p></li><li><p>ROUTING</p></li><li><p>CONNECTIVITY</p></li><li><p>RETRY_EXHAUSTED</p></li><li><p>TIMEOUT</p></li></ul></div></div></td><td><div><div><p>Source of the error.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The Mule error type to map to.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr></tbody></table>

### Repeatable In Memory Iterable

Configures the in-memory iterable strategy by which Mule keeps a configured number of instances in
memory to provide random access to the stream. Always run performance tests to find the optimal
buffer size for your specific use case.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Initial Buffer Size</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The amount of instances that is initially allowed to be kept in memory to consume the stream and provide random access to it. If the stream contains more data than can fit into this buffer, then the buffer expands according to the <strong>Buffer Size Increment</strong> attribute, with an upper limit of <strong>Max Buffer Size</strong>. Default value is 100 instances.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Buffer Size Increment</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>This is by how much the buffer size expands if it exceeds its initial size. Setting a value of zero or lower means that the buffer should not expand, meaning that a STREAM_MAXIMUM_SIZE_EXCEEDED error is raised when the buffer gets full. Default value is 100 instances.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Max Buffer Size</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Maximum size of the buffer. If the buffer size exceeds this value, Mule raises a <code>STREAM_MAXIMUM_SIZE_EXCEEDED</code> error. A value of less than or equal to <code>0</code> means no limit.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Repeatable File Store Iterable

Configures the repeatable file-store iterable strategy by which Mule keeps a configured number of
instances in memory. If the number of instances exceeds the configured limit, Mule buffers the
remaining instances to disk.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>In Memory Objects</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The maximum amount of instances to keep in memory. If more than that is required, content on the disk is buffered.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Buffer Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>BYTE</p></li><li><p>KB</p></li><li><p>MB</p></li><li><p>GB</p></li></ul></div></div></td><td><div><div><p>Unit for the <strong>In Memory Objects</strong> field.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Randomized Exponential Backoff

Configures a retry strategy that uses randomized exponential backoff (full jitter) for HTTP 429 (Too
Many Requests) and 503 (Service Unavailable) responses. Only Max Retries and Max Retry Delay Timeout
(with its unit) are user-configurable. Retry-After handling and related defaults are applied
automatically.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Max Retries</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Maximum number of retry attempts for HTTP 429 and 503 responses. Values above 200 are clamped to 200; negative values are treated as 0.</p></div></div></td><td><div><div><p>15</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Max Retry Delay Timeout</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Maximum delay between retries. Interpreted with <strong>Max Retry Delay Timeout Unit</strong>.</p></div></div></td><td><div><div><p>64</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Max Retry Delay Timeout Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><div><div><p>Time unit for the <strong>Max Retry Delay Timeout</strong> field.</p></div></div></td><td><div><div><p>SECONDS</p></div></div></td><td><div></div></td></tr></tbody></table>
