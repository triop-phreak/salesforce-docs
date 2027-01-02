---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: e922f3b3f8efee9d9b52ee9f008f6807d8f8d2bd3c1846d92d99211b0bb85826
title: Azure Data Lake Storage Connector Module Connector Reference
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/azure-data-lake-storage-connector/latest/azure-data-lake-connector-reference.md
canonical_url: https://docs.mulesoft.com/azure-data-lake-storage-connector/latest/azure-data-lake-connector-reference
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 81e8eee544570655a843b34145b5f574c1dc6b1d0db7ce87b63deff067f4a2c3
description: MuleSoft Documentation Site
products:
  - Azure Data Lake Storage Connector
release: "1.0"
latest: true
---
---
product: Azure Data Lake Storage Connector
version: 1.0
is-latest-version: true
---

# Azure Data Lake Storage Connector Module Connector Reference

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## Configurations

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Name</p></td><td><p>String</p></td><td><p>The name for this configuration. Connectors reference the configuration with this name.</p></td><td></td><td><p><strong>x</strong></p></td></tr><tr><td><p>Connection</p></td><td><div><div><ul><li><p><a href="#Config_Oauth20">OAuth 2.0 Connection Provider</a></p></li><li><p><a href="#Config_SharedAccessSignature">Shared Access Signature</a></p></li><li><p><a href="#Config_SharedKey">Shared Key Connection</a></p></li></ul></div></div></td><td><p>The connection types that can be provided to this configuration.</p></td><td></td><td><p><strong>x</strong></p></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for requests to the remote service.</p></td><td><p>1</p></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>A time unit that qualifies the Response Timeout</p></td><td><p>MINUTES</p></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><p>Defines whether to send the request using streaming. Setting the value to <code>AUTO</code> will automatically define the best strategy based on the request content.</p></td><td><p>AUTO</p></td><td></td></tr><tr><td><p>Name</p></td><td><div><div><p>String</p></div></div></td><td><p>The identifier of this element used in other components to reference it</p></td><td></td><td><p><strong>x</strong></p></td></tr><tr><td><p>Expiration Policy</p></td><td><div><div><p><a href="#ExpirationPolicy">Expiration Policy</a></p></div></div></td><td><p>Configures the minimum amount of time that a dynamic configuration instance can remain idle before Mule considers it eligible for expiration. This does not mean that the instance expires at the exact moment that it becomes eligible. Mule purges the instances as appropriate.</p></td><td></td><td></td></tr></tbody></table>

## Connection Types

### OAuth 2.0 Connection Provider

