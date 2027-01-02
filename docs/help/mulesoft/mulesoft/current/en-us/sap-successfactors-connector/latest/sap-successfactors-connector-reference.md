---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 2797e9b0e288db98011d5ff806d9d1fce548764d0a1ed0aecd3bbb309dcd5995
title: SAP SuccessFactors Connector 5.0 Reference
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/sap-successfactors-connector/latest/sap-successfactors-connector-reference.md
canonical_url: https://docs.mulesoft.com/sap-successfactors-connector/latest/sap-successfactors-connector-reference
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 3f29eb69cc4d658645e193ca0e11be5b000be9e554d1ff1c8abf86cdcd539cbb
description: MuleSoft Documentation Site
products:
  - SAP SuccessFactors Connector
release: "5.0"
latest: true
---
---
product: SAP SuccessFactors Connector
version: 5.0
is-latest-version: true
---

# SAP SuccessFactors Connector 5.0 Reference

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Anypoint Connector for SAP SuccessFactors (SuccessFactors Connector) provides full support to query,
create, update, and delete entities using the OData API exposed by SuccessFactors.

## Default Configuration

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Name</p></td><td><p>String</p></td><td><p>The name for this configuration. Connectors reference the configuration with this name.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Connection</p></td><td><div><div><ul><li><p><a href="#Config_Basic">Basic Authentication - Deprecated</a></p></li><li><p><a href="#Config_Oauth">OAuth SAML Bearer Assertion Authentication</a></p></li></ul></div></div></td><td><p>The connection types to provide to this configuration.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Time Zone</p></td><td><div><div><p>String</p></div></div></td><td><p>The timezone with which the Date objects returned from SuccessFactors are converted.</p></td><td><p>UTC</p></td><td></td></tr><tr><td><p>Name</p></td><td><div><div><p>String</p></div></div></td><td><p>The identifier of this element used to reference it in other components</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Expiration Policy</p></td><td><div><div><p><a href="#ExpirationPolicy">Expiration Policy</a></p></div></div></td><td><p>Configures the minimum amount of time that a dynamic configuration instance can remain idle before Mule considers it eligible for expiration. This does not mean that the instance expires at the exact moment that it becomes eligible. Mule purges the instances as appropriate.</p></td><td></td><td></td></tr></tbody></table>

## Basic Authentication - Deprecated

