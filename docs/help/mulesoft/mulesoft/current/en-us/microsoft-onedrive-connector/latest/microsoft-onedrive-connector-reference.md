---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 5ac2aacb22a2b96f14bd7f9f16686ada9112ef2e5d2a0b24929ce1468e92b88a
title: Microsoft OneDrive Connector 1.2 Reference
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/microsoft-onedrive-connector/latest/microsoft-onedrive-connector-reference.md
canonical_url: https://docs.mulesoft.com/microsoft-onedrive-connector/latest/microsoft-onedrive-connector-reference
source_site: docs.mulesoft.com
content_type: documentation
content_hash: d4e98359f947417a9e12f74ec2225995dde03e09d2010833e59e2dc0f6fe7fb1
description: MuleSoft Documentation Site
products:
  - Microsoft OneDrive Connector
release: "1.2"
latest: true
---
---
product: Microsoft OneDrive Connector
version: 1.2
is-latest-version: true
---

# Microsoft OneDrive Connector 1.2 Reference

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Anypoint Connector for Microsoft OneDrive (OneDrive Connector) enables you to access Microsoft Graph
APIs.

## Microsoft OneDrive Config

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Name</p></td><td><p>String</p></td><td><p>Name for this configuration. Connectors reference the configuration with this name.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Connection</p></td><td><div><div><ul><li><p><a href="#OnedriveConfig_OauthAuthorizationCode">OAuth v2.0 Authorization Code</a></p></li><li><p><a href="#OnedriveConfig_OauthClientCredentials">OAuth v2.0 Client Credentials</a></p></li></ul></div></div></td><td><p>The connection types to provide to this configuration.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Drive ID</p></td><td><div><div><p>String</p></div></div></td><td><p>Drive ID to use across all operations unless overwritten by the operation parameter.</p></td><td></td><td></td></tr><tr><td><p>Name</p></td><td><div><div><p>String</p></div></div></td><td><p>Identifier of the element used by other components for reference.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Expiration Policy</p></td><td><div><div><p><a href="#ExpirationPolicy">Expiration Policy</a></p></div></div></td><td><p>Configures the minimum amount of time that a dynamic configuration instance can remain idle before Mule considers it eligible for expiration.</p></td><td></td><td></td></tr><tr><td><p>Read Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>Specifies the amount of time in milliseconds that the consumer waits for a response before it times out.</p></td><td><p>60</p></td><td></td></tr><tr><td><p>Read Timeout Time unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit value for the <strong>Read Timeout Time Unit</strong> field.</p></td><td><p>SECONDS</p></td><td></td></tr></tbody></table>

### Connection Types

#### OAuth v2.0 Authorization Code

