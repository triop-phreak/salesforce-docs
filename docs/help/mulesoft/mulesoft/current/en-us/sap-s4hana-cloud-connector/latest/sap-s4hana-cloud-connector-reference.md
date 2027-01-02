---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 9752fc8ea5f6ef29247e7d7792c6878d84c012e3c5cb01cb8390b929ab7cb65a
title: SAP S/4HANA OData Connector 2.9 Reference
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/sap-s4hana-cloud-connector/latest/sap-s4hana-cloud-connector-reference.md
canonical_url: https://docs.mulesoft.com/sap-s4hana-cloud-connector/latest/sap-s4hana-cloud-connector-reference
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 24d4906cff01a34c6182300e209c6dc15aa3dcb53b558b59328eac1c674be078
description: MuleSoft Documentation Site
products:
  - SAP S/4HANA OData Connector
release: "2.9"
latest: true
---
---
product: SAP S/4HANA OData Connector
version: 2.9
is-latest-version: true
---

# SAP S/4HANA OData Connector 2.9 Reference

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

For software requirements and compatibility information, see the SAP S/4HANA OData Connector Release
Notes.

## Default Configuration

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Name</p></td><td><p>String</p></td><td><p>The name for this configuration. Connectors reference the configuration with this name.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Connection</p></td><td><div><div><ul><li><p><a href="#Config_BasicAuthentication">Basic Authentication</a></p></li><li><p><a href="#Config_Oauth2ClientCredentialsAuthentication">Oauth2 Client Credentials Authentication</a></p></li></ul></div></div></td><td><p>The connection types to provide to this configuration.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Time Zone</p></td><td><div><div><p>String</p></div></div></td><td><p>The timezone with which to convert the Date objects returned from S/4HANA.</p></td><td><p>UTC</p></td><td></td></tr><tr><td><p>Batch Buffer Size</p></td><td><div><div><p>Number</p></div></div></td><td><p>Defines the maximum memory the connector will use to keep batch requests in memory. If more than the specified maximum memory is consumed the connector starts to buffer the content on disk.</p></td><td><p>512</p></td><td></td></tr><tr><td><p>Buffer Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>BYTE</p></li><li><p>KB</p></li><li><p>MB</p></li><li><p>GB</p></li></ul></div></div></td><td><p>The unit in which batchBufferSize size is expressed.</p></td><td><p>KB</p></td><td></td></tr><tr><td><p>Response timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>Response timeout for the request</p></td><td><p>30</p></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Response timeout unit for the request</p></td><td><p>SECONDS</p></td><td></td></tr><tr><td><p>Encoding</p></td><td><div><div><p>String</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Name</p></td><td><div><div><p>String</p></div></div></td><td><p>The identifier of this element, which is also used in other components to reference the element.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Expiration Policy</p></td><td><div><div><p><a href="#ExpirationPolicy">Expiration Policy</a></p></div></div></td><td><p>Configures the minimum amount of time that a dynamic configuration instance can remain idle before Mule considers it eligible for expiration. This does not mean that the instance expires at the exact moment that it becomes eligible. Mule purges the instances as appropriate.</p></td><td></td><td></td></tr></tbody></table>

## Connection Types

### Basic Authentication

Basic authentication is the simplest way of enforcing access controls because it does not require
cookies, session identifiers, or login pages. Instead, it uses standard fields in the HTTP header,
which removes the need for handshakes. This mechanism provides no confidentiality protection for the
transmitted credentials. The credentials are encoded with Base64 in transit, but not encrypted or
hashed in any other way.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Service base URL</p></td><td><div><div><p>String</p></div></div></td><td><p>The base URL of the SAP S/4HANA instance to access from the connector and from which all other endpoints are derived.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Cache Entry TTL</p></td><td><div><div><p>Number</p></div></div></td><td><p>The time to live. The time a cache entry is kept in the cache before being evicted. A value of 0 disables the cache.</p></td><td><p>0</p></td><td></td></tr><tr><td><p>Cache Entry TTL Time Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit for the <strong>Cache Entry TTL</strong> field.</p></td><td><p>MINUTES</p></td><td></td></tr><tr><td><p>EDM Expiration Interval</p></td><td><div><div><p>Number</p></div></div></td><td><p>The interval to check for expired EDM objects in the ObjectStore.</p></td><td><p>30</p></td><td></td></tr><tr><td><p>EDM Expiration Interval Time Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit for the <strong>EDM Expiration Interval</strong> field.</p></td><td><p>MINUTES</p></td><td></td></tr><tr><td><p>Username</p></td><td><div><div><p>String</p></div></div></td><td><p>The account username with which to log into SAP S/4HANA.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Password</p></td><td><div><div><p>String</p></div></div></td><td><p>The account password with which to log into SAP S/4HANA.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Discovery Service Enabled</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Feature switch for automatic service discovery.</p></td><td><p><code>true</code></p></td><td></td></tr><tr><td><p>Service discovery relative path</p></td><td><div><div><p>String</p></div></div></td><td><p>Relative path from the base URL to the endpoint used for automatic services discovery.</p></td><td><p><code>sap/opu/odata/IWFND/CATALOGSERVICE;v=0002/ServiceCollection</code></p></td><td><p>s</p></td></tr><tr><td><p>OData v4 service discovery relative path</p></td><td><div><div><p>String</p></div></div></td><td><p>Relative path from the base URL to the endpoint used for automatic OData v4 service discovery.</p></td><td><p><code>sap/opu/odata4/iwfnd/config/default/iwfnd/catalog/0002/ServiceGroups</code></p></td><td></td></tr><tr><td><p>Scoped service discovery relative path</p></td><td><div><div><p>String</p></div></div></td><td><p>Relative path from the base URL to the endpoint used for automatic services discovery (with custom namespaces) on cloud instances.</p></td><td><p><code>sap/opu/odata/IWFND/CATALOGSERVICE;v=0002/ScopedServiceCollection</code></p></td><td></td></tr><tr><td><p>Unlisted services directory</p></td><td><div><div><p>String</p></div></div></td><td><p>Common HTTP directory for unlisted services and services declared in <strong>Service Attribute</strong> (if the service URL is not specified). This field enables users to specify service names instead of service URLs in the unlisted services list or enables users to not specify a service URL in <strong>Services Attribute</strong>. It also enables the connector to construct the service URL by using the following format: <code>{base URL parameter}/{this parameter}/{item from unlisted services list or service name from <strong>Service Attribute</strong>}</code>.</p></td><td></td><td></td></tr><tr><td><p>Unlisted services</p></td><td><div><div><p>Array of String</p></div></div></td><td><p>List of services to add to the list of discovered services. Each item in this list must be a valid service URL, or it must be possible to construct a valid service URL with the following format: <code>{base url parameter}/{service directory parameter}/{item from this list}</code>.</p></td><td></td><td></td></tr><tr><td><p>Services attributes</p></td><td><div><div><p>Array of <a href="#ServiceAttribute">Service Attribute</a></p></div></div></td><td><p>List of services that are added to the list of discovered services. With <strong>Service attributes</strong>, you can add new services or override existing services.</p></td><td></td><td></td></tr><tr><td><p>Default headers</p></td><td><div><div><p>Array of <a href="#DefaultHeader">Default Header</a></p></div></div></td><td><p>Default HTTP headers to include in the message.</p></td><td></td><td></td></tr><tr><td><p>Default query parameters</p></td><td><div><div><p>Array of <a href="#DefaultQueryParam">Default Query Param</a></p></div></div></td><td><p>Default query parameters to include in the request.</p></td><td></td><td></td></tr><tr><td><p>Proxy configuration</p></td><td><div><div><p><a href="#ProxyConfiguration">Proxy Configuration</a></p></div></div></td><td><p>Proxy configuration for the connector.</p></td><td></td><td></td></tr><tr><td><p>Connection timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>Connection timeout for the request</p></td><td><p>30</p></td><td></td></tr><tr><td><p>Connection Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Connection timeout unit for the request</p></td><td><p>SECONDS</p></td><td></td></tr><tr><td><p>Client timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>Client timeout for the request</p></td><td><p>30</p></td><td></td></tr><tr><td><p>Client Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Client timeout unit for the request</p></td><td><p>SECONDS</p></td><td></td></tr><tr><td><p>Retrieve Csrf Token</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Enables or disables automatic X-CSRF-Token retrieval before a resource-modifying request, such as a POST request.</p></td><td><p>true</p></td><td></td></tr><tr><td><p>TLS configuration</p></td><td><div><div><p><a href="#Tls">TLS</a></p></div></div></td><td><p>Defines a configuration for TLS, which can be used from both the client and server sides to secure communication for the Mule app. When using the HTTPS protocol, the HTTP communication is secured using TLS or SSL. If HTTPS is configured as the protocol then the user needs to configure at least the keystore in the <code>tls:context</code> child element of the <code>listener-config</code>.</p></td><td><p><code>HTTP</code></p></td><td></td></tr><tr><td><p>Reconnection</p></td><td><div><div><p><a href="#Reconnection">Reconnection</a></p></div></div></td><td><p>When the application is deployed, a connectivity test is performed on all connectors. If set to <code>true</code>, deployment fails if the test doesn’t pass after exhausting the associated reconnection strategy.</p></td><td></td><td></td></tr></tbody></table>