This connection type is deprecated. Use [OAuth SAML Bearer Assertion Authentication](#Config_Oauth)
instead.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Proxy Configuration</p></td><td><div><div><p>One of:</p></div><div><ul><li><p><a href="#Default">Default Proxy Configuration</a></p></li><li><p><a href="#NTLM">NTLM</a></p></li></ul></div></div></td><td><p>Proxy configuration.</p></td><td></td><td></td></tr><tr><td><p>Data Center’s EndPoint URL</p></td><td><div><div><p>String</p></div></div></td><td><p>Data center’s endpoint URL. If the new data centers don’t appear in the dropdown list, you can manually enter the value of the new data center.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Use Persistent Connections</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>If <code>false</code>, each connection is closed after the first request completes.</p></td><td><p><code>true</code></p></td><td></td></tr><tr><td><p>Max Connections</p></td><td><div><div><p>Number</p></div></div></td><td><p>The maximum number of outbound connections to keep open concurrently. By default, the number of connections is unlimited.</p></td><td><p><code>-1</code></p></td><td></td></tr><tr><td><p>Connection Idle Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The number of milliseconds that a connection can remain idle before it is closed. The value of this attribute is used only when persistent connections are enabled.</p></td><td><p><code>30000</code></p></td><td></td></tr><tr><td><p>Connection Idle Timeout Time Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Connection idle timeout unit for the request</p></td><td><p><code>SECONDS</code></p></td><td></td></tr><tr><td><p>Stream Response</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Whether or not to stream received responses, which means that processing continues as soon as all headers are parsed and the body is streamed as it is received. When enabled, the response must eventually be read since, depending on the configured buffer size, the response might not fit into memory and processing stops until space is available.</p></td><td><p><code>false</code></p></td><td></td></tr><tr><td><p>Response Buffer Size</p></td><td><div><div><p>Number</p></div></div></td><td><p>The space in bytes for the buffer where the HTTP response is stored.</p></td><td><p><code>-1</code></p></td><td></td></tr><tr><td><p>Connection timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>Connection timeout for the request</p></td><td><p><code>30</code></p></td><td></td></tr><tr><td><p>Connection Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Connection timeout unit for the request</p></td><td><p><code>SECONDS</code></p></td><td></td></tr><tr><td><p>Default headers</p></td><td><div><div><p>Array of <a href="#DefaultHeader">Default Header</a></p></div></div></td><td><p>Default HTTP headers to include in the message.</p></td><td></td><td></td></tr><tr><td><p>Default query parameters</p></td><td><div><div><p>Array of <a href="#DefaultQueryParam">Default Query Param</a></p></div></div></td><td><div><div><p>Default query parameters to include in the request. Here’s how the expression should be defined:</p></div><div><div><pre>"defaultQueryParams": [
  { "key": "fromDate", "value": "2025-01-01" },
  { 'key': 'asOfDate', 'value': vars.currDate as String },
  { 'key': 'balanceAsOfDate', 'value': attributes.queryParams.effective_date as String },
  { "key": "toDate", "value": payload.toDate as String }
]</pre></div></div></div></td><td></td><td></td></tr><tr><td><p>Company ID</p></td><td><div><div><p>String</p></div></div></td><td><p>The Company ID</p></td><td></td><td><p>x</p></td></tr><tr><td><p>User Name</p></td><td><div><div><p>String</p></div></div></td><td><p>The user name</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Password</p></td><td><div><div><p>String</p></div></div></td><td><p>The password</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Enable Session Reuse</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Boolean to enable the <strong>Session Reuse</strong> feature. By default, it is false.</p></td><td><p><code>false</code></p></td><td></td></tr><tr><td><p>TLS Configuration</p></td><td><div><div><p><a href="#Tls">TLS</a></p></div></div></td><td><p>Defines a configuration for TLS, which can be used from both the client and server sides to secure communication for the Mule app. When using the HTTPS protocol, the HTTP communication is secured using TLS or SSL. If HTTPS is configured as the protocol then the user needs to configure at least the keystore in the <code>tls:context</code> child element of the <code>listener-config</code>.</p></td><td></td><td></td></tr><tr><td><p>Reconnection</p></td><td><div><div><p><a href="#Reconnection">Reconnection</a></p></div></div></td><td><p>When the application is deployed, a connectivity test is performed on all connectors. If set to <code>true</code>, deployment fails if the test doesn’t pass after exhausting the associated reconnection strategy.</p></td><td></td><td></td></tr></tbody></table>

## OAuth SAML Bearer Assertion Authentication

Use OAuth 2.0 to delegate user authentication to the service hosting the user account. For more
information, refer to
[Configuring OAuth 2.0 for Connectors](https://docs.mulesoft.com/connectors/introduction/intro-config-oauth2),
[Configuring OAuth 2.0 for Connectors on CloudHub](https://docs.mulesoft.com/connectors/introduction/intro-config-oauth2-cloudhub),
or [OAuth Support in the SDK](https://docs.mulesoft.com/mule-sdk/latest/oauth).

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Proxy Configuration</p></td><td><div><div><p>One of:</p></div><div><ul><li><p><a href="#Default">Default Proxy Configuration</a></p></li><li><p><a href="#NTLM">NTLM</a></p></li></ul></div></div></td><td><p>Proxy configuration.</p></td><td></td><td></td></tr><tr><td><p>Object Store</p></td><td><div><div><p>ObjectStore</p></div></div></td><td><p>Configures the object store that stores data for each resource owner. If not configured, Mule uses the default object store.</p></td><td></td><td></td></tr><tr><td><p>Data Center’s EndPoint URL</p></td><td><div><div><p>String</p></div></div></td><td><p>Data center’s endpoint URL. If the new data centers don’t appear in the dropdown list, you can manually enter the value of the new data center.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Use Persistent Connections</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>If false, each connection is closed after the first request is completed.</p></td><td><p><code>true</code></p></td><td></td></tr><tr><td><p>Max Connections</p></td><td><div><div><p>Number</p></div></div></td><td><p>The maximum number of outbound connections to keep open concurrently. By default, the number of connections is unlimited.</p></td><td><p><code>-1</code></p></td><td></td></tr><tr><td><p>Connection Idle Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The number of milliseconds that a connection can remain idle before it is closed. The value of this attribute is used only when persistent connections are enabled.</p></td><td><p><code>30000</code></p></td><td></td></tr><tr><td><p>Connection Idle Timeout Time Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Connection idle timeout unit for the request.</p></td><td><p><code>SECONDS</code></p></td><td></td></tr><tr><td><p>Stream Response</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Whether or not to stream received responses, which means that processing continues as soon as all headers are parsed and the body is streamed as it is received. When enabled, the response must eventually be read since, depending on the configured buffer size, the response might not fit into memory and processing stops until space is available.</p></td><td><p><code>false</code></p></td><td></td></tr><tr><td><p>Response Buffer Size</p></td><td><div><div><p>Number</p></div></div></td><td><p>The space in bytes for the buffer where the HTTP response will be stored.</p></td><td><p><code>-1</code></p></td><td></td></tr><tr><td><p>Connection timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>Connection timeout for the request.</p></td><td><p><code>30</code></p></td><td></td></tr><tr><td><p>Connection Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Connection timeout unit for the request.</p></td><td><p><code>SECONDS</code></p></td><td></td></tr><tr><td><p>Default headers</p></td><td><div><div><p>Array of <a href="#DefaultHeader">Default Header</a></p></div></div></td><td><p>Default HTTP headers to include in the message.</p></td><td></td><td></td></tr><tr><td><p>Default query parameters</p></td><td><div><div><p>Array of <a href="#DefaultQueryParam">Default Query Param</a></p></div></div></td><td><div><div><p>Default query parameters to include in the request. Here’s how the expression should be defined:</p></div><div><div><pre>"defaultQueryParams": [
  { "key": "fromDate", "value": "2025-01-01" },
  { 'key': 'asOfDate', 'value': vars.currDate as String },
  { 'key': 'balanceAsOfDate', 'value': attributes.queryParams.effective_date as String },
  { "key": "toDate", "value": payload.toDate as String }
]</pre></div></div></div></td><td></td><td></td></tr><tr><td><p>Client Id</p></td><td><div><div><p>String</p></div></div></td><td><p>The client ID to use for OAuth.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>User Id</p></td><td><div><div><p>String</p></div></div></td><td><p>The user ID used for OAuth.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>The company id.</p></td><td><div><div><p>String</p></div></div></td><td><p>The company ID used in SuccessFactors.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>The token url</p></td><td><div><div><p>String</p></div></div></td><td><p>The token URL that is passed to the identity provider to generate the OAuth Bearer token.</p></td><td><p><code>https://api4.successfactors.com/oauth/token</code></p></td><td></td></tr><tr><td><p>Key Store</p></td><td><div><div><p>String</p></div></div></td><td><p>Allows to select the keystore file.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Store Password</p></td><td><div><div><p>String</p></div></div></td><td><p>Corresponding keystore password.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Type</p></td><td><div><div><p>String</p></div></div></td><td><p>Type of the keystore.</p></td><td><p><code>jks</code></p></td><td></td></tr><tr><td><p>Certificate Alias</p></td><td><div><div><p>String</p></div></div></td><td><p>Alias name for the certificate stored in the keystore.</p></td><td></td><td></td></tr><tr><td><p>Scopes</p></td><td><div><div><p>String</p></div></div></td><td><p>The scopes.</p></td><td></td><td></td></tr><tr><td><p>TLS Configuration</p></td><td><div><div><p><a href="#Tls">TLS</a></p></div></div></td><td><p>Defines a configuration for TLS, which can be used from both the client and server sides to secure communication for the Mule app. When using the HTTPS protocol, the HTTP communication is secured using TLS or SSL. If HTTPS is configured as the protocol, then, at a minimum, the user must configure the keystore in the <code>tls:context</code> child element of the <code>listener-config</code>.</p></td><td><p><code>HTTP</code></p></td><td></td></tr><tr><td><p>Reconnection</p></td><td><div><div><p><a href="#Reconnection">Reconnection</a></p></div></div></td><td><p>When the application is deployed, a connectivity test is performed on all connectors. If set to <code>true</code>, deployment fails if the test doesn’t pass after exhausting the associated reconnection strategy.</p></td><td></td><td></td></tr></tbody></table>

## List of Operations

- [Create Entity](#CreateEntity)

- [Delete Entity](#DeleteEntity)

- [Get Entity By ID](#GetEntityById)

- [Query](#Query)

- [Update](#Update)

- [Upsert Entity](#UpsertEntity)

## Create Entity

`<successfactors:create-entity>`

Creates a new entity, the type of which is defined by the **Entity Set Name**.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to be used to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Entity Set Name</p></td><td><div><div><p>String</p></div></div></td><td><p>Entity set name to which the created entity belongs.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Properties</p></td><td><div><div><p>Object</p></div></div></td><td><p>Properties of the entity.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable in which to place the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression that evaluates the operation’s output. The expression outcome is stored in the <strong>Target variable</strong>.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Error Mappings</p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><p>Set of error mappings.</p></td><td></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p><strong>Type</strong></p></td><td><div><div><p>Object</p></div></div></td></tr><tr><td><p><strong>Attributes Type</strong></p></td><td><div><div><p><a href="#ResponseAttributes">Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Default Configuration](#Config)

### Throws

- SUCCESSFACTORS:BAD\_REQUEST

- SUCCESSFACTORS:CONNECTIVITY

- SUCCESSFACTORS:INVALID\_INPUT

- SUCCESSFACTORS:INVALID\_PAGE\_SIZE

- SUCCESSFACTORS:METADATA\_ERROR

- SUCCESSFACTORS:NOT\_FOUND

- SUCCESSFACTORS:PARSE\_ERROR

- SUCCESSFACTORS:RETRY\_EXHAUSTED

- SUCCESSFACTORS:SERVER\_ERROR

- SUCCESSFACTORS:TIMEOUT

- SUCCESSFACTORS:UNAUTHORIZED

## Delete Entity

`<successfactors:delete-entity>`

This operation deletes the entry for a specified entity.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to be used to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Entity Set Name</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the entity set from which to delete the entity</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Key Properties</p></td><td><div><div><p>Object</p></div></div></td><td><p>#[payload]</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Error Mappings</p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><p>Set of error mappings.</p></td><td></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### For Configurations

- [Default Configuration](#Config)

### Throws

- SUCCESSFACTORS:BAD\_REQUEST

- SUCCESSFACTORS:CONNECTIVITY

- SUCCESSFACTORS:INVALID\_INPUT

- SUCCESSFACTORS:INVALID\_PAGE\_SIZE

- SUCCESSFACTORS:METADATA\_ERROR

- SUCCESSFACTORS:NOT\_FOUND

- SUCCESSFACTORS:PARSE\_ERROR

- SUCCESSFACTORS:RETRY\_EXHAUSTED

- SUCCESSFACTORS:SERVER\_ERROR

- SUCCESSFACTORS:TIMEOUT

- SUCCESSFACTORS:UNAUTHORIZED

## Get Entity By ID

`<successfactors:get-entity-by-id>`

Retrieves an entity by its specified key from the resource path of the URI.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Select</p></td><td><div><div><p>String</p></div></div></td><td><p>Value of a <code>$select</code> System Query Option is a comma-separated list of selection clauses, each of which can be a Property name, Navigation Property name, or asterisk (*) character.</p></td><td></td><td></td></tr><tr><td><p>Expand</p></td><td><div><div><p>String</p></div></div></td><td><p>The syntax of an <code>$expand</code> query option is a comma-separated list of Navigation Properties.</p></td><td></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to be used to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Entity Set Name</p></td><td><div><div><p>String</p></div></div></td><td><p>Entity set name to search using the entity with the given key.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Key Properties</p></td><td><div><div><p>Object</p></div></div></td><td><p>#[payload]</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of a variable in which to place the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression that evaluates the operation’s output. The expression outcome is stored in the <strong>Target variable</strong>.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Error Mappings</p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><p>Set of error mappings.</p></td><td></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p><strong>Type</strong></p></td><td><div><div><p>Object</p></div></div></td></tr><tr><td><p><strong>Attributes Type</strong></p></td><td><div><div><p><a href="#ResponseAttributes">Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Default Configuration](#Config)

### Throws

- SUCCESSFACTORS:BAD\_REQUEST

- SUCCESSFACTORS:CONNECTIVITY

- SUCCESSFACTORS:INVALID\_INPUT

- SUCCESSFACTORS:INVALID\_PAGE\_SIZE

- SUCCESSFACTORS:METADATA\_ERROR

- SUCCESSFACTORS:NOT\_FOUND

- SUCCESSFACTORS:PARSE\_ERROR

- SUCCESSFACTORS:RETRY\_EXHAUSTED

- SUCCESSFACTORS:SERVER\_ERROR

- SUCCESSFACTORS:TIMEOUT

- SUCCESSFACTORS:UNAUTHORIZED

## Query

`<successfactors:query>`

This operation queries entities of a specified type.

> [!NOTE] You might receive duplicate records when using the **Query** operation with pagination.
> Use the **Idempotent** filter to remove any duplicates received.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Entity Set Name</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the entity set in which to query.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Pagination Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>CLIENT</p></li><li><p>CURSOR</p></li><li><p>SNAPSHOT</p></li></ul></div></div></td><td><div><div><p>Pagination type used by the <strong>Query</strong> operation:</p></div><div><ul><li><p><code>CLIENT</code></p><div><p>Uses query options on the client side to create an offset that restricts the amount of data returned from the server.</p></div></li><li><p><code>CURSOR</code></p><div><p>Maintains a database cursor on the server throughout pagination HTTP requests. The <code>CURSOR</code> pagination type does not support <code>$orderby</code>.</p></div></li><li><p><code>SNAPSHOT</code></p><div><p>Is a server-side pagination that works by keeping a list of all business keys of the dataset on the server. The <code>SNAPSHOT</code> pagination type does not support <code>$top</code> or <code>$skip</code>.</p></div></li></ul></div></div></td><td><p><code>CLIENT</code></p></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to be used to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#repeatable-in-memory-iterable">Repeatable In-Memory Iterable</a></p></li><li><p><a href="#repeatable-file-store-iterable">Repeatable File Store Iterable</a></p></li><li><p><a href="#non-repeatable-iterable">Non-repeatable Stream</a></p></li></ul></div></div></td><td><p>Configure the streaming strategy for the connector.</p></td><td></td><td></td></tr><tr><td><p>Filter</p></td><td><div><div><p>One of:</p></div><div><ul><li><p><a href="#Addition">Addition</a></p></li><li><p><a href="#And">And</a></p></li><li><p><a href="#Division">Division</a></p></li><li><p><a href="#EndsWith">Ends With</a></p></li><li><p><a href="#EqualTo">Equal To</a></p></li><li><p><a href="#GreaterThan">Greater Than</a></p></li><li><p><a href="#Grouping">Grouping</a></p></li><li><p><a href="#In">In</a></p></li><li><p><a href="#LesserThan">Lesser Than</a></p></li><li><p><a href="#Like">Like</a></p></li><li><p><a href="#Module">Module</a></p></li><li><p><a href="#Multiplication">Multiplication</a></p></li><li><p><a href="#Not">Not</a></p></li><li><p><a href="#Or">Or</a></p></li><li><p><a href="#QueryValue">Query Value</a></p></li><li><p><a href="#StartsWith">Starts With</a></p></li><li><p><a href="#Subtraction">Subtraction</a></p></li><li><p><a href="#ToLowercase">To Lowercase</a></p></li><li><p><a href="#ToUppercase">To Uppercase</a></p></li><li><p><a href="#Trim">Trim</a></p></li></ul></div></div></td><td><p>Filters to apply to the query.</p></td><td></td><td></td></tr><tr><td><p>Order By Values</p></td><td><div><div><p>Array of <a href="#OrderByValue">Order By Value</a></p></div></div></td><td><p>Which fields the query is ordered by and their direction.</p></td><td></td><td></td></tr><tr><td><p>Select</p></td><td><div><div><p>String</p></div></div></td><td><p>Specifies that a response from an OData service should return a subset of the properties.</p></td><td></td><td></td></tr><tr><td><p>Expand</p></td><td><div><div><p>String</p></div></div></td><td><p>The <code>$expand</code> parameter indicates a comma-separated list of Navigation Properties.</p></td><td></td><td></td></tr><tr><td><p>Page Size</p></td><td><div><div><p>Number</p></div></div></td><td><p>Chunk size of each query page.</p></td><td><p>100</p></td><td></td></tr><tr><td><p>Top</p></td><td><div><div><p>Number</p></div></div></td><td><p>Maximum amount of records to retrieve.</p></td><td></td><td></td></tr><tr><td><p>Skip</p></td><td><div><div><p>Number</p></div></div></td><td><p>Amount of records to skip before retrieving records.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable in which to place the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression that evaluates the operation’s output. The expression outcome is stored in the <strong>Target variable</strong>.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Error Mappings</p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><p>Set of error mappings.</p></td><td></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p><strong>Type</strong></p></td><td><div><div><p>Array of Object</p></div></div></td></tr></tbody></table>

### For Configurations

- [Default Configuration](#Config)

### Throws

- SUCCESSFACTORS:BAD\_REQUEST

- SUCCESSFACTORS:CONNECTIVITY

- SUCCESSFACTORS:INVALID\_INPUT

- SUCCESSFACTORS:INVALID\_PAGE\_SIZE

- SUCCESSFACTORS:METADATA\_ERROR

- SUCCESSFACTORS:NOT\_FOUND

- SUCCESSFACTORS:PARSE\_ERROR

- SUCCESSFACTORS:RETRY\_EXHAUSTED

- SUCCESSFACTORS:SERVER\_ERROR

- SUCCESSFACTORS:TIMEOUT

- SUCCESSFACTORS:UNAUTHORIZED

## Update

`<successfactors:update>`

Updates the existing data in an entity, so all property values in the entity either take the values
provided in the request body or are reset to their default value if no data is provided in the
request.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to be used to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Entity Set Name</p></td><td><div><div><p>String</p></div></div></td><td><p>Entity set name. This value is dynamically loaded from the SuccessFactors OData description file.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Properties</p></td><td><div><div><p>Object</p></div></div></td><td><p>The properties that are present on the new entity. These properties should contain the key of the entity.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Error Mappings</p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><p>Set of error mappings.</p></td><td></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

### For Configurations

- [Default Configuration](#Config)

### Throws

- SUCCESSFACTORS:BAD\_REQUEST

- SUCCESSFACTORS:CONNECTIVITY

- SUCCESSFACTORS:INVALID\_INPUT

- SUCCESSFACTORS:INVALID\_PAGE\_SIZE

- SUCCESSFACTORS:METADATA\_ERROR

- SUCCESSFACTORS:NOT\_FOUND

- SUCCESSFACTORS:PARSE\_ERROR

- SUCCESSFACTORS:RETRY\_EXHAUSTED

- SUCCESSFACTORS:SERVER\_ERROR

- SUCCESSFACTORS:TIMEOUT

- SUCCESSFACTORS:UNAUTHORIZED

## Upsert Entity

`<successfactors:upsert-entity>`

Creates or updates an entity on SuccessFactors, the type of which is defined by the **Entity Set
Name** property. This method returns the full SAP SuccessFactors upsert response after it finishes
executing.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to be used to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Entity Set Name</p></td><td><div><div><p>String</p></div></div></td><td><p>Entity set name. This value is dynamically loaded from SuccessFactors OData description file.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Properties</p></td><td><div><div><p>Object</p></div></div></td><td><p>Properties that are present on the entity.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of a variable on which to place the operation’s output</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression that evaluates the operation’s output. The expression outcome is stored in the <strong>Target variable</strong>.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Error Mappings</p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><p>Set of error mappings.</p></td><td></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>Retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

<table><colgroup><col> <col></colgroup><tbody><tr><td><p><strong>Type</strong></p></td><td><div><div><p>Object</p></div></div></td></tr><tr><td><p><strong>Attributes Type</strong></p></td><td><div><div><p><a href="#ResponseAttributes">Response Attributes</a></p></div></div></td></tr></tbody></table>

#### For Configurations.

- [Default Configuration](#Config)

### Throws

- SUCCESSFACTORS:BAD\_REQUEST

- SUCCESSFACTORS:CONNECTIVITY

- SUCCESSFACTORS:INVALID\_INPUT

- SUCCESSFACTORS:INVALID\_PAGE\_SIZE

- SUCCESSFACTORS:METADATA\_ERROR

- SUCCESSFACTORS:NOT\_FOUND

- SUCCESSFACTORS:PARSE\_ERROR

- SUCCESSFACTORS:RETRY\_EXHAUSTED

- SUCCESSFACTORS:SERVER\_ERROR

- SUCCESSFACTORS:TIMEOUT

- SUCCESSFACTORS:UNAUTHORIZED

## Types

### Default Header

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Key</p></td><td><div><div><p>String</p></div></div></td><td><p>The key</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Value</p></td><td><div><div><p>String</p></div></div></td><td><p>The value</p></td><td></td><td><p>x</p></td></tr></tbody></table>

### Default Query Param

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Key</p></td><td><div><div><p>String</p></div></div></td><td><p>The key. For example, <code>balanceAsOfDate</code>.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Value</p></td><td><div><div><p>String</p></div></div></td><td><p>The value. For example, <code>vars.effectiveDate</code> (as a String).</p></td><td></td><td><p>x</p></td></tr></tbody></table>

### TLS

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Enabled Protocols</p></td><td><div><div><p>String</p></div></div></td><td><p>A comma-separated list of protocols enabled for this context</p></td><td></td><td></td></tr><tr><td><p>Enabled Cipher Suites</p></td><td><div><div><p>String</p></div></div></td><td><p>A comma-separated list of cipher suites enabled for this context</p></td><td></td><td></td></tr><tr><td><p>Trust Store</p></td><td><div><div><p><a href="#TrustStore">Trust Store</a></p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Key Store</p></td><td><div><div><p><a href="#KeyStore">Key Store</a></p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Revocation Check</p></td><td><div><div><ul><li><p><a href="#standard-revocation-check">Standard Revocation Check</a></p></li><li><p><a href="#custom-ocsp-responder">Custom OCSP Responder</a></p></li><li><p><a href="#crl-file">CRL File</a></p></li></ul></div></div></td><td></td><td></td><td></td></tr></tbody></table>

### Trust Store

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Path</p></td><td><div><div><p>String</p></div></div></td><td><p>The location to resolve relative to the current classpath and file system (if possible) of the truststore.</p></td><td></td><td></td></tr><tr><td><p>Password</p></td><td><div><div><p>String</p></div></div></td><td><p>The password used to protect the trust store.</p></td><td></td><td></td></tr><tr><td><p>Type</p></td><td><div><div><p>String</p></div></div></td><td><p>The type of store used.</p></td><td></td><td></td></tr><tr><td><p>Algorithm</p></td><td><div><div><p>String</p></div></div></td><td><p>The algorithm used by the truststore.</p></td><td></td><td></td></tr><tr><td><p>Insecure</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>If true, no certificate validations are performed, rendering connections vulnerable to attacks. Use at your own risk.</p></td><td></td><td></td></tr></tbody></table>

### Key Store

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Path</p></td><td><div><div><p>String</p></div></div></td><td><p>The location to resolve relative to the current classpath and file system (if possible) of the keystore</p></td><td></td><td></td></tr><tr><td><p>Type</p></td><td><div><div><p>String</p></div></div></td><td><p>Type of store used</p></td><td></td><td></td></tr><tr><td><p>Alias</p></td><td><div><div><p>String</p></div></div></td><td><p>When the key store contains many private keys, this attribute indicates the alias of the key to use. If not defined, the first key in the file is used by default.</p></td><td></td><td></td></tr><tr><td><p>Key Password</p></td><td><div><div><p>String</p></div></div></td><td><p>Password used to protect the private key</p></td><td></td><td></td></tr><tr><td><p>Password</p></td><td><div><div><p>String</p></div></div></td><td><p>Password used to protect the keystore</p></td><td></td><td></td></tr><tr><td><p>Algorithm</p></td><td><div><div><p>String</p></div></div></td><td><p>The algorithm used by the keystore</p></td><td></td><td></td></tr></tbody></table>

### Standard Revocation Check

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Only End Entities</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Verify only the last element of the certificate chain.</p></td><td></td><td></td></tr><tr><td><p>Prefer Crls</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Try CRL instead of OCSP first.</p></td><td></td><td></td></tr><tr><td><p>No Fallback</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Do not use the secondary checking method (the one not selected previously).</p></td><td></td><td></td></tr><tr><td><p>Soft Fail</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Avoid verification failure when the revocation server cannot be reached or is busy.</p></td><td></td><td></td></tr></tbody></table>

### Custom OCSP Responder

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Url</p></td><td><div><div><p>String</p></div></div></td><td><p>The URL of the OCSP responder.</p></td><td></td><td></td></tr><tr><td><p>Cert Alias</p></td><td><div><div><p>String</p></div></div></td><td><p>Alias of the signing certificate for the OCSP response (must be in the truststore), if present.</p></td><td></td><td></td></tr></tbody></table>

### CRL File

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Path</p></td><td><div><div><p>String</p></div></div></td><td><p>Path to the CRL file</p></td><td></td><td></td></tr></tbody></table>

### Reconnection

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Fails Deployment</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>When the application is deployed, a connectivity test is performed on all connectors. If set to true, deployment fails if the test doesn’t pass after exhausting the associated reconnection strategy.</p></td><td></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>The reconnection strategy to use.</p></td><td></td><td></td></tr></tbody></table>

### Reconnect

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Frequency</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>How often to reconnect (in milliseconds)</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Count</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The number of reconnection attempts to make.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>blocking</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>If <code>false</code>, the reconnection strategy runs in a separate, non-blocking thread.</p></div></div></td><td><div><div><p><code>true</code></p></div></div></td><td><div></div></td></tr></tbody></table>

### Reconnect Forever

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Frequency</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>How often to reconnect (in milliseconds)</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Blocking</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>If <code>false</code>, the reconnection strategy runs in a separate, non-blocking thread.</p></div></div></td><td><div><div><p><code>true</code></p></div></div></td><td><div></div></td></tr></tbody></table>

### Expiration Policy

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Max Idle Time</p></td><td><div><div><p>Number</p></div></div></td><td><p>A scalar time value for the maximum amount of time a dynamic configuration instance should be allowed to be idle before it’s considered eligible for expiration.</p></td><td></td><td></td></tr><tr><td><p>Time Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>A time unit that qualifies the maxIdleTime attribute</p></td><td></td><td></td></tr></tbody></table>

### Response Attributes

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Headers</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Status Code</p></td><td><div><div><p>Number</p></div></div></td><td></td><td></td><td></td></tr></tbody></table>

### Error Mapping

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Source</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>ANY</p></li><li><p>REDELIVERY_EXHAUSTED</p></li><li><p>TRANSFORMATION</p></li><li><p>EXPRESSION</p></li><li><p>SECURITY</p></li><li><p>CLIENT_SECURITY</p></li><li><p>SERVER_SECURITY</p></li><li><p>ROUTING</p></li><li><p>CONNECTIVITY</p></li><li><p>RETRY_EXHAUSTED</p></li><li><p>TIMEOUT</p></li></ul></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Target</p></td><td><div><div><p>String</p></div></div></td><td></td><td></td><td><p>x</p></td></tr></tbody></table>

### Order By Value

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Field</p></td><td><div><div><p>String</p></div></div></td><td><p>The field by which to order.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Direction</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>ASCENDING</p></li><li><p>DESCENDING</p></li></ul></div></div></td><td><p>The direction by which to order. Default is ASCENDING</p></td><td><p>ASCENDING</p></td><td></td></tr></tbody></table>

### Repeatable In-Memory Iterable

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Initial Buffer Size</p></td><td><div><div><p>Number</p></div></div></td><td><p>This is the amount of instances to initially allow to be kept in memory to consume the stream and provide random access to it. If the stream contains more data than can fit into this buffer, then the buffer expands according to the bufferSizeIncrement attribute, with an upper limit of maxInMemorySize. Default value is 100 instances.</p></td><td></td><td></td></tr><tr><td><p>Buffer Size Increment</p></td><td><div><div><p>Number</p></div></div></td><td><p>This is by how much the buffer size expands if it exceeds its initial size. Setting a value of zero or lower means that the buffer should not expand and that to raise a STREAM_MAXIMUM_SIZE_EXCEEDED error when the buffer gets full. Default value is 100 instances.</p></td><td></td><td></td></tr><tr><td><p>Max Buffer Size</p></td><td><div><div><p>Number</p></div></div></td><td><p>This is the maximum amount of memory to use. If more than that is used then raise a STREAM_MAXIMUM_SIZE_EXCEEDED error. A value lower or equal to zero means no limit.</p></td><td></td><td></td></tr></tbody></table>

### Repeatable File Store Iterable

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>In Memory Objects</p></td><td><div><div><p>Number</p></div></div></td><td><p>This is the maximum number of instances to keep in memory. If more than that is required, then it starts to buffer the content on disk.</p></td><td></td><td></td></tr><tr><td><p>Buffer Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>BYTE</p></li><li><p>KB</p></li><li><p>MB</p></li><li><p>GB</p></li></ul></div></div></td><td><p>The unit in which maxInMemorySize is expressed</p></td><td></td><td></td></tr></tbody></table>

### Non-repeatable Stream

In some cases, you may want to disable the repeatable stream functionality and use non-repeatable
streams, which can have less performance overhead, memory use, and cost.

### Default Proxy Configuration

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Host</p></td><td><div><div><p>String</p></div></div></td><td><p>Host where the proxy requests are sent.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Port</p></td><td><div><div><p>Number</p></div></div></td><td><p>Port where the proxy requests are sent.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Username</p></td><td><div><div><p>String</p></div></div></td><td><p>The username to authenticate against the proxy.</p></td><td></td><td></td></tr><tr><td><p>Password</p></td><td><div><div><p>String</p></div></div></td><td><p>The password to authenticate against the proxy.</p></td><td></td><td></td></tr><tr><td><p>Non Proxy Hosts</p></td><td><div><div><p>String</p></div></div></td><td><p>A list of comma separated hosts against which the proxy should not be used.</p></td><td></td><td></td></tr></tbody></table>

### NTLM

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Ntlm Domain</p></td><td><div><div><p>String</p></div></div></td><td><p>The domain to authenticate against the proxy.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Host</p></td><td><div><div><p>String</p></div></div></td><td><p>Host where the proxy requests are sent.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Port</p></td><td><div><div><p>Number</p></div></div></td><td><p>Port where the proxy requests are sent.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Username</p></td><td><div><div><p>String</p></div></div></td><td><p>The username to authenticate against the proxy.</p></td><td></td><td></td></tr><tr><td><p>Password</p></td><td><div><div><p>String</p></div></div></td><td><p>The password to authenticate against the proxy.</p></td><td></td><td></td></tr><tr><td><p>Non Proxy Hosts</p></td><td><div><div><p>String</p></div></div></td><td><p>A list of comma separated hosts against which the proxy should not be used.</p></td><td></td><td></td></tr></tbody></table>

### Addition

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Value To Add</p></td><td><div><div><p>Number</p></div></div></td><td><p>The value to add. Accepts a double.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Field Name</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of the field on which to operate.</p></td><td></td><td><p>x</p></td></tr></tbody></table>

### Division

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Divider</p></td><td><div><div><p>Number</p></div></div></td><td><p>The value by which the field value will be divided. This value should never be 0.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Field Name</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of the field on which to operate.</p></td><td></td><td><p>x</p></td></tr></tbody></table>

### Module

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Divider</p></td><td><div><div><p>Number</p></div></div></td><td><p>The value by which the field value will be divided. This value should never be 0.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Field Name</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of the field on which to operate.</p></td><td></td><td><p>x</p></td></tr></tbody></table>

### Multiplication

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Multiplier</p></td><td><div><div><p>Number</p></div></div></td><td><p>The value by which to multiply the value of the field.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Field Name</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of the field on which to operate.</p></td><td></td><td><p>x</p></td></tr></tbody></table>

### Subtraction

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Value To Substract</p></td><td><div><div><p>Number</p></div></div></td><td><p>The value to subtract. Accepts a double.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Field Name</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of the field on which to operate.</p></td><td></td><td><p>x</p></td></tr></tbody></table>

### In

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Values</p></td><td><div><div><p>Array of String</p></div></div></td><td><p>The list of values against which the field value will be checked.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Field Name</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of the field on which to operate.</p></td><td></td><td><p>x</p></td></tr></tbody></table>

### Like

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Value</p></td><td><div><div><p>String</p></div></div></td><td><p>The expression to evaluate against the field value.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Field Name</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of the field on which to operate.</p></td><td></td><td><p>x</p></td></tr></tbody></table>

### Query Value

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Value</p></td><td><div><div><p>String</p></div></div></td><td></td><td></td><td></td></tr></tbody></table>

### And

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Operators</p></td><td><div><div><p>Array of One of:</p></div><div><ul><li><p><a href="#Addition">Addition</a></p></li><li><p><a href="#And">And</a></p></li><li><p><a href="#Division">Division</a></p></li><li><p><a href="#EndsWith">Ends With</a></p></li><li><p><a href="#EqualTo">Equal To</a></p></li><li><p><a href="#GreaterThan">Greater Than</a></p></li><li><p><a href="#Grouping">Grouping</a></p></li><li><p><a href="#In">In</a></p></li><li><p><a href="#LesserThan">Lesser Than</a></p></li><li><p><a href="#Like">Like</a></p></li><li><p><a href="#Module">Module</a></p></li><li><p><a href="#Multiplication">Multiplication</a></p></li><li><p><a href="#Not">Not</a></p></li><li><p><a href="#Or">Or</a></p></li><li><p><a href="#QueryValue">Query Value</a></p></li><li><p><a href="#StartsWith">Starts With</a></p></li><li><p><a href="#Subtraction">Subtraction</a></p></li><li><p><a href="#ToLowercase">To Lowercase</a></p></li><li><p><a href="#ToUppercase">To Uppercase</a></p></li><li><p><a href="#Trim">Trim</a></p></li></ul></div></div></td><td></td><td></td><td><p>x</p></td></tr></tbody></table>

### Equal To

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Compared Value</p></td><td><div><div><p>String</p></div></div></td><td></td><td></td><td><p>x</p></td></tr><tr><td><p>Field Name</p></td><td><div><div><p>String</p></div></div></td><td></td><td></td><td><p>x</p></td></tr></tbody></table>

### Greater Than

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Compared Value</p></td><td><div><div><p>String</p></div></div></td><td></td><td></td><td><p>x</p></td></tr><tr><td><p>Field Name</p></td><td><div><div><p>String</p></div></div></td><td></td><td></td><td><p>x</p></td></tr></tbody></table>

### Lesser Than

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Compared Value</p></td><td><div><div><p>String</p></div></div></td><td></td><td></td><td><p>x</p></td></tr><tr><td><p>Field Name</p></td><td><div><div><p>String</p></div></div></td><td></td><td></td><td><p>x</p></td></tr></tbody></table>

### Not

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Negative</p></td><td><div><div><p>One of:</p></div><div><ul><li><p><a href="#Addition">Addition</a></p></li><li><p><a href="#And">And</a></p></li><li><p><a href="#Division">Division</a></p></li><li><p><a href="#EndsWith">Ends With</a></p></li><li><p><a href="#EqualTo">Equal To</a></p></li><li><p><a href="#GreaterThan">Greater Than</a></p></li><li><p><a href="#Grouping">Grouping</a></p></li><li><p><a href="#In">In</a></p></li><li><p><a href="#LesserThan">Lesser Than</a></p></li><li><p><a href="#Like">Like</a></p></li><li><p><a href="#Module">Module</a></p></li><li><p><a href="#Multiplication">Multiplication</a></p></li><li><p><a href="#Not">Not</a></p></li><li><p><a href="#Or">Or</a></p></li><li><p><a href="#QueryValue">Query Value</a></p></li><li><p><a href="#StartsWith">Starts With</a></p></li><li><p><a href="#Subtraction">Subtraction</a></p></li><li><p><a href="#ToLowercase">To Lowercase</a></p></li><li><p><a href="#ToUppercase">To Uppercase</a></p></li><li><p><a href="#Trim">Trim</a></p></li></ul></div></div></td><td></td><td></td><td><p>x</p></td></tr></tbody></table>

### Or

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Operators</p></td><td><div><div><p>Array of One of:</p></div><div><ul><li><p><a href="#Addition">Addition</a></p></li><li><p><a href="#And">And</a></p></li><li><p><a href="#Division">Division</a></p></li><li><p><a href="#EndsWith">Ends With</a></p></li><li><p><a href="#EqualTo">Equal To</a></p></li><li><p><a href="#GreaterThan">Greater Than</a></p></li><li><p><a href="#Grouping">Grouping</a></p></li><li><p><a href="#In">In</a></p></li><li><p><a href="#LesserThan">Lesser Than</a></p></li><li><p><a href="#Like">Like</a></p></li><li><p><a href="#Module">Module</a></p></li><li><p><a href="#Multiplication">Multiplication</a></p></li><li><p><a href="#Not">Not</a></p></li><li><p><a href="#Or">Or</a></p></li><li><p><a href="#QueryValue">Query Value</a></p></li><li><p><a href="#StartsWith">Starts With</a></p></li><li><p><a href="#Subtraction">Subtraction</a></p></li><li><p><a href="#ToLowercase">To Lowercase</a></p></li><li><p><a href="#ToUppercase">To Uppercase</a></p></li><li><p><a href="#Trim">Trim</a></p></li></ul></div></div></td><td></td><td></td><td><p>x</p></td></tr></tbody></table>

### Grouping

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Operator</p></td><td><div><div><p>One of:</p></div><div><ul><li><p><a href="#Addition">Addition</a></p></li><li><p><a href="#And">And</a></p></li><li><p><a href="#Division">Division</a></p></li><li><p><a href="#EndsWith">Ends With</a></p></li><li><p><a href="#EqualTo">Equal To</a></p></li><li><p><a href="#GreaterThan">Greater Than</a></p></li><li><p><a href="#Grouping">Grouping</a></p></li><li><p><a href="#In">In</a></p></li><li><p><a href="#LesserThan">Lesser Than</a></p></li><li><p><a href="#Like">Like</a></p></li><li><p><a href="#Module">Module</a></p></li><li><p><a href="#Multiplication">Multiplication</a></p></li><li><p><a href="#Not">Not</a></p></li><li><p><a href="#Or">Or</a></p></li><li><p><a href="#QueryValue">Query Value</a></p></li><li><p><a href="#StartsWith">Starts With</a></p></li><li><p><a href="#Subtraction">Subtraction</a></p></li><li><p><a href="#ToLowercase">To Lowercase</a></p></li><li><p><a href="#ToUppercase">To Uppercase</a></p></li><li><p><a href="#Trim">Trim</a></p></li></ul></div></div></td><td></td><td></td><td><p>x</p></td></tr><tr><td><p>Field Name</p></td><td><div><div><p>String</p></div></div></td><td></td><td></td><td><p>x</p></td></tr></tbody></table>

### Ends With

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Ends With Value</p></td><td><div><div><p>String</p></div></div></td><td><p>The string value with which the field value should end.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Field Name</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of the field on which to operate.</p></td><td></td><td><p>x</p></td></tr></tbody></table>

### Starts With

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Starts With Value</p></td><td><div><div><p>String</p></div></div></td><td><p>The string value with which the field value should start.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Field Name</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of the field on which to operate.</p></td><td></td><td><p>x</p></td></tr></tbody></table>

### To Lowercase

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Field Name</p></td><td><div><div><p>String</p></div></div></td><td></td><td></td><td><p>x</p></td></tr></tbody></table>

### To Uppercase

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Field Name</p></td><td><div><div><p>String</p></div></div></td><td></td><td></td><td><p>x</p></td></tr></tbody></table>

### Trim

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Field Name</p></td><td><div><div><p>String</p></div></div></td><td></td><td></td><td><p>x</p></td></tr></tbody></table>

## See Also

[Salesforce Help](https://help.salesforce.com)