Use OAuth 2.0 to delegate user authentication to the service hosting the user account. For more
information, refer to
[Configuring OAuth 2.0 for Connectors](https://docs.mulesoft.com/connectors/introduction/intro-config-oauth2),
[Configuring OAuth 2.0 for Connectors on CloudHub](https://docs.mulesoft.com/connectors/introduction/intro-config-oauth2-cloudhub),
or [OAuth Support in the SDK](https://docs.mulesoft.com/mule-sdk/latest/oauth).

##### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Proxy configuration</p></td><td><div><div><p><a href="#ProxyConfiguration">Proxy Configuration</a></p></div></div></td><td><p>Proxy configuration for the connector.</p></td><td></td><td></td></tr><tr><td><p>Base Url</p></td><td><div><div><p>String</p></div></div></td><td><p>Base URL for Microsoft Graph endpoints to access from the connector and from which all other endpoints are derived.</p></td><td><p><code>https://graph.microsoft.com/v1.0</code></p></td><td></td></tr><tr><td><p>Response Type</p></td><td><div><div><p>String</p></div></div></td><td><p>Specifies the method to use to send the resulting token back to your app. This must be <code>query</code>.</p></td><td><p>query</p></td><td></td></tr><tr><td><p>TLS configuration</p></td><td><div><div><p><a href="#Tls">Tls</a></p></div></div></td><td><p>Configures TLS. If using the HTTPS protocol, you must configure TLS.</p></td><td></td><td></td></tr><tr><td><p>Reconnection</p></td><td><div><div><p><a href="#Reconnection">Reconnection</a></p></div></div></td><td><p>When the application is deployed, a connectivity test is performed on all connectors. If set to true, deployment fails if the test doesn’t pass after exhausting the associated reconnection strategy.</p></td><td></td><td></td></tr><tr><td><p>Consumer Key</p></td><td><div><div><p>String</p></div></div></td><td><p>The OAuth consumerKey as registered with the service provider.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Consumer Secret</p></td><td><div><div><p>String</p></div></div></td><td><p>The OAuth consumerSecret as registered with the service provider</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Authorization Url</p></td><td><div><div><p>String</p></div></div></td><td><p>The service provider’s authorization endpoint URL.</p></td><td><p><code>https://login.microsoftonline.com/{tenant}/oauth2/v2.0/authorize</code></p></td><td></td></tr><tr><td><p>Access Token Url</p></td><td><div><div><p>String</p></div></div></td><td><p>The service provider’s accessToken endpoint URL.</p></td><td><p><code>https://login.microsoftonline.com/{tenant}/oauth2/v2.0/token</code></p></td><td></td></tr><tr><td><p>Scopes</p></td><td><div><div><p>String</p></div></div></td><td><p>The OAuth scopes to request during the OAuth dance. If not provided, it defaults to the OAuth scopes in the annotation.</p></td><td></td><td></td></tr><tr><td><p>Resource Owner Id</p></td><td><div><div><p>String</p></div></div></td><td><p>The resource owner ID for each component to use if it is not otherwise referenced.</p></td><td></td><td></td></tr><tr><td><p>Before</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the flow to execute immediately before starting the OAuth dance.</p></td><td></td><td></td></tr><tr><td><p>After</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the flow to execute immediately after an access token is received.</p></td><td></td><td></td></tr><tr><td><p>Listener Config</p></td><td><div><div><p>String</p></div></div></td><td><p>Configuration for the HTTP listener that listens for requests on the access token callback endpoint.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Callback Path</p></td><td><div><div><p>String</p></div></div></td><td><p>Path of the access token callback endpoint.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Authorize Path</p></td><td><div><div><p>String</p></div></div></td><td><p>Path of the local HTTP endpoint that triggers the OAuth dance.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>External Callback Url</p></td><td><div><div><p>String</p></div></div></td><td><p>URL that the OAuth provider uses to access the callback endpoint if the endpoint is behind a proxy or accessed through an indirect URL.</p></td><td></td><td></td></tr><tr><td><p>Object Store</p></td><td><div><div><p>String</p></div></div></td><td><p>Configures the object store that stores data for each resource owner. If not configured, Mule uses the default object store.</p></td><td></td><td></td></tr></tbody></table>

#### OAuth v2.0 Client Credentials

Use OAuth 2.0 to delegate user authentication to the service hosting the user account. For more
information, refer to
[Configuring OAuth 2.0 for Connectors](https://docs.mulesoft.com/connectors/introduction/intro-config-oauth2),
[Configuring OAuth 2.0 for Connectors on CloudHub](https://docs.mulesoft.com/connectors/introduction/intro-config-oauth2-cloudhub),
or [OAuth Support in the SDK](https://docs.mulesoft.com/mule-sdk/latest/oauth).

Access web-hosted resources by using the identity of the application.

##### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Proxy configuration</p></td><td><div><div><p><a href="#ProxyConfiguration">Proxy Configuration</a></p></div></div></td><td><p>Proxy configuration for the connector.</p></td><td></td><td></td></tr><tr><td><p>Base Url</p></td><td><div><div><p>String</p></div></div></td><td><p>Base URL for Microsoft Graph endpoints to access from the connector and from which all other endpoints are derived.</p></td><td><p><code>https://graph.microsoft.com/v1.0</code></p></td><td></td></tr><tr><td><p>TLS configuration</p></td><td><div><div><p><a href="#Tls">Tls</a></p></div></div></td><td><p>Configures TLS. If using the HTTPS protocol, you must configure TLS.</p></td><td></td><td></td></tr><tr><td><p>Reconnection</p></td><td><div><div><p><a href="#Reconnection">Reconnection</a></p></div></div></td><td><p>When the application is deployed, a connectivity test is performed on all connectors. If set to true, deployment fails if the test doesn’t pass after exhausting the associated reconnection strategy.</p></td><td></td><td></td></tr><tr><td><p>Client Id</p></td><td><div><div><p>String</p></div></div></td><td><p>The OAuth client ID as registered with the service provider.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Client Secret</p></td><td><div><div><p>String</p></div></div></td><td><p>The OAuth client secret as registered with the service provider.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Token Url</p></td><td><div><div><p>String</p></div></div></td><td><p>The service provider’s token endpoint URL.</p></td><td><p><code>https://login.microsoftonline.com/{tenant}/oauth2/v2.0/token</code></p></td><td></td></tr><tr><td><p>Scopes</p></td><td><div><div><p>String</p></div></div></td><td><p>The OAuth scopes to request during the OAuth dance. If not provided, it defaults to the OAuth scopes in the annotation.</p></td><td></td><td></td></tr><tr><td><p>Object Store</p></td><td><div><div><p>String</p></div></div></td><td><p>Configures the object store that stores data for each resource owner. If not configured, Mule uses the default object store.</p></td><td></td><td></td></tr></tbody></table>

## Operations

- [Add Permission](#AddPermission)

- [Copy Drive Item](#CopyDriveItem)

- [Create Drive Item](#CreateDriveItem)

- [Create Sharing Link](#CreateSharingLink)

- [Delete Drive Item](#DeleteDriveItem)

- [Get Drive Item By Id](#GetDriveItemById)

- [Get Drive Item By Path](#GetDriveItemByPath)

- [Get Root](#GetRoot)

- [List Children](#ListChildren)

- [List Permissions](#ListPermissions)

- [Monitor Request](#MonitorRequest)

- [Move Drive Item](#MoveDriveItem)

- [Remove Permission](#RemovePermission)

- [Unauthorize](#Unauthorize)

- [Upload Content](#UploadContent)

## Add Permission

`<microsoftOneDrive:add-permission>`

Gives read or write access to a specified file for users that are specified in the **Permissions
Info** field.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>DriveItem ID</p></td><td><div><div><p>String</p></div></div></td><td><p>ID of the drive driveItem to which to add this permission.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Permissions Info</p></td><td><div><div><p>Any</p></div></div></td><td><p>Information about the permission to add.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Read Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>Read timeout value. Used to override the read timeout values defined in the connector configuration.</p></td><td></td><td></td></tr><tr><td><p>Read Timeout Time Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit value for the <strong>Read Timeout</strong> field.</p></td><td></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>Name of the configuration to use to execute this component.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configures how Mule processes streams. The default is to use repeatable streams.</p></td><td></td><td></td></tr><tr><td><p>Location</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>GROUP</p></li><li><p>USER</p></li></ul></div></div></td><td><p>Location from which to retrieve the list of drive IDs.</p></td><td></td><td></td></tr><tr><td><p>Entity ID</p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID of the entity to use to retrieve a list of drives.</p></div><div><div data-type="NOTE">The <strong>Entity ID</strong> is either the user ID or the group ID, depending on which fetch location is used as the first parameter of the DriveInfo parameter group.</div></div></div></td><td></td><td></td></tr><tr><td><p>Drive ID</p></td><td><div><div><p>String</p></div></div></td><td><p>Drive ID used to locate a driveItem.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong> field.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Binary</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p>Binary</p></div></div></td></tr></tbody></table>

### For Configurations

- [Microsoft OneDrive Config](#OnedriveConfig)

### Throws

- MICROSOFTONEDRIVE:BAD\_REQUEST

- MICROSOFTONEDRIVE:CONFLICT

- MICROSOFTONEDRIVE:CONNECTIVITY

- MICROSOFTONEDRIVE:FORBIDDEN

- MICROSOFTONEDRIVE:INSUFFICIENT\_STORAGE

- MICROSOFTONEDRIVE:INVALID\_CONNECTION

- MICROSOFTONEDRIVE:INVALID\_INPUT

- MICROSOFTONEDRIVE:LOCKED

- MICROSOFTONEDRIVE:NOT\_FOUND

- MICROSOFTONEDRIVE:RETRY\_EXHAUSTED

- MICROSOFTONEDRIVE:SERVER\_ERROR

- MICROSOFTONEDRIVE:TIMEOUT

- MICROSOFTONEDRIVE:TOO\_MANY\_REQUESTS

- MICROSOFTONEDRIVE:UNAUTHORIZED

## Copy Drive Item

`<microsoftOneDrive:copy-drive-item>`

Executes a copy request to Microsoft OneDrive.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>DriveItem ID</p></td><td><div><div><p>String</p></div></div></td><td><p>ID of the driveItem to copy.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Parent DriveItem ID</p></td><td><div><div><p>String</p></div></div></td><td><p>ID of the folder to copy the selected driveItem to. If unspecified, the selected file is copied to the same folder in which it resides.</p></td><td></td><td></td></tr><tr><td><p>Conflict name</p></td><td><div><div><p>String</p></div></div></td><td><p>In case of conflict, specifies a new name for the drive item after the copy operation is completed.</p></td><td></td><td></td></tr><tr><td><p>Read Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>Read timeout value. Used to override the Read timeout values defined in the connector configuration.</p></td><td></td><td></td></tr><tr><td><p>Read Timeout Time Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit value for the <strong>Read Timeout</strong> field.</p></td><td></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>Name of the configuration to use to execute this component.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configures how Mule processes streams. The default is to use repeatable streams.</p></td><td></td><td></td></tr><tr><td><p>Location</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>GROUP</p></li><li><p>USER</p></li></ul></div></div></td><td><p>Location from which to retrieve the list of drive IDs.</p></td><td></td><td></td></tr><tr><td><p>Entity ID</p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID of the entity to use to retrieve the list of drives.</p></div><div><div data-type="NOTE">The <strong>Entity ID</strong> is either the user ID or the group ID, depending on which fetch location is used as the first parameter of the DriveInfo parameter group.</div></div></div></td><td></td><td></td></tr><tr><td><p>Drive ID</p></td><td><div><div><p>String</p></div></div></td><td><p>Drive ID used to locate a driveItem.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Binary</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p>Binary</p></div></div></td></tr></tbody></table>

### For Configurations

- [Microsoft OneDrive Config](#OnedriveConfig)

### Throws

- MICROSOFTONEDRIVE:BAD\_REQUEST

- MICROSOFTONEDRIVE:CONFLICT

- MICROSOFTONEDRIVE:CONNECTIVITY

- MICROSOFTONEDRIVE:FORBIDDEN

- MICROSOFTONEDRIVE:INSUFFICIENT\_STORAGE

- MICROSOFTONEDRIVE:INVALID\_CONNECTION

- MICROSOFTONEDRIVE:INVALID\_INPUT

- MICROSOFTONEDRIVE:LOCKED

- MICROSOFTONEDRIVE:NOT\_FOUND

- MICROSOFTONEDRIVE:RETRY\_EXHAUSTED

- MICROSOFTONEDRIVE:SERVER\_ERROR

- MICROSOFTONEDRIVE:TIMEOUT

- MICROSOFTONEDRIVE:TOO\_MANY\_REQUESTS

- MICROSOFTONEDRIVE:UNAUTHORIZED

## Create Drive Item

`<microsoftOneDrive:create-drive-item>`

Creates a new driveItem entity type in the specified OneDrive.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Parent DriveItem ID</p></td><td><div><div><p>String</p></div></div></td><td><p>ID of the folder to copy the selected driveItem to.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Drive Item name</p></td><td><div><div><p>String</p></div></div></td><td><p>Name to use when creating the file.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>DriveItem Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>FOLDER</p></li><li><p>FILE</p></li></ul></div></div></td><td><p>The type of driveItem to create, which can be either FILE or FOLDER</p></td><td><p>FILE</p></td><td></td></tr><tr><td><p>Conflict behavior</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>RENAME</p></li><li><p>REPLACE</p></li><li><p>FAIL</p></li></ul></div></div></td><td><p>Specifies what happens in case of a name conflict. Possible values are: FAIL, RENAME, REPLACE</p></td><td><p>FAIL</p></td><td></td></tr><tr><td><p>Item properties</p></td><td><div><div><p>Object</p></div></div></td><td><div><div><p>Additional properties to add to the file.</p></div><div><p>Use the <strong>Item properties</strong> field for <a href="https://learn.microsoft.com/en-us/graph/api/resources/folder?view=graph-rest-1.0">folder</a> or <a href="https://learn.microsoft.com/en-us/graph/api/resources/file?view=graph-rest-1.0">file</a> metadata settings. The following example shows the <strong>Item properties</strong> field for folder metadata settings:</p></div><div><div><pre>output application/json
---
{
"childCount": 1024,
"view": { "@odata.type": "microsoft.graph.folderView" }
}</pre></div></div><div><p>The result request to Microsoft OneDrive is:</p></div><div><div><pre>{
"name":"New Folder",
"folder": {
"childCount": 1024,
"view":{"@odata.type":"microsoft.graph.folderView"}
},
"@microsoft.graph.conflictBehavior":"rename"
}</pre></div></div></div></td><td></td><td></td></tr><tr><td><p>Read Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>Read timeout value. Used to override the read timeout values defined in the connector configuration.</p></td><td></td><td></td></tr><tr><td><p>Read Timeout Time Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>The time unit value used by the read timeout</p></td><td></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configures how Mule processes streams. The default is to use repeatable streams.</p></td><td></td><td></td></tr><tr><td><p>Location</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>GROUP</p></li><li><p>USER</p></li></ul></div></div></td><td><p>Location from which to retrieve the list of drive IDs.</p></td><td></td><td></td></tr><tr><td><p>Entity ID</p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID of the entity to use to retrieve the list of drives.</p></div><div><div data-type="NOTE">The <strong>Entity ID</strong> is either the user ID or the group ID, depending on which fetch location is used as the first parameter of the DriveInfo parameter group.</div></div></div></td><td></td><td></td></tr><tr><td><p>Drive ID</p></td><td><div><div><p>String</p></div></div></td><td><p>Drive ID used to locate a driveItem.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong> field.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Binary</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p>Binary</p></div></div></td></tr></tbody></table>

### For Configurations

- [Microsoft OneDrive Config](#OnedriveConfig)

### Throws

- MICROSOFTONEDRIVE:BAD\_REQUEST

- MICROSOFTONEDRIVE:CONFLICT

- MICROSOFTONEDRIVE:CONNECTIVITY

- MICROSOFTONEDRIVE:FORBIDDEN

- MICROSOFTONEDRIVE:INSUFFICIENT\_STORAGE

- MICROSOFTONEDRIVE:INVALID\_CONNECTION

- MICROSOFTONEDRIVE:INVALID\_INPUT

- MICROSOFTONEDRIVE:LOCKED

- MICROSOFTONEDRIVE:NOT\_FOUND

- MICROSOFTONEDRIVE:RETRY\_EXHAUSTED

- MICROSOFTONEDRIVE:SERVER\_ERROR

- MICROSOFTONEDRIVE:TIMEOUT

- MICROSOFTONEDRIVE:TOO\_MANY\_REQUESTS

- MICROSOFTONEDRIVE:UNAUTHORIZED

## Create Sharing Link

`<microsoftOneDrive:create-sharing-link>`

Creates a new sharing link. If a sharing link of the specified type already exists for the app, the
existing sharing link is returned.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>DriveItem ID</p></td><td><div><div><p>String</p></div></div></td><td><p>ID of the driveItem for which to create the sharing link.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Link Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>VIEW</p></li><li><p>EDIT</p></li></ul></div></div></td><td><p>Type of sharing link to create. Accepted values are <code>view</code> or <code>edit</code>. A value of <code>view</code> creates a read-only link to the driveItem. A value of <code>edit</code> creates a read-write link to the driveItem.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Scope Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>ANONYMOUS</p></li><li><p>ORGANIZATION</p></li></ul></div></div></td><td><p>The scope of the link to create. Accepted values are <code>anonymous</code> and <code>organization</code>. A value of <code>anonymous</code> indicates the link is usable by anyone. A value of <code>organization</code> indicates the link is only usable for users who are signed in to the same tenant.</p></td><td></td><td></td></tr><tr><td><p>Expiration Date Time</p></td><td><div><div><p>String</p></div></div></td><td><p>Indicates the expiration time of the permission, specified as a string with a format of <code>yyyy-MM-ddTHH:mm:ssZ</code> for DateTime.</p></td><td></td><td></td></tr><tr><td><p>Read Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>Read timeout value. Used to override the read timeout values defined in the connector configuration.</p></td><td></td><td></td></tr><tr><td><p>Read Timeout Time Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit value for the <strong>Read Timeout</strong> field.</p></td><td></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>Name of the configuration to use to execute this component.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configures how Mule processes streams. The default is to use repeatable streams.</p></td><td></td><td></td></tr><tr><td><p>Location</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>GROUP</p></li><li><p>USER</p></li></ul></div></div></td><td><p>Location from which to retrieve the list of drive IDs.</p></td><td></td><td></td></tr><tr><td><p>Entity ID</p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID of the entity to use to retrieve a list of drives.</p></div><div><div data-type="NOTE">The <strong>Entity ID</strong> is either the user ID or the group ID, depending on which fetch location is used as the first parameter of the DriveInfo parameter group.</div></div></div></td><td></td><td></td></tr><tr><td><p>Drive ID</p></td><td><div><div><p>String</p></div></div></td><td><p>Drive ID used to locate a driveItem.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong> field.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Binary</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p>Binary</p></div></div></td></tr></tbody></table>

### For Configurations

- [Microsoft OneDrive Config](#OnedriveConfig)

### Throws

- MICROSOFTONEDRIVE:BAD\_REQUEST

- MICROSOFTONEDRIVE:CONFLICT

- MICROSOFTONEDRIVE:CONNECTIVITY

- MICROSOFTONEDRIVE:FORBIDDEN

- MICROSOFTONEDRIVE:INSUFFICIENT\_STORAGE

- MICROSOFTONEDRIVE:INVALID\_CONNECTION

- MICROSOFTONEDRIVE:INVALID\_INPUT

- MICROSOFTONEDRIVE:LOCKED

- MICROSOFTONEDRIVE:NOT\_FOUND

- MICROSOFTONEDRIVE:RETRY\_EXHAUSTED

- MICROSOFTONEDRIVE:SERVER\_ERROR

- MICROSOFTONEDRIVE:TIMEOUT

- MICROSOFTONEDRIVE:TOO\_MANY\_REQUESTS

- MICROSOFTONEDRIVE:UNAUTHORIZED

## Delete Drive Item

`<microsoftOneDrive:delete-drive-item>`

Deletes a driveItem based on the specified ID.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>DriveItem ID</p></td><td><div><div><p>String</p></div></div></td><td><p>ID of the driveItem to delete.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Read Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>Read timeout value. Used to override the read timeout values defined in the connector configuration.</p></td><td></td><td></td></tr><tr><td><p>Read Timeout Time Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit value for the <strong>Read Timeout</strong> field.</p></td><td></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>Name of the configuration to use to execute this component.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Location</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>GROUP</p></li><li><p>USER</p></li></ul></div></div></td><td><p>Location from which to retrieve the list of drive IDs.</p></td><td></td><td></td></tr><tr><td><p>Entity ID</p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID of the entity to use to retrieve a list of drives.</p></div><div><div data-type="NOTE">The <strong>Entity ID</strong> is either the user ID or the group ID, depending on which fetch location is used as the first parameter of the DriveInfo parameter group.</div></div></div></td><td></td><td></td></tr><tr><td><p>Drive ID</p></td><td><div><div><p>String</p></div></div></td><td><p>Drive ID used to locate a driveItem.</p></td><td></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>Retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

### For Configurations

- [Microsoft OneDrive Config](#OnedriveConfig)

### Throws

- MICROSOFTONEDRIVE:BAD\_REQUEST

- MICROSOFTONEDRIVE:CONFLICT

- MICROSOFTONEDRIVE:CONNECTIVITY

- MICROSOFTONEDRIVE:FORBIDDEN

- MICROSOFTONEDRIVE:INSUFFICIENT\_STORAGE

- MICROSOFTONEDRIVE:INVALID\_CONNECTION

- MICROSOFTONEDRIVE:INVALID\_INPUT

- MICROSOFTONEDRIVE:LOCKED

- MICROSOFTONEDRIVE:NOT\_FOUND

- MICROSOFTONEDRIVE:RETRY\_EXHAUSTED

- MICROSOFTONEDRIVE:SERVER\_ERROR

- MICROSOFTONEDRIVE:TIMEOUT

- MICROSOFTONEDRIVE:TOO\_MANY\_REQUESTS

- MICROSOFTONEDRIVE:UNAUTHORIZED

## Get Drive Item By Id

`<microsoftOneDrive:get-drive-item-by-id>`

Retrieves information about the a driveItem based on the specified ID.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>DriveItem ID</p></td><td><div><div><p>String</p></div></div></td><td><p>ID of the driveItem to retrieve.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Select</p></td><td><div><div><p>String</p></div></div></td><td><p>Properties to retrieve in the response.</p></td><td></td><td></td></tr><tr><td><p>Expand</p></td><td><div><div><p>String</p></div></div></td><td><p>The response includes information about the specified relationship.</p></td><td></td><td></td></tr><tr><td><p>Advanced Query Params</p></td><td><div><div><p>Object</p></div></div></td><td><p>Additional OData queries that are not exposed as specific parameters.</p></td><td></td><td></td></tr><tr><td><p>Read Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>Read timeout value. Used to override the read timeout values defined in the connector configuration.</p></td><td></td><td></td></tr><tr><td><p>Read Timeout Time Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit value for the <strong>Read Timeout</strong> field.</p></td><td></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>Name of the configuration to use to execute this component.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configures how Mule processes streams. The default is to use repeatable streams.</p></td><td></td><td></td></tr><tr><td><p>Location</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>GROUP</p></li><li><p>USER</p></li></ul></div></div></td><td><p>Location from which to retrieve the list of drive IDs.</p></td><td></td><td></td></tr><tr><td><p>Entity ID</p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID of the entity to use to retrieve the list of drives.</p></div><div><div data-type="NOTE">The <strong>Entity ID</strong> is either the user ID or the group ID, depending on which fetch location is used as the first parameter of the DriveInfo parameter group.</div></div></div></td><td></td><td></td></tr><tr><td><p>Drive ID</p></td><td><div><div><p>String</p></div></div></td><td><p>Drive ID used to locate a driveItem.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong> field.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Binary</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p>Binary</p></div></div></td></tr></tbody></table>

### For Configurations

- [Microsoft OneDrive Config](#OnedriveConfig)

### Throws

- MICROSOFTONEDRIVE:BAD\_REQUEST

- MICROSOFTONEDRIVE:CONFLICT

- MICROSOFTONEDRIVE:CONNECTIVITY

- MICROSOFTONEDRIVE:FORBIDDEN

- MICROSOFTONEDRIVE:INSUFFICIENT\_STORAGE

- MICROSOFTONEDRIVE:INVALID\_CONNECTION

- MICROSOFTONEDRIVE:INVALID\_INPUT

- MICROSOFTONEDRIVE:LOCKED

- MICROSOFTONEDRIVE:NOT\_FOUND

- MICROSOFTONEDRIVE:RETRY\_EXHAUSTED

- MICROSOFTONEDRIVE:SERVER\_ERROR

- MICROSOFTONEDRIVE:TIMEOUT

- MICROSOFTONEDRIVE:TOO\_MANY\_REQUESTS

- MICROSOFTONEDRIVE:UNAUTHORIZED

## Get Drive Item By Path

`<microsoftOneDrive:get-drive-item-by-path>`

Retrieves information about a driveItem based on the specified path.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>DriveItem Path</p></td><td><div><div><p>String</p></div></div></td><td><p>Path of the driveItem to retrieve.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Select</p></td><td><div><div><p>String</p></div></div></td><td><p>Properties to retrieve in the response.</p></td><td></td><td></td></tr><tr><td><p>Expand</p></td><td><div><div><p>String</p></div></div></td><td><p>The response will include information about the specified relationship.</p></td><td></td><td></td></tr><tr><td><p>Advanced Query Params</p></td><td><div><div><p>Object</p></div></div></td><td><p>Additional OData queries that are not exposed as specific parameters.</p></td><td></td><td></td></tr><tr><td><p>Read Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>Read timeout value. Used to override the read timeout values defined in the connector configuration.</p></td><td></td><td></td></tr><tr><td><p>Read Timeout Time Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit value for the <strong>Read Timeout</strong> field.</p></td><td></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>Name of the configuration to use to execute this component.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configures how Mule processes streams. The default is to use repeatable streams.</p></td><td></td><td></td></tr><tr><td><p>Location</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>GROUP</p></li><li><p>USER</p></li></ul></div></div></td><td><p>Location from which to retrieve the list of drive IDs.</p></td><td></td><td></td></tr><tr><td><p>Entity ID</p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID of the entity to use to retrieve the list of drives.</p></div><div><div data-type="NOTE">The <strong>Entity ID</strong> is either the user ID or the group ID, depending on which fetch location is used as the first parameter of the DriveInfo parameter group.</div></div></div></td><td></td><td></td></tr><tr><td><p>Drive ID</p></td><td><div><div><p>String</p></div></div></td><td><p>Drive ID used to locate a driveItem.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong> field.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Binary</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p>Binary</p></div></div></td></tr></tbody></table>

### For Configurations

- [Microsoft OneDrive Config](#OnedriveConfig)

### Throws

- MICROSOFTONEDRIVE:BAD\_REQUEST

- MICROSOFTONEDRIVE:CONFLICT

- MICROSOFTONEDRIVE:CONNECTIVITY

- MICROSOFTONEDRIVE:FORBIDDEN

- MICROSOFTONEDRIVE:INSUFFICIENT\_STORAGE

- MICROSOFTONEDRIVE:INVALID\_CONNECTION

- MICROSOFTONEDRIVE:INVALID\_INPUT

- MICROSOFTONEDRIVE:LOCKED

- MICROSOFTONEDRIVE:NOT\_FOUND

- MICROSOFTONEDRIVE:RETRY\_EXHAUSTED

- MICROSOFTONEDRIVE:SERVER\_ERROR

- MICROSOFTONEDRIVE:TIMEOUT

- MICROSOFTONEDRIVE:TOO\_MANY\_REQUESTS

- MICROSOFTONEDRIVE:UNAUTHORIZED

## Get Root

`<microsoftOneDrive:get-root>`

Retrieves information about the root folder of a drive.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Select</p></td><td><div><div><p>String</p></div></div></td><td><p>Properties to retrieve in the response.</p></td><td></td><td></td></tr><tr><td><p>Expand</p></td><td><div><div><p>String</p></div></div></td><td><p>The response will include information about the specified relationship.</p></td><td></td><td></td></tr><tr><td><p>Advanced Query Params</p></td><td><div><div><p>Object</p></div></div></td><td><p>Additional OData queries that are not exposed as specific parameters.</p></td><td></td><td></td></tr><tr><td><p>Read Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>Read timeout value. Used to override the read timeout values defined in the connector configuration.</p></td><td></td><td></td></tr><tr><td><p>Read Timeout Time Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit value for the <strong>Read Timeout</strong> field.</p></td><td></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>Name of the configuration to use to execute this component.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configures how Mule processes streams. The default is to use repeatable streams.</p></td><td></td><td></td></tr><tr><td><p>Location</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>GROUP</p></li><li><p>USER</p></li></ul></div></div></td><td><p>Location from which to retrieve the list of drive IDs.</p></td><td></td><td></td></tr><tr><td><p>Entity ID</p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID of the entity to use to retrieve the list of drives.</p></div><div><div data-type="NOTE">The <strong>Entity ID</strong> is either the user ID or the group ID, depending on which fetch location is used as the first parameter of the DriveInfo parameter group.</div></div></div></td><td></td><td></td></tr><tr><td><p>Drive ID</p></td><td><div><div><p>String</p></div></div></td><td><p>Drive ID used to locate a driveItem.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong> field.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Binary</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p>Binary</p></div></div></td></tr></tbody></table>

### For Configurations

- [Microsoft OneDrive Config](#OnedriveConfig)

### Throws

- MICROSOFTONEDRIVE:BAD\_REQUEST

- MICROSOFTONEDRIVE:CONFLICT

- MICROSOFTONEDRIVE:CONNECTIVITY

- MICROSOFTONEDRIVE:FORBIDDEN

- MICROSOFTONEDRIVE:INSUFFICIENT\_STORAGE

- MICROSOFTONEDRIVE:INVALID\_CONNECTION

- MICROSOFTONEDRIVE:INVALID\_INPUT

- MICROSOFTONEDRIVE:LOCKED

- MICROSOFTONEDRIVE:NOT\_FOUND

- MICROSOFTONEDRIVE:RETRY\_EXHAUSTED

- MICROSOFTONEDRIVE:SERVER\_ERROR

- MICROSOFTONEDRIVE:TIMEOUT

- MICROSOFTONEDRIVE:TOO\_MANY\_REQUESTS

- MICROSOFTONEDRIVE:UNAUTHORIZED

## List Children

`<microsoftOneDrive:list-children>`

Retrieves a collection of driveItems from the driveItem’s child relationships.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Folder ID</p></td><td><div><div><p>String</p></div></div></td><td><p>ID of the folder from which to extract the list of children.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Select</p></td><td><div><div><p>String</p></div></div></td><td><p>Properties to retrieve in the response.</p></td><td></td><td></td></tr><tr><td><p>Expand</p></td><td><div><div><p>String</p></div></div></td><td><p>The response will include information about the specified relationship.</p></td><td></td><td></td></tr><tr><td><p>Order By</p></td><td><div><div><p>String</p></div></div></td><td><p>Parameter used to specify the sort order of the items returned.</p></td><td></td><td></td></tr><tr><td><p>Advanced Query Params</p></td><td><div><div><p>Object</p></div></div></td><td><p>Additional OData queries that are not exposed as specific parameters.</p></td><td></td><td></td></tr><tr><td><p>Read Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>Read timeout value. Used to override the read timeout values defined in the connector configuration.</p></td><td></td><td></td></tr><tr><td><p>Read Timeout Time Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit value for the <strong>Read Timeout</strong> field.</p></td><td></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>Name of the configuration to use to execute this component.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryIterable">Repeatable In Memory Iterable</a></p></li><li><p><a href="#RepeatableFileStoreIterable">Repeatable File Store Iterable</a></p></li><li><p>non-repeatable-iterable</p></li></ul></div></div></td><td><p>Configures how Mule processes streams. The default is to use repeatable streams.</p></td><td></td><td></td></tr><tr><td><p>Location</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>GROUP</p></li><li><p>USER</p></li></ul></div></div></td><td><p>Location from which to retrieve the list of drive IDs.</p></td><td></td><td></td></tr><tr><td><p>Entity ID</p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID of the entity to use to retrieve the list of drives.</p></div><div><div data-type="NOTE">The <strong>Entity ID</strong> is either the user ID or the group ID, depending on which fetch location is used as the first parameter of the DriveInfo parameter group.</div></div></div></td><td></td><td></td></tr><tr><td><p>Drive ID</p></td><td><div><div><p>String</p></div></div></td><td><p>Drive ID used to locate a driveItem.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong> field.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Array of Object</p></td></tr></tbody></table>

### For Configurations

- [Microsoft OneDrive Config](#OnedriveConfig)

### Throws

- MICROSOFTONEDRIVE:BAD\_REQUEST

- MICROSOFTONEDRIVE:CONFLICT

- MICROSOFTONEDRIVE:FORBIDDEN

- MICROSOFTONEDRIVE:INSUFFICIENT\_STORAGE

- MICROSOFTONEDRIVE:INVALID\_CONNECTION

- MICROSOFTONEDRIVE:INVALID\_INPUT

- MICROSOFTONEDRIVE:LOCKED

- MICROSOFTONEDRIVE:NOT\_FOUND

- MICROSOFTONEDRIVE:SERVER\_ERROR

- MICROSOFTONEDRIVE:TIMEOUT

- MICROSOFTONEDRIVE:TOO\_MANY\_REQUESTS

- MICROSOFTONEDRIVE:UNAUTHORIZED

## List Permissions

`<microsoftOneDrive:list-permissions>`

Retrieves a collection of permissions resources on a driveItem.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>DriveItem ID</p></td><td><div><div><p>String</p></div></div></td><td><p>The ID of the driveItem.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Select</p></td><td><div><div><p>String</p></div></div></td><td><p>Properties to retrieve in the response.</p></td><td></td><td></td></tr><tr><td><p>Advanced Query Params</p></td><td><div><div><p>Object</p></div></div></td><td><p>Additional OData queries that are not exposed as specific parameters.</p></td><td></td><td></td></tr><tr><td><p>Read Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>Read timeout value. Used to override the read timeout values defined in the connector configuration.</p></td><td></td><td></td></tr><tr><td><p>Read Timeout Time Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit value for the <strong>Read Timeout</strong> field.</p></td><td></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>Name of the configuration to use to execute this component.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configures how Mule processes streams. The default is to use repeatable streams.</p></td><td></td><td></td></tr><tr><td><p>Location</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>GROUP</p></li><li><p>USER</p></li></ul></div></div></td><td><p>Location from which to retrieve the list of drive IDs.</p></td><td></td><td></td></tr><tr><td><p>Entity ID</p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID of the entity to use to retrieve the list of drives.</p></div><div><div data-type="NOTE">The <strong>Entity ID</strong> is either the user ID or the group ID, depending on which fetch location is used as the first parameter of the DriveInfo parameter group.</div></div></div></td><td></td><td></td></tr><tr><td><p>Drive ID</p></td><td><div><div><p>String</p></div></div></td><td><p>Drive ID used to locate a driveItem.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong> field.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Binary</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p>Binary</p></div></div></td></tr></tbody></table>

### For Configurations

- [Microsoft OneDrive Config](#OnedriveConfig)

### Throws

- MICROSOFTONEDRIVE:BAD\_REQUEST

- MICROSOFTONEDRIVE:CONFLICT

- MICROSOFTONEDRIVE:CONNECTIVITY

- MICROSOFTONEDRIVE:FORBIDDEN

- MICROSOFTONEDRIVE:INSUFFICIENT\_STORAGE

- MICROSOFTONEDRIVE:INVALID\_CONNECTION

- MICROSOFTONEDRIVE:INVALID\_INPUT

- MICROSOFTONEDRIVE:LOCKED

- MICROSOFTONEDRIVE:NOT\_FOUND

- MICROSOFTONEDRIVE:RETRY\_EXHAUSTED

- MICROSOFTONEDRIVE:SERVER\_ERROR

- MICROSOFTONEDRIVE:TIMEOUT

- MICROSOFTONEDRIVE:TOO\_MANY\_REQUESTS

- MICROSOFTONEDRIVE:UNAUTHORIZED

## Monitor Request

`<microsoftOneDrive:monitor-request>`

Retrieves information about an async request.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>URL</p></td><td><div><div><p>String</p></div></div></td><td><p>Location of the URL to query.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Read Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>Read timeout value. Used to override the read timeout values defined in the connector configuration</p></td><td></td><td></td></tr><tr><td><p>Read Timeout Time Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit value for the <strong>Read Timeout</strong> field.</p></td><td></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>Name of the configuration to use to execute this component.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configures how Mule processes streams. The default is to use repeatable streams.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong> field.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Binary</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p>Binary</p></div></div></td></tr></tbody></table>

### For Configurations

- [Microsoft OneDrive Config](#OnedriveConfig)

### Throws

- MICROSOFTONEDRIVE:BAD\_REQUEST

- MICROSOFTONEDRIVE:CONFLICT

- MICROSOFTONEDRIVE:CONNECTIVITY

- MICROSOFTONEDRIVE:FORBIDDEN

- MICROSOFTONEDRIVE:INSUFFICIENT\_STORAGE

- MICROSOFTONEDRIVE:INVALID\_CONNECTION

- MICROSOFTONEDRIVE:INVALID\_INPUT

- MICROSOFTONEDRIVE:LOCKED

- MICROSOFTONEDRIVE:NOT\_FOUND

- MICROSOFTONEDRIVE:RETRY\_EXHAUSTED

- MICROSOFTONEDRIVE:SERVER\_ERROR

- MICROSOFTONEDRIVE:TIMEOUT

- MICROSOFTONEDRIVE:TOO\_MANY\_REQUESTS

- MICROSOFTONEDRIVE:UNAUTHORIZED

## Move Drive Item

`<microsoftOneDrive:move-drive-item>`

Executes a move request to Microsoft OneDrive.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>DriveItem ID</p></td><td><div><div><p>String</p></div></div></td><td><p>ID of the driveItem to move.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Parent DriveItem ID</p></td><td><div><div><p>String</p></div></div></td><td><p>ID of the folder to which to move the driveItem.</p></td><td></td><td></td></tr><tr><td><p>New DriveItem name</p></td><td><div><div><p>String</p></div></div></td><td><p>New name for the driveItem after it is moved.</p></td><td></td><td></td></tr><tr><td><p>Read Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>Read timeout value. Used to override the read timeout values defined in the connector configuration.</p></td><td></td><td></td></tr><tr><td><p>Read Timeout Time Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit value for the <strong>Read Timeout</strong> field.</p></td><td></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>Name of the configuration to use to execute this component.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configures how Mule processes streams. The default is to use repeatable streams.</p></td><td></td><td></td></tr><tr><td><p>Location</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>GROUP</p></li><li><p>USER</p></li></ul></div></div></td><td><p>Location from which to retrieve the list of drive IDs.</p></td><td></td><td></td></tr><tr><td><p>Entity ID</p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID of the entity to use to retrieve the list of drives.</p></div><div><div data-type="NOTE">The <strong>Entity ID</strong> is either the user ID or the group ID, depending on which fetch location is used as the first parameter of the DriveInfo parameter group.</div></div></div></td><td></td><td></td></tr><tr><td><p>Drive ID</p></td><td><div><div><p>String</p></div></div></td><td><p>Drive ID used to locate the driveItem.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong> field.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Binary</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p>Binary</p></div></div></td></tr></tbody></table>

### For Configurations

- [Microsoft OneDrive Config](#OnedriveConfig)

### Throws

- MICROSOFTONEDRIVE:BAD\_REQUEST

- MICROSOFTONEDRIVE:CONFLICT

- MICROSOFTONEDRIVE:CONNECTIVITY

- MICROSOFTONEDRIVE:FORBIDDEN

- MICROSOFTONEDRIVE:INSUFFICIENT\_STORAGE

- MICROSOFTONEDRIVE:INVALID\_CONNECTION

- MICROSOFTONEDRIVE:INVALID\_INPUT

- MICROSOFTONEDRIVE:LOCKED

- MICROSOFTONEDRIVE:NOT\_FOUND

- MICROSOFTONEDRIVE:RETRY\_EXHAUSTED

- MICROSOFTONEDRIVE:SERVER\_ERROR

- MICROSOFTONEDRIVE:TIMEOUT

- MICROSOFTONEDRIVE:TOO\_MANY\_REQUESTS

- MICROSOFTONEDRIVE:UNAUTHORIZED

## Remove Permission

`<microsoftOneDrive:remove-permission>`

Removes access to a driveItem.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>DriveItem ID</p></td><td><div><div><p>String</p></div></div></td><td><p>ID of the driveItem.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Permission Id</p></td><td><div><div><p>String</p></div></div></td><td><p>ID of the permission to remove.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Read Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>Read timeout value. Used to override the read timeout values defined in the connector configuration.</p></td><td></td><td></td></tr><tr><td><p>Read Timeout Time Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit value for the <strong>Read Timeout</strong> field.</p></td><td></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>Name of the configuration to use to execute this component.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Location</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>GROUP</p></li><li><p>USER</p></li></ul></div></div></td><td><p>Location from which to retrieve the list of drive IDs.</p></td><td></td><td></td></tr><tr><td><p>Entity ID</p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID of the entity to use to retrieve the list of drives.</p></div><div><div data-type="NOTE">The <strong>Entity ID</strong> is either the user ID or the group ID, depending on which fetch location is used as the first parameter of the DriveInfo parameter group.</div></div></div></td><td></td><td></td></tr><tr><td><p>Drive ID</p></td><td><div><div><p>String</p></div></div></td><td><p>Drive ID used to locate the driveItem.</p></td><td></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

### For Configurations

- [Microsoft OneDrive Config](#OnedriveConfig)

### Throws

- MICROSOFTONEDRIVE:BAD\_REQUEST

- MICROSOFTONEDRIVE:CONFLICT

- MICROSOFTONEDRIVE:CONNECTIVITY

- MICROSOFTONEDRIVE:FORBIDDEN

- MICROSOFTONEDRIVE:INSUFFICIENT\_STORAGE

- MICROSOFTONEDRIVE:INVALID\_CONNECTION

- MICROSOFTONEDRIVE:INVALID\_INPUT

- MICROSOFTONEDRIVE:LOCKED

- MICROSOFTONEDRIVE:NOT\_FOUND

- MICROSOFTONEDRIVE:RETRY\_EXHAUSTED

- MICROSOFTONEDRIVE:SERVER\_ERROR

- MICROSOFTONEDRIVE:TIMEOUT

- MICROSOFTONEDRIVE:TOO\_MANY\_REQUESTS

- MICROSOFTONEDRIVE:UNAUTHORIZED

## Unauthorize

`<microsoftOneDrive:unauthorize>`

Deletes all the access token information of a given resource owner ID so that it’s impossible to
execute any operation for that user without first repeating the authorization dance.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Resource Owner Id</p></td><td><div><div><p>String</p></div></div></td><td><p>ID of the resource owner for whom to invalidate access.</p></td><td></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>Name of the configuration to use to execute this component.</p></td><td></td><td><p>x</p></td></tr></tbody></table>

### For Configurations

- [Microsoft OneDrive Config](#OnedriveConfig)

## Upload Content

`<microsoftOneDrive:upload-content>`

Uploads content of one file into another file in OneDrive.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>File ID</p></td><td><div><div><p>String</p></div></div></td><td><p>ID of the file to which to upload the content.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Content</p></td><td><div><div><p>Any</p></div></div></td><td><p>Content to upload.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Size</p></td><td><div><div><p>Number</p></div></div></td><td><p>Size of the content in bytes.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Preferred Request Size</p></td><td><div><div><p>Number</p></div></div></td><td><p>Preferred request size in megabytes. Minimum is 1 MB. Maximum is 60 MB.</p></td><td><p>10</p></td><td></td></tr><tr><td><p>Read Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>Read timeout value. Used to override the read timeout values defined in the connector configuration.</p></td><td></td><td></td></tr><tr><td><p>Read Timeout Time Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit value for the <strong>Read Timeout</strong> field.</p></td><td></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>Name of the configuration to use to execute this component.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configures how Mule processes streams. The default is to use repeatable streams.</p></td><td></td><td></td></tr><tr><td><p>Location</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>GROUP</p></li><li><p>USER</p></li></ul></div></div></td><td><p>Location from which to retrieve the list of drive IDs.</p></td><td></td><td></td></tr><tr><td><p>Entity ID</p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID of the entity to use to retrieve the list of drives.</p></div><div><div data-type="NOTE">The <strong>Entity ID</strong> is either the user ID or the group ID, depending on which fetch location is used as the first parameter of the DriveInfo parameter group.</div></div></div></td><td></td><td></td></tr><tr><td><p>Drive ID</p></td><td><div><div><p>String</p></div></div></td><td><p>Drive ID used to locate the driveItem.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong> field.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr></tbody></table>

### For Configurations

- [Microsoft OneDrive Config](#OnedriveConfig)

### Throws

- MICROSOFTONEDRIVE:BAD\_REQUEST

- MICROSOFTONEDRIVE:CONFLICT

- MICROSOFTONEDRIVE:CONNECTIVITY

- MICROSOFTONEDRIVE:FORBIDDEN

- MICROSOFTONEDRIVE:INSUFFICIENT\_STORAGE

- MICROSOFTONEDRIVE:INVALID\_CONNECTION

- MICROSOFTONEDRIVE:INVALID\_INPUT

- MICROSOFTONEDRIVE:LOCKED

- MICROSOFTONEDRIVE:NOT\_FOUND

- MICROSOFTONEDRIVE:RETRY\_EXHAUSTED

- MICROSOFTONEDRIVE:SERVER\_ERROR

- MICROSOFTONEDRIVE:TIMEOUT

- MICROSOFTONEDRIVE:TOO\_MANY\_REQUESTS

- MICROSOFTONEDRIVE:UNAUTHORIZED

## Types

### Proxy Configuration

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Host</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Host where the proxy requests are sent.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Port</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Port where the proxy requests are sent.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Username</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The username to authenticate against the proxy.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Password</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The password to authenticate against the proxy.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Tls

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Enabled Protocols</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>A comma-separated list of protocols enabled for this context.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Enabled Cipher Suites</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>A comma-separated list of cipher suites enabled for this context.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Trust Store</strong></p></td><td><div><div><p><a href="#TrustStore">Trust Store</a></p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Key Store</strong></p></td><td><div><div><p><a href="#KeyStore">Key Store</a></p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Revocation Check</strong></p></td><td><div><div><ul><li><p><a href="#StandardRevocationCheck">Standard Revocation Check</a></p></li><li><p><a href="#CustomOcspResponder">Custom OCSP Responder</a></p></li><li><p><a href="#CrlFile">CRL File</a></p></li></ul></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Trust Store

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Path</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The location (which will be resolved relative to the current classpath and file system, if possible) of the truststore.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Password</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Password used to protect the truststore.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Type</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Type of truststore used.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Algorithm</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The algorithm used by the truststore.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Insecure</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>If <code>true</code>, Mule stops performing certificate validations. This can make connections vulnerable to attacks.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Key Store

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Path</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The location (which will be resolved relative to the current classpath and file system, if possible) of the keystore.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Type</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The type of store used.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Alias</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>When the keystore contains many private keys, this attribute indicates the alias of the key to use. If not defined, the first key in the file is used by default.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Key Password</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Password used to protect the private key.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Password</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Password used to protect the keystore.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Algorithm</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Algorithm used by the keystore.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Standard Revocation Check

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Only End Entities</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Only verify the last element of the certificate chain.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Prefer Crls</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Try CRL instead of OCSP first.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>No Fallback</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Do not use the secondary checking method (the one not previously selected).</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Soft Fail</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Avoid verification failure when the revocation server cannot be reached or is busy.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Custom OCSP Responder

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Url</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The URL of the OCSP responder.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Cert Alias</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Alias of the signing certificate for the OCSP response (must be in the truststore), if present.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### CRL File

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Path</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The path to the CRL file.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Reconnection

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Fails Deployment</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>When the application is deployed, a connectivity test is performed on all connectors. If set to true, deployment fails if the test doesn’t pass after exhausting the associated reconnection strategy.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>The reconnection strategy to use.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Reconnect

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Frequency</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>How often in milliseconds to reconnect.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Blocking</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>If false, the reconnection strategy will run in a separate, non-blocking thread.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Count</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>How many reconnection attempts to make.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Reconnect Forever

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Frequency</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>How often in milliseconds to reconnect.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Blocking</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>If false, the reconnection strategy will run in a separate, non-blocking thread.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Expiration Policy

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Max Idle Time</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>A scalar time value for the maximum amount of time a dynamic configuration instance can be idle before it’s considered eligible for expiration.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Time Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><div><div><p>Time unit for the <strong>Max Idle Time</strong> field.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Repeatable In Memory Stream

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Initial Buffer Size</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Initial amount of memory to allocate to the memory stream. If the stream data exceeds this value, the buffer expands by <strong>Buffer Size Increment</strong>, with an upper limit of <strong>Max In Memory Size value</strong>.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Buffer Size Increment</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Amount by which the buffer size expands if it exceeds its initial size. Setting a value of <code>0</code> or lower specifies that the buffer can’t expand.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Max Buffer Size</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The maximum amount of memory to use. If more than that is used then a STREAM_MAXIMUM_SIZE_EXCEEDED error is raised. A value lower than or equal to zero means no limit.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Buffer Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>BYTE</p></li><li><p>KB</p></li><li><p>MB</p></li><li><p>GB</p></li></ul></div></div></td><td><div><div><p>The unit in which all these attributes are expressed.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Repeatable File Store Stream

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>In Memory Size</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Defines the maximum memory that the stream should use to keep data in memory. If more than that is consumed content on the disk is buffered.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Buffer Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>BYTE</p></li><li><p>KB</p></li><li><p>MB</p></li><li><p>GB</p></li></ul></div></div></td><td><div><div><p>The unit in which maxInMemorySize is expressed.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Repeatable In Memory Iterable

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Initial Buffer Size</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The number of instances that are initially allowed to be kept in memory to consume the stream and provide random access to it. If the stream contains more data than can fit into this buffer, then the buffer expands according to the bufferSizeIncrement attribute, with an upper limit of maxInMemorySize. Default value is 100 instances.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Buffer Size Increment</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>This is by how much the buffer size expands if it exceeds its initial size. Setting a value of zero or lower means that the buffer should not expand, meaning that a STREAM_MAXIMUM_SIZE_EXCEEDED error is raised when the buffer gets full. Default value is 100 instances.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Max Buffer Size</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The maximum amount of memory to use. If more than that is used then a STREAM_MAXIMUM_SIZE_EXCEEDED error is raised. A value lower than or equal to zero means no limit.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Repeatable File Store Iterable

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>In Memory Objects</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The maximum number of instances to keep in memory. If more than that is required, content on the disk is buffered.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Buffer Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>BYTE</p></li><li><p>KB</p></li><li><p>MB</p></li><li><p>GB</p></li></ul></div></div></td><td><div><div><p>The unit in which maxInMemorySize is expressed.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

## See Also

- [Microsoft OneDrive Connector Overview](https://docs.mulesoft.com/microsoft-onedrive-connector/latest/)

- [Salesforce Help](https://help.salesforce.com)