### OAuth 2.0 Client Credentials Authentication

Use OAuth 2.0 to delegate user authentication to the service hosting the user account. For more
information, refer to
[Configuring OAuth 2.0 for Connectors](https://docs.mulesoft.com/connectors/introduction/intro-config-oauth2),
[Configuring OAuth 2.0 for Connectors on CloudHub](https://docs.mulesoft.com/connectors/introduction/intro-config-oauth2-cloudhub),
or [OAuth Support in the SDK](https://docs.mulesoft.com/mule-sdk/latest/oauth).

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Service base URL</p></td><td><div><div><p>String</p></div></div></td><td><p>The base URL of the SAP S/4HANA instance to access from the connector and from which all other endpoints are derived.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Cache Entry TTL</p></td><td><div><div><p>Number</p></div></div></td><td><p>The time to live. The time a cache entry is kept in the cache before being evicted. A value of 0 disables the cache.</p></td><td><p>0</p></td><td></td></tr><tr><td><p>Cache Entry TTL Time Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit for the <strong>Cache Entry TTL</strong> field.</p></td><td><p>MINUTES</p></td><td></td></tr><tr><td><p>EDM Expiration Interval</p></td><td><div><div><p>Number</p></div></div></td><td><p>The interval to check for expired EDM objects in the ObjectStore.</p></td><td><p>30</p></td><td></td></tr><tr><td><p>EDM Expiration Interval Time Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit for the <strong>EDM Expiration Interval</strong> field.</p></td><td><p>MINUTES</p></td><td></td></tr><tr><td><p>Discovery Service Enabled</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Feature switch for automatic service discovery.</p></td><td><p><code>true</code></p></td><td></td></tr><tr><td><p>Service discovery relative path</p></td><td><div><div><p>String</p></div></div></td><td><p>Relative path from the base URL to the endpoint which will be used for automatic services discovery.</p></td><td><p><code>sap/opu/odata/IWFND/CATALOGSERVICE;v=0002/ServiceCollection</code></p></td><td></td></tr><tr><td><p>OData v4 service discovery relative path</p></td><td><div><div><p>String</p></div></div></td><td><p>Relative path from the base URL to the endpoint used for automatic OData v4 service discovery.</p></td><td><p><code>sap/opu/odata4/iwfnd/config/default/iwfnd/catalog/0002/ServiceGroups</code></p></td><td></td></tr><tr><td><p>Scoped service discovery relative path</p></td><td><div><div><p>String</p></div></div></td><td><p>Relative path from the base URL to the endpoint used for automatic services discovery with custom namespaces on cloud instances.</p></td><td><p><code>sap/opu/odata/IWFND/CATALOGSERVICE;v=0002/ScopedServiceCollection</code></p></td><td></td></tr><tr><td><p>Unlisted services directory</p></td><td><div><div><p>String</p></div></div></td><td><p>Common HTTP directory for unlisted services and services declared in <strong>Service Attribute</strong> (if the service URL is not specified). This field enables users to specify service names instead of service URLs in the unlisted services list or enables users to not specify a service URL in <strong>Services Attribute</strong>. It also enables the connector to construct the service URL by using the following format: <code>{base URL parameter}/{this parameter}/{item from unlisted services list or service name from <strong>Service Attribute</strong>}</code>.</p></td><td></td><td></td></tr><tr><td><p>Unlisted services</p></td><td><div><div><p>Array of String</p></div></div></td><td><p>List of services to add to the list of discovered services. Each item in this list must be a valid service URL, or it must be possible to construct a valid service URL with the following format: <code>{base url parameter}/{service directory parameter}/{item from this list}</code>.</p></td><td></td><td></td></tr><tr><td><p>Services attributes</p></td><td><div><div><p>Array of <a href="#ServiceAttribute">Service Attribute</a></p></div></div></td><td><p>List of services that are added to the list of discovered services. With <strong>Service attributes</strong>, you can add new services or override existing services.</p></td><td></td><td></td></tr><tr><td><p>Default headers</p></td><td><div><div><p>Array of <a href="#DefaultHeader">Default Header</a></p></div></div></td><td><p>Default HTTP headers to include in the message.</p></td><td></td><td></td></tr><tr><td><p>Default query parameters</p></td><td><div><div><p>Array of <a href="#DefaultQueryParam">Default Query Param</a></p></div></div></td><td><p>Default query parameters to include in the request.</p></td><td></td><td></td></tr><tr><td><p>Proxy configuration</p></td><td><div><div><p><a href="#ProxyConfiguration">Proxy Configuration</a></p></div></div></td><td><p>Proxy configuration for the connector.</p></td><td></td><td></td></tr><tr><td><p>Connection timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>Connection timeout for the request</p></td><td><p>30</p></td><td></td></tr><tr><td><p>Connection Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Connection timeout unit for the request</p></td><td><p>SECONDS</p></td><td></td></tr><tr><td><p>Client timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>Client timeout for the request</p></td><td><p>30</p></td><td></td></tr><tr><td><p>Client Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Client timeout unit for the request</p></td><td><p>SECONDS</p></td><td></td></tr><tr><td><p>Retrieve Csrf Token</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Enables or disables automatic X-CSRF-Token retrieval before a resource-modifying request, such as a POST request.</p></td><td><p>true</p></td><td></td></tr><tr><td><p>TLS configuration</p></td><td><div><div><p><a href="#Tls">TLS</a></p></div></div></td><td><p>Defines a configuration for TLS, which can be used from both the client and server sides to secure communication for the Mule app. When using the HTTPS protocol, the HTTP communication is secured using TLS or SSL. If HTTPS is configured as the protocol then the user needs to configure at least the keystore in the <code>tls:context</code> child element of the <code>listener-config</code>.</p></td><td><p><code>HTTP</code></p></td><td></td></tr><tr><td><p>Reconnection</p></td><td><div><div><p><a href="#Reconnection">Reconnection</a></p></div></div></td><td><p>When the application is deployed, a connectivity test is performed on all connectors. If set to <code>true</code>, deployment fails if the test doesn’t pass after exhausting the associated reconnection strategy.</p></td><td></td><td></td></tr><tr><td><p>Client Id</p></td><td><div><div><p>String</p></div></div></td><td><p>The OAuth client ID as registered with the service provider.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Client Secret</p></td><td><div><div><p>String</p></div></div></td><td><p>The OAuth client secret as registered with the service provider.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Token Url</p></td><td><div><div><p>String</p></div></div></td><td><p>The service provider’s token endpoint URL.</p></td><td><p><code>https://{host-name}/{oauth-service}/{generate-token-resource}</code></p></td><td></td></tr><tr><td><p>Scopes</p></td><td><div><div><p>String</p></div></div></td><td><p>The OAuth scopes requested during the dance. If not provided, it defaults to those in the annotation.</p></td><td></td><td></td></tr><tr><td><p>Object Store</p></td><td><div><div><p>String</p></div></div></td><td><p>A reference to the object store used to store each resource owner ID’s data. If not specified, Mule automatically provisions the default object store.</p></td><td></td><td></td></tr></tbody></table>

## Supported Operations

- [Batch Create Entity](#BatchCreateEntity)

- [Batch Delete Entity](#BatchDeleteEntity)

- [Batch Execute Function](#BatchExecuteFunction)

- [Batch Get Entity](#BatchGetEntity)

- [Batch Query Entity](#BatchQuery)

- [Batch Update Entity](#BatchUpdateEntity)

- [Batch Upsert Custom Business Object](#BatchUpsertCustomBusinessObject)

- [Create Change Set](#CreateChangeSet)

- [Create Entity](#CreateEntity)

- [Delete Entity](#DeleteEntity)

- [Execute Batch](#ExecuteBatch)

- [Execute Function](#ExecuteFunction)

- [Get Entity by Key](#GetEntity)

- [Initiate Batch](#InitiateBatch)

- [Query](#Query)

- [Unauthorize](#Unauthorize)

- [Update Entity](#UpdateEntity)

## Batch Create Entity

`<s4hana:batch-create-entity>`

This operation adds a create entity request into the batch. This is a dynamic operation that returns
what the OData specification states will be returned by the operation. The result of the operation
will be an empty JSON if this request was not processed by the server successfully. The result will
be available only after executing the **Execute batch** operation. Accessing the result before the
**Execute batch** operation is executed results in an error.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p><a href="#non-repeatable-stream">Non-repeatable Stream</a></p></li></ul></div></div></td><td><p>Configure how Mule processes streams with streaming strategies. Repeatable streams are the default behavior.</p></td><td></td><td></td></tr><tr><td><p>Batch ID</p></td><td><div><div><p>String</p></div></div></td><td><p>Batch identifier</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Change set ID</p></td><td><div><div><p>String</p></div></div></td><td><p>Change set identifier</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Service</p></td><td><div><div><p>String</p></div></div></td><td><p>The type of service. This is defined from the services available in the SAP S/4HANA instance.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Entity type</p></td><td><div><div><p>String</p></div></div></td><td><p>The type of entity over which the operation is executed. This is defined from the types of entities available in the selected service.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Entity</p></td><td><div><div><p>Object</p></div></div></td><td><p>The entity in the SAP S/4HANA instance that is affected. This entity must be of the type defined in the <strong>Entity type</strong> parameter.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Custom headers</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom headers to include in the request. The custom headers specified here overwrite the default headers specified in the configuration.</p></td><td></td><td></td></tr><tr><td><p>Custom query parameters</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom query parameters to include in the request. The custom query parameters specified here overwrite the default query parameters specified in the configuration.</p></td><td></td><td></td></tr><tr><td><p>Response timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>Response timeout for the request. The timeout specified here overwrites the default timeout that is specified in the configuration.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Response timeout unit for the request. The timeout unit specified here overwrites the default timeout unit specified in the configuration.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable in which to store the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr></tbody></table>

### For Configurations

- [Default Configuration](#Config)

### Throws

- S4HANA:CONNECTIVITY

- S4HANA:NO\_SUCH\_BATCH\_ID

- S4HANA:NO\_SUCH\_CHANGE\_SET\_ID

- S4HANA:NO\_SUCH\_ENTITY\_TYPE

- S4HANA:NO\_SUCH\_SERVICE

- S4HANA:RETRY\_EXHAUSTED

## Batch Delete Entity

`<s4hana:batch-delete-entity>`

Adds a delete entity request into the batch.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Batch ID</p></td><td><div><div><p>String</p></div></div></td><td><p>Batch identifier</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Change set ID</p></td><td><div><div><p>String</p></div></div></td><td><p>Change set identifier.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Service</p></td><td><div><div><p>String</p></div></div></td><td><p>The type of service. This is defined from the services available in the SAP S/4HANA instance.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Entity type</p></td><td><div><div><p>String</p></div></div></td><td><p>The type of entity over which the operation is executed. This is defined from the types of entities available in the selected service.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Entity key</p></td><td><div><div><p>Object</p></div></div></td><td><p>The object that identifies the entity sought, which may itself be an object. This is defined by the type of entity selected.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Custom headers</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom headers to include in the request. The custom headers specified here will overwrite the default headers specified in the configuration.</p></td><td></td><td></td></tr><tr><td><p>Custom query parameters</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom query parameters to include in the request. The custom query parameters specified here will overwrite the default query parameters specified in the configuration.</p></td><td></td><td></td></tr><tr><td><p>Response timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>Response timeout for the request. The timeout specified here overwrites the default timeout that is specified in the configuration.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Response timeout unit for the request. The timeout unit specified here overwrites the default timeout unit specified in the configuration.</p></td><td></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

### For Configurations

- [Default Configuration](#Config)

### Throws

- S4HANA:CONNECTIVITY

- S4HANA:INVALID\_KEY

- S4HANA:NO\_SUCH\_BATCH\_ID

- S4HANA:NO\_SUCH\_CHANGE\_SET\_ID

- S4HANA:NO\_SUCH\_ENTITY\_TYPE

- S4HANA:NO\_SUCH\_SERVICE

- S4HANA:RETRY\_EXHAUSTED

## Batch Execute Function

`<s4hana:batch-execute-function>`

This operation adds an execute function request (invoke request) to the batch. The result of the
operation will be an empty JSON if this request was not processed by the server successfully. The
result will be available only after executing the **Execute batch** operation. Accessing the result
before the **Execute batch** operation is executed will cause an error.

You are required to specify the change set identifier for the **Change set ID** parameter only if
**Execute Batch Function** is executed using a POST HTTP method, otherwise do not specify the
changet set identifier.

The connector throws an exception:

- If the change set identifier is not specified and the POST HTTP method is used

- When the change set identifier is specified and the **Execute Batch Function** uses GET HTTP
  method

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p><a href="#non-repeatable-stream">Non-repeatable Stream</a></p></li></ul></div></div></td><td><p>Configure how Mule processes streams with streaming strategies. Repeatable streams are the default behavior.</p></td><td></td><td></td></tr><tr><td><p>Batch ID</p></td><td><div><div><p>String</p></div></div></td><td><p>Batch identifier</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Change set ID</p></td><td><div><div><p>String</p></div></div></td><td><p>Change set identifier</p></td><td></td><td></td></tr><tr><td><p>Service</p></td><td><div><div><p>String</p></div></div></td><td><p>The type of service. This is defined from the services available in the SAP S/4HANA instance.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Function Name</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of the function to execute.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Input parameters</p></td><td><div><div><p>Object</p></div></div></td><td><p>The parameters of the function wrapped into a single object.</p></td><td></td><td></td></tr><tr><td><p>Custom headers</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom headers to include in the request. The custom headers specified here will overwrite the default headers specified in the configuration.</p></td><td></td><td></td></tr><tr><td><p>Custom query parameters</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom query parameters to include in the request. The custom query parameters specified here will overwrite the default query parameters specified in the configuration.</p></td><td></td><td></td></tr><tr><td><p>Response timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>Response timeout for the request. The timeout specified here overwrites the default timeout that is specified in the configuration.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Response timeout unit for the request. The timeout unit specified here overwrites the default timeout unit specified in the configuration.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable to store the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr></tbody></table>

### For Configurations

- [Default Configuration](#Config)

### Throws

- S4HANA:BATCH\_PROCESSING\_ERROR

- S4HANA:CONNECTIVITY

- S4HANA:INVALID\_ENTITY

- S4HANA:INVALID\_FUNCTION\_PARAMETER

- S4HANA:NO\_SUCH\_BATCH\_ID

- S4HANA:NO\_SUCH\_CHANGE\_SET\_ID

- S4HANA:NO\_SUCH\_FUNCTION

- S4HANA:NO\_SUCH\_SERVICE

- S4HANA:RETRY\_EXHAUSTED

## Batch Get Entity

`<s4hana:batch-get-entity>`

Adds a query operation request with a defined key into the batch. This is a dynamic operation,
returning whatever the OData specification states will be returned by the operation. Result of the
operation will be an empty JSON if this request was not processed by the server successfully. The
result will be available only after the Execute batch operation is executed. Accessing the result
before the Execute batch operation is executed will lead to an error.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p><a href="#non-repeatable-stream">Non-repeatable Stream</a></p></li></ul></div></div></td><td><p>Configure how Mule processes streams with streaming strategies. Repeatable streams are the default behavior.</p></td><td></td><td></td></tr><tr><td><p>Batch ID</p></td><td><div><div><p>String</p></div></div></td><td><p>Batch identifier</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Service</p></td><td><div><div><p>String</p></div></div></td><td><p>The type of service. This is defined from the services available in the SAP S/4HANA instance.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Entity type</p></td><td><div><div><p>String</p></div></div></td><td><p>The type of entity over which the operation is executed. This is defined from the types of entities available in the selected service.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Returned Fields</p></td><td><div><div><p>String</p></div></div></td><td><p>Comma-separated list of selection clauses. Each selection clause may be a Property name, Navigation Property name, or the "*" character. The "*" syntax causes all Properties on an Entry to be included without traversing associations. Use forward slash "/" to select fields of expanded navigation properties. If no field is selected, then all fields are returned.</p></td><td></td><td></td></tr><tr><td><p>Expanded properties</p></td><td><div><div><p>String</p></div></div></td><td><p>Comma-separated list of Navigation Properties. Additionally, each Navigation Property can be followed by a forward slash and another Navigation Property to enable identification of a multi-level relationship. Properties of the expanded navigation property will not be part of the payload unless selected.</p></td><td></td><td></td></tr><tr><td><p>Entity key</p></td><td><div><div><p>Object</p></div></div></td><td><p>The object that identifies the entity sought, which may itself be an object. This is defined by the type of entity selected.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Custom headers</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom headers to include in the request. The custom headers specified here will overwrite the default headers specified in the configuration.</p></td><td></td><td></td></tr><tr><td><p>Custom query parameters</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom query parameters to include in the request. The custom query parameters specified here will overwrite the default query parameters specified in the configuration.</p></td><td></td><td></td></tr><tr><td><p>Response timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>Response timeout for the request. The timeout specified here overwrites the default timeout that is specified in the configuration.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Response timeout unit for the request. The timeout unit specified here overwrites the default timeout unit specified in the configuration.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable to store the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr></tbody></table>

### For Configurations

- [Default Configuration](#Config)

### Throws

- S4HANA:CONNECTIVITY

- S4HANA:INVALID\_KEY

- S4HANA:NO\_SUCH\_BATCH\_ID

- S4HANA:NO\_SUCH\_ENTITY\_TYPE

- S4HANA:NO\_SUCH\_SERVICE

- S4HANA:RETRY\_EXHAUSTED

## Batch Query Entity

`<s4hana:batch-query>`

Adds a query operation request into the batch, filtering the results by the parameters defined. If
no filter is added, then all results will be listed. Result of the operation will be an empty JSON
if this request was not processed by the server successfully. The result will be available only
after the Execute batch operation is executed. Accessing the result before the Execute batch
operation is executed will lead to an error.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p><a href="#non-repeatable-stream">Non-repeatable Stream</a></p></li></ul></div></div></td><td><p>Configure how Mule processes streams with streaming strategies. Repeatable streams are the default behavior.</p></td><td></td><td></td></tr><tr><td><p>Batch ID</p></td><td><div><div><p>String</p></div></div></td><td><p>Batch identifier</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Service</p></td><td><div><div><p>String</p></div></div></td><td><p>The type of service. This is defined from the services available in the SAP S/4HANA instance.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Entity type</p></td><td><div><div><p>String</p></div></div></td><td><p>The type of entity over which the operation is executed. This is defined from the types of entities available in the selected service.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Returned Fields</p></td><td><div><div><p>String</p></div></div></td><td><p>Comma-separated list of selection clauses. Each selection clause may be a Property name, Navigation Property name, or the "*" character. The "*" syntax causes all Properties on an Entry to be included without traversing associations. Use forward slash "/" to select fields of expanded navigation properties. If no field is selected, then all fields are returned.</p></td><td></td><td></td></tr><tr><td><p>Expanded properties</p></td><td><div><div><p>String</p></div></div></td><td><p>Comma-separated list of Navigation Properties. Additionally each Navigation Property can be followed by a forward slash and another Navigation Property to enable identification of a multi-level relationship. Properties of expanded navigation property will not be part of the payload unless selected.</p></td><td></td><td></td></tr><tr><td><p>Filter</p></td><td><div><div><p>String</p></div></div></td><td><p>The condition to filter the resulting list of entities.</p></td><td></td><td></td></tr><tr><td><p>Order by</p></td><td><div><div><p>String</p></div></div></td><td><p>Allows information to be requested in either ascending or descending order by using the <code>asc</code> or <code>desc</code> suffixes. If <code>asc</code> or <code>desc</code> are not specified, then the resources will be ordered in ascending order.</p></td><td><p><code>asc</code></p></td><td></td></tr><tr><td><p>Maximum returned elements</p></td><td><div><div><p>Number</p></div></div></td><td><p>Limits the number of records to be retrieved by this query.</p></td><td></td><td></td></tr><tr><td><p>Skipped record amount</p></td><td><div><div><p>Number</p></div></div></td><td><p>The number of records to skip before starting to return results.</p></td><td><p><code>0</code></p></td><td></td></tr><tr><td><p>Custom headers</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom headers to include in the request. The custom headers specified here will overwrite the default headers specified in the configuration.</p></td><td></td><td></td></tr><tr><td><p>Custom query parameters</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom query parameters that the request will include. The ones specified here will overwrite the default ones specified in the config.</p></td><td></td><td></td></tr><tr><td><p>Response timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>Response timeout for the request. The timeout specified here overwrites the default timeout that is specified in the configuration.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Response timeout unit for the request. The timeout unit specified here overwrites the default timeout unit specified in the configuration.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable to store the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr></tbody></table>

### For Configurations

- [Default Configuration](#Config)

### Throws

- S4HANA:CONNECTIVITY

- S4HANA:NO\_SUCH\_BATCH\_ID

- S4HANA:RETRY\_EXHAUSTED

## Batch Update Entity

`<s4hana:batch-update-entity>`

Adds an update entity request into the batch. This operation works through a PATCH request. This
means that any fields that are missing will not be updated.

> [!NOTE] Users cannot specify custom namespaces for custom business objects.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Batch ID</p></td><td><div><div><p>String</p></div></div></td><td><p>Batch identifier</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Change set ID</p></td><td><div><div><p>String</p></div></div></td><td><p>Change set identifier</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Service</p></td><td><div><div><p>String</p></div></div></td><td><p>The type of service. This is defined from the services available in the SAP S/4HANA instance.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Entity type</p></td><td><div><div><p>String</p></div></div></td><td><p>The type of entity over which the operation is executed. This is defined from the types of entities available in the selected service.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Entity</p></td><td><div><div><p>Object</p></div></div></td><td><p>The entity to be affected in the SAP S/4HANA instance. This entity must be of the type defined in the type parameter.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Custom headers</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom headers to include in the request. The custom headers specified here will overwrite the default headers specified in the configuration.</p></td><td></td><td></td></tr><tr><td><p>Custom query parameters</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom query parameters that the request will include. The ones specified here will overwrite the default ones specified in the config.</p></td><td></td><td></td></tr><tr><td><p>Response timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>Response timeout for the request. The timeout specified here overwrites the default timeout that is specified in the configuration.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Response timeout unit for the request. The timeout unit specified here overwrites the default timeout unit specified in the configuration.</p></td><td></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### For Configurations

- [Default Configuration](#Config)

### Throws

- S4HANA:CONNECTIVITY

- S4HANA:INVALID\_KEY

- S4HANA:NO\_SUCH\_BATCH\_ID

- S4HANA:NO\_SUCH\_CHANGE\_SET\_ID

- S4HANA:NO\_SUCH\_ENTITY\_TYPE

- S4HANA:NO\_SUCH\_SERVICE

- S4HANA:RESOURCE\_NOT\_FOUND

- S4HANA:RETRY\_EXHAUSTED

## Batch Upsert Custom Business Object

`<s4hana:batch-upsert-custom-business-object>`

This operation supports upsert for custom business objects.

> [!NOTE] Users cannot specify custom namespaces for custom business objects.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>Name of the configuration to use to execute this component.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configures how Mule processes streams. The default is to use repeatable streams.</p></td><td></td><td></td></tr><tr><td><p>Batch ID</p></td><td><div><div><p>String</p></div></div></td><td><p>Batch identifier.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Change set ID</p></td><td><div><div><p>String</p></div></div></td><td><p>Change set identifier.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Service</p></td><td><div><div><p>String</p></div></div></td><td><p>Type of service. This is defined from the services available in the SAP S/4HANA instance.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Entity type</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the entity type to execute.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Entity</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom business object entity of the entity type wrapped into a single object.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr><tr><td><p>Custom headers</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom headers that the request includes. The custom headers specified here overwrite the default headers specified in the configuration.</p></td><td></td><td></td></tr><tr><td><p>Custom query parameters</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom query parameters that the request includes. The custom query parameters specified here overwrite the default query parameters specified in the configuration.</p></td><td></td><td></td></tr><tr><td><p>Response timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>How long Mule waits for a response to complete before the request times out.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit for the <strong>Response Timeout</strong> field.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong> field.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>Retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr></tbody></table>

### For Configurations

- [Default Configuration](#Config)

### Throws

- S4HANA:CONNECTIVITY

- S4HANA:NO\_SUCH\_BATCH\_ID

- S4HANA:NO\_SUCH\_CHANGE\_SET\_ID

- S4HANA:NO\_SUCH\_SERVICE

- S4HANA:RESOURCE\_NOT\_FOUND

- S4HANA:RETRY\_EXHAUSTED

## Create Change Set

`<s4hana:create-change-set>`

Creates a new change set in the batch and returns its identifier.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Batch ID</p></td><td><div><div><p>String</p></div></div></td><td><p>Batch identifier</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable to store the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr></tbody></table>

### For Configurations

- [Default Configuration](#Config)

### Throws

- S4HANA:CONNECTIVITY

- S4HANA:NO\_SUCH\_BATCH\_ID

- S4HANA:RETRY\_EXHAUSTED

## Create Entity

`<s4hana:create-entity>`

Executes a create operation within the connected SAP S/4HANA instance. This is a dynamic operation,
returning whatever the OData specification states will be returned by the operation.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Service</p></td><td><div><div><p>String</p></div></div></td><td><p>The type of service. This is defined from the services available in the SAP S/4HANA instance.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Entity type</p></td><td><div><div><p>String</p></div></div></td><td><p>The type of entity over which the operation is executed. This is defined from the types of entities available in the selected service.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Entity</p></td><td><div><div><p>Object</p></div></div></td><td><p>The entity to be affected in the SAP S/4HANA instance. This entity must be of the type defined in the type parameter.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Custom headers</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom headers to include in the request. The custom headers specified here will overwrite the default headers specified in the configuration.</p></td><td></td><td></td></tr><tr><td><p>Custom query parameters</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom query parameters that the request will include. The ones specified here will overwrite the default ones specified in the config.</p></td><td></td><td></td></tr><tr><td><p>Response timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>Response timeout for the request. The timeout specified here overwrites the default timeout that is specified in the configuration.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Response timeout unit for the request. The timeout unit specified here overwrites the default timeout unit specified in the configuration.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable to store the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Object</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#ResponseAttributes">Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Default Configuration](#Config)

### Throws

- S4HANA:CONNECTIVITY

- S4HANA:INVALID\_ENTITY

- S4HANA:INVALID\_KEY

- S4HANA:NO\_SUCH\_ENTITY\_KEY

- S4HANA:NO\_SUCH\_ENTITY\_TYPE

- S4HANA:NO\_SUCH\_SERVICE

- S4HANA:RETRY\_EXHAUSTED

- S4HANA:SERVER\_ERROR

- S4HANA:TIMEOUT

- S4HANA:UNAUTHORIZED

## Delete Entity

`<s4hana:delete-entity>`

Executes a delete operation within the connected SAP S/4HANA instance.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Service</p></td><td><div><div><p>String</p></div></div></td><td><p>The type of service. This is defined from the services available in the SAP S/4HANA instance.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Entity type</p></td><td><div><div><p>String</p></div></div></td><td><p>The type of entity over which the operation is executed. This is defined from the types of entities available in the selected service.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Entity key</p></td><td><div><div><p>Object</p></div></div></td><td><p>The object that identifies the entity sought, which may itself be an object. This is defined by the type of entity selected.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Custom headers</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom headers to include in the request. The custom headers specified here will overwrite the default headers specified in the configuration.</p></td><td></td><td></td></tr><tr><td><p>Custom query parameters</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom query parameters that the request will include. The ones specified here will overwrite the default ones specified in the config.</p></td><td></td><td></td></tr><tr><td><p>Response timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>Response timeout for the request. The timeout specified here overwrites the default timeout that is specified in the configuration.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Response timeout unit for the request. The timeout unit specified here overwrites the default timeout unit specified in the configuration.</p></td><td></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

### For Configurations

- [Default Configuration](#Config)

### Throws

- S4HANA:CONNECTIVITY

- S4HANA:INVALID\_ENTITY

- S4HANA:INVALID\_KEY

- S4HANA:NO\_SUCH\_ENTITY\_KEY

- S4HANA:NO\_SUCH\_ENTITY\_TYPE

- S4HANA:NO\_SUCH\_SERVICE

- S4HANA:RETRY\_EXHAUSTED

- S4HANA:SERVER\_ERROR

- S4HANA:TIMEOUT

- S4HANA:UNAUTHORIZED

## Execute Batch

`<s4hana:execute-batch>`

Executes the batch and returns a summary containing results for all requests of the batch. After
this operation is successfully executed, it will be possible to read a detailed result of each batch
operation which was a part of this batch.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Service</p></td><td><div><div><p>String</p></div></div></td><td><p>The SAP S/4HANA’s service.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Batch ID</p></td><td><div><div><p>String</p></div></div></td><td><p>Batch identifier</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Custom headers</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom headers to include in the request. The custom headers specified here will overwrite the default headers specified in the configuration.</p></td><td></td><td></td></tr><tr><td><p>Custom query parameters</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom query parameters that the request will include. The ones specified here will overwrite the default ones specified in the config.</p></td><td></td><td></td></tr><tr><td><p>Response timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>Response timeout for the request. The timeout specified here overwrites the default timeout that is specified in the configuration.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Response timeout unit for the request. The timeout unit specified here overwrites the default timeout unit specified in the configuration.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable to store the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p><a href="#BulkOperationResult">Bulk Operation Result</a></p></td></tr></tbody></table>

### For Configurations

- [Default Configuration](#Config)

### Throws

- S4HANA:BATCH\_PROCESSING\_ERROR

- S4HANA:CONNECTIVITY

- S4HANA:NO\_SUCH\_BATCH\_ID

- S4HANA:NO\_SUCH\_SERVICE

- S4HANA:RETRY\_EXHAUSTED

## Execute Function

`<s4hana:execute-function>`

Executes an OData-defined function in the SAP S/4HANA instance.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Service</p></td><td><div><div><p>String</p></div></div></td><td><p>The type of service. This is defined from the services available in the SAP S/4HANA instance.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Function Name</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of the function to execute.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Input parameters</p></td><td><div><div><p>Object</p></div></div></td><td><p>The parameters of the function wrapped into a single object.</p></td><td></td><td></td></tr><tr><td><p>Custom headers</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom headers to include in the request. The custom headers specified here will overwrite the default headers specified in the configuration.</p></td><td></td><td></td></tr><tr><td><p>Custom query parameters</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom query parameters that the request will include. The ones specified here will overwrite the default ones specified in the config.</p></td><td></td><td></td></tr><tr><td><p>Response timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>Response timeout for the request. The timeout specified here overwrites the default timeout that is specified in the configuration.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Response timeout unit for the request. The timeout unit specified here overwrites the default timeout unit specified in the configuration.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable to store the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#ResponseAttributes">Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Default Configuration](#Config)

### Throws

- S4HANA:CONNECTIVITY

- S4HANA:INVALID\_FUNCTION\_PARAMETER

- S4HANA:NO\_SUCH\_FUNCTION

- S4HANA:NO\_SUCH\_SERVICE

- S4HANA:RETRY\_EXHAUSTED

- S4HANA:SERVER\_ERROR

- S4HANA:TIMEOUT

- S4HANA:UNAUTHORIZED

## Get Entity by Key

`<s4hana:get-entity>`

Executes a retrieve operation on the SAP S/4HANA instance filtering the result by key. If no
elements are found an error is thrown.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Service</p></td><td><div><div><p>String</p></div></div></td><td><p>The type of service. This is defined from the services available in the SAP S/4HANA instance.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Entity type</p></td><td><div><div><p>String</p></div></div></td><td><p>The type of entity over which the operation is executed. This is defined from the types of entities available in the selected service.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Returned Fields</p></td><td><div><div><p>String</p></div></div></td><td><p>Comma-separated list of selection clauses. Each selection clause may be a Property name, Navigation Property name, or the "*" character. The "*" syntax causes all Properties on an Entry to be included without traversing associations. Use forward slash "/" to select fields of expanded navigation properties. If no field is selected, then all fields are returned.</p></td><td></td><td></td></tr><tr><td><p>Expanded properties</p></td><td><div><div><p>String</p></div></div></td><td><p>Comma-separated list of Navigation Properties. Additionally each Navigation Property can be followed by a forward slash and another Navigation Property to enable identifying a multi-level relationship. Properties of expanded navigation property will not be part of the payload unless selected.</p></td><td></td><td></td></tr><tr><td><p>Entity key</p></td><td><div><div><p>Object</p></div></div></td><td><p>The object that identifies the entity sought, which may itself be an object. This is defined by the type of entity selected.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Custom headers</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom headers to include in the request. The custom headers specified here will overwrite the default headers specified in the configuration.</p></td><td></td><td></td></tr><tr><td><p>Custom query parameters</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom query parameters that the request will include. The ones specified here will overwrite the default ones specified in the config.</p></td><td></td><td></td></tr><tr><td><p>Response timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>Response timeout for the request. The timeout specified here overwrites the default timeout that is specified in the configuration.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Response timeout unit for the request. The timeout unit specified here overwrites the default timeout unit specified in the configuration.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable to store the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Object</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#ResponseAttributes">Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Default Configuration](#Config)

### Throws

- S4HANA:CONNECTIVITY

- S4HANA:INVALID\_ENTITY

- S4HANA:INVALID\_KEY

- S4HANA:NO\_SUCH\_ENTITY\_FIELD

- S4HANA:NO\_SUCH\_ENTITY\_KEY

- S4HANA:NO\_SUCH\_ENTITY\_TYPE

- S4HANA:NO\_SUCH\_NAVIGATION\_PROPERTY

- S4HANA:NO\_SUCH\_SERVICE

- S4HANA:RETRY\_EXHAUSTED

- S4HANA:SERVER\_ERROR

- S4HANA:TIMEOUT

- S4HANA:UNAUTHORIZED

## Initiate Batch

`<s4hana:initiate-batch>`

Prepares a new batch and returns its identifier.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable to store the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr></tbody></table>

### For Configurations

- [Default Configuration](#Config)

### Throws

- S4HANA:CONNECTIVITY

- S4HANA:RETRY\_EXHAUSTED

## Query

`<s4hana:query>`

Executes a retrieve operation on the SAP S/4HANA instance filtering the results by the parameters
defined. If no filter is added, then all results will be listed. This is a paginated operation.

> [!NOTE] You must enable pagination support in your SAP S/4HANA instance to use this operation.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryIterable">Repeatable In Memory Iterable</a></p></li><li><p><a href="#RepeatableFileStoreIterable">Repeatable File Store Iterable</a></p></li><li><p>non-repeatable-iterable</p></li></ul></div></div></td><td><p>Configure how Mule processes streams with streaming strategies. Repeatable streams are the default behavior.</p></td><td></td><td></td></tr><tr><td><p>Service</p></td><td><div><div><p>String</p></div></div></td><td><p>The type of service. This is defined from the services available in the SAP S/4HANA instance.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Entity type</p></td><td><div><div><p>String</p></div></div></td><td><p>The type of entity over which the operation is executed. This is defined from the types of entities available in the selected service.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Returned Fields</p></td><td><div><div><p>String</p></div></div></td><td><p>Comma-separated list of selection clauses. Each selection clause may be a Property name, Navigation Property name, or the "*" character. The "*" syntax causes all Properties on an Entry to be included without traversing associations. Use forward slash "/" to select fields of expanded navigation properties. If no field is selected, then all fields are returned.</p></td><td></td><td></td></tr><tr><td><p>Expanded properties</p></td><td><div><div><p>String</p></div></div></td><td><p>Comma-separated list of Navigation Properties. Additionally each Navigation Property can be followed by a forward slash and another Navigation Property to enable identifying a multi-level relationship. Properties of expanded navigation property will not be part of the payload unless selected.</p></td><td></td><td></td></tr><tr><td><p>Filter</p></td><td><div><div><p>String</p></div></div></td><td><p>The condition to filter the resulting list of entities.</p></td><td></td><td></td></tr><tr><td><p>Order by</p></td><td><div><div><p>String</p></div></div></td><td><p>Allows to request information in either ascending or descending order by using the ?asc? or ?desc? suffixes. If asc or desc not specified, then the resources will be ordered in ascending order.</p></td><td></td><td></td></tr><tr><td><p>Maximum returned elements</p></td><td><div><div><p>Number</p></div></div></td><td><p>Limits the amount of records to be retrieved by this query.</p></td><td></td><td></td></tr><tr><td><p>Skipped record amount</p></td><td><div><div><p>Number</p></div></div></td><td><p>The amount of records to skip before starting returning results.</p></td><td><p>0</p></td><td></td></tr><tr><td><p>Page size</p></td><td><div><div><p>Number</p></div></div></td><td><p>The size of the pages retrieved by the query.</p></td><td><p>100</p></td><td></td></tr><tr><td><p>Legacy Pagination</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Enable users to use the legacy pagination of version 2.6.2 or earlier.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Custom headers</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom headers to include in the request. The custom headers specified here will overwrite the default headers specified in the configuration.</p></td><td></td><td></td></tr><tr><td><p>Custom query parameters</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom query parameters that the request will include. The ones specified here will overwrite the default ones specified in the config.</p></td><td></td><td></td></tr><tr><td><p>Response timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>Response timeout for the request. The timeout specified here overwrites the default timeout that is specified in the configuration.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Response timeout unit for the request. The timeout unit specified here overwrites the default timeout unit specified in the configuration.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable in which to store the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Array of Object</p></td></tr></tbody></table>

### For Configurations

- [Default Configuration](#Config)

### Throws

- S4HANA:INVALID\_ENTITY

- S4HANA:INVALID\_FILTER

- S4HANA:INVALID\_KEY

- S4HANA:INVALID\_PAGE\_SIZE

- S4HANA:INVALID\_SKIP\_SIZE

- S4HANA:INVALID\_TOP\_SIZE

- S4HANA:NO\_SUCH\_ENTITY\_FIELD

- S4HANA:NO\_SUCH\_ENTITY\_KEY

- S4HANA:NO\_SUCH\_ENTITY\_TYPE

- S4HANA:NO\_SUCH\_NAVIGATION\_PROPERTY

- S4HANA:NO\_SUCH\_SERVICE

- S4HANA:NO\_SUCH\_SORTING\_FIELD

- S4HANA:SERVER\_ERROR

- S4HANA:TIMEOUT

- S4HANA:UNAUTHORIZED

## Unauthorize

`<s4hana:unauthorize>`

Deletes all the access token information of a given resource owner ID so that it’s impossible to
execute any operation for that user without repeating the authorization dance.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr></tbody></table>

### For Configurations

- [Default Configuration](#Config)

## Update Entity

`<s4hana:update-entity>`

Executes an update operation within the connected SAP S/4HANA instance. This operation will work
through PATCH requests. This means that any fields that are missing will not be updated.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Service</p></td><td><div><div><p>String</p></div></div></td><td><p>The type of service. This is defined from the services available in the SAP S/4HANA instance.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Entity type</p></td><td><div><div><p>String</p></div></div></td><td><p>The type of entity over which the operation is executed. This is defined from the types of entities available in the selected service.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Entity</p></td><td><div><div><p>Object</p></div></div></td><td><p>The entity in the SAP S/4HANA instance that is affected. This entity must be of the type defined in the type parameter.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Custom headers</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom headers to include in the request. The custom headers specified here will overwrite the default headers specified in the configuration.</p></td><td></td><td></td></tr><tr><td><p>Custom query parameters</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom query parameters to include in the request. The custom query parameters specified here overwrite the default query parameters that are specified in the configuration.</p></td><td></td><td></td></tr><tr><td><p>Response timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>Response timeout for the request. The timeout specified here overwrites the default timeout that is specified in the configuration.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Response timeout unit for the request. The timeout unit specified here overwrites the default timeout unit specified in the configuration.</p></td><td></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### For Configurations

- [Default Configuration](#Config)

### Throws

- S4HANA:CONNECTIVITY

- S4HANA:INVALID\_ENTITY

- S4HANA:INVALID\_KEY

- S4HANA:NO\_SUCH\_ENTITY\_KEY

- S4HANA:NO\_SUCH\_ENTITY\_TYPE

- S4HANA:NO\_SUCH\_SERVICE

- S4HANA:RETRY\_EXHAUSTED

- S4HANA:SERVER\_ERROR

- S4HANA:TIMEOUT

- S4HANA:UNAUTHORIZED

## Types

### Service Attribute

Specify additional details about services with namespaces as a separate configuration.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Service Name</p></td><td><div><div><p>String</p></div></div></td><td><p>Service name, which is usually the title in the service catalog. If the URL contains a version suffix, the service name is the part of the URL after the last <code>/</code>. For example, if the URL is <code>{base URL parameter}/sap/opu/odata/sap/SERVICE_NAME;v=0002</code>, the service name is <code>SERVICE_NAME;v=0002</code>. The service name for OData API v4 is different.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Service Url</p></td><td><div><div><p>String</p></div></div></td><td><p>URL to the service.</p></td><td></td><td></td></tr><tr><td><p>Namespace</p></td><td><div><div><p>String</p></div></div></td><td><p>Custom namespace for the service, if applicable.</p></td><td></td><td></td></tr></tbody></table>

### Default Header

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Key</p></td><td><div><div><p>String</p></div></div></td><td><p>The key</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Value</p></td><td><div><div><p>String</p></div></div></td><td><p>The value</p></td><td></td><td><p>x</p></td></tr></tbody></table>

### Default Query Param

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Key</p></td><td><div><div><p>String</p></div></div></td><td><p>The key</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Value</p></td><td><div><div><p>String</p></div></div></td><td><p>The value</p></td><td></td><td><p>x</p></td></tr></tbody></table>

### Proxy Configuration

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Host</p></td><td><div><div><p>String</p></div></div></td><td><p>Host where the proxy requests is sent.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Port</p></td><td><div><div><p>Number</p></div></div></td><td><p>Port where the proxy requests is sent.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Username</p></td><td><div><div><p>String</p></div></div></td><td><p>The username to authenticate against the proxy.</p></td><td></td><td></td></tr><tr><td><p>Password</p></td><td><div><div><p>String</p></div></div></td><td><p>The password to authenticate against the proxy.</p></td><td></td><td></td></tr><tr><td><p>Non Proxy Hosts</p></td><td><div><div><p>Array of String</p></div></div></td><td><p>A list of hosts against which the proxy should not be used.</p></td><td></td><td></td></tr><tr><td><p>Ntlm Domain</p></td><td><div><div><p>String</p></div></div></td><td><p>The domain to authenticate against the proxy.</p></td><td></td><td></td></tr></tbody></table>

### TLS

Defines a configuration for TLS, which can be used from both the client and server sides to secure
communication for the Mule app. When using the HTTPS protocol, the HTTP communication is secured
using TLS or SSL. If HTTPS is configured as the protocol then the user needs to configure at least
the keystore in the `tls:context` child element of the `listener-config`.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Enabled Protocols</p></td><td><div><div><p>String</p></div></div></td><td><p>A comma-separated list of protocols enabled for this context.</p></td><td></td><td></td></tr><tr><td><p>Enabled Cipher Suites</p></td><td><div><div><p>String</p></div></div></td><td><p>A comma-separated list of cipher suites enabled for this context.</p></td><td></td><td></td></tr><tr><td><p>Trust Store</p></td><td><div><div><p><a href="#TrustStore">Truststore</a></p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Key Store</p></td><td><div><div><p><a href="#KeyStore">Keystore</a></p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Revocation Check</p></td><td><div><div><ul><li><p><a href="#StandardRevocationCheck">Standard Revocation Check</a></p></li><li><p><a href="#CustomOcspResponder">Custom OCSP Responder</a></p></li><li><p><a href="#CrlFile">CRL File</a></p></li></ul></div></div></td><td></td><td></td><td></td></tr></tbody></table>

### Truststore

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Path</p></td><td><div><div><p>String</p></div></div></td><td><p>The location (which will be resolved relative to the current classpath and file system, if possible) of the truststore.</p></td><td></td><td></td></tr><tr><td><p>Password</p></td><td><div><div><p>String</p></div></div></td><td><p>The password used to protect the truststore.</p></td><td></td><td></td></tr><tr><td><p>Type</p></td><td><div><div><p>String</p></div></div></td><td><p>The type of store used.</p></td><td></td><td></td></tr><tr><td><p>Algorithm</p></td><td><div><div><p>String</p></div></div></td><td><p>The algorithm used by the truststore.</p></td><td></td><td></td></tr><tr><td><p>Insecure</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>If <code>true</code>, no certificate validations will be performed, rendering connections vulnerable to attacks. Use at your own risk.</p></td><td></td><td></td></tr></tbody></table>

### Keystore

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Path</p></td><td><div><div><p>String</p></div></div></td><td><p>The location (which will be resolved relative to the current classpath and file system, if possible) of the keystore.</p></td><td></td><td></td></tr><tr><td><p>Type</p></td><td><div><div><p>String</p></div></div></td><td><p>The type of store used.</p></td><td></td><td></td></tr><tr><td><p>Alias</p></td><td><div><div><p>String</p></div></div></td><td><p>When the keystore contains many private keys, this attribute indicates the alias of the key that should be used. If not defined, the first key in the file will be used by default.</p></td><td></td><td></td></tr><tr><td><p>Key Password</p></td><td><div><div><p>String</p></div></div></td><td><p>The password used to protect the private key.</p></td><td></td><td></td></tr><tr><td><p>Password</p></td><td><div><div><p>String</p></div></div></td><td><p>The password used to protect the keystore.</p></td><td></td><td></td></tr><tr><td><p>Algorithm</p></td><td><div><div><p>String</p></div></div></td><td><p>The algorithm used by the keystore.</p></td><td></td><td></td></tr></tbody></table>

### Standard Revocation Check

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Only End Entities</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Only verify the last element of the certificate chain.</p></td><td></td><td></td></tr><tr><td><p>Prefer Crls</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Try CRL instead of OCSP first.</p></td><td></td><td></td></tr><tr><td><p>No Fallback</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Do not use the secondary checking method (the one not selected before).</p></td><td></td><td></td></tr><tr><td><p>Soft Fail</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Avoid verification failure when the revocation server can not be reached or is busy.</p></td><td></td><td></td></tr></tbody></table>

### Custom OCSP Responder

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Url</p></td><td><div><div><p>String</p></div></div></td><td><p>The URL of the OCSP responder.</p></td><td></td><td></td></tr><tr><td><p>Cert Alias</p></td><td><div><div><p>String</p></div></div></td><td><p>Alias of the signing certificate for the OCSP response (must be in the truststore), if present.</p></td><td></td><td></td></tr></tbody></table>

### CRL File

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Path</p></td><td><div><div><p>String</p></div></div></td><td><p>The path to the CRL file.</p></td><td></td><td></td></tr></tbody></table>

### Reconnection

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Fails Deployment</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>When the application is deployed, a connectivity test is performed on all connectors. If set to true, deployment fails if the test doesn’t pass after exhausting the associated reconnection strategy.</p></td><td></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>The reconnection strategy to use.</p></td><td></td><td></td></tr></tbody></table>

### Reconnect

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Frequency</p></td><td><div><div><p>Number</p></div></div></td><td><p>How often in milliseconds to reconnect.</p></td><td></td><td></td></tr><tr><td><p>Blocking</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>If <code>false</code>, the reconnection strategy will run in a separate, non-blocking thread.</p></td><td></td><td></td></tr><tr><td><p>Count</p></td><td><div><div><p>Number</p></div></div></td><td><p>How many reconnection attempts to make.</p></td><td></td><td></td></tr></tbody></table>

### Reconnect Forever

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Frequency</p></td><td><div><div><p>Number</p></div></div></td><td><p>How often in milliseconds to reconnect.</p></td><td></td><td></td></tr><tr><td><p>Blocking</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>If <code>false</code>, the reconnection strategy will run in a separate, non-blocking thread.</p></td><td></td><td></td></tr></tbody></table>

### Expiration Policy

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Max Idle Time</p></td><td><div><div><p>Number</p></div></div></td><td><p>A scalar time value for the maximum amount of time a dynamic configuration instance should be allowed to be idle before it’s considered eligible for expiration.</p></td><td></td><td></td></tr><tr><td><p>Time Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>A time unit that qualifies the maxIdleTime attribute</p></td><td></td><td></td></tr></tbody></table>

### Repeatable In Memory Stream

When streaming in this mode, Mule does not use the disk to buffer the contents. If you exceed the
buffer size, the message fails.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Initial Buffer Size</p></td><td><div><div><p>Number</p></div></div></td><td><p>The amount of memory that will be allocated to consume the stream and provide random access to it. If the stream contains more data than can be fit into this buffer, then the buffer expands according to the bufferSizeIncrement attribute, with an upper limit of maxInMemorySize.</p></td><td></td><td></td></tr><tr><td><p>Buffer Size Increment</p></td><td><div><div><p>Number</p></div></div></td><td><p>This specifies how much the buffer size expands if it exceeds its initial size. Setting a value of zero or lower means that the buffer should not expand, meaning that a STREAM_MAXIMUM_SIZE_EXCEEDED error is raised when the buffer gets full.</p></td><td></td><td></td></tr><tr><td><p>Max Buffer Size</p></td><td><div><div><p>Number</p></div></div></td><td><p>The maximum amount of memory to use. If more than that is used then a STREAM_MAXIMUM_SIZE_EXCEEDED error is raised. A value lower than or equal to zero means no limit.</p></td><td></td><td></td></tr><tr><td><p>Buffer Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>BYTE</p></li><li><p>KB</p></li><li><p>MB</p></li><li><p>GB</p></li></ul></div></div></td><td><p>The unit in which all these attributes are expressed</p></td><td></td><td></td></tr></tbody></table>

### Repeatable File Store Stream

File store repeatable streams require buffering, and there are different buffering strategies. Mule
keeps a portion of contents in memory. If the stream contents are larger than the configured buffer
size, Mule backs up the buffer’s content to disk and then clears the memory.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>In Memory Size</p></td><td><div><div><p>Number</p></div></div></td><td><p>Defines the maximum memory that the stream should use to keep data in memory. If more than that is consumed then it will start to buffer the content on disk.</p></td><td></td><td></td></tr><tr><td><p>Buffer Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>BYTE</p></li><li><p>KB</p></li><li><p>MB</p></li><li><p>GB</p></li></ul></div></div></td><td><p>The unit in which maxInMemorySize is expressed</p></td><td></td><td></td></tr></tbody></table>

### Non-repeatable Stream

You can disable the repeatable stream functionality and use non-repeatable streams, which can have
less performance overhead, memory use, and cost.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Transactional Action</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>ALWAYS_JOIN</p></li><li><p>JOIN_IF_POSSIBLE</p></li><li><p>NOT_SUPPORTED</p></li></ul></div></div></td><td><div><div><p>The type of joining action that operations can take regarding transactions.</p></div></div></td><td><div><div><p><code>JOIN_IF_POSSIBLE</code></p></div></div></td><td><div></div></td></tr></tbody></table>

### Response Attributes

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Headers</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Status Code</p></td><td><div><div><p>Number</p></div></div></td><td></td><td></td><td></td></tr></tbody></table>

### Bulk Operation Result

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Id</p></td><td><div><div><p>Any</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Items</p></td><td><div><div><p>Array of <a href="#BulkItem">Bulk Item</a></p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Successful</p></td><td><div><div><p>Boolean</p></div></div></td><td></td><td></td><td></td></tr></tbody></table>

### Bulk Item

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Exception</p></td><td><div><div><p>Any</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Id</p></td><td><div><div><p>Any</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Message</p></td><td><div><div><p>String</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Payload</p></td><td><div><div><p>Any</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Status Code</p></td><td><div><div><p>String</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Successful</p></td><td><div><div><p>Boolean</p></div></div></td><td></td><td></td><td></td></tr></tbody></table>

### Repeatable In Memory Iterable

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Initial Buffer Size</p></td><td><div><div><p>Number</p></div></div></td><td><p>The amount of instances that is initially be allowed to be kept in memory to consume the stream and provide random access to it. If the stream contains more data than can fit into this buffer, then the buffer expands according to the bufferSizeIncrement attribute, with an upper limit of maxInMemorySize.</p></td><td><p>100 instances</p></td><td></td></tr><tr><td><p>Buffer Size Increment</p></td><td><div><div><p>Number</p></div></div></td><td><p>This is by how much the buffer size expands if it exceeds its initial size. Setting a value of zero or lower means that the buffer should not expand, meaning that a STREAM_MAXIMUM_SIZE_EXCEEDED error is raised when the buffer gets full.</p></td><td><p>100 instances</p></td><td></td></tr><tr><td><p>Max Buffer Size</p></td><td><div><div><p>Number</p></div></div></td><td><p>The maximum amount of memory to use. If more than that is used then a STREAM_MAXIMUM_SIZE_EXCEEDED error is raised. A value lower than or equal to zero means no limit.</p></td><td></td><td></td></tr></tbody></table>

### Repeatable File Store Iterable

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>In Memory Objects</p></td><td><div><div><p>Number</p></div></div></td><td><p>The maximum amount of instances that will be kept in memory. If more than that is required, then it will start to buffer the content on disk.</p></td><td></td><td></td></tr><tr><td><p>Buffer Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>BYTE</p></li><li><p>KB</p></li><li><p>MB</p></li><li><p>GB</p></li></ul></div></div></td><td><p>The unit in which maxInMemorySize is expressed</p></td><td></td><td></td></tr></tbody></table>

## See Also

[Salesforce Help](https://help.salesforce.com)