Use OAuth 2.0 to delegate user authentication to the service hosting the user account. For more
information, refer to
[Configuring OAuth 2.0 for Connectors](https://docs.mulesoft.com/connectors/introduction/intro-config-oauth2),
[Configuring OAuth 2.0 for Connectors on CloudHub](https://docs.mulesoft.com/connectors/introduction/intro-config-oauth2-cloudhub),
or [OAuth Support in the SDK](https://docs.mulesoft.com/mule-sdk/latest/oauth).

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Default Headers</p></td><td><div><div><p>Array of <a href="#DefaultHeader">Default Header</a></p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Query Parameters</p></td><td><div><div><p>Array of <a href="#DefaultQueryParam">Default Query Param</a></p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Connection Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for establishing connections to the remote service</p></td><td><p>30</p></td><td></td></tr><tr><td><p>Connection Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>A time unit that qualifies the Connection Timeout</p></td><td><p>SECONDS</p></td><td></td></tr><tr><td><p>Use Persistent Connections</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>If false, each connection is closed after the first request is completed.</p></td><td><p>true</p></td><td></td></tr><tr><td><p>Max Connections</p></td><td><div><div><p>Number</p></div></div></td><td><p>The maximum number of outbound connections that to keep open at the same time</p></td><td><p>-1</p></td><td></td></tr><tr><td><p>Connection Idle Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>A timeout for how long a connection can remain idle before it is closed</p></td><td><p>30</p></td><td></td></tr><tr><td><p>Connection Idle Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>A time unit that qualifies the connection Idle Timeout</p></td><td><p>SECONDS</p></td><td></td></tr><tr><td><p>Proxy Config</p></td><td><div><div><p><a href="#Proxy">Proxy</a></p></div></div></td><td><p>Reusable configuration element for outbound connections through a proxy</p></td><td></td><td></td></tr><tr><td><p>Stream Response</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Whether or not received responses should be streamed</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Response Buffer Size</p></td><td><div><div><p>Number</p></div></div></td><td><p>The space in bytes for the buffer where the HTTP response will be stored.</p></td><td><p>-1</p></td><td></td></tr><tr><td><p>Base URI</p></td><td><div><div><p>String</p></div></div></td><td><p>Parameter base URI, each instance/tenant gets its own</p></td><td></td><td><p><strong>x</strong></p></td></tr><tr><td><p>X-MS-Version</p></td><td><div><div><p>String</p></div></div></td><td><p>Specifies the version of the REST API protocol used for processing the request</p></td><td><p>2018-11-09</p></td><td></td></tr><tr><td><p>TLS Configuration</p></td><td><div><div><p><a href="#Tls">TLS</a></p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Reconnection</p></td><td><div><div><p><a href="#Reconnection">Reconnection</a></p></div></div></td><td><p>When the application is deployed, a connectivity test is performed on all connectors. If set to true, deployment will fail if the test doesn’t pass after exhausting the associated reconnection strategy</p></td><td></td><td></td></tr></tbody></table>

### Shared Access Signature

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Default Headers</p></td><td><div><div><p>Array of <a href="#DefaultHeader">Default Header</a></p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Query Parameters</p></td><td><div><div><p>Array of <a href="#DefaultQueryParam">Default Query Param</a></p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Connection Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for establishing connections to the remote service</p></td><td><p>30</p></td><td></td></tr><tr><td><p>Connection Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>A time unit that qualifies the Connection Timeout</p></td><td><p>SECONDS</p></td><td></td></tr><tr><td><p>Use Persistent Connections</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>If false, each connection will be closed after the first request is completed.</p></td><td><p>true</p></td><td></td></tr><tr><td><p>Max Connections</p></td><td><div><div><p>Number</p></div></div></td><td><p>The maximum number of outbound connections that will be kept open at the same time</p></td><td><p>-1</p></td><td></td></tr><tr><td><p>Connection Idle Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>A timeout for how long a connection can remain idle before it is closed</p></td><td><p>30</p></td><td></td></tr><tr><td><p>Connection Idle Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit that qualifies the connection Idle Timeout</p></td><td><p>SECONDS</p></td><td></td></tr><tr><td><p>Proxy Config</p></td><td><div><div><p><a href="#Proxy">Proxy</a></p></div></div></td><td><p>Reusable configuration element for outbound connections through a proxy</p></td><td></td><td></td></tr><tr><td><p>Stream Response</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Whether or not to stream received responses</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Response Buffer Size</p></td><td><div><div><p>Number</p></div></div></td><td><p>The space in bytes for the buffer where the HTTP response is stored.</p></td><td><p>-1</p></td><td></td></tr><tr><td><p>Storage account name</p></td><td><div><div><p>String</p></div></div></td><td><p>Storage account name</p></td><td></td><td><p><strong>x</strong></p></td></tr><tr><td><p>DNS Suffix</p></td><td><div><div><p>String</p></div></div></td><td><p>DNS suffix of the storage. The DNS suffix works only with <code>dfs.core.windows.net</code>.</p></td><td></td><td><p><strong>x</strong></p></td></tr><tr><td><p>Sas Token</p></td><td><div><div><p>String</p></div></div></td><td><p>SAS token for the Azure Data Lake Storage account.</p></td><td></td><td><p><strong>x</strong></p></td></tr><tr><td><p>TLS Configuration</p></td><td><div><div><p><a href="#Tls">TLS</a></p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Reconnection</p></td><td><div><div><p><a href="#Reconnection">Reconnection</a></p></div></div></td><td><p>When the application is deployed, a connectivity test is performed on all connectors. If set to true, deployment fails if the test doesn’t pass after exhausting the associated reconnection strategy.</p></td><td></td><td></td></tr></tbody></table>

### Shared Key Connection

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Default Headers</p></td><td><div><div><p>Array of <a href="#DefaultHeader">Default Header</a></p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Query Parameters</p></td><td><div><div><p>Array of <a href="#DefaultQueryParam">Default Query Param</a></p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Connection Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for establishing connections to the remote service</p></td><td><p>30</p></td><td></td></tr><tr><td><p>Connection Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>A time unit that qualifies the Connection Timeout</p></td><td><p>SECONDS</p></td><td></td></tr><tr><td><p>Use Persistent Connections</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>If false, each connection is closed after the first request is completed.</p></td><td><p>true</p></td><td></td></tr><tr><td><p>Max Connections</p></td><td><div><div><p>Number</p></div></div></td><td><p>The maximum number of outbound connections to keep open concurrently</p></td><td><p>-1</p></td><td></td></tr><tr><td><p>Connection Idle Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>A timeout for how long a connection can remain idle before it is closed</p></td><td><p>30</p></td><td></td></tr><tr><td><p>Connection Idle Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>A time unit that qualifies the connection Idle Timeout</p></td><td><p>SECONDS</p></td><td></td></tr><tr><td><p>Proxy Config</p></td><td><div><div><p><a href="#Proxy">Proxy</a></p></div></div></td><td><p>Reusable configuration element for outbound connections through a proxy</p></td><td></td><td></td></tr><tr><td><p>Stream Response</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Whether or not to stream received responses</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Response Buffer Size</p></td><td><div><div><p>Number</p></div></div></td><td><p>The space in bytes for the buffer where the HTTP response is stored.</p></td><td><p>-1</p></td><td></td></tr><tr><td><p>Storage account name</p></td><td><div><div><p>String</p></div></div></td><td><p>Storage account name</p></td><td></td><td><p><strong>x</strong></p></td></tr><tr><td><p>DNS Suffix</p></td><td><div><div><p>String</p></div></div></td><td><p>DNS suffix of the storage. The DNS suffix works only with <code>dfs.core.windows.net</code>.</p></td><td></td><td><p><strong>x</strong></p></td></tr><tr><td><p>X-MS-Version</p></td><td><div><div><p>String</p></div></div></td><td><p>Specifies the version of the REST protocol used for processing the request</p></td><td></td><td><p><strong>x</strong></p></td></tr><tr><td><p>Account Key</p></td><td><div><div><p>String</p></div></div></td><td><p>Password used to access the Azure Data Lake Storage account.</p></td><td></td><td><p><strong>x</strong></p></td></tr><tr><td><p>TLS Configuration</p></td><td><div><div><p><a href="#Tls">TLS</a></p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Reconnection</p></td><td><div><div><p><a href="#Reconnection">Reconnection</a></p></div></div></td><td><p>When the application is deployed, a connectivity test is performed on all connectors. If set to true, deployment fails if the test doesn’t pass after exhausting the associated reconnection strategy.</p></td><td></td><td></td></tr></tbody></table>

## List of Supported Operations

- [Create File System](#CreateFileSystem)

- [Create/Rename Path](#CreateOrRename)

- [Delete File System](#DeleteFileSystem)

- [Delete Path](#DeletePath)

- [Get Path Properties](#GetPathProperties)

- [Lease path](#LeasePath)

- [List File Systems](#ListFileSystems)

- [List Paths](#ListPaths)

- [Read Path](#ReadPath)

- [Update Path](#UpdatePath)

## Create File System

`<azure-data-lake-storage:create-file-system>`

Creates a file system on the storage account.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p><strong>x</strong></p></td></tr><tr><td><p>File System</p></td><td><div><div><p>String</p></div></div></td><td><p>Target file system.</p></td><td></td><td><p><strong>x</strong></p></td></tr><tr><td><p>Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>Optional. Timeout value expressed in seconds.</p></td><td></td><td></td></tr><tr><td><p>X-MS-Properties</p></td><td><div><div><p>String</p></div></div></td><td><p>User-defined properties to store with the file or directory, in the format of a comma-separated list of name and value pairs, for example, <code>n1=v1, n2=v2, …​</code>, where each value is a Base64-encoded string.</p></td><td></td><td></td></tr><tr><td><p>X-MS-Client Request ID</p></td><td><div><div><p>String</p></div></div></td><td><p>A UUID recorded in the analytics logs for troubleshooting and correlation.</p></td><td></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>Name of the configuration to use to execute this component.</p></td><td></td><td><p><strong>x</strong></p></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td></td><td><p>#[null]</p></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for requests to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>A time unit that qualifies the Response Timeout</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><p>Defines whether to send the request using streaming. Setting the value to <code>AUTO</code> will automatically define the best strategy based on the request content.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the variable in which to store the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression that evaluates the operation’s output. The expression outcome is stored in the <strong>Target Variable</strong>.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p><strong>Type</strong></p></td><td><div><div><p>String</p></div></div></td></tr><tr><td><p><strong>Attributes Type</strong></p></td><td><div><div><p><a href="#HttpResponseAttributes">HTTP Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Configurations](#configurations)

### Throws

- AZURE-DATA-LAKE-STORAGE:BAD\_REQUEST

- AZURE-DATA-LAKE-STORAGE:CLIENT\_ERROR

- AZURE-DATA-LAKE-STORAGE:CONNECTIVITY

- AZURE-DATA-LAKE-STORAGE:INTERNAL\_SERVER\_ERROR

- AZURE-DATA-LAKE-STORAGE:NOT\_ACCEPTABLE

- AZURE-DATA-LAKE-STORAGE:NOT\_FOUND

- AZURE-DATA-LAKE-STORAGE:RETRY\_EXHAUSTED

- AZURE-DATA-LAKE-STORAGE:SERVER\_ERROR

- AZURE-DATA-LAKE-STORAGE:SERVICE\_UNAVAILABLE

- AZURE-DATA-LAKE-STORAGE:TIMEOUT

- AZURE-DATA-LAKE-STORAGE:TOO\_MANY\_REQUESTS

- AZURE-DATA-LAKE-STORAGE:UNAUTHORIZED

- AZURE-DATA-LAKE-STORAGE:UNSUPPORTED\_MEDIA\_TYPE

## Create/Rename Path

`<azure-data-lake-storage:create-or-rename>`

Creates or renames a file or directory path on the provided file system.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p><strong>x</strong></p></td></tr><tr><td><p>File System</p></td><td><div><div><p>String</p></div></div></td><td><p>Target file system.</p></td><td></td><td><p><strong>x</strong></p></td></tr><tr><td><p>Path</p></td><td><div><div><p>String</p></div></div></td><td><p>Target path.</p></td><td></td><td><p><strong>x</strong></p></td></tr><tr><td><p>Resource</p></td><td><div><div><p>String</p></div></div></td><td><p>Only required for creation. The value must be <code>file</code> or <code>directory</code>.</p></td><td></td><td></td></tr><tr><td><p>Continuation</p></td><td><div><div><p>String</p></div></div></td><td><p>Optional. When renaming a directory, the number of paths that are renamed with each invocation is limited.</p></td><td></td><td></td></tr><tr><td><p>Mode</p></td><td><div><div><p>String</p></div></div></td><td><p>Optional. Valid only when namespace is enabled. This parameter determines the behavior of the rename operation. The value must be <code>legacy</code> or <code>posix</code>, and the default value is <code>posix</code>.</p></td><td></td><td></td></tr><tr><td><p>X-MS-Rename Source</p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An optional file or directory to rename. The value must have the following format:`/{filesystem}/{path}`.</p></div><div><p>If <code>x-ms-properties</code> is specified it overwrites the existing properties; otherwise, the existing properties are preserved. This value must be a URL percent-encoded string and the string can contain only ASCII characters in the ISO-8859-1 format.</p></div></div></td><td></td><td></td></tr><tr><td><p>Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>Optional. Timeout value expressed in seconds.</p></td><td></td><td></td></tr><tr><td><p>X-MS-Client Request ID</p></td><td><div><div><p>String</p></div></div></td><td><p>A UUID recorded in the analytics logs for troubleshooting and correlation.</p></td><td></td><td></td></tr><tr><td><p>Cache Control</p></td><td><div><div><p>String</p></div></div></td><td><p>The service stores this value and includes it in the "Cache-Control" response header for <code>Read Path</code> operations.</p></td><td></td><td></td></tr><tr><td><p>Content Encoding</p></td><td><div><div><p>String</p></div></div></td><td><p>Specifies which content encodings are applied to the file. This value is returned to the client when the <code>Read Path</code> operation is performed.</p></td><td></td><td></td></tr><tr><td><p>Content Language</p></td><td><div><div><p>String</p></div></div></td><td><p>Optional. Specifies the natural language used by the intended audience for the file.</p></td><td></td><td></td></tr><tr><td><p>Content Disposition</p></td><td><div><div><p>String</p></div></div></td><td><p>The service stores this value and includes it in the "Content-Disposition" response header for <code>Read Path</code> operations.</p></td><td></td><td></td></tr><tr><td><p>X-MS-Cache Control</p></td><td><div><div><p>String</p></div></div></td><td><p>The service stores this value and includes it in the "Cache-Control" response header for <code>Read Path</code> operations.</p></td><td></td><td></td></tr><tr><td><p>X-MS-Content Type</p></td><td><div><div><p>String</p></div></div></td><td><p>The service stores this value and includes it in the "Content-Type" response header for <code>Read Path</code> operations.</p></td><td></td><td></td></tr><tr><td><p>X-MS-Content Encoding</p></td><td><div><div><p>String</p></div></div></td><td><p>The service stores this value and includes it in the "Content-Encoding" response header for <code>Read Path</code> operations.</p></td><td></td><td></td></tr><tr><td><p>X-MS-Content Language</p></td><td><div><div><p>String</p></div></div></td><td><p>The service stores this value and includes it in the "Content-Language" response header for <code>Read Path</code> operations.</p></td><td></td><td></td></tr><tr><td><p>X-MS-Content Disposition</p></td><td><div><div><p>String</p></div></div></td><td><p>The service stores this value and includes it in the "Content-Disposition" response header for <code>Read Path</code> operations.</p></td><td></td><td></td></tr><tr><td><p>X-MS-Lease ID</p></td><td><div><div><p>String</p></div></div></td><td><p>A lease ID for the path specified in the URI. The path to overwrite must have an active lease and the lease ID must match.</p></td><td></td><td></td></tr><tr><td><p>X-MS-Source Lease ID</p></td><td><div><div><p>String</p></div></div></td><td><p>Optional for rename operations. A lease ID for the source path. The source path must have an active lease and the lease ID must match.</p></td><td></td><td></td></tr><tr><td><p>X-MS-Properties</p></td><td><div><div><p>String</p></div></div></td><td><p>User-defined properties to store with the file or directory, in the format of a comma-separated list of name and value pairs, for example, <code>n1=v1, n2=v2, …​</code>, where each value is a Base64-encoded string.</p></td><td></td><td></td></tr><tr><td><p>X-MS-Permissions</p></td><td><div><div><p>String</p></div></div></td><td><p>Optional and only valid if <strong>Hierarchical Namespace</strong> is enabled for the account. Sets POSIX access permissions for the file owner, the file owning group, and others.</p></td><td></td><td></td></tr><tr><td><p>X-MS-Umask</p></td><td><div><div><p>String</p></div></div></td><td><p>Optional and only valid if <strong>Hierarchical Namespace</strong> is enabled for the account. When creating a file or directory, if the parent folder does not have a default ACL, the umask restricts the permissions of the file or directory to be created.</p></td><td></td><td></td></tr><tr><td><p>If Match</p></td><td><div><div><p>String</p></div></div></td><td><p>An ETag value. Specify this header to perform the operation only if the resource’s ETag matches the value specified. The ETag must be specified in quotes.</p></td><td></td><td></td></tr><tr><td><p>If None Match</p></td><td><div><div><p>String</p></div></div></td><td><p>An ETag value or the special wildcard (<code>*</code>) value. Specify this header to perform the operation only if the resource’s ETag does not match the value specified. The ETag must be specified in quotes.</p></td><td></td><td></td></tr><tr><td><p>If Modified Since</p></td><td><div><div><p>String</p></div></div></td><td><p>A date and time value. Specify this header to perform the operation only if the resource has been modified since the specified date and time.</p></td><td></td><td></td></tr><tr><td><p>If Unmodified Since</p></td><td><div><div><p>String</p></div></div></td><td><p>A date and time value. Specify this header to perform the operation only if the resource has not been modified since the specified date and time.</p></td><td></td><td></td></tr><tr><td><p>X-MS-Source If Match</p></td><td><div><div><p>String</p></div></div></td><td><p>An ETag value. Specify this header to perform the rename operation only if the source’s ETag matches the value specified. The ETag must be specified in quotes.</p></td><td></td><td></td></tr><tr><td><p>X-MS-Source If None Match</p></td><td><div><div><p>String</p></div></div></td><td><p>An ETag value or the special wildcard (<code>*</code>) value. Specify this header to perform the rename operation only if the source’s ETag does not match the value specified. The ETag must be specified in quotes.</p></td><td></td><td></td></tr><tr><td><p>X-MS-Source If Modified Since</p></td><td><div><div><p>String</p></div></div></td><td><p>A date and time value. Specify this header to perform the rename operation only if the source has been modified since the specified date and time.</p></td><td></td><td></td></tr><tr><td><p>X-MS-Source If Unmodified Since</p></td><td><div><div><p>String</p></div></div></td><td><p>A date and time value. Specify this header to perform the rename operation only if the source has not been modified since the specified date and time.</p></td><td></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>Name of the configuration to use to execute this component.</p></td><td></td><td><p><strong>x</strong></p></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td></td><td><p>#[null]</p></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for requests to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>A time unit that qualifies the Response Timeout.</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><p>Defines whether to send the request using streaming. Setting the value to AUTO will automatically define the best strategy based on the request content.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the variable in which to store the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression that evaluates the operation’s output. The expression outcome is stored in the <strong>Target variable</strong>.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p><strong>Type</strong></p></td><td><div><div><p>String</p></div></div></td></tr><tr><td><p><strong>Attributes Type</strong></p></td><td><div><div><p><a href="#HttpResponseAttributes">HTTP Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Configurations](#configurations)

### Throws

- AZURE-DATA-LAKE-STORAGE:BAD\_REQUEST

- AZURE-DATA-LAKE-STORAGE:CLIENT\_ERROR

- AZURE-DATA-LAKE-STORAGE:CONNECTIVITY

- AZURE-DATA-LAKE-STORAGE:INTERNAL\_SERVER\_ERROR

- AZURE-DATA-LAKE-STORAGE:NOT\_ACCEPTABLE

- AZURE-DATA-LAKE-STORAGE:NOT\_FOUND

- AZURE-DATA-LAKE-STORAGE:RETRY\_EXHAUSTED

- AZURE-DATA-LAKE-STORAGE:SERVER\_ERROR

- AZURE-DATA-LAKE-STORAGE:SERVICE\_UNAVAILABLE

- AZURE-DATA-LAKE-STORAGE:TIMEOUT

- AZURE-DATA-LAKE-STORAGE:TOO\_MANY\_REQUESTS

- AZURE-DATA-LAKE-STORAGE:UNAUTHORIZED

- AZURE-DATA-LAKE-STORAGE:UNSUPPORTED\_MEDIA\_TYPE

## Delete File System

`<azure-data-lake-storage:delete-file-system>`

Deletes a file system on the Storage account.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p><strong>x</strong></p></td></tr><tr><td><p>File System</p></td><td><div><div><p>String</p></div></div></td><td><p>Target file system.</p></td><td></td><td><p><strong>x</strong></p></td></tr><tr><td><p>Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>Optional. Timeout value expressed in seconds.</p></td><td></td><td></td></tr><tr><td><p>If Modified Since</p></td><td><div><div><p>String</p></div></div></td><td><p>Optional. A date and time value. Specify this header to perform the operation only if the resource has been modified since the specified date and time.</p></td><td></td><td></td></tr><tr><td><p>If Unmodified Since</p></td><td><div><div><p>String</p></div></div></td><td><p>Optional. A date and time value. Specify this header to perform the operation only if the resource has not been modified since the specified date and time.</p></td><td></td><td></td></tr><tr><td><p>X-MS-Properties</p></td><td><div><div><p>String</p></div></div></td><td><p>User-defined properties to store with the file or directory, in the format of a comma-separated list of name and value pairs, for example, <code>n1=v1, n2=v2, …​</code>, where each value is a Base64-encoded string.</p></td><td></td><td></td></tr><tr><td><p>X-MS-Client Request ID</p></td><td><div><div><p>String</p></div></div></td><td><p>A UUID recorded in the analytics logs for troubleshooting and correlation.</p></td><td></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component.</p></td><td></td><td><p><strong>x</strong></p></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td></td><td><p>#[null]</p></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for requests to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>A time unit that qualifies the Response Timeout.</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><p>Defines whether to send the request using streaming. Setting the value to AUTO will automatically define the best strategy based on the request content.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the variable in which to store the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression that evaluates the operation’s output. The expression outcome is stored in the <strong>Target variable</strong>.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p><strong>Type</strong></p></td><td><div><div><p>String</p></div></div></td></tr><tr><td><p><strong>Attributes Type</strong></p></td><td><div><div><p><a href="#HttpResponseAttributes">HTTP Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Configurations](#configurations)

### Throws

- AZURE-DATA-LAKE-STORAGE:BAD\_REQUEST

- AZURE-DATA-LAKE-STORAGE:CLIENT\_ERROR

- AZURE-DATA-LAKE-STORAGE:CONNECTIVITY

- AZURE-DATA-LAKE-STORAGE:INTERNAL\_SERVER\_ERROR

- AZURE-DATA-LAKE-STORAGE:NOT\_ACCEPTABLE

- AZURE-DATA-LAKE-STORAGE:NOT\_FOUND

- AZURE-DATA-LAKE-STORAGE:RETRY\_EXHAUSTED

- AZURE-DATA-LAKE-STORAGE:SERVER\_ERROR

- AZURE-DATA-LAKE-STORAGE:SERVICE\_UNAVAILABLE

- AZURE-DATA-LAKE-STORAGE:TIMEOUT

- AZURE-DATA-LAKE-STORAGE:TOO\_MANY\_REQUESTS

- AZURE-DATA-LAKE-STORAGE:UNAUTHORIZED

- AZURE-DATA-LAKE-STORAGE:UNSUPPORTED\_MEDIA\_TYPE

## Delete Path

`<azure-data-lake-storage:delete-path>`

Deletes a path.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p><strong>x</strong></p></td></tr><tr><td><p>File System</p></td><td><div><div><p>String</p></div></div></td><td><p>Target file system.</p></td><td></td><td><p><strong>x</strong></p></td></tr><tr><td><p>Path</p></td><td><div><div><p>String</p></div></div></td><td><p>Target path.</p></td><td></td><td><p><strong>x</strong></p></td></tr><tr><td><p>Continuation</p></td><td><div><div><p>String</p></div></div></td><td><p>When deleting a directory, the number of paths that are deleted with each invocation is limited.</p></td><td></td><td></td></tr><tr><td><p>Recursive</p></td><td><div><div><p>String</p></div></div></td><td><p>Required for directory only. If <code>true</code>, all paths beneath the directory are deleted. If <code>false</code> and the directory is non-empty, an error occurs.</p></td><td></td><td></td></tr><tr><td><p>Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>Optional. Timeout value expressed in seconds.</p></td><td></td><td></td></tr><tr><td><p>X-MS-Client Request ID</p></td><td><div><div><p>String</p></div></div></td><td><p>A UUID recorded in the analytics logs for troubleshooting and correlation.</p></td><td></td><td></td></tr><tr><td><p>X-MS-Lease ID</p></td><td><div><div><p>String</p></div></div></td><td><p>A lease ID for the path specified in the URI. The path to overwrite must have an active lease and the lease ID must match.</p></td><td></td><td></td></tr><tr><td><p>If Match</p></td><td><div><div><p>String</p></div></div></td><td><p>An ETag value. Specify this header to perform the operation only if the resource’s ETag matches the value specified. The ETag must be specified in quotes.</p></td><td></td><td></td></tr><tr><td><p>If None Match</p></td><td><div><div><p>String</p></div></div></td><td><p>An ETag value or the special wildcard ("*") value. Specify this header to perform the operation only if the resource’s ETag does not match the value specified. The ETag must be specified in quotes.</p></td><td></td><td></td></tr><tr><td><p>If Modified Since</p></td><td><div><div><p>String</p></div></div></td><td><p>A date and time value. Specify this header to perform the operation only if the resource has been modified since the specified date and time.</p></td><td></td><td></td></tr><tr><td><p>If Unmodified Since</p></td><td><div><div><p>String</p></div></div></td><td><p>A date and time value. Specify this header to perform the operation only if the resource has not been modified since the specified date and time.</p></td><td></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p><strong>x</strong></p></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td></td><td><p>#[null]</p></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for requests to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>A time unit that qualifies the Response Timeout.</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><p>Defines whether to send the request using streaming. Setting the value to AUTO will automatically define the best strategy based on the request content.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the variable in which to store the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression that evaluates the operation’s output. The expression outcome is stored in the <strong>Target variable</strong>.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p><strong>Type</strong></p></td><td><div><div><p>String</p></div></div></td></tr><tr><td><p><strong>Attributes Type</strong></p></td><td><div><div><p><a href="#HttpResponseAttributes">HTTP Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Configurations](#configurations)

### Throws

- AZURE-DATA-LAKE-STORAGE:BAD\_REQUEST

- AZURE-DATA-LAKE-STORAGE:CLIENT\_ERROR

- AZURE-DATA-LAKE-STORAGE:CONNECTIVITY

- AZURE-DATA-LAKE-STORAGE:INTERNAL\_SERVER\_ERROR

- AZURE-DATA-LAKE-STORAGE:NOT\_ACCEPTABLE

- AZURE-DATA-LAKE-STORAGE:NOT\_FOUND

- AZURE-DATA-LAKE-STORAGE:RETRY\_EXHAUSTED

- AZURE-DATA-LAKE-STORAGE:SERVER\_ERROR

- AZURE-DATA-LAKE-STORAGE:SERVICE\_UNAVAILABLE

- AZURE-DATA-LAKE-STORAGE:TIMEOUT

- AZURE-DATA-LAKE-STORAGE:TOO\_MANY\_REQUESTS

- AZURE-DATA-LAKE-STORAGE:UNAUTHORIZED

- AZURE-DATA-LAKE-STORAGE:UNSUPPORTED\_MEDIA\_TYPE

## Get Path Properties

`<azure-data-lake-storage:get-path-properties>`

Retrieves the properties of a path.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p><strong>x</strong></p></td></tr><tr><td><p>File System</p></td><td><div><div><p>String</p></div></div></td><td><p>Target file system.</p></td><td></td><td><p><strong>x</strong></p></td></tr><tr><td><p>Path</p></td><td><div><div><p>String</p></div></div></td><td><p>Target path.</p></td><td></td><td><p><strong>x</strong></p></td></tr><tr><td><p>Action</p></td><td><div><div><p>String</p></div></div></td><td><p>Optional. If the value is <code>getStatus</code>, only the system-defined properties for the path are returned. If the value is <code>getAccessControl</code>, the access control list is returned in the response headers if <strong>Hierarchical Namespace</strong> is enabled for the account, otherwise, the properties are returned.</p></td><td></td><td></td></tr><tr><td><p>Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>Optional. Timeout value expressed in seconds.</p></td><td></td><td></td></tr><tr><td><p>UPN</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Optional. Valid only when <strong>Hierarchical Namespace</strong> is enabled for the account. If <code>true</code>, the user identity values returned in the Owner and Group fields of each list entry are transformed from Azure Active Directory Object IDs to User Principal Names. If <code>false</code>, the values are returned as Azure Active Directory Object IDs. The default value is <code>false</code>. Group and application Object IDs are not translated because they do not have unique friendly names.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>X-MS-Lease ID</p></td><td><div><div><p>String</p></div></div></td><td><p>A lease ID for the path specified in the URI. The path to overwrite must have an active lease and the lease ID must match.</p></td><td></td><td></td></tr><tr><td><p>If Match</p></td><td><div><div><p>String</p></div></div></td><td><p>An ETag value. Specify this header to perform the operation only if the resource’s ETag matches the value specified. The ETag must be specified in quotes.</p></td><td></td><td></td></tr><tr><td><p>If None Match</p></td><td><div><div><p>String</p></div></div></td><td><p>An ETag value or the special wildcard ("*") value. Specify this header to perform the operation only if the resource’s ETag does not match the value specified. The ETag must be specified in quotes.</p></td><td></td><td></td></tr><tr><td><p>If Modified Since</p></td><td><div><div><p>String</p></div></div></td><td><p>Optional. A date and time value. Specify this header to perform the operation only if the resource has been modified since the specified date and time.</p></td><td></td><td></td></tr><tr><td><p>If Unmodified Since</p></td><td><div><div><p>String</p></div></div></td><td><p>Optional. A date and time value. Specify this header to perform the operation only if the resource has not been modified since the specified date and time.</p></td><td></td><td></td></tr><tr><td><p>X-MS-Client Request ID</p></td><td><div><div><p>String</p></div></div></td><td><p>A UUID recorded in the analytics logs for troubleshooting and correlation.</p></td><td></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to be used to execute this component</p></td><td></td><td><p><strong>x</strong></p></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td></td><td><p>#[null]</p></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for requests to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>A time unit that qualifies the Response Timeout.</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><p>Defines whether to send the request using streaming. Setting the value to AUTO will automatically define the best strategy based on the request content.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the variable in which to store the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression that evaluates the operation’s output. The expression outcome is stored in the <strong>Target variable</strong>.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p><strong>Type</strong></p></td><td><div><div><p>String</p></div></div></td></tr><tr><td><p><strong>Attributes Type</strong></p></td><td><div><div><p><a href="#HttpResponseAttributes">HTTP Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Configurations](#configurations)

### Throws

- AZURE-DATA-LAKE-STORAGE:BAD\_REQUEST

- AZURE-DATA-LAKE-STORAGE:CLIENT\_ERROR

- AZURE-DATA-LAKE-STORAGE:CONNECTIVITY

- AZURE-DATA-LAKE-STORAGE:INTERNAL\_SERVER\_ERROR

- AZURE-DATA-LAKE-STORAGE:NOT\_ACCEPTABLE

- AZURE-DATA-LAKE-STORAGE:NOT\_FOUND

- AZURE-DATA-LAKE-STORAGE:RETRY\_EXHAUSTED

- AZURE-DATA-LAKE-STORAGE:SERVER\_ERROR

- AZURE-DATA-LAKE-STORAGE:SERVICE\_UNAVAILABLE

- AZURE-DATA-LAKE-STORAGE:TIMEOUT

- AZURE-DATA-LAKE-STORAGE:TOO\_MANY\_REQUESTS

- AZURE-DATA-LAKE-STORAGE:UNAUTHORIZED

- AZURE-DATA-LAKE-STORAGE:UNSUPPORTED\_MEDIA\_TYPE

## Lease path

`<azure-data-lake-storage:lease-path>`

Create and manage a lease to restrict write and delete access to the path.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p><strong>x</strong></p></td></tr><tr><td><p>File System</p></td><td><div><div><p>String</p></div></div></td><td><p>Target file system.</p></td><td></td><td><p><strong>x</strong></p></td></tr><tr><td><p>Path</p></td><td><div><div><p>String</p></div></div></td><td><p>Target path.</p></td><td></td><td><p><strong>x</strong></p></td></tr><tr><td><p>X-MS-Lease Action</p></td><td><div><div><p>String</p></div></div></td><td><p>The lease action, which can be: <code>acquire</code>, <code>break</code>, <code>change</code>, <code>renew</code>, and <code>release</code>.</p></td><td></td><td><p><strong>x</strong></p></td></tr><tr><td><p>X-MS-Lease ID</p></td><td><div><div><p>String</p></div></div></td><td><p>Required when "x-ms-lease-action" is <code>renew</code>, <code>change</code>, or <code>release</code>. For the <code>renew</code> and <code>release</code> actions, this must match the current lease ID.</p></td><td></td><td></td></tr><tr><td><p>X-MS-Lease Duration</p></td><td><div><div><p>Number</p></div></div></td><td><p>The lease duration is required to acquire a lease, and specifies the duration of the lease in seconds. The lease duration must be between 15 and 60 seconds or -1 for an infinite lease.</p></td><td></td><td></td></tr><tr><td><p>X-MS-Proposed Lease ID</p></td><td><div><div><p>String</p></div></div></td><td><p>Required when "X-MS-Lease Action" is <code>acquire</code> or <code>change</code>. A lease will be acquired with this lease ID if the operation is successful.</p></td><td></td><td></td></tr><tr><td><p>Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>Optional. Timeout value expressed in seconds.</p></td><td></td><td></td></tr><tr><td><p>X-MS-Lease Break Period</p></td><td><div><div><p>Number</p></div></div></td><td><p>Optional. Breaks a lease, and specifies the break period duration of the lease in seconds. The lease break duration must be between 0 and 60 seconds.</p></td><td></td><td></td></tr><tr><td><p>If Match</p></td><td><div><div><p>String</p></div></div></td><td><p>Optional. An ETag value. Specify this header to perform the operation only if the resource’s ETag matches the value specified. The ETag must be specified in quotes.</p></td><td></td><td></td></tr><tr><td><p>If None Match</p></td><td><div><div><p>String</p></div></div></td><td><p>Optional. An ETag value or the special wildcard ("*") value. Specify this header to perform the operation only if the resource’s ETag does not match the value specified. The ETag must be specified in quotes.</p></td><td></td><td></td></tr><tr><td><p>If Modified Since</p></td><td><div><div><p>String</p></div></div></td><td><p>Optional. A date and time value. Specify this header to perform the operation only if the resource has been modified since the specified date and time.</p></td><td></td><td></td></tr><tr><td><p>If Unmodified Since</p></td><td><div><div><p>String</p></div></div></td><td><p>Optional. A date and time value. Specify this header to perform the operation only if the resource has not been modified since the specified date and time.</p></td><td></td><td></td></tr><tr><td><p>X-MS-Client Request ID</p></td><td><div><div><p>String</p></div></div></td><td><p>A UUID recorded in the analytics logs for troubleshooting and correlation.</p></td><td></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component.</p></td><td></td><td><p><strong>x</strong></p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In-Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p><a href="#non-repeatable-stream">Non-Repeatable Stream</a></p></li></ul></div></div></td><td><p>Configure how Mule processes streams with streaming strategies. Repeatable streams are the default behavior.</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td></td><td><p>#[null]</p></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for requests to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>A time unit that qualifies the Response Timeout}</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><p>Defines if the request should be sent using streaming. Setting the value to AUTO will automatically define the best strategy based on the request content.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the variable in which to store the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression that evaluates the operation’s output. The expression outcome is stored in the <strong>Target variable</strong>.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p><strong>Type</strong></p></td><td><div><div><p>Any</p></div></div></td></tr><tr><td><p><strong>Attributes Type</strong></p></td><td><div><div><p><a href="#HttpResponseAttributes">HTTP Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Configurations](#configurations)

### Throws

- AZURE-DATA-LAKE-STORAGE:BAD\_REQUEST

- AZURE-DATA-LAKE-STORAGE:CLIENT\_ERROR

- AZURE-DATA-LAKE-STORAGE:CONNECTIVITY

- AZURE-DATA-LAKE-STORAGE:INTERNAL\_SERVER\_ERROR

- AZURE-DATA-LAKE-STORAGE:NOT\_ACCEPTABLE

- AZURE-DATA-LAKE-STORAGE:NOT\_FOUND

- AZURE-DATA-LAKE-STORAGE:RETRY\_EXHAUSTED

- AZURE-DATA-LAKE-STORAGE:SERVER\_ERROR

- AZURE-DATA-LAKE-STORAGE:SERVICE\_UNAVAILABLE

- AZURE-DATA-LAKE-STORAGE:TIMEOUT

- AZURE-DATA-LAKE-STORAGE:TOO\_MANY\_REQUESTS

- AZURE-DATA-LAKE-STORAGE:UNAUTHORIZED

- AZURE-DATA-LAKE-STORAGE:UNSUPPORTED\_MEDIA\_TYPE

## List File Systems

`<azure-data-lake-storage:list-file-systems>`

Lists all the file systems on the account.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p><strong>x</strong></p></td></tr><tr><td><p>Continuation</p></td><td><div><div><p>String</p></div></div></td><td><p>Number of file systems returned with each invocation is limited. If the number of file systems to return exceeds this limit, a continuation token is returned in the response header x-ms-continuation.</p></td><td></td><td></td></tr><tr><td><p>Max Results</p></td><td><div><div><p>Number</p></div></div></td><td><p>An optional value that specifies the maximum number of items to return. If omitted, or greater than 5,000, the response will include up to 5,000 items.</p></td><td></td><td></td></tr><tr><td><p>Prefix</p></td><td><div><div><p>String</p></div></div></td><td><p>Filters results to file systems within the specified prefix.</p></td><td></td><td></td></tr><tr><td><p>Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>Optional. Timeout value expressed in seconds.</p></td><td></td><td></td></tr><tr><td><p>X-MS-Client Request ID</p></td><td><div><div><p>String</p></div></div></td><td><p>A UUID recorded in the analytics logs for troubleshooting and correlation.</p></td><td></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>Name of the configuration to use to execute this component</p></td><td></td><td><p><strong>x</strong></p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In-Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p><a href="#non-repeatable-stream">Non-Repeatable Stream</a></p></li></ul></div></div></td><td><p>Configure how Mule processes streams with streaming strategies. Repeatable streams are the default behavior.</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td></td><td><p>#[null]</p></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>Timeout for requests to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>A time unit that qualifies the Response Timeout}</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><p>Defines whether to send the request using streaming. Setting the value to AUTO will automatically define the best strategy based on the request content.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the variable in which to store the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression that evaluates the operation’s output. The expression outcome is stored in the <strong>Target variable</strong>.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p><strong>Type</strong></p></td><td><div><div><p>Any</p></div></div></td></tr><tr><td><p><strong>Attributes Type</strong></p></td><td><div><div><p><a href="#HttpResponseAttributes">HTTP Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Configurations](#configurations)

### Throws

- AZURE-DATA-LAKE-STORAGE:BAD\_REQUEST

- AZURE-DATA-LAKE-STORAGE:CLIENT\_ERROR

- AZURE-DATA-LAKE-STORAGE:CONNECTIVITY

- AZURE-DATA-LAKE-STORAGE:INTERNAL\_SERVER\_ERROR

- AZURE-DATA-LAKE-STORAGE:NOT\_ACCEPTABLE

- AZURE-DATA-LAKE-STORAGE:NOT\_FOUND

- AZURE-DATA-LAKE-STORAGE:RETRY\_EXHAUSTED

- AZURE-DATA-LAKE-STORAGE:SERVER\_ERROR

- AZURE-DATA-LAKE-STORAGE:SERVICE\_UNAVAILABLE

- AZURE-DATA-LAKE-STORAGE:TIMEOUT

- AZURE-DATA-LAKE-STORAGE:TOO\_MANY\_REQUESTS

- AZURE-DATA-LAKE-STORAGE:UNAUTHORIZED

- AZURE-DATA-LAKE-STORAGE:UNSUPPORTED\_MEDIA\_TYPE

## List Paths

`<azure-data-lake-storage:list-paths>`

List all paths of a file system.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p><strong>x</strong></p></td></tr><tr><td><p>File System</p></td><td><div><div><p>String</p></div></div></td><td><p>Target file system.</p></td><td></td><td><p><strong>x</strong></p></td></tr><tr><td><p>Recursive</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>If <code>true</code>, all paths are listed; otherwise, only paths at the root of the file system are listed. If <code>directory</code> is specified, the list only includes paths that share the same root.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Continuation</p></td><td><div><div><p>String</p></div></div></td><td><p>The number of paths returned with each invocation is limited. If the number of paths to return exceeds this limit, a continuation token is returned in the response header x-ms-continuation. When a continuation token is returned in the response, it must be specified in a subsequent invocation of the list operation to continue listing the paths.</p></td><td></td><td></td></tr><tr><td><p>Directory</p></td><td><div><div><p>String</p></div></div></td><td><p>Filters results to paths within the specified directory. An error occurs if the directory does not exist.</p></td><td></td><td></td></tr><tr><td><p>Max Results</p></td><td><div><div><p>Number</p></div></div></td><td><p>An optional value that specifies the maximum number of items to return. If omitted, or greater than 5,000, the response will include up to 5,000 items.</p></td><td></td><td></td></tr><tr><td><p>Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>Optional. Timeout value expressed in seconds.</p></td><td></td><td></td></tr><tr><td><p>UPN</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Optional. Valid only when <strong>Hierarchical Namespace</strong> is enabled for the account. If <code>true</code>, the user identity values returned in the owner and group fields of each list entry will be transformed from Azure Active Directory Object IDs to User Principal Names. If <code>false</code>, the values are returned as Azure Active Directory Object IDs. The default value is <code>false</code>. Group and application Object IDs are not translated because they do not have unique friendly names.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>X-MS-Client Request ID</p></td><td><div><div><p>String</p></div></div></td><td><p>A UUID recorded in the analytics logs for troubleshooting and correlation.</p></td><td></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to be used to execute this component</p></td><td></td><td><p><strong>x</strong></p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In-Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p><a href="#non-repeatable-stream">Non-Repeatable Stream</a></p></li></ul></div></div></td><td><p>Configure how Mule processes streams with streaming strategies. Repeatable streams are the default behavior.</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td></td><td><p>#[null]</p></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for requests to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>A time unit that qualifies the Response Timeout}</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><p>Defines whether to send the request using streaming. Setting the value to AUTO will automatically define the best strategy based on the request content.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the variable in which to store the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression that evaluates the operation’s output. The expression outcome is stored in the <strong>Target variable</strong>.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p><strong>Type</strong></p></td><td><div><div><p>Any</p></div></div></td></tr><tr><td><p><strong>Attributes Type</strong></p></td><td><div><div><p><a href="#HttpResponseAttributes">HTTP Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Configurations](#configurations)

### Throws

- AZURE-DATA-LAKE-STORAGE:BAD\_REQUEST

- AZURE-DATA-LAKE-STORAGE:CLIENT\_ERROR

- AZURE-DATA-LAKE-STORAGE:CONNECTIVITY

- AZURE-DATA-LAKE-STORAGE:INTERNAL\_SERVER\_ERROR

- AZURE-DATA-LAKE-STORAGE:NOT\_ACCEPTABLE

- AZURE-DATA-LAKE-STORAGE:NOT\_FOUND

- AZURE-DATA-LAKE-STORAGE:RETRY\_EXHAUSTED

- AZURE-DATA-LAKE-STORAGE:SERVER\_ERROR

- AZURE-DATA-LAKE-STORAGE:SERVICE\_UNAVAILABLE

- AZURE-DATA-LAKE-STORAGE:TIMEOUT

- AZURE-DATA-LAKE-STORAGE:TOO\_MANY\_REQUESTS

- AZURE-DATA-LAKE-STORAGE:UNAUTHORIZED

- AZURE-DATA-LAKE-STORAGE:UNSUPPORTED\_MEDIA\_TYPE

## Read Path

`<azure-data-lake-storage:read-path>`

Read the contents of a file.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p><strong>x</strong></p></td></tr><tr><td><p>File System</p></td><td><div><div><p>String</p></div></div></td><td><p>Target file system.</p></td><td></td><td><p><strong>x</strong></p></td></tr><tr><td><p>Path</p></td><td><div><div><p>String</p></div></div></td><td><p>Target path.</p></td><td></td><td><p><strong>x</strong></p></td></tr><tr><td><p>Range</p></td><td><div><div><p>String</p></div></div></td><td><p>The HTTP range request header specifies one or more byte ranges of the resource to be retrieved.</p></td><td></td><td></td></tr><tr><td><p>Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>Optional. Timeout value expressed in seconds.</p></td><td></td><td></td></tr><tr><td><p>X-MS-Lease ID</p></td><td><div><div><p>String</p></div></div></td><td><p>A lease ID for the path specified in the URI. The path to overwrite must have an active lease and the lease ID must match.</p></td><td></td><td></td></tr><tr><td><p>X-MS-Range Get Content MD5</p></td><td><div><div><p>String</p></div></div></td><td><p>Optional. When this header is set to <code>true</code> and specified together with the Range header, the service returns the MD5 hash for the range, as long as the range is less than or equal to 4MB in size.</p></td><td></td><td></td></tr><tr><td><p>If Match</p></td><td><div><div><p>String</p></div></div></td><td><p>An ETag value. Specify this header to perform the operation only if the resource’s ETag matches the value specified. The ETag must be specified in quotes.</p></td><td></td><td></td></tr><tr><td><p>If None Match</p></td><td><div><div><p>String</p></div></div></td><td><p>An ETag value or the special wildcard ("*") value. Specify this header to perform the operation only if the resource’s ETag does not match the value specified. The ETag must be specified in quotes.</p></td><td></td><td></td></tr><tr><td><p>If Modified Since</p></td><td><div><div><p>String</p></div></div></td><td><p>A date and time value. Specify this header to perform the operation only if the resource has been modified since the specified date and time.</p></td><td></td><td></td></tr><tr><td><p>If Unmodified Since</p></td><td><div><div><p>String</p></div></div></td><td><p>A date and time value. Specify this header to perform the operation only if the resource has not been modified since the specified date and time.</p></td><td></td><td></td></tr><tr><td><p>X-MS-Client Request ID</p></td><td><div><div><p>String</p></div></div></td><td><p>A UUID recorded in the analytics logs for troubleshooting and correlation.</p></td><td></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component.</p></td><td></td><td><p><strong>x</strong></p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In-Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p><a href="#non-repeatable-stream">Non-Repeatable Stream</a></p></li></ul></div></div></td><td><p>Configure how Mule processes streams with streaming strategies. Repeatable streams are the default behavior.</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td></td><td><p>#[null]</p></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for requests to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>A time unit that qualifies the Response Timeout</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><p>Defines whether to send the request using streaming. Setting the value to AUTO will automatically define the best strategy based on the request content.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the variable in which to store the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression that evaluates the operation’s output. The expression outcome is stored in the <strong>Target variable</strong>.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p><strong>Type</strong></p></td><td><div><div><p>Any</p></div></div></td></tr><tr><td><p><strong>Attributes Type</strong></p></td><td><div><div><p><a href="#HttpResponseAttributes">HTTP Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Configurations](#configurations)

### Throws

- AZURE-DATA-LAKE-STORAGE:BAD\_REQUEST

- AZURE-DATA-LAKE-STORAGE:CLIENT\_ERROR

- AZURE-DATA-LAKE-STORAGE:CONNECTIVITY

- AZURE-DATA-LAKE-STORAGE:INTERNAL\_SERVER\_ERROR

- AZURE-DATA-LAKE-STORAGE:NOT\_ACCEPTABLE

- AZURE-DATA-LAKE-STORAGE:NOT\_FOUND

- AZURE-DATA-LAKE-STORAGE:RETRY\_EXHAUSTED

- AZURE-DATA-LAKE-STORAGE:SERVER\_ERROR

- AZURE-DATA-LAKE-STORAGE:SERVICE\_UNAVAILABLE

- AZURE-DATA-LAKE-STORAGE:TIMEOUT

- AZURE-DATA-LAKE-STORAGE:TOO\_MANY\_REQUESTS

- AZURE-DATA-LAKE-STORAGE:UNAUTHORIZED

- AZURE-DATA-LAKE-STORAGE:UNSUPPORTED\_MEDIA\_TYPE

## Update Path

`<azure-data-lake-storage:update-path>`

Uploads data to append to a file, flushes (writes) previously uploaded data to a file, sets
properties for a file or directory, or sets access control for a file or directory.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p><strong>x</strong></p></td></tr><tr><td><p>File System</p></td><td><div><div><p>String</p></div></div></td><td><p>Target file system.</p></td><td></td><td><p><strong>x</strong></p></td></tr><tr><td><p>Path</p></td><td><div><div><p>String</p></div></div></td><td><p>Target path.</p></td><td></td><td><p><strong>x</strong></p></td></tr><tr><td><p>Action</p></td><td><div><div><p>String</p></div></div></td><td><p>Action to perform, must be <code>append</code> or <code>flush</code>.</p></td><td></td><td><p><strong>x</strong></p></td></tr><tr><td><p>Position</p></td><td><div><div><p>Number</p></div></div></td><td><p>Allows the caller to upload data in parallel and control the order in which it is appended to the file.</p></td><td><p>0</p></td><td></td></tr><tr><td><p>Content Length</p></td><td><div><div><p>Number</p></div></div></td><td><p>Required for Append or Flush data. Must be <code>0</code> for Flush. Must be the length of the request content in bytes for Append.</p></td><td></td><td><p><strong>x</strong></p></td></tr><tr><td><p>Content</p></td><td><div><div><p>Binary</p></div></div></td><td><p>The payload to upload.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>Optional. Timeout value expressed in seconds.</p></td><td></td><td></td></tr><tr><td><p>Close</p></td><td><div><div><p>String</p></div></div></td><td><p>Allow applications to receive notifications when files change.</p></td><td></td><td></td></tr><tr><td><p>Retain Uncommitted Data</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Valid for flush operations. If true, uncommitted data is retained after the flush operation completes. Defaults to false.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Content MD5</p></td><td><div><div><p>String</p></div></div></td><td><p>An MD5 hash of the request content. This header is valid on <code>Append</code> and <code>Flush</code> operations.</p></td><td></td><td></td></tr><tr><td><p>X-MS-Lease ID</p></td><td><div><div><p>String</p></div></div></td><td><p>A lease ID for the path specified in the URI. The path to overwrite must have an active lease and the lease ID must match.</p></td><td></td><td></td></tr><tr><td><p>X-MS-Cache Control</p></td><td><div><div><p>String</p></div></div></td><td><p>The service stores this value and includes it in the "Cache-Control" response header for <code>Read Path</code> operations.</p></td><td></td><td></td></tr><tr><td><p>X-MS-Content Type</p></td><td><div><div><p>String</p></div></div></td><td><p>The service stores this value and includes it in the "Content-Type" response header for <code>Read Path</code> operations.</p></td><td></td><td></td></tr><tr><td><p>X-MS-Content Encoding</p></td><td><div><div><p>String</p></div></div></td><td><p>The service stores this value and includes it in the "Content-Encoding" response header for <code>Read Path</code> operations.</p></td><td></td><td></td></tr><tr><td><p>X-MS-Content Language</p></td><td><div><div><p>String</p></div></div></td><td><p>The service stores this value and includes it in the "Content-Language" response header for <code>Read Path</code> operations.</p></td><td></td><td></td></tr><tr><td><p>X-MS-Content Disposition</p></td><td><div><div><p>String</p></div></div></td><td><p>The service stores this value and includes it in the "Content-Disposition" response header for <code>Read Path</code> operations.</p></td><td></td><td></td></tr><tr><td><p>X-MS-Content MD5</p></td><td><div><div><p>String</p></div></div></td><td><p>Optional and only valid for <strong>Flush &amp; Set Properties</strong> operations. The service stores this value and includes it in the "Content-Md5" response header for <strong>Read &amp; Get Properties</strong> operations.</p></td><td></td><td></td></tr><tr><td><p>X-MS-Properties</p></td><td><div><div><p>String</p></div></div></td><td><p>User-defined properties to store with the file or directory, in the format of a comma-separated list of name and value pairs, for example, <code>n1=v1, n2=v2, …​</code>, where each value is a Base64-encoded string.</p></td><td></td><td></td></tr><tr><td><p>X-MS-Permissions</p></td><td><div><div><p>String</p></div></div></td><td><p>Optional and only valid if <strong>Hierarchical Namespace</strong> is enabled for the account. Sets POSIX access permissions for the file owner, the file owning group, and others.</p></td><td></td><td></td></tr><tr><td><p>X-MS-Owner</p></td><td><div><div><p>String</p></div></div></td><td><p>Optional and valid only for the setAccessControl Operation. Sets the owner of the file or directory.</p></td><td></td><td></td></tr><tr><td><p>X-MS-Group</p></td><td><div><div><p>String</p></div></div></td><td><p>Optional and valid only for the setAccessControl operation. Sets the owner of the file or directory.</p></td><td></td><td></td></tr><tr><td><p>X-MS-ACL</p></td><td><div><div><p>String</p></div></div></td><td><p>Optional and valid only for the setAccessControl operation. Sets POSIX access control rights on files and directories.</p></td><td></td><td></td></tr><tr><td><p>If Match</p></td><td><div><div><p>String</p></div></div></td><td><p>An ETag value. Specify this header to perform the operation only if the resource’s ETag matches the value specified. The ETag must be specified in quotes.</p></td><td></td><td></td></tr><tr><td><p>If None Match</p></td><td><div><div><p>String</p></div></div></td><td><p>An ETag value or the special wildcard ("*") value. Specify this header to perform the operation only if the resource’s ETag does not match the value specified. The ETag must be specified in quotes.</p></td><td></td><td></td></tr><tr><td><p>If Modified Since</p></td><td><div><div><p>String</p></div></div></td><td><p>A date and time value. Specify this header to perform the operation only if the resource has been modified since the specified date and time.</p></td><td></td><td></td></tr><tr><td><p>If Unmodified Since</p></td><td><div><div><p>String</p></div></div></td><td><p>A date and time value. Specify this header to perform the operation only if the resource has not been modified since the specified date and time.</p></td><td></td><td></td></tr><tr><td><p>X-MS-Client Request ID</p></td><td><div><div><p>String</p></div></div></td><td><p>A UUID recorded in the analytics logs for troubleshooting and correlation.</p></td><td></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to be used to execute this component</p></td><td></td><td><p><strong>x</strong></p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In-Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p><a href="#non-repeatable-stream">Non-Repeatable Stream</a></p></li></ul></div></div></td><td><p>Configure how Mule processes streams with streaming strategies. Repeatable streams are the default behavior.</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for requests to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>A time unit that qualifies the Response Timeout</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><p>Defines if the request should be sent using streaming. Setting the value to AUTO will automatically define the best strategy based on the request content.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the variable in which to store the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression that evaluates the operation’s output. The expression outcome is stored in the <strong>Target variable</strong>.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p><strong>Type</strong></p></td><td><div><div><p>Any</p></div></div></td></tr><tr><td><p><strong>Attributes Type</strong></p></td><td><div><div><p><a href="#HttpResponseAttributes">HTTP Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Configurations](#configurations)

### Throws

- AZURE-DATA-LAKE-STORAGE:BAD\_REQUEST

- AZURE-DATA-LAKE-STORAGE:CLIENT\_ERROR

- AZURE-DATA-LAKE-STORAGE:CONNECTIVITY

- AZURE-DATA-LAKE-STORAGE:INTERNAL\_SERVER\_ERROR

- AZURE-DATA-LAKE-STORAGE:NOT\_ACCEPTABLE

- AZURE-DATA-LAKE-STORAGE:NOT\_FOUND

- AZURE-DATA-LAKE-STORAGE:RETRY\_EXHAUSTED

- AZURE-DATA-LAKE-STORAGE:SERVER\_ERROR

- AZURE-DATA-LAKE-STORAGE:SERVICE\_UNAVAILABLE

- AZURE-DATA-LAKE-STORAGE:TIMEOUT

- AZURE-DATA-LAKE-STORAGE:TOO\_MANY\_REQUESTS

- AZURE-DATA-LAKE-STORAGE:UNAUTHORIZED

- AZURE-DATA-LAKE-STORAGE:UNSUPPORTED\_MEDIA\_TYPE

## Types

### Default Header

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Key</p></td><td><div><div><p>String</p></div></div></td><td></td><td></td><td><p>x</p></td></tr><tr><td><p>Value</p></td><td><div><div><p>String</p></div></div></td><td></td><td></td><td><p>x</p></td></tr></tbody></table>

### Default Query Param

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Key</p></td><td><div><div><p>String</p></div></div></td><td></td><td></td><td><p>x</p></td></tr><tr><td><p>Value</p></td><td><div><div><p>String</p></div></div></td><td></td><td></td><td><p>x</p></td></tr></tbody></table>

### Proxy

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Host</p></td><td><div><div><p>String</p></div></div></td><td></td><td></td><td><p>x</p></td></tr><tr><td><p>Port</p></td><td><div><div><p>Number</p></div></div></td><td></td><td></td><td><p>x</p></td></tr><tr><td><p>Username</p></td><td><div><div><p>String</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Password</p></td><td><div><div><p>String</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Non Proxy Hosts</p></td><td><div><div><p>String</p></div></div></td><td></td><td></td><td></td></tr></tbody></table>

### TLS

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Enabled Protocols</p></td><td><div><div><p>String</p></div></div></td><td><p>A comma-separated list of protocols enabled for this context.</p></td><td></td><td></td></tr><tr><td><p>Enabled Cipher Suites</p></td><td><div><div><p>String</p></div></div></td><td><p>A comma-separated list of cipher suites enabled for this context.</p></td><td></td><td></td></tr><tr><td><p>Trust Store</p></td><td><div><div><p><a href="#TrustStore">Trust Store</a></p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Key Store</p></td><td><div><div><p><a href="#KeyStore">Key Store</a></p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Revocation Check</p></td><td><div><div><ul><li><p><a href="#StandardRevocationCheck">Standard Revocation Check</a></p></li><li><p><a href="#CustomOcspResponder">Custom OCSP Responder</a></p></li><li><p><a href="#CrlFile">CRL File</a></p></li></ul></div></div></td><td></td><td></td><td></td></tr></tbody></table>

### Trust Store

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Path</p></td><td><div><div><p>String</p></div></div></td><td><p>The location (which will be resolved relative to the current classpath and file system, if possible) of the truststore.</p></td><td></td><td></td></tr><tr><td><p>Password</p></td><td><div><div><p>String</p></div></div></td><td><p>The password used to protect the truststore.</p></td><td></td><td></td></tr><tr><td><p>Type</p></td><td><div><div><p>String</p></div></div></td><td><p>The type of truststore used.</p></td><td></td><td></td></tr><tr><td><p>Algorithm</p></td><td><div><div><p>String</p></div></div></td><td><p>The algorithm used by the truststore.</p></td><td></td><td></td></tr><tr><td><p>Insecure</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>If true, no certificate validations will be performed, rendering connections vulnerable to attacks. Use at your own risk.</p></td><td></td><td></td></tr></tbody></table>

### Key Store

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Path</p></td><td><div><div><p>String</p></div></div></td><td><p>The location (which will be resolved relative to the current classpath and file system, if possible) of the keystore.</p></td><td></td><td></td></tr><tr><td><p>Type</p></td><td><div><div><p>String</p></div></div></td><td><p>The type of keystore used.</p></td><td></td><td></td></tr><tr><td><p>Alias</p></td><td><div><div><p>String</p></div></div></td><td><p>When the keystore contains many private keys, this attribute indicates the alias of the key to use. If not defined, the first key in the file is used by default.</p></td><td></td><td></td></tr><tr><td><p>Key Password</p></td><td><div><div><p>String</p></div></div></td><td><p>The password used to protect the private key.</p></td><td></td><td></td></tr><tr><td><p>Password</p></td><td><div><div><p>String</p></div></div></td><td><p>The password used to protect the keystore.</p></td><td></td><td></td></tr><tr><td><p>Algorithm</p></td><td><div><div><p>String</p></div></div></td><td><p>The algorithm used by the keystore.</p></td><td></td><td></td></tr></tbody></table>

### Standard Revocation Check

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Only End Entities</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Only verify the last element of the certificate chain.</p></td><td></td><td></td></tr><tr><td><p>Prefer Crls</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Try CRL instead of OCSP first.</p></td><td></td><td></td></tr><tr><td><p>No Fallback</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Do not use the secondary checking method (the one not selected before).</p></td><td></td><td></td></tr><tr><td><p>Soft Fail</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Avoid verification failure when the revocation server can not be reached or is busy.</p></td><td></td><td></td></tr></tbody></table>

### Custom OCSP Responder

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Url</p></td><td><div><div><p>String</p></div></div></td><td><p>The URL of the OCSP responder.</p></td><td></td><td></td></tr><tr><td><p>Cert Alias</p></td><td><div><div><p>String</p></div></div></td><td><p>Alias of the signing certificate for the OCSP response (must be in the trust store), if present.</p></td><td></td><td></td></tr></tbody></table>

### CRL File

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Path</p></td><td><div><div><p>String</p></div></div></td><td><p>The path to the CRL file.</p></td><td></td><td></td></tr></tbody></table>

### Reconnection

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Fails Deployment</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>When the application is deployed, a connectivity test is performed on all connectors. If set to true, deployment will fail if the test doesn’t pass after exhausting the associated reconnection strategy.</p></td><td></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>The reconnection strategy to use</p></td><td></td><td></td></tr></tbody></table>

### Reconnect

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Frequency</p></td><td><div><div><p>Number</p></div></div></td><td><p>How often (in ms) to reconnect</p></td><td></td><td></td></tr><tr><td><p>Blocking</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>If false, the reconnection strategy will run in a separate, non-blocking thread</p></td><td></td><td></td></tr><tr><td><p>Count</p></td><td><div><div><p>Number</p></div></div></td><td><p>How many reconnection attempts to make</p></td><td></td><td></td></tr></tbody></table>

### Reconnect Forever

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Frequency</p></td><td><div><div><p>Number</p></div></div></td><td><p>How often (in ms) to reconnect</p></td><td></td><td></td></tr><tr><td><p>Blocking</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>If false, the reconnection strategy will run in a separate, non-blocking thread</p></td><td></td><td></td></tr></tbody></table>

### Expiration Policy

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Max Idle Time</p></td><td><div><div><p>Number</p></div></div></td><td><p>A scalar time value for the maximum amount of time a dynamic configuration instance should be allowed to be idle before it’s considered eligible for expiration</p></td><td></td><td></td></tr><tr><td><p>Time Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>A time unit that qualifies the maxIdleTime attribute</p></td><td></td><td></td></tr></tbody></table>

### HTTP Response Attributes

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Status Code</p></td><td><div><div><p>Number</p></div></div></td><td></td><td></td><td><p>x</p></td></tr><tr><td><p>Headers</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td><p>x</p></td></tr><tr><td><p>Reason Phrase</p></td><td><div><div><p>String</p></div></div></td><td></td><td></td><td><p>x</p></td></tr></tbody></table>

### Repeatable In-Memory Stream

When streaming in this mode, Mule does not use the disk to buffer the contents. If you exceed the
buffer size, the message fails.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Initial Buffer Size</p></td><td><div><div><p>Number</p></div></div></td><td><p>This is the amount of memory to allocate to consume the stream and provide random access to it. If the stream contains more data than what can fit into this buffer, then it expands according to the bufferSizeIncrement attribute, with an upper limit of maxInMemorySize.</p></td><td></td><td></td></tr><tr><td><p>Buffer Size Increment</p></td><td><div><div><p>Number</p></div></div></td><td><p>This specifies the increment for how much the buffer size will expand if it exceeds its initial specified size. Setting a value of zero or lower means that the buffer should not expand, and a <code>STREAM_MAXIMUM_SIZE_EXCEEDED</code> error is raised when the buffer gets full.</p></td><td></td><td></td></tr><tr><td><p>Max Buffer Size</p></td><td><div><div><p>Number</p></div></div></td><td><p>This is the maximum amount of memory to use. If more than that is used then a STREAM_MAXIMUM_SIZE_EXCEEDED error is raised. A value lower or equal to zero means no limit.</p></td><td></td><td></td></tr><tr><td><p>Buffer Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>BYTE</p></li><li><p>KB</p></li><li><p>MB</p></li><li><p>GB</p></li></ul></div></div></td><td><p>The unit in which all these attributes are expressed</p></td><td></td><td></td></tr></tbody></table>

### Repeatable File Store Stream

File store repeatable streams require buffering, and there are different buffering strategies. Mule
keeps a portion of contents in memory. If the stream contents are larger than the configured buffer
size, Mule backs up the buffer’s content to disk and then clears the memory.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>In Memory Size</p></td><td><div><div><p>Number</p></div></div></td><td><p>Defines the maximum memory that the stream should use to keep data in memory. If more than that is consumed then it will start to buffer the content on disk.</p></td><td></td><td></td></tr><tr><td><p>Buffer Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>BYTE</p></li><li><p>KB</p></li><li><p>MB</p></li><li><p>GB</p></li></ul></div></div></td><td><p>The unit in which maxInMemorySize is expressed</p></td><td></td><td></td></tr></tbody></table>

### Non-Repeatable Stream

Disables the repeatable stream functionality and use non-repeatable streams to have less performance
overhead, memory use, and cost.

## See Also

- [Introduction to Anypoint Connectors](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)

- [Salesforce Help](https://help.salesforce.com)
