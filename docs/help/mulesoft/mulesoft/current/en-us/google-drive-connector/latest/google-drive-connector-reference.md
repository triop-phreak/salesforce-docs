---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: e669e6b4a6821dd7a88beb965a3469694c1627a9f29fbcfe465dbbc5e2f780fc
title: Google Drive Connector 1.1 Reference
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/google-drive-connector/latest/google-drive-connector-reference.md
canonical_url: https://docs.mulesoft.com/google-drive-connector/latest/google-drive-connector-reference
source_site: docs.mulesoft.com
content_type: documentation
content_hash: caa065c4170e5598e9d71a77a0d5141ea0ace363c8d00c5edcf44d2e3d30672b
description: MuleSoft Documentation Site
products:
  - Google Drive Connector
release: "1.1"
latest: true
---
---
product: Google Drive Connector
version: 1.1
is-latest-version: true
---

# Google Drive Connector 1.1 Reference

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## Configurations

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Name</p></td><td><p>String</p></td><td><p>The name for this configuration. Connectors reference the configuration with this name.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Connection</p></td><td><div><div><p><a href="#Config_Oauth2">Oauth2 Connection Provider</a></p></div></div></td><td><p>The connection types to provide to this configuration.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for requests to the remote service.</p></td><td><p>1</p></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit for the <strong>Response Timeout</strong> field.</p></td><td><p>MINUTES</p></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><div><div><p>Specifies how the connector streams request content to the remote service:</p></div><div><ul><li><p><code>AUTO</code> (default)</p><div><p>Connector automatically uses the best streaming strategy based on the request content.</p></div></li><li><p><code>ALWAYS</code></p><div><p>Connector always streams the request content.</p></div></li><li><p><code>NEVER</code></p><div><p>Connector does not stream the request content.</p></div></li></ul></div></div></td><td><p>AUTO</p></td><td></td></tr><tr><td><p>Name</p></td><td><div><div><p>String</p></div></div></td><td><p>The identifier of this element used to reference it in other components</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Expiration Policy</p></td><td><div><div><p><a href="#ExpirationPolicy">Expiration Policy</a></p></div></div></td><td><p>Configures the minimum amount of time that a dynamic configuration instance can remain idle before Mule considers it eligible for expiration. This does not mean that the platform expires the instance at the exact moment that it becomes eligible. Mule purges the instances as appropriate.</p></td><td></td><td></td></tr></tbody></table>

## Connection Types

### Oauth2 Connection Provider

Use OAuth 2.0 to delegate user authentication to the service hosting the user account. For more
information, refer to
[Configuring OAuth 2.0 for Connectors](https://docs.mulesoft.com/connectors/introduction/intro-config-oauth2),
[Configuring OAuth 2.0 for Connectors on CloudHub](https://docs.mulesoft.com/connectors/introduction/intro-config-oauth2-cloudhub),
or [OAuth Support in the SDK](https://docs.mulesoft.com/mule-sdk/latest/oauth).

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Default Headers</p></td><td><div><div><p>Array of <a href="#DefaultHeader">Default Header</a></p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Query Parameters</p></td><td><div><div><p>Array of <a href="#DefaultQueryParam">Default Query Param</a></p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Connection Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>Timeout for establishing connections to the remote service.</p></td><td><p>30</p></td><td></td></tr><tr><td><p>Connection Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit for the Connection Timeout field.</p></td><td><p>SECONDS</p></td><td></td></tr><tr><td><p>Use Persistent Connections</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>If false, each connection is closed after the first request is completed.</p></td><td><p>true</p></td><td></td></tr><tr><td><p>Max Connections</p></td><td><div><div><p>Number</p></div></div></td><td><p>Maximum number of outbound connections to keep open concurrently.</p></td><td><p>-1</p></td><td></td></tr><tr><td><p>Connection Idle Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>Timeout for how long a connection can remain idle before it is closed.</p></td><td><p>30</p></td><td></td></tr><tr><td><p>Connection Idle Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit for the Connection Idle Timeout field.</p></td><td><p>SECONDS</p></td><td></td></tr><tr><td><p>Proxy Config</p></td><td><div><div><p><a href="#Proxy">Proxy</a></p></div></div></td><td><p>Reusable configuration element for outbound connections through a proxy.</p></td><td></td><td></td></tr><tr><td><p>Stream Response</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Whether or not to stream received responses.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Response Buffer Size</p></td><td><div><div><p>Number</p></div></div></td><td><p>Space, in bytes, for the buffer where the HTTP response will be stored.</p></td><td><p>-1</p></td><td></td></tr><tr><td><p>Access_type</p></td><td><div><div><p>String</p></div></div></td><td><p>Indicates whether your application can refresh access tokens when the user is not present at the browser. Valid parameter values are online, which is the default value, and offline.</p></td><td><p>offline</p></td><td></td></tr><tr><td><p>Prompt</p></td><td><div><div><p>String</p></div></div></td><td><p>A space-delimited, case-sensitive list of prompts to present the user. If you don’t specify this parameter, the user is prompted only the first time your project requests access.</p></td><td><p>consent</p></td><td></td></tr><tr><td><p>Base URI</p></td><td><div><div><p>String</p></div></div></td><td><p>Parameter base URI. Each instance or tenant gets its own base URI.</p></td><td><p><code>https://www.googleapis.com/drive/v3</code></p></td><td></td></tr><tr><td><p>Protocol</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>HTTP</p></li><li><p>HTTPS</p></li></ul></div></div></td><td><p>Protocol to use for communication. Valid values are HTTP and HTTPS.</p></td><td><p>HTTP</p></td><td></td></tr><tr><td><p>TLS Configuration</p></td><td><div><div><p><a href="#Tls">Tls</a></p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Reconnection</p></td><td><div><div><p><a href="#Reconnection">Reconnection</a></p></div></div></td><td><p>When the application is deployed, a connectivity test is performed on all connectors. If set to true, deployment fails if the test doesn’t pass after exhausting the associated reconnection strategy.</p></td><td></td><td></td></tr><tr><td><p>Consumer Key</p></td><td><div><div><p>String</p></div></div></td><td><p>The OAuth consumer key, as registered with the service provider.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Consumer Secret</p></td><td><div><div><p>String</p></div></div></td><td><p>The OAuth consumer secret, as registered with the service provider</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Authorization Url</p></td><td><div><div><p>String</p></div></div></td><td><p>The service provider’s authorization endpoint URL.</p></td><td><p><code>https://accounts.google.com/o/oauth2/auth</code></p></td><td></td></tr><tr><td><p>Access Token Url</p></td><td><div><div><p>String</p></div></div></td><td><p>The service provider’s access token endpoint URL.</p></td><td><p><code>https://accounts.google.com/o/oauth2/token</code></p></td><td></td></tr><tr><td><p>Scopes</p></td><td><div><div><p>String</p></div></div></td><td><p>The OAuth scopes to request during the OAuth dance. If not provided, it defaults to the scopes in the annotation.</p></td><td><div><div><ul><li><p><code>https://www.googleapis.com/auth/drive</code></p></li><li><p><code>https://www.googleapis.com/auth/drive.appdata</code></p></li><li><p><code>https://www.googleapis.com/auth/drive.file</code></p></li><li><p><code>https://www.googleapis.com/auth/drive.metadata</code></p></li><li><p><code>https://www.googleapis.com/auth/drive.metadata.readonly</code></p></li><li><p><code>https://www.googleapis.com/auth/drive.photos.readonly</code></p></li><li><p><code>https://www.googleapis.com/auth/drive.readonly</code></p></li><li><p><code>https://www.googleapis.com/auth/drive.scripts</code></p></li></ul></div></div></td><td></td></tr><tr><td><p>Resource Owner Id</p></td><td><div><div><p>String</p></div></div></td><td><p>The resource owner ID for each component to use if it is not otherwise referenced.</p></td><td></td><td></td></tr><tr><td><p>Before</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the flow to execute immediately before starting the OAuth dance.</p></td><td></td><td></td></tr><tr><td><p>After</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the flow to execute immediately after an access token is received.</p></td><td></td><td></td></tr><tr><td><p>Listener Config</p></td><td><div><div><p>String</p></div></div></td><td><p>References the HTTP configuration used to create the listener that receives the access token callback endpoint.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Callback Path</p></td><td><div><div><p>String</p></div></div></td><td><p>Path of the access token callback endpoint.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Authorize Path</p></td><td><div><div><p>String</p></div></div></td><td><p>Path of the local HTTP endpoint that triggers the OAuth dance.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>External Callback Url</p></td><td><div><div><p>String</p></div></div></td><td><p>URL that the OAuth provider uses to access the callback endpoint if the endpoint is behind a proxy or accessed through an indirect URL.</p></td><td></td><td></td></tr><tr><td><p>Object Store</p></td><td><div><div><p>String</p></div></div></td><td><p>A reference to the object store to use to store each resource owner ID’s data. If not specified, Mule uses the default object store.</p></td><td></td><td></td></tr></tbody></table>

## Sources

- [On New File Trigger](#OnNewFileTrigger)

- [On New Folder Trigger](#OnNewFolderTrigger)

## On New File Trigger

`<google-drive:on-new-file-trigger>`

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Created</p></td><td><div><div><p>String</p></div></div></td><td><p>Datetime value as lower bound for a new file, for example 2020-06-30T12:41:53Z.</p></td><td></td><td></td></tr><tr><td><p>Fields</p></td><td><div><div><p>String</p></div></div></td><td><p>Comma-separated list of field names to retrieve. By default, id, createdTime, kind, name, mimeType are returned.</p></td><td></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Primary Node Only</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Whether this source should only be executed on the primary node when running in a cluster.</p></td><td></td><td></td></tr><tr><td><p>Scheduling Strategy</p></td><td><div><div><p>scheduling-strategy</p></div></div></td><td><p>Configures the scheduler that triggers the polling.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configures how Mule processes streams. The default is to use repeatable streams.</p></td><td></td><td></td></tr><tr><td><p>Redelivery Policy</p></td><td><div><div><p><a href="#RedeliveryPolicy">Redelivery Policy</a></p></div></div></td><td><p>Defines a policy for processing the redelivery of the same message.</p></td><td></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Configurations](#Config)

## On New Folder Trigger

`<google-drive:on-new-folder-trigger>`

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Created</p></td><td><div><div><p>String</p></div></div></td><td><p>Datetime value as lower bound for a new file, for example 2020-06-30T12:41:53Z.</p></td><td></td><td></td></tr><tr><td><p>Fields</p></td><td><div><div><p>String</p></div></div></td><td><p>Comma-separated list of field names to be retrieved. By default, id, createdTime, kind, name, mimeType are returned.</p></td><td></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Primary Node Only</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Whether this source should only be executed on the primary node when running in a cluster.</p></td><td></td><td></td></tr><tr><td><p>Scheduling Strategy</p></td><td><div><div><p>scheduling-strategy</p></div></div></td><td><p>Configures the scheduler that triggers the polling</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configures how Mule processes streams. The default is to use repeatable streams.</p></td><td></td><td></td></tr><tr><td><p>Redelivery Policy</p></td><td><div><div><p><a href="#RedeliveryPolicy">Redelivery Policy</a></p></div></div></td><td><p>Defines a policy for processing the redelivery of the same message.</p></td><td></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Configurations](#Config)

## Operations

- [Create changes watch](#CreateChangesWatch)

- [Create channels stop](#CreateChannelsStop)

- [Create drives](#CreateDrives)

- [Create drives hide by drive id](#CreateDrivesHideByDriveId)

- [Create drives unhide by drive id](#CreateDrivesUnhideByDriveId)

- [Create files comments by file id](#CreateFilesCommentsByFileId)

- [Create files comments replies by file ID comment id](#CreateFilesCommentsRepliesByFileIdCommentId)

- [Create files copy by file id](#CreateFilesCopyByFileId)

- [Create files permissions by file id](#CreateFilesPermissionsByFileId)

- [Create files watch by file id](#CreateFilesWatchByFileId)

- [Create media file](#CreateMediaFile)

- [Create multipart file](#CreateMultipartFile)

- [Create resumable file - initial request](#CreateResumableFileInitialRequest)

- [Create resumable file - upload content](#CreateResumableFileUploadContent)

- [\[CreateTeamdrives\]](#CreateTeamdrives)

- [Delete drives by drive id](#DeleteDrivesByDriveId)

- [Delete files by file id](#DeleteFilesByFileId)

- [Delete files comments by file ID comment id](#DeleteFilesCommentsByFileIdCommentId)

- [Delete files comments replies by file ID comment ID reply id](#DeleteFilesCommentsRepliesByFileIdCommentIdReplyId)

- [Delete files permissions by file ID permission id](#DeleteFilesPermissionsByFileIdPermissionId)

- [Delete files revisions by file ID revision id](#DeleteFilesRevisionsByFileIdRevisionId)

- [Delete files trash](#DeleteFilesTrash)

- [Delete teamdrives by team drive id](#DeleteTeamdrivesByTeamDriveId)

- [Get about](#GetAbout)

- [Drive changes list](#GetChanges)

- [Get changes start page token](#GetChangesStartPageToken)

- [Drive drives list](#GetDrives)

- [Get drives by drive id](#GetDrivesByDriveId)

- [Drive files list](#GetFiles)

- [Get files by file id](#GetFilesByFileId)

- [Drive comments list](#GetFilesCommentsByFileId)

- [Get files comments by file ID comment id](#GetFilesCommentsByFileIdCommentId)

- [Drive replies list](#GetFilesCommentsRepliesByFileIdCommentId)

- [Get files comments replies by file ID comment ID reply id](#GetFilesCommentsRepliesByFileIdCommentIdReplyId)

- [Get files export by file id](#GetFilesExportByFileId)

- [Get files generate ids](#GetFilesGenerateIds)

- [Drive permissions list](#GetFilesPermissionsByFileId)

- [Get files permissions by file ID permission id](#GetFilesPermissionsByFileIdPermissionId)

- [Drive revisions list](#GetFilesRevisionsByFileId)

- [Get files revisions by file ID revision id](#GetFilesRevisionsByFileIdRevisionId)

- [Get teamdrives](#GetTeamdrives)

- [Get teamdrives by team drive id](#GetTeamdrivesByTeamDriveId)

- [Patch drives by drive id](#PatchDrivesByDriveId)

- [Patch files by file id](#PatchFilesByFileId)

- [Patch files comments by file ID comment id](#PatchFilesCommentsByFileIdCommentId)

- [Patch files comments replies by file ID comment ID reply id](#PatchFilesCommentsRepliesByFileIdCommentIdReplyId)

- [Patch files permissions by file ID permission id](#PatchFilesPermissionsByFileIdPermissionId)

- [Patch files revisions by file ID revision id](#PatchFilesRevisionsByFileIdRevisionId)

- [Patch teamdrives by team drive id](#PatchTeamdrivesByTeamDriveId)

- [Unauthorize](#Unauthorize)

## Create changes watch

`<google-drive:create-changes-watch>`

Subscribes to changes for a user. This operation makes an HTTP POST request to the /changes/watch
endpoint.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Include Items From All Drives</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Whether to include both My Drive and shared drive items in results.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Supports All Drives</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Whether the requesting application supports both My Drives and shared drives.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Page Size</p></td><td><div><div><p>Number</p></div></div></td><td><p>Maximum number of changes to return per page.</p></td><td></td><td></td></tr><tr><td><p>Pretty Print</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Returns the response with indentations and line breaks.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Include Team Drive Items</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Deprecated. Use includeItemsFromAllDrives instead.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Page Token</p></td><td><div><div><p>String</p></div></div></td><td><p>Token for continuing a previous list request on the next page. This should be set to the value of <code>nextPageToken</code> from the previous response or to the response from the getStartPageToken method.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Quota User</p></td><td><div><div><p>String</p></div></div></td><td><p>An opaque string that represents a user for quota purposes. Must not exceed 40 characters.</p></td><td></td><td></td></tr><tr><td><p>key</p></td><td><div><div><p>String</p></div></div></td><td><p>API key that identifies your project and provides you with API access, quota, and reports. Required unless you provide an OAuth 2.0 token.</p></td><td></td><td></td></tr><tr><td><p>Team Drive Id</p></td><td><div><div><p>String</p></div></div></td><td><p>Deprecated. Use driveId instead.</p></td><td></td><td></td></tr><tr><td><p>User Ip</p></td><td><div><div><p>String</p></div></div></td><td><p>Deprecated. Use quotaUser instead.</p></td><td></td><td></td></tr><tr><td><p>Oauth token</p></td><td><div><div><p>String</p></div></div></td><td><p>OAuth 2.0 token for the current user.</p></td><td></td><td></td></tr><tr><td><p>Include Permissions For View</p></td><td><div><div><p>String</p></div></div></td><td><p>Specifies which additional view’s permissions to include in the response. Only <code>published</code> is supported.</p></td><td></td><td></td></tr><tr><td><p>alt</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>JSON</p></li><li><p>MEDIA</p></li></ul></div></div></td><td><p>Data format for the response.</p></td><td></td><td></td></tr><tr><td><p>fields</p></td><td><div><div><p>String</p></div></div></td><td><p>Selector specifying which fields to include in a partial response.</p></td><td></td><td></td></tr><tr><td><p>Restrict To My Drive</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Whether to restrict the results to changes inside the My Drive hierarchy. This omits changes to files such as those in the Application Data folder or shared files that have not been added to My Drive.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Drive Id</p></td><td><div><div><p>String</p></div></div></td><td><p>The shared drive from which changes are returned. If specified, the change IDs will be reflective of the shared drive; use the combined drive ID and change ID as an identifier.</p></td><td></td><td></td></tr><tr><td><p>Include Corpus Removals</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Whether changes should include the file resource if the file is still accessible by the user at the time of the request, even when a file was removed from the list of changes and there will be no further change entries for this file.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Supports Team Drives</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Deprecated. Use supportsAllDrives instead.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Include Removed</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Whether to include changes indicating that items have been removed from the list of changes, for example by deletion or loss of access.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>spaces</p></td><td><div><div><p>String</p></div></div></td><td><p>A comma-separated list of spaces to query within the user corpus. Supported values are <code>drive</code>, <code>appDataFolder</code>, and <code>photos</code>.</p></td><td></td><td></td></tr><tr><td><p>Body</p></td><td><div><div><p>Any</p></div></div></td><td><p>The content to use.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configures how Mule processes streams. Repeatable streams are the default behavior.</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom query parameters to include in the request. The specified query parameters are merged with the default query parameters that are specified in the configuration.</p></td><td></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom headers to include in the request. The specified custom headers are merged with the default headers that are specified in the configuration.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for requests to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit for the <strong>Response Timeout</strong> field.</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><div><div><p>Specifies how the connector streams request content to the remote service:</p></div><div><ul><li><p><code>AUTO</code> (default)</p><div><p>Connector automatically uses the best streaming strategy based on the request content.</p></div></li><li><p><code>ALWAYS</code></p><div><p>Connector always streams the request content.</p></div></li><li><p><code>NEVER</code></p><div><p>Connector does not stream the request content.</p></div></li></ul></div></div></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong>.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Configurations](#Config)

### Throws

- GOOGLE-DRIVE:BAD\_REQUEST

- GOOGLE-DRIVE:CLIENT\_ERROR

- GOOGLE-DRIVE:CONNECTIVITY

- GOOGLE-DRIVE:INTERNAL\_SERVER\_ERROR

- GOOGLE-DRIVE:NOT\_ACCEPTABLE

- GOOGLE-DRIVE:NOT\_FOUND

- GOOGLE-DRIVE:RETRY\_EXHAUSTED

- GOOGLE-DRIVE:SERVER\_ERROR

- GOOGLE-DRIVE:SERVICE\_UNAVAILABLE

- GOOGLE-DRIVE:TIMEOUT

- GOOGLE-DRIVE:TOO\_MANY\_REQUESTS

- GOOGLE-DRIVE:UNAUTHORIZED

- GOOGLE-DRIVE:UNSUPPORTED\_MEDIA\_TYPE

## Create channels stop

`<google-drive:create-channels-stop>`

Stop watching resources through this channel. This operation makes an HTTP POST request to the
/channels/stop endpoint.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Pretty Print</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Returns the response with indentations and line breaks.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Quota User</p></td><td><div><div><p>String</p></div></div></td><td><p>An opaque string that represents a user for quota purposes. Must not exceed 40 characters.</p></td><td></td><td></td></tr><tr><td><p>key</p></td><td><div><div><p>String</p></div></div></td><td><p>API key that identifies your project and provides you with API access, quota, and reports. Required unless you provide an OAuth 2.0 token.</p></td><td></td><td></td></tr><tr><td><p>User Ip</p></td><td><div><div><p>String</p></div></div></td><td><p>Deprecated. Use quotaUser instead.</p></td><td></td><td></td></tr><tr><td><p>Oauth token</p></td><td><div><div><p>String</p></div></div></td><td><p>OAuth 2.0 token for the current user.</p></td><td></td><td></td></tr><tr><td><p>alt</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>JSON</p></li><li><p>MEDIA</p></li></ul></div></div></td><td><p>Data format for the response.</p></td><td></td><td></td></tr><tr><td><p>fields</p></td><td><div><div><p>String</p></div></div></td><td><p>Selector specifying which fields to include in a partial response.</p></td><td></td><td></td></tr><tr><td><p>Body</p></td><td><div><div><p>Any</p></div></div></td><td><p>Content to use</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configures how Mule processes streams. Repeatable streams are the default behavior.</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom query parameters to include in the request. The specified query parameters are merged with the default query parameters that are specified in the configuration.</p></td><td></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom headers to include in the request. The specified custom headers are merged with the default headers that are specified in the configuration.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for requests to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit for the <strong>Response Timeout</strong> field.</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><div><div><p>Specifies how the connector streams request content to the remote service:</p></div><div><ul><li><p><code>AUTO</code> (default)</p><div><p>Connector automatically uses the best streaming strategy based on the request content.</p></div></li><li><p><code>ALWAYS</code></p><div><p>Connector always streams the request content.</p></div></li><li><p><code>NEVER</code></p><div><p>Connector does not stream the request content.</p></div></li></ul></div></div></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong>.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Configurations](#Config)

### Throws

- GOOGLE-DRIVE:BAD\_REQUEST

- GOOGLE-DRIVE:CLIENT\_ERROR

- GOOGLE-DRIVE:CONNECTIVITY

- GOOGLE-DRIVE:INTERNAL\_SERVER\_ERROR

- GOOGLE-DRIVE:NOT\_ACCEPTABLE

- GOOGLE-DRIVE:NOT\_FOUND

- GOOGLE-DRIVE:RETRY\_EXHAUSTED

- GOOGLE-DRIVE:SERVER\_ERROR

- GOOGLE-DRIVE:SERVICE\_UNAVAILABLE

- GOOGLE-DRIVE:TIMEOUT

- GOOGLE-DRIVE:TOO\_MANY\_REQUESTS

- GOOGLE-DRIVE:UNAUTHORIZED

- GOOGLE-DRIVE:UNSUPPORTED\_MEDIA\_TYPE

## Create drives

`<google-drive:create-drives>`

Creates a new shared drive. This operation makes an HTTP POST request to the /drives endpoint.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Pretty Print</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Returns the response with indentations and line breaks.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Quota User</p></td><td><div><div><p>String</p></div></div></td><td><p>An opaque string that represents a user for quota purposes. Must not exceed 40 characters.</p></td><td></td><td></td></tr><tr><td><p>key</p></td><td><div><div><p>String</p></div></div></td><td><p>API key that identifies your project and provides you with API access, quota, and reports. Required unless you provide an OAuth 2.0 token.</p></td><td></td><td></td></tr><tr><td><p>User Ip</p></td><td><div><div><p>String</p></div></div></td><td><p>Deprecated. Use quotaUser instead.</p></td><td></td><td></td></tr><tr><td><p>Oauth token</p></td><td><div><div><p>String</p></div></div></td><td><p>OAuth 2.0 token for the current user.</p></td><td></td><td></td></tr><tr><td><p>alt</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>JSON</p></li><li><p>MEDIA</p></li></ul></div></div></td><td><p>Data format for the response.</p></td><td></td><td></td></tr><tr><td><p>fields</p></td><td><div><div><p>String</p></div></div></td><td><p>Selector specifying which fields to include in a partial response.</p></td><td></td><td></td></tr><tr><td><p>Request Id</p></td><td><div><div><p>String</p></div></div></td><td><p>An ID, such as a random UUID, that uniquely identifies this user’s request for idempotent creation of a shared drive. A repeated request by the same user with the same request ID will avoid creating duplicates by attempting to create the same shared drive. If the shared drive already exists a 409 error is returned.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Body</p></td><td><div><div><p>Any</p></div></div></td><td><p>Content to use</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configures how Mule processes streams. Repeatable streams are the default behavior.</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom query parameters to include in the request. The specified query parameters are merged with the default query parameters that are specified in the configuration.</p></td><td></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom headers to include in the request. The specified custom headers are merged with the default headers that are specified in the configuration.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for requests to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit for the <strong>Response Timeout</strong> field.</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><div><div><p>Specifies how the connector streams request content to the remote service:</p></div><div><ul><li><p><code>AUTO</code> (default)</p><div><p>Connector automatically uses the best streaming strategy based on the request content.</p></div></li><li><p><code>ALWAYS</code></p><div><p>Connector always streams the request content.</p></div></li><li><p><code>NEVER</code></p><div><p>Connector does not stream the request content.</p></div></li></ul></div></div></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong>.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Configurations](#Config)

### Throws

- GOOGLE-DRIVE:BAD\_REQUEST

- GOOGLE-DRIVE:CLIENT\_ERROR

- GOOGLE-DRIVE:CONNECTIVITY

- GOOGLE-DRIVE:INTERNAL\_SERVER\_ERROR

- GOOGLE-DRIVE:NOT\_ACCEPTABLE

- GOOGLE-DRIVE:NOT\_FOUND

- GOOGLE-DRIVE:RETRY\_EXHAUSTED

- GOOGLE-DRIVE:SERVER\_ERROR

- GOOGLE-DRIVE:SERVICE\_UNAVAILABLE

- GOOGLE-DRIVE:TIMEOUT

- GOOGLE-DRIVE:TOO\_MANY\_REQUESTS

- GOOGLE-DRIVE:UNAUTHORIZED

- GOOGLE-DRIVE:UNSUPPORTED\_MEDIA\_TYPE

## Create drives hide by drive id

`<google-drive:create-drives-hide-by-drive-id>`

Hides a shared drive from the default view. This operation makes an HTTP POST request to the
/drives/{driveId}/hide endpoint.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Drive Id</p></td><td><div><div><p>String</p></div></div></td><td><p>ID of the shared drive.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Pretty Print</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Returns the response with indentations and line breaks.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Quota User</p></td><td><div><div><p>String</p></div></div></td><td><p>An opaque string that represents a user for quota purposes. Must not exceed 40 characters.</p></td><td></td><td></td></tr><tr><td><p>key</p></td><td><div><div><p>String</p></div></div></td><td><p>API key that identifies your project and provides you with API access, quota, and reports. Required unless you provide an OAuth 2.0 token.</p></td><td></td><td></td></tr><tr><td><p>User Ip</p></td><td><div><div><p>String</p></div></div></td><td><p>Deprecated. Use quotaUser instead.</p></td><td></td><td></td></tr><tr><td><p>Oauth token</p></td><td><div><div><p>String</p></div></div></td><td><p>OAuth 2.0 token for the current user.</p></td><td></td><td></td></tr><tr><td><p>alt</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>JSON</p></li><li><p>MEDIA</p></li></ul></div></div></td><td><p>Data format for the response.</p></td><td></td><td></td></tr><tr><td><p>fields</p></td><td><div><div><p>String</p></div></div></td><td><p>Selector specifying which fields to include in a partial response.</p></td><td></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configures how Mule processes streams. Repeatable streams are the default behavior.</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom query parameters to include in the request. The specified query parameters are merged with the default query parameters that are specified in the configuration.</p></td><td><p>#[null]</p></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom headers to include in the request. The specified custom headers are merged with the default headers that are specified in the configuration.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for requests to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit for the <strong>Response Timeout</strong> field.</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><div><div><p>Specifies how the connector streams request content to the remote service:</p></div><div><ul><li><p><code>AUTO</code> (default)</p><div><p>Connector automatically uses the best streaming strategy based on the request content.</p></div></li><li><p><code>ALWAYS</code></p><div><p>Connector always streams the request content.</p></div></li><li><p><code>NEVER</code></p><div><p>Connector does not stream the request content.</p></div></li></ul></div></div></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong>.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Configurations](#Config)

### Throws

- GOOGLE-DRIVE:BAD\_REQUEST

- GOOGLE-DRIVE:CLIENT\_ERROR

- GOOGLE-DRIVE:CONNECTIVITY

- GOOGLE-DRIVE:INTERNAL\_SERVER\_ERROR

- GOOGLE-DRIVE:NOT\_ACCEPTABLE

- GOOGLE-DRIVE:NOT\_FOUND

- GOOGLE-DRIVE:RETRY\_EXHAUSTED

- GOOGLE-DRIVE:SERVER\_ERROR

- GOOGLE-DRIVE:SERVICE\_UNAVAILABLE

- GOOGLE-DRIVE:TIMEOUT

- GOOGLE-DRIVE:TOO\_MANY\_REQUESTS

- GOOGLE-DRIVE:UNAUTHORIZED

- GOOGLE-DRIVE:UNSUPPORTED\_MEDIA\_TYPE

## Create drives unhide by drive id

`<google-drive:create-drives-unhide-by-drive-id>`

Restores a shared drive to the default view. This operation makes an HTTP POST request to the
/drives/{driveId}/unhide endpoint.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Drive Id</p></td><td><div><div><p>String</p></div></div></td><td><p>ID of the shared drive.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Pretty Print</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Returns the response with indentations and line breaks.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Quota User</p></td><td><div><div><p>String</p></div></div></td><td><p>An opaque string that represents a user for quota purposes. Must not exceed 40 characters.</p></td><td></td><td></td></tr><tr><td><p>key</p></td><td><div><div><p>String</p></div></div></td><td><p>API key that identifies your project and provides you with API access, quota, and reports. Required unless you provide an OAuth 2.0 token.</p></td><td></td><td></td></tr><tr><td><p>User Ip</p></td><td><div><div><p>String</p></div></div></td><td><p>Deprecated. Use quotaUser instead.</p></td><td></td><td></td></tr><tr><td><p>Oauth token</p></td><td><div><div><p>String</p></div></div></td><td><p>OAuth 2.0 token for the current user.</p></td><td></td><td></td></tr><tr><td><p>alt</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>JSON</p></li><li><p>MEDIA</p></li></ul></div></div></td><td><p>Data format for the response.</p></td><td></td><td></td></tr><tr><td><p>fields</p></td><td><div><div><p>String</p></div></div></td><td><p>Selector specifying which fields to include in a partial response.</p></td><td></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configures how Mule processes streams. Repeatable streams are the default behavior.</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom query parameters to include in the request. The specified query parameters are merged with the default query parameters that are specified in the configuration.</p></td><td><p>#[null]</p></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom headers to include in the request. The specified custom headers are merged with the default headers that are specified in the configuration.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for requests to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit for the <strong>Response Timeout</strong> field.</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><div><div><p>Specifies how the connector streams request content to the remote service:</p></div><div><ul><li><p><code>AUTO</code> (default)</p><div><p>Connector automatically uses the best streaming strategy based on the request content.</p></div></li><li><p><code>ALWAYS</code></p><div><p>Connector always streams the request content.</p></div></li><li><p><code>NEVER</code></p><div><p>Connector does not stream the request content.</p></div></li></ul></div></div></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong>.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Configurations](#Config)

### Throws

- GOOGLE-DRIVE:BAD\_REQUEST

- GOOGLE-DRIVE:CLIENT\_ERROR

- GOOGLE-DRIVE:CONNECTIVITY

- GOOGLE-DRIVE:INTERNAL\_SERVER\_ERROR

- GOOGLE-DRIVE:NOT\_ACCEPTABLE

- GOOGLE-DRIVE:NOT\_FOUND

- GOOGLE-DRIVE:RETRY\_EXHAUSTED

- GOOGLE-DRIVE:SERVER\_ERROR

- GOOGLE-DRIVE:SERVICE\_UNAVAILABLE

- GOOGLE-DRIVE:TIMEOUT

- GOOGLE-DRIVE:TOO\_MANY\_REQUESTS

- GOOGLE-DRIVE:UNAUTHORIZED

- GOOGLE-DRIVE:UNSUPPORTED\_MEDIA\_TYPE

## Create files comments by file id

`<google-drive:create-files-comments-by-file-id>`

Creates a new comment on a file. This operation makes an HTTP POST request to the
/files/{fileId}/comments endpoint.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>File Id</p></td><td><div><div><p>String</p></div></div></td><td><p>ID of the file.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Pretty Print</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Returns the response with indentations and line breaks.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Quota User</p></td><td><div><div><p>String</p></div></div></td><td><p>An opaque string that represents a user for quota purposes. Must not exceed 40 characters.</p></td><td></td><td></td></tr><tr><td><p>key</p></td><td><div><div><p>String</p></div></div></td><td><p>API key that identifies your project and provides you with API access, quota, and reports. Required unless you provide an OAuth 2.0 token.</p></td><td></td><td></td></tr><tr><td><p>User Ip</p></td><td><div><div><p>String</p></div></div></td><td><p>Deprecated. Use quotaUser instead.</p></td><td></td><td></td></tr><tr><td><p>Oauth token</p></td><td><div><div><p>String</p></div></div></td><td><p>OAuth 2.0 token for the current user.</p></td><td></td><td></td></tr><tr><td><p>alt</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>JSON</p></li><li><p>MEDIA</p></li></ul></div></div></td><td><p>Data format for the response.</p></td><td></td><td></td></tr><tr><td><p>fields</p></td><td><div><div><p>String</p></div></div></td><td><p>Selector specifying which fields to include in a partial response.</p></td><td></td><td></td></tr><tr><td><p>Body</p></td><td><div><div><p>Any</p></div></div></td><td><p>Content to use.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configures how Mule processes streams. Repeatable streams are the default behavior.</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom query parameters to include in the request. The specified query parameters are merged with the default query parameters that are specified in the configuration.</p></td><td></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom headers to include in the request. The specified custom headers are merged with the default headers that are specified in the configuration.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for requests to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit for the <strong>Response Timeout</strong> field.</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><div><div><p>Specifies how the connector streams request content to the remote service:</p></div><div><ul><li><p><code>AUTO</code> (default)</p><div><p>Connector automatically uses the best streaming strategy based on the request content.</p></div></li><li><p><code>ALWAYS</code></p><div><p>Connector always streams the request content.</p></div></li><li><p><code>NEVER</code></p><div><p>Connector does not stream the request content.</p></div></li></ul></div></div></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong>.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Configurations](#Config)

### Throws

- GOOGLE-DRIVE:BAD\_REQUEST

- GOOGLE-DRIVE:CLIENT\_ERROR

- GOOGLE-DRIVE:CONNECTIVITY

- GOOGLE-DRIVE:INTERNAL\_SERVER\_ERROR

- GOOGLE-DRIVE:NOT\_ACCEPTABLE

- GOOGLE-DRIVE:NOT\_FOUND

- GOOGLE-DRIVE:RETRY\_EXHAUSTED

- GOOGLE-DRIVE:SERVER\_ERROR

- GOOGLE-DRIVE:SERVICE\_UNAVAILABLE

- GOOGLE-DRIVE:TIMEOUT

- GOOGLE-DRIVE:TOO\_MANY\_REQUESTS

- GOOGLE-DRIVE:UNAUTHORIZED

- GOOGLE-DRIVE:UNSUPPORTED\_MEDIA\_TYPE

## Create files comments replies by file ID comment id

`<google-drive:create-files-comments-replies-by-file-id-comment-id>`

Creates a new reply to a comment. This operation makes an HTTP POST request to the
/files/{fileId}/comments/{commentId}/replies endpoint.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>File Id</p></td><td><div><div><p>String</p></div></div></td><td><p>ID of the file.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Comment Id</p></td><td><div><div><p>String</p></div></div></td><td><p>ID of the comment.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Pretty Print</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Returns the response with indentations and line breaks.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Quota User</p></td><td><div><div><p>String</p></div></div></td><td><p>An opaque string that represents a user for quota purposes. Must not exceed 40 characters.</p></td><td></td><td></td></tr><tr><td><p>key</p></td><td><div><div><p>String</p></div></div></td><td><p>API key that identifies your project and provides you with API access, quota, and reports. Required unless you provide an OAuth 2.0 token.</p></td><td></td><td></td></tr><tr><td><p>User Ip</p></td><td><div><div><p>String</p></div></div></td><td><p>Deprecated. Use quotaUser instead.</p></td><td></td><td></td></tr><tr><td><p>Oauth token</p></td><td><div><div><p>String</p></div></div></td><td><p>OAuth 2.0 token for the current user.</p></td><td></td><td></td></tr><tr><td><p>alt</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>JSON</p></li><li><p>MEDIA</p></li></ul></div></div></td><td><p>Data format for the response.</p></td><td></td><td></td></tr><tr><td><p>fields</p></td><td><div><div><p>String</p></div></div></td><td><p>Selector specifying which fields to include in a partial response.</p></td><td></td><td></td></tr><tr><td><p>Body</p></td><td><div><div><p>Any</p></div></div></td><td><p>Content to use.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configures how Mule processes streams. Repeatable streams are the default behavior.</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom query parameters to include in the request. The specified query parameters are merged with the default query parameters that are specified in the configuration.</p></td><td></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom headers to include in the request. The specified custom headers are merged with the default headers that are specified in the configuration.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for requests to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit for the <strong>Response Timeout</strong> field.</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><div><div><p>Specifies how the connector streams request content to the remote service:</p></div><div><ul><li><p><code>AUTO</code> (default)</p><div><p>Connector automatically uses the best streaming strategy based on the request content.</p></div></li><li><p><code>ALWAYS</code></p><div><p>Connector always streams the request content.</p></div></li><li><p><code>NEVER</code></p><div><p>Connector does not stream the request content.</p></div></li></ul></div></div></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong>.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Configurations](#Config)

### Throws

- GOOGLE-DRIVE:BAD\_REQUEST

- GOOGLE-DRIVE:CLIENT\_ERROR

- GOOGLE-DRIVE:CONNECTIVITY

- GOOGLE-DRIVE:INTERNAL\_SERVER\_ERROR

- GOOGLE-DRIVE:NOT\_ACCEPTABLE

- GOOGLE-DRIVE:NOT\_FOUND

- GOOGLE-DRIVE:RETRY\_EXHAUSTED

- GOOGLE-DRIVE:SERVER\_ERROR

- GOOGLE-DRIVE:SERVICE\_UNAVAILABLE

- GOOGLE-DRIVE:TIMEOUT

- GOOGLE-DRIVE:TOO\_MANY\_REQUESTS

- GOOGLE-DRIVE:UNAUTHORIZED

- GOOGLE-DRIVE:UNSUPPORTED\_MEDIA\_TYPE

## Create files copy by file id

`<google-drive:create-files-copy-by-file-id>`

Creates a copy of a file and applies any requested updates with patch semantics. Folders cannot be
copied. This operation makes an HTTP POST request to the /files/{fileId}/copy endpoint.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>File Id</p></td><td><div><div><p>String</p></div></div></td><td><p>ID of the file.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Supports All Drives</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Whether the requesting application supports both My Drives and shared drives.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Ignore Default Visibility</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Whether to ignore the domain’s default visibility settings for the created file. Domain administrators can choose to make all uploaded files visible to the domain by default; this parameter bypasses that behavior for the request. Permissions are still inherited from parent folders.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Enforce Single Parent</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Deprecated. Copying files into multiple folders is no longer supported. Use shortcuts instead.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Pretty Print</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Returns the response with indentations and line breaks.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Keep Revision Forever</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Whether to set the <code>keepForever</code> field in the new head revision. This is only applicable to files with binary content in Google Drive. Only 200 revisions for the file can be kept forever. If the limit is reached, try deleting pinned revisions.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Quota User</p></td><td><div><div><p>String</p></div></div></td><td><p>An opaque string that represents a user for quota purposes. Must not exceed 40 characters.</p></td><td></td><td></td></tr><tr><td><p>key</p></td><td><div><div><p>String</p></div></div></td><td><p>API key that identifies your project and provides you with API access, quota, and reports. Required unless you provide an OAuth 2.0 token.</p></td><td></td><td></td></tr><tr><td><p>User Ip</p></td><td><div><div><p>String</p></div></div></td><td><p>Deprecated. Use quotaUser instead.</p></td><td></td><td></td></tr><tr><td><p>Oauth token</p></td><td><div><div><p>String</p></div></div></td><td><p>OAuth 2.0 token for the current user.</p></td><td></td><td></td></tr><tr><td><p>Include Permissions For View</p></td><td><div><div><p>String</p></div></div></td><td><p>Specifies which additional view’s permissions to include in the response. Only <code>published</code> is supported.</p></td><td></td><td></td></tr><tr><td><p>alt</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>JSON</p></li><li><p>MEDIA</p></li></ul></div></div></td><td><p>Data format for the response.</p></td><td></td><td></td></tr><tr><td><p>fields</p></td><td><div><div><p>String</p></div></div></td><td><p>Selector specifying which fields to include in a partial response.</p></td><td></td><td></td></tr><tr><td><p>Ocr Language</p></td><td><div><div><p>String</p></div></div></td><td><p>A language hint for OCR processing during image import (ISO 639-1 code).</p></td><td></td><td></td></tr><tr><td><p>Supports Team Drives</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Deprecated. Use supportsAllDrives instead.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Body</p></td><td><div><div><p>Any</p></div></div></td><td><p>Content to use.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configures how Mule processes streams. Repeatable streams are the default behavior.</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom query parameters to include in the request. The specified query parameters are merged with the default query parameters that are specified in the configuration.</p></td><td></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom headers to include in the request. The specified custom headers are merged with the default headers that are specified in the configuration.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for requests to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit for the <strong>Response Timeout</strong> field.</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><div><div><p>Specifies how the connector streams request content to the remote service:</p></div><div><ul><li><p><code>AUTO</code> (default)</p><div><p>Connector automatically uses the best streaming strategy based on the request content.</p></div></li><li><p><code>ALWAYS</code></p><div><p>Connector always streams the request content.</p></div></li><li><p><code>NEVER</code></p><div><p>Connector does not stream the request content.</p></div></li></ul></div></div></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong>.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Configurations](#Config)

### Throws

- GOOGLE-DRIVE:BAD\_REQUEST

- GOOGLE-DRIVE:CLIENT\_ERROR

- GOOGLE-DRIVE:CONNECTIVITY

- GOOGLE-DRIVE:INTERNAL\_SERVER\_ERROR

- GOOGLE-DRIVE:NOT\_ACCEPTABLE

- GOOGLE-DRIVE:NOT\_FOUND

- GOOGLE-DRIVE:RETRY\_EXHAUSTED

- GOOGLE-DRIVE:SERVER\_ERROR

- GOOGLE-DRIVE:SERVICE\_UNAVAILABLE

- GOOGLE-DRIVE:TIMEOUT

- GOOGLE-DRIVE:TOO\_MANY\_REQUESTS

- GOOGLE-DRIVE:UNAUTHORIZED

- GOOGLE-DRIVE:UNSUPPORTED\_MEDIA\_TYPE

## Create files permissions by file id

`<google-drive:create-files-permissions-by-file-id>`

Creates a permission for a file or shared drive. This operation makes an HTTP POST request to the
/files/{fileId}/permissions endpoint.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>File Id</p></td><td><div><div><p>String</p></div></div></td><td><p>ID of the file or shared drive.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Supports All Drives</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Whether the requesting application supports both My Drives and shared drives.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Send Notification Email</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Whether to send a notification email when sharing to users or groups. This defaults to true for users and groups, and is not allowed for other requests. It must not be disabled for ownership transfers.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Enforce Single Parent</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Deprecated. See moveToNewOwnersRoot for details.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Email Message</p></td><td><div><div><p>String</p></div></div></td><td><p>A plain text custom message to include in the notification email.</p></td><td></td><td></td></tr><tr><td><p>Pretty Print</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Returns the response with indentations and line breaks.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Quota User</p></td><td><div><div><p>String</p></div></div></td><td><p>An opaque string that represents a user for quota purposes. Must not exceed 40 characters.</p></td><td></td><td></td></tr><tr><td><p>Transfer Ownership</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Whether to transfer ownership to the specified user and downgrade the current owner to a writer. This parameter is required as an acknowledgment of the side effect.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>key</p></td><td><div><div><p>String</p></div></div></td><td><p>API key that identifies your project and provides you with API access, quota, and reports. Required unless you provide an OAuth 2.0 token.</p></td><td></td><td></td></tr><tr><td><p>User Ip</p></td><td><div><div><p>String</p></div></div></td><td><p>Deprecated. Use quotaUser instead.</p></td><td></td><td></td></tr><tr><td><p>Oauth token</p></td><td><div><div><p>String</p></div></div></td><td><p>OAuth 2.0 token for the current user.</p></td><td></td><td></td></tr><tr><td><p>Use Domain Admin Access</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Issue the request as a domain administrator. If set to true, the requester will be granted access if the file ID parameter refers to a shared drive and the requester is an administrator of the domain to which the shared drive belongs.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>alt</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>JSON</p></li><li><p>MEDIA</p></li></ul></div></div></td><td><p>Data format for the response.</p></td><td></td><td></td></tr><tr><td><p>Move To New Owners Root</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>This parameter only takes effect if the item is not in a shared drive and the request is attempting to transfer the ownership of the item. If set to true, the item is moved to the new owner’s My Drive root folder and all prior parents are removed. If set to false, the parents are not changed.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>fields</p></td><td><div><div><p>String</p></div></div></td><td><p>Selector specifying which fields to include in a partial response.</p></td><td></td><td></td></tr><tr><td><p>Supports Team Drives</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Deprecated. Use supportsAllDrives instead.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Body</p></td><td><div><div><p>Any</p></div></div></td><td><p>Content to use.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configures how Mule processes streams. Repeatable streams are the default behavior.</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom query parameters to include in the request. The specified query parameters are merged with the default query parameters that are specified in the configuration.</p></td><td></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom headers to include in the request. The specified custom headers are merged with the default headers that are specified in the configuration.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for requests to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit for the <strong>Response Timeout</strong> field.</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><div><div><p>Specifies how the connector streams request content to the remote service:</p></div><div><ul><li><p><code>AUTO</code> (default)</p><div><p>Connector automatically uses the best streaming strategy based on the request content.</p></div></li><li><p><code>ALWAYS</code></p><div><p>Connector always streams the request content.</p></div></li><li><p><code>NEVER</code></p><div><p>Connector does not stream the request content.</p></div></li></ul></div></div></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong>.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Configurations](#Config)

### Throws

- GOOGLE-DRIVE:BAD\_REQUEST

- GOOGLE-DRIVE:CLIENT\_ERROR

- GOOGLE-DRIVE:CONNECTIVITY

- GOOGLE-DRIVE:INTERNAL\_SERVER\_ERROR

- GOOGLE-DRIVE:NOT\_ACCEPTABLE

- GOOGLE-DRIVE:NOT\_FOUND

- GOOGLE-DRIVE:RETRY\_EXHAUSTED

- GOOGLE-DRIVE:SERVER\_ERROR

- GOOGLE-DRIVE:SERVICE\_UNAVAILABLE

- GOOGLE-DRIVE:TIMEOUT

- GOOGLE-DRIVE:TOO\_MANY\_REQUESTS

- GOOGLE-DRIVE:UNAUTHORIZED

- GOOGLE-DRIVE:UNSUPPORTED\_MEDIA\_TYPE

## Create files watch by file id

`<google-drive:create-files-watch-by-file-id>`

Subscribes to changes to a file. This operation makes an HTTP POST request to the
/files/{fileId}/watch endpoint.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>File Id</p></td><td><div><div><p>String</p></div></div></td><td><p>ID of the file.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Supports All Drives</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Whether the requesting application supports both My Drives and shared drives.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Pretty Print</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Returns the response with indentations and line breaks.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Quota User</p></td><td><div><div><p>String</p></div></div></td><td><p>An opaque string that represents a user for quota purposes. Must not exceed 40 characters.</p></td><td></td><td></td></tr><tr><td><p>key</p></td><td><div><div><p>String</p></div></div></td><td><p>API key that identifies your project and provides you with API access, quota, and reports. Required unless you provide an OAuth 2.0 token.</p></td><td></td><td></td></tr><tr><td><p>User Ip</p></td><td><div><div><p>String</p></div></div></td><td><p>Deprecated. Use quotaUser instead.</p></td><td></td><td></td></tr><tr><td><p>Oauth token</p></td><td><div><div><p>String</p></div></div></td><td><p>OAuth 2.0 token for the current user.</p></td><td></td><td></td></tr><tr><td><p>Include Permissions For View</p></td><td><div><div><p>String</p></div></div></td><td><p>Specifies which additional view’s permissions to include in the response. Only <code>published</code> is supported.</p></td><td></td><td></td></tr><tr><td><p>alt</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>JSON</p></li><li><p>MEDIA</p></li></ul></div></div></td><td><p>Data format for the response.</p></td><td></td><td></td></tr><tr><td><p>fields</p></td><td><div><div><p>String</p></div></div></td><td><p>Selector specifying which fields to include in a partial response.</p></td><td></td><td></td></tr><tr><td><p>Supports Team Drives</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Deprecated. Use supportsAllDrives instead.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Acknowledge Abuse</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Whether the user is acknowledging the risk of downloading known malware or other abusive files. This is only applicable when alt=media.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Body</p></td><td><div><div><p>Any</p></div></div></td><td><p>Content to use.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configures how Mule processes streams. Repeatable streams are the default behavior.</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom query parameters to include in the request. The specified query parameters are merged with the default query parameters that are specified in the configuration.</p></td><td></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom headers to include in the request. The specified custom headers are merged with the default headers that are specified in the configuration.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for requests to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit for the <strong>Response Timeout</strong> field.</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><div><div><p>Specifies how the connector streams request content to the remote service:</p></div><div><ul><li><p><code>AUTO</code> (default)</p><div><p>Connector automatically uses the best streaming strategy based on the request content.</p></div></li><li><p><code>ALWAYS</code></p><div><p>Connector always streams the request content.</p></div></li><li><p><code>NEVER</code></p><div><p>Connector does not stream the request content.</p></div></li></ul></div></div></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong>.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Configurations](#Config)

### Throws

- GOOGLE-DRIVE:BAD\_REQUEST

- GOOGLE-DRIVE:CLIENT\_ERROR

- GOOGLE-DRIVE:CONNECTIVITY

- GOOGLE-DRIVE:INTERNAL\_SERVER\_ERROR

- GOOGLE-DRIVE:NOT\_ACCEPTABLE

- GOOGLE-DRIVE:NOT\_FOUND

- GOOGLE-DRIVE:RETRY\_EXHAUSTED

- GOOGLE-DRIVE:SERVER\_ERROR

- GOOGLE-DRIVE:SERVICE\_UNAVAILABLE

- GOOGLE-DRIVE:TIMEOUT

- GOOGLE-DRIVE:TOO\_MANY\_REQUESTS

- GOOGLE-DRIVE:UNAUTHORIZED

- GOOGLE-DRIVE:UNSUPPORTED\_MEDIA\_TYPE

## Create media file

`<google-drive:create-media-file>`

Creates a new media file. This operation makes an HTTP POST request to the /files endpoint.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p><strong>x</strong></p></td></tr><tr><td><p>Supports All Drives</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Whether the requesting application supports both My Drives and shared drives.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Ignore Default Visibility</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Whether to ignore the domain’s default visibility settings for the created file. Domain administrators can choose to make all uploaded files visible to the domain by default; this parameter bypasses that behavior for the request. Permissions are still inherited from parent folders.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Enforce Single Parent</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Deprecated. Creating files in multiple folders is no longer supported.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Pretty Print</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Returns response with indentations and line breaks.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Keep Revision Forever</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Whether to set the <code>keepForever</code> field in the new head revision. This is only applicable to files with binary content in Google Drive. Only 200 revisions for the file can be kept forever. If the limit is reached, try deleting pinned revisions.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Use Content As Indexable Text</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Whether to use the uploaded content as indexable text.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Quota User</p></td><td><div><div><p>String</p></div></div></td><td><p>An opaque string that represents a user for quota purposes. Must not exceed 40 characters.</p></td><td></td><td></td></tr><tr><td><p>key</p></td><td><div><div><p>String</p></div></div></td><td><p>API key. Your API key identifies your project and provides you with API access, quota, and reports. Required unless you provide an OAuth 2.0 token.</p></td><td></td><td></td></tr><tr><td><p>User Ip</p></td><td><div><div><p>String</p></div></div></td><td><p>Deprecated. Use quotaUser instead.</p></td><td></td><td></td></tr><tr><td><p>Oauth token</p></td><td><div><div><p>String</p></div></div></td><td><p>OAuth 2.0 token for the current user.</p></td><td></td><td></td></tr><tr><td><p>Include Permissions For View</p></td><td><div><div><p>String</p></div></div></td><td><p>Specifies which additional view’s permissions to include in the response. Only <code>published</code> is supported.</p></td><td></td><td></td></tr><tr><td><p>alt</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>JSON</p></li><li><p>MEDIA</p></li></ul></div></div></td><td><p>Data format for the response.</p></td><td></td><td></td></tr><tr><td><p>fields</p></td><td><div><div><p>String</p></div></div></td><td><p>Selector specifying which fields to include in a partial response.</p></td><td></td><td></td></tr><tr><td><p>Ocr Language</p></td><td><div><div><p>String</p></div></div></td><td><p>A language hint for OCR processing during image import (ISO 639-1 code).</p></td><td></td><td></td></tr><tr><td><p>Supports Team Drives</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Deprecated use supportsAllDrives instead.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Content Type</p></td><td><div><div><p>String</p></div></div></td><td><p>The MIME media type of the object being uploaded.</p></td><td></td><td><p><strong>x</strong></p></td></tr><tr><td><p>Content Length</p></td><td><div><div><p>String</p></div></div></td><td><p>The number of bytes uploaded. Not required if you use chunked transfer encoding.</p></td><td></td><td></td></tr><tr><td><p>Body</p></td><td><div><div><p>Any</p></div></div></td><td><p>Content to use.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to be used to execute this component</p></td><td></td><td><p><strong>x</strong></p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configures how Mule processes streams. Repeatable streams are the default behavior.</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom query parameters to include in the request. The specified query parameters are merged with the default query parameters that are specified in the configuration.</p></td><td></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom headers to include in the request. The specified custom headers are merged with the default headers that are specified in the configuration.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for requests to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit for the <strong>Response Timeout</strong> field.</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><div><div><p>Specifies how the connector streams request content to the remote service:</p></div><div><ul><li><p><code>AUTO</code> (default)</p><div><p>Connector automatically uses the best streaming strategy based on the request content.</p></div></li><li><p><code>ALWAYS</code></p><div><p>Connector always streams the request content.</p></div></li><li><p><code>NEVER</code></p><div><p>Connector does not stream the request content.</p></div></li></ul></div></div></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong>.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p><strong>Type</strong></p></td><td><div><div><p>Any</p></div></div></td></tr><tr><td><p><strong>Attributes Type</strong></p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Configurations](#Config)

### Throws

- GOOGLE-DRIVE:BAD\_REQUEST

- GOOGLE-DRIVE:CLIENT\_ERROR

- GOOGLE-DRIVE:CONNECTIVITY

- GOOGLE-DRIVE:INTERNAL\_SERVER\_ERROR

- GOOGLE-DRIVE:NOT\_ACCEPTABLE

- GOOGLE-DRIVE:NOT\_FOUND

- GOOGLE-DRIVE:RETRY\_EXHAUSTED

- GOOGLE-DRIVE:SERVER\_ERROR

- GOOGLE-DRIVE:SERVICE\_UNAVAILABLE

- GOOGLE-DRIVE:TIMEOUT

- GOOGLE-DRIVE:TOO\_MANY\_REQUESTS

- GOOGLE-DRIVE:UNAUTHORIZED

- GOOGLE-DRIVE:UNSUPPORTED\_MEDIA\_TYPE

## Create multipart file

`<google-drive:create-multipart-file>`

Creates a new multipart file. This operation makes an HTTP POST request to the /files endpoint.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p><strong>x</strong></p></td></tr><tr><td><p>Supports All Drives</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Whether the requesting application supports both My Drives and shared drives.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Ignore Default Visibility</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Whether to ignore the domain’s default visibility settings for the created file. Domain administrators can choose to make all uploaded files visible to the domain by default; this parameter bypasses that behavior for the request. Permissions are still inherited from parent folders.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Enforce Single Parent</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Deprecated. Creating files in multiple folders is no longer supported.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Pretty Print</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Returns response with indentations and line breaks.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Keep Revision Forever</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Whether to set the <code>keepForever</code> field in the new head revision. This is only applicable to files with binary content in Google Drive. Only 200 revisions for the file can be kept forever. If the limit is reached, try deleting pinned revisions.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Use Content As Indexable Text</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Whether to use the uploaded content as indexable text.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Quota User</p></td><td><div><div><p>String</p></div></div></td><td><p>An opaque string that represents a user for quota purposes. Must not exceed 40 characters.</p></td><td></td><td></td></tr><tr><td><p>key</p></td><td><div><div><p>String</p></div></div></td><td><p>API key. Your API key identifies your project and provides you with API access, quota, and reports. Required unless you provide an OAuth 2.0 token.</p></td><td></td><td></td></tr><tr><td><p>User Ip</p></td><td><div><div><p>String</p></div></div></td><td><p>Deprecated. Please use quotaUser instead.</p></td><td></td><td></td></tr><tr><td><p>Oauth token</p></td><td><div><div><p>String</p></div></div></td><td><p>OAuth 2.0 token for the current user.</p></td><td></td><td></td></tr><tr><td><p>Include Permissions For View</p></td><td><div><div><p>String</p></div></div></td><td><p>Specifies which additional view’s permissions to include in the response. Only <code>published</code> is supported.</p></td><td></td><td></td></tr><tr><td><p>alt</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>JSON</p></li><li><p>MEDIA</p></li></ul></div></div></td><td><p>Data format for the response.</p></td><td></td><td></td></tr><tr><td><p>fields</p></td><td><div><div><p>String</p></div></div></td><td><p>Selector specifying which fields to include in a partial response.</p></td><td></td><td></td></tr><tr><td><p>Ocr Language</p></td><td><div><div><p>String</p></div></div></td><td><p>A language hint for OCR processing during image import (ISO 639-1 code).</p></td><td></td><td></td></tr><tr><td><p>Supports Team Drives</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Deprecated use supportsAllDrives instead.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Content Type</p></td><td><div><div><p>String</p></div></div></td><td><p>The MIME media type of the object being uploaded.</p></td><td><p>multipart/form-data; boundary= rc2_34b212</p></td><td></td></tr><tr><td><p>Fields - Body</p></td><td><div><div><p>Any</p></div></div></td><td><p>The content of the <code>fields</code> part.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Content - Body</p></td><td><div><div><p>String</p></div></div></td><td><p>The content of the <code>content</code> part.</p></td><td></td><td><p><strong>x</strong></p></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to be used to execute this component</p></td><td></td><td><p><strong>x</strong></p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configures how Mule processes streams. Repeatable streams are the default behavior.</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom query parameters to include in the request. The specified query parameters are merged with the default query parameters that are specified in the configuration.</p></td><td></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom headers to include in the request. The specified custom headers are merged with the default headers that are specified in the configuration.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for requests to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit for the <strong>Response Timeout</strong> field.</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><div><div><p>Specifies how the connector streams request content to the remote service:</p></div><div><ul><li><p><code>AUTO</code> (default)</p><div><p>Connector automatically uses the best streaming strategy based on the request content.</p></div></li><li><p><code>ALWAYS</code></p><div><p>Connector always streams the request content.</p></div></li><li><p><code>NEVER</code></p><div><p>Connector does not stream the request content.</p></div></li></ul></div></div></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong>.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p><strong>Type</strong></p></td><td><div><div><p>Any</p></div></div></td></tr><tr><td><p><strong>Attributes Type</strong></p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Configurations](#Config)

### Throws

- GOOGLE-DRIVE:BAD\_REQUEST

- GOOGLE-DRIVE:CLIENT\_ERROR

- GOOGLE-DRIVE:CONNECTIVITY

- GOOGLE-DRIVE:INTERNAL\_SERVER\_ERROR

- GOOGLE-DRIVE:NOT\_ACCEPTABLE

- GOOGLE-DRIVE:NOT\_FOUND

- GOOGLE-DRIVE:RETRY\_EXHAUSTED

- GOOGLE-DRIVE:SERVER\_ERROR

- GOOGLE-DRIVE:SERVICE\_UNAVAILABLE

- GOOGLE-DRIVE:TIMEOUT

- GOOGLE-DRIVE:TOO\_MANY\_REQUESTS

- GOOGLE-DRIVE:UNAUTHORIZED

- GOOGLE-DRIVE:UNSUPPORTED\_MEDIA\_TYPE

## Create resumable file - initial request

`<google-drive:create-resumable-file-initial-request>`

The initial request for creating a new resumable file. This operation makes an HTTP POST request to
the /files endpoint.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p><strong>x</strong></p></td></tr><tr><td><p>Supports All Drives</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Whether the requesting application supports both My Drives and shared drives.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Ignore Default Visibility</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Whether to ignore the domain’s default visibility settings for the created file. Domain administrators can choose to make all uploaded files visible to the domain by default; this parameter bypasses that behavior for the request. Permissions are still inherited from parent folders.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Enforce Single Parent</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Deprecated. Creating files in multiple folders is no longer supported.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Pretty Print</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Returns response with indentations and line breaks.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Keep Revision Forever</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Whether to set the <code>keepForever</code> field in the new head revision. This is only applicable to files with binary content in Google Drive. Only 200 revisions for the file can be kept forever. If the limit is reached, try deleting pinned revisions.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Use Content As Indexable Text</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Whether to use the uploaded content as indexable text.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Quota User</p></td><td><div><div><p>String</p></div></div></td><td><p>An opaque string that represents a user for quota purposes. Must not exceed 40 characters.</p></td><td></td><td></td></tr><tr><td><p>key</p></td><td><div><div><p>String</p></div></div></td><td><p>API key. Your API key identifies your project and provides you with API access, quota, and reports. Required unless you provide an OAuth 2.0 token.</p></td><td></td><td></td></tr><tr><td><p>User Ip</p></td><td><div><div><p>String</p></div></div></td><td><p>Deprecated. Please use quotaUser instead.</p></td><td></td><td></td></tr><tr><td><p>Oauth token</p></td><td><div><div><p>String</p></div></div></td><td><p>OAuth 2.0 token for the current user.</p></td><td></td><td></td></tr><tr><td><p>Include Permissions For View</p></td><td><div><div><p>String</p></div></div></td><td><p>Specifies which additional view’s permissions to include in the response. Only <code>published</code> is supported.</p></td><td></td><td></td></tr><tr><td><p>alt</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>JSON</p></li><li><p>MEDIA</p></li></ul></div></div></td><td><p>Data format for the response.</p></td><td></td><td></td></tr><tr><td><p>fields</p></td><td><div><div><p>String</p></div></div></td><td><p>Selector specifying which fields to include in a partial response.</p></td><td></td><td></td></tr><tr><td><p>Ocr Language</p></td><td><div><div><p>String</p></div></div></td><td><p>A language hint for OCR processing during image import (ISO 639-1 code).</p></td><td></td><td></td></tr><tr><td><p>Supports Team Drives</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Deprecated. Use supportsAllDrives instead.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Upload Content Type</p></td><td><div><div><p>String</p></div></div></td><td><p>The MIME type of the file data, which is transferred in subsequent requests.</p></td><td><p>application/octet-stream</p></td><td></td></tr><tr><td><p>Upload Content Length</p></td><td><div><div><p>String</p></div></div></td><td><p>The number of bytes of file data, which is transferred in subsequent requests.</p></td><td></td><td></td></tr><tr><td><p>Content Length</p></td><td><div><div><p>String</p></div></div></td><td><p>The number of bytes in the body of this initial request.</p></td><td></td><td></td></tr><tr><td><p>Body</p></td><td><div><div><p>Any</p></div></div></td><td><p>Content to use.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to be used to execute this component</p></td><td></td><td><p><strong>x</strong></p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configures how Mule processes streams. Repeatable streams are the default behavior.</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom query parameters to include in the request. The specified query parameters are merged with the default query parameters that are specified in the configuration.</p></td><td></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom headers to include in the request. The specified custom headers are merged with the default headers that are specified in the configuration.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for requests to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit for the <strong>Response Timeout</strong> field.</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><div><div><p>Specifies how the connector streams request content to the remote service:</p></div><div><ul><li><p><code>AUTO</code> (default)</p><div><p>Connector automatically uses the best streaming strategy based on the request content.</p></div></li><li><p><code>ALWAYS</code></p><div><p>Connector always streams the request content.</p></div></li><li><p><code>NEVER</code></p><div><p>Connector does not stream the request content.</p></div></li></ul></div></div></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong>.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p><strong>Type</strong></p></td><td><div><div><p>Any</p></div></div></td></tr><tr><td><p><strong>Attributes Type</strong></p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Configurations](#Config)

### Throws

- GOOGLE-DRIVE:BAD\_REQUEST

- GOOGLE-DRIVE:CLIENT\_ERROR

- GOOGLE-DRIVE:CONNECTIVITY

- GOOGLE-DRIVE:INTERNAL\_SERVER\_ERROR

- GOOGLE-DRIVE:NOT\_ACCEPTABLE

- GOOGLE-DRIVE:NOT\_FOUND

- GOOGLE-DRIVE:RETRY\_EXHAUSTED

- GOOGLE-DRIVE:SERVER\_ERROR

- GOOGLE-DRIVE:SERVICE\_UNAVAILABLE

- GOOGLE-DRIVE:TIMEOUT

- GOOGLE-DRIVE:TOO\_MANY\_REQUESTS

- GOOGLE-DRIVE:UNAUTHORIZED

- GOOGLE-DRIVE:UNSUPPORTED\_MEDIA\_TYPE

## Create resumable file - upload content

`<google-drive:create-resumable-file-upload-content>`

Uploads the content of a resumable file. Can also be used to resume an interrupted upload. This
operation makes an HTTP PUT request to the /files endpoint

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p><strong>x</strong></p></td></tr><tr><td><p>Location</p></td><td><div><div><p>String</p></div></div></td><td><p>The resumable session URI.</p></td><td></td><td><p><strong>x</strong></p></td></tr><tr><td><p>Content Type</p></td><td><div><div><p>String</p></div></div></td><td><p>The MIME type of the file data.</p></td><td></td><td><p><strong>x</strong></p></td></tr><tr><td><p>Content Length</p></td><td><div><div><p>String</p></div></div></td><td><p>The number of bytes in the current chunk.</p></td><td></td><td></td></tr><tr><td><p>Content Range</p></td><td><div><div><p>String</p></div></div></td><td><p>Set to show which bytes in the file you upload.</p></td><td></td><td></td></tr><tr><td><p>Body</p></td><td><div><div><p>Any</p></div></div></td><td><p>The content to use.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to be used to execute this component</p></td><td></td><td><p><strong>x</strong></p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configures how Mule processes streams. Repeatable streams are the default behavior.</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom query parameters to include in the request. The specified query parameters are merged with the default query parameters that are specified in the configuration.</p></td><td></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom headers to include in the request. The specified custom headers are merged with the default headers that are specified in the configuration.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for requests to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit for the <strong>Response Timeout</strong> field.</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><div><div><p>Specifies how the connector streams request content to the remote service:</p></div><div><ul><li><p><code>AUTO</code> (default)</p><div><p>Connector automatically uses the best streaming strategy based on the request content.</p></div></li><li><p><code>ALWAYS</code></p><div><p>Connector always streams the request content.</p></div></li><li><p><code>NEVER</code></p><div><p>Connector does not stream the request content.</p></div></li></ul></div></div></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong>.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p><strong>Type</strong></p></td><td><div><div><p>Any</p></div></div></td></tr><tr><td><p><strong>Attributes Type</strong></p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Configurations](#Config)

### Throws

- GOOGLE-DRIVE:BAD\_REQUEST

- GOOGLE-DRIVE:CLIENT\_ERROR

- GOOGLE-DRIVE:CONNECTIVITY

- GOOGLE-DRIVE:INTERNAL\_SERVER\_ERROR

- GOOGLE-DRIVE:NOT\_ACCEPTABLE

- GOOGLE-DRIVE:NOT\_FOUND

- GOOGLE-DRIVE:RETRY\_EXHAUSTED

- GOOGLE-DRIVE:SERVER\_ERROR

- GOOGLE-DRIVE:SERVICE\_UNAVAILABLE

- GOOGLE-DRIVE:TIMEOUT

- GOOGLE-DRIVE:TOO\_MANY\_REQUESTS

- GOOGLE-DRIVE:UNAUTHORIZED

- GOOGLE-DRIVE:UNSUPPORTED\_MEDIA\_TYPE == Create teamdrives `<google-drive:create-teamdrives>`

Deprecated use drives.create instead. This operation makes an HTTP POST request to the /teamdrives
endpoint.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Pretty Print</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Returns the response with indentations and line breaks.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Quota User</p></td><td><div><div><p>String</p></div></div></td><td><p>An opaque string that represents a user for quota purposes. Must not exceed 40 characters.</p></td><td></td><td></td></tr><tr><td><p>key</p></td><td><div><div><p>String</p></div></div></td><td><p>API key that identifies your project and provides you with API access, quota, and reports. Required unless you provide an OAuth 2.0 token.</p></td><td></td><td></td></tr><tr><td><p>User Ip</p></td><td><div><div><p>String</p></div></div></td><td><p>Deprecated. Use quotaUser instead.</p></td><td></td><td></td></tr><tr><td><p>Oauth token</p></td><td><div><div><p>String</p></div></div></td><td><p>OAuth 2.0 token for the current user.</p></td><td></td><td></td></tr><tr><td><p>alt</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>JSON</p></li><li><p>MEDIA</p></li></ul></div></div></td><td><p>Data format for the response.</p></td><td></td><td></td></tr><tr><td><p>fields</p></td><td><div><div><p>String</p></div></div></td><td><p>Selector specifying which fields to include in a partial response.</p></td><td></td><td></td></tr><tr><td><p>Request Id</p></td><td><div><div><p>String</p></div></div></td><td><p>An ID, such as a random UUID, that uniquely identifies this user’s request for idempotent creation of a Team Drive. A repeated request by the same user with the same request ID will avoid creating duplicates by attempting to create the same Team Drive. If the Team Drive already exists a 409 error will be returned.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Body</p></td><td><div><div><p>Any</p></div></div></td><td><p>Content to use</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configures how Mule processes streams. Repeatable streams are the default behavior.</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom query parameters to include in the request. The specified query parameters are merged with the default query parameters that are specified in the configuration.</p></td><td></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom headers to include in the request. The specified custom headers are merged with the default headers that are specified in the configuration.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for requests to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit for the <strong>Response Timeout</strong> field.</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><div><div><p>Specifies how the connector streams request content to the remote service:</p></div><div><ul><li><p><code>AUTO</code> (default)</p><div><p>Connector automatically uses the best streaming strategy based on the request content.</p></div></li><li><p><code>ALWAYS</code></p><div><p>Connector always streams the request content.</p></div></li><li><p><code>NEVER</code></p><div><p>Connector does not stream the request content.</p></div></li></ul></div></div></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong>.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Configurations](#Config)

### Throws

- GOOGLE-DRIVE:BAD\_REQUEST

- GOOGLE-DRIVE:CLIENT\_ERROR

- GOOGLE-DRIVE:CONNECTIVITY

- GOOGLE-DRIVE:INTERNAL\_SERVER\_ERROR

- GOOGLE-DRIVE:NOT\_ACCEPTABLE

- GOOGLE-DRIVE:NOT\_FOUND

- GOOGLE-DRIVE:RETRY\_EXHAUSTED

- GOOGLE-DRIVE:SERVER\_ERROR

- GOOGLE-DRIVE:SERVICE\_UNAVAILABLE

- GOOGLE-DRIVE:TIMEOUT

- GOOGLE-DRIVE:TOO\_MANY\_REQUESTS

- GOOGLE-DRIVE:UNAUTHORIZED

- GOOGLE-DRIVE:UNSUPPORTED\_MEDIA\_TYPE

## Delete drives by drive id

`<google-drive:delete-drives-by-drive-id>`

Permanently deletes a shared drive for which the user is an organizer. The shared drive cannot
contain any untrashed items. This operation makes an HTTP DELETE request to the /drives/{driveId}
endpoint.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Drive Id</p></td><td><div><div><p>String</p></div></div></td><td><p>ID of the shared drive.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Pretty Print</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Returns the response with indentations and line breaks.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Quota User</p></td><td><div><div><p>String</p></div></div></td><td><p>An opaque string that represents a user for quota purposes. Must not exceed 40 characters.</p></td><td></td><td></td></tr><tr><td><p>key</p></td><td><div><div><p>String</p></div></div></td><td><p>API key that identifies your project and provides you with API access, quota, and reports. Required unless you provide an OAuth 2.0 token.</p></td><td></td><td></td></tr><tr><td><p>User Ip</p></td><td><div><div><p>String</p></div></div></td><td><p>Deprecated. Use quotaUser instead.</p></td><td></td><td></td></tr><tr><td><p>Oauth token</p></td><td><div><div><p>String</p></div></div></td><td><p>OAuth 2.0 token for the current user.</p></td><td></td><td></td></tr><tr><td><p>alt</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>JSON</p></li><li><p>MEDIA</p></li></ul></div></div></td><td><p>Data format for the response.</p></td><td></td><td></td></tr><tr><td><p>fields</p></td><td><div><div><p>String</p></div></div></td><td><p>Selector specifying which fields to include in a partial response.</p></td><td></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom query parameters to include in the request. The specified query parameters are merged with the default query parameters that are specified in the configuration.</p></td><td><p>#[null]</p></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom headers to include in the request. The specified custom headers are merged with the default headers that are specified in the configuration.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for requests to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit for the <strong>Response Timeout</strong> field.</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><div><div><p>Specifies how the connector streams request content to the remote service:</p></div><div><ul><li><p><code>AUTO</code> (default)</p><div><p>Connector automatically uses the best streaming strategy based on the request content.</p></div></li><li><p><code>ALWAYS</code></p><div><p>Connector always streams the request content.</p></div></li><li><p><code>NEVER</code></p><div><p>Connector does not stream the request content.</p></div></li></ul></div></div></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong>.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Configurations](#Config)

### Throws

- GOOGLE-DRIVE:BAD\_REQUEST

- GOOGLE-DRIVE:CLIENT\_ERROR

- GOOGLE-DRIVE:CONNECTIVITY

- GOOGLE-DRIVE:INTERNAL\_SERVER\_ERROR

- GOOGLE-DRIVE:NOT\_ACCEPTABLE

- GOOGLE-DRIVE:NOT\_FOUND

- GOOGLE-DRIVE:RETRY\_EXHAUSTED

- GOOGLE-DRIVE:SERVER\_ERROR

- GOOGLE-DRIVE:SERVICE\_UNAVAILABLE

- GOOGLE-DRIVE:TIMEOUT

- GOOGLE-DRIVE:TOO\_MANY\_REQUESTS

- GOOGLE-DRIVE:UNAUTHORIZED

- GOOGLE-DRIVE:UNSUPPORTED\_MEDIA\_TYPE

## Delete files by file id

`<google-drive:delete-files-by-file-id>`

Permanently deletes a file owned by the user without moving it to the trash. If the file belongs to
a shared drive the user must be an organizer on the parent. If the target is a folder, all
descendants owned by the user are also deleted. This operation makes an HTTP DELETE request to the
/files/{fileId} endpoint.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>File Id</p></td><td><div><div><p>String</p></div></div></td><td><p>ID of the file.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Supports All Drives</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Whether the requesting application supports both My Drives and shared drives.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Enforce Single Parent</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Deprecated. If an item is not in a shared drive and its last parent is deleted but the item itself is not, the item will be placed under its owner’s root.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Pretty Print</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Returns the response with indentations and line breaks.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Quota User</p></td><td><div><div><p>String</p></div></div></td><td><p>An opaque string that represents a user for quota purposes. Must not exceed 40 characters.</p></td><td></td><td></td></tr><tr><td><p>key</p></td><td><div><div><p>String</p></div></div></td><td><p>API key that identifies your project and provides you with API access, quota, and reports. Required unless you provide an OAuth 2.0 token.</p></td><td></td><td></td></tr><tr><td><p>User Ip</p></td><td><div><div><p>String</p></div></div></td><td><p>Deprecated. Use quotaUser instead.</p></td><td></td><td></td></tr><tr><td><p>Oauth token</p></td><td><div><div><p>String</p></div></div></td><td><p>OAuth 2.0 token for the current user.</p></td><td></td><td></td></tr><tr><td><p>alt</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>JSON</p></li><li><p>MEDIA</p></li></ul></div></div></td><td><p>Data format for the response.</p></td><td></td><td></td></tr><tr><td><p>fields</p></td><td><div><div><p>String</p></div></div></td><td><p>Selector specifying which fields to include in a partial response.</p></td><td></td><td></td></tr><tr><td><p>Supports Team Drives</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Deprecated. Use supportsAllDrives instead.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom query parameters to include in the request. The specified query parameters are merged with the default query parameters that are specified in the configuration.</p></td><td><p>#[null]</p></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom headers to include in the request. The specified custom headers are merged with the default headers that are specified in the configuration.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for requests to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit for the <strong>Response Timeout</strong> field.</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><div><div><p>Specifies how the connector streams request content to the remote service:</p></div><div><ul><li><p><code>AUTO</code> (default)</p><div><p>Connector automatically uses the best streaming strategy based on the request content.</p></div></li><li><p><code>ALWAYS</code></p><div><p>Connector always streams the request content.</p></div></li><li><p><code>NEVER</code></p><div><p>Connector does not stream the request content.</p></div></li></ul></div></div></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong>.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Configurations](#Config)

### Throws

- GOOGLE-DRIVE:BAD\_REQUEST

- GOOGLE-DRIVE:CLIENT\_ERROR

- GOOGLE-DRIVE:CONNECTIVITY

- GOOGLE-DRIVE:INTERNAL\_SERVER\_ERROR

- GOOGLE-DRIVE:NOT\_ACCEPTABLE

- GOOGLE-DRIVE:NOT\_FOUND

- GOOGLE-DRIVE:RETRY\_EXHAUSTED

- GOOGLE-DRIVE:SERVER\_ERROR

- GOOGLE-DRIVE:SERVICE\_UNAVAILABLE

- GOOGLE-DRIVE:TIMEOUT

- GOOGLE-DRIVE:TOO\_MANY\_REQUESTS

- GOOGLE-DRIVE:UNAUTHORIZED

- GOOGLE-DRIVE:UNSUPPORTED\_MEDIA\_TYPE

## Delete files comments by file ID comment id

`<google-drive:delete-files-comments-by-file-id-comment-id>`

Deletes a comment. This operation makes an HTTP DELETE request to the
/files/{fileId}/comments/{commentId} endpoint.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>File Id</p></td><td><div><div><p>String</p></div></div></td><td><p>ID of the file.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Comment Id</p></td><td><div><div><p>String</p></div></div></td><td><p>ID of the comment.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Pretty Print</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Returns the response with indentations and line breaks.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Quota User</p></td><td><div><div><p>String</p></div></div></td><td><p>An opaque string that represents a user for quota purposes. Must not exceed 40 characters.</p></td><td></td><td></td></tr><tr><td><p>key</p></td><td><div><div><p>String</p></div></div></td><td><p>API key that identifies your project and provides you with API access, quota, and reports. Required unless you provide an OAuth 2.0 token.</p></td><td></td><td></td></tr><tr><td><p>User Ip</p></td><td><div><div><p>String</p></div></div></td><td><p>Deprecated. Use quotaUser instead.</p></td><td></td><td></td></tr><tr><td><p>Oauth token</p></td><td><div><div><p>String</p></div></div></td><td><p>OAuth 2.0 token for the current user.</p></td><td></td><td></td></tr><tr><td><p>alt</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>JSON</p></li><li><p>MEDIA</p></li></ul></div></div></td><td><p>Data format for the response.</p></td><td></td><td></td></tr><tr><td><p>fields</p></td><td><div><div><p>String</p></div></div></td><td><p>Selector specifying which fields to include in a partial response.</p></td><td></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom query parameters to include in the request. The specified query parameters are merged with the default query parameters that are specified in the configuration.</p></td><td><p>#[null]</p></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom headers to include in the request. The specified custom headers are merged with the default headers that are specified in the configuration.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for requests to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit for the <strong>Response Timeout</strong> field.</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><div><div><p>Specifies how the connector streams request content to the remote service:</p></div><div><ul><li><p><code>AUTO</code> (default)</p><div><p>Connector automatically uses the best streaming strategy based on the request content.</p></div></li><li><p><code>ALWAYS</code></p><div><p>Connector always streams the request content.</p></div></li><li><p><code>NEVER</code></p><div><p>Connector does not stream the request content.</p></div></li></ul></div></div></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong>.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Configurations](#Config)

### Throws

- GOOGLE-DRIVE:BAD\_REQUEST

- GOOGLE-DRIVE:CLIENT\_ERROR

- GOOGLE-DRIVE:CONNECTIVITY

- GOOGLE-DRIVE:INTERNAL\_SERVER\_ERROR

- GOOGLE-DRIVE:NOT\_ACCEPTABLE

- GOOGLE-DRIVE:NOT\_FOUND

- GOOGLE-DRIVE:RETRY\_EXHAUSTED

- GOOGLE-DRIVE:SERVER\_ERROR

- GOOGLE-DRIVE:SERVICE\_UNAVAILABLE

- GOOGLE-DRIVE:TIMEOUT

- GOOGLE-DRIVE:TOO\_MANY\_REQUESTS

- GOOGLE-DRIVE:UNAUTHORIZED

- GOOGLE-DRIVE:UNSUPPORTED\_MEDIA\_TYPE

## Delete files comments replies by file ID comment ID reply id

`<google-drive:delete-files-comments-replies-by-file-id-comment-id-reply-id>`

Deletes a reply. This operation makes an HTTP DELETE request to the
/files/{fileId}/comments/{commentId}/replies/{replyId} endpoint.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>File Id</p></td><td><div><div><p>String</p></div></div></td><td><p>ID of the file.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Comment Id</p></td><td><div><div><p>String</p></div></div></td><td><p>ID of the comment.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Reply Id</p></td><td><div><div><p>String</p></div></div></td><td><p>ID of the reply.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Pretty Print</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Returns the response with indentations and line breaks.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Quota User</p></td><td><div><div><p>String</p></div></div></td><td><p>An opaque string that represents a user for quota purposes. Must not exceed 40 characters.</p></td><td></td><td></td></tr><tr><td><p>key</p></td><td><div><div><p>String</p></div></div></td><td><p>API key that identifies your project and provides you with API access, quota, and reports. Required unless you provide an OAuth 2.0 token.</p></td><td></td><td></td></tr><tr><td><p>User Ip</p></td><td><div><div><p>String</p></div></div></td><td><p>Deprecated. Use quotaUser instead.</p></td><td></td><td></td></tr><tr><td><p>Oauth token</p></td><td><div><div><p>String</p></div></div></td><td><p>OAuth 2.0 token for the current user.</p></td><td></td><td></td></tr><tr><td><p>alt</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>JSON</p></li><li><p>MEDIA</p></li></ul></div></div></td><td><p>Data format for the response.</p></td><td></td><td></td></tr><tr><td><p>fields</p></td><td><div><div><p>String</p></div></div></td><td><p>Selector specifying which fields to include in a partial response.</p></td><td></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom query parameters to include in the request. The specified query parameters are merged with the default query parameters that are specified in the configuration.</p></td><td><p>#[null]</p></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom headers to include in the request. The specified custom headers are merged with the default headers that are specified in the configuration.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for requests to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit for the <strong>Response Timeout</strong> field.</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><div><div><p>Specifies how the connector streams request content to the remote service:</p></div><div><ul><li><p><code>AUTO</code> (default)</p><div><p>Connector automatically uses the best streaming strategy based on the request content.</p></div></li><li><p><code>ALWAYS</code></p><div><p>Connector always streams the request content.</p></div></li><li><p><code>NEVER</code></p><div><p>Connector does not stream the request content.</p></div></li></ul></div></div></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong>.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Configurations](#Config)

### Throws

- GOOGLE-DRIVE:BAD\_REQUEST

- GOOGLE-DRIVE:CLIENT\_ERROR

- GOOGLE-DRIVE:CONNECTIVITY

- GOOGLE-DRIVE:INTERNAL\_SERVER\_ERROR

- GOOGLE-DRIVE:NOT\_ACCEPTABLE

- GOOGLE-DRIVE:NOT\_FOUND

- GOOGLE-DRIVE:RETRY\_EXHAUSTED

- GOOGLE-DRIVE:SERVER\_ERROR

- GOOGLE-DRIVE:SERVICE\_UNAVAILABLE

- GOOGLE-DRIVE:TIMEOUT

- GOOGLE-DRIVE:TOO\_MANY\_REQUESTS

- GOOGLE-DRIVE:UNAUTHORIZED

- GOOGLE-DRIVE:UNSUPPORTED\_MEDIA\_TYPE

## Delete files permissions by file ID permission id

`<google-drive:delete-files-permissions-by-file-id-permission-id>`

Deletes a permission. This operation makes an HTTP DELETE request to the
/files/{fileId}/permissions/{permissionId} endpoint.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>File Id</p></td><td><div><div><p>String</p></div></div></td><td><p>ID of the file or shared drive.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Permission Id</p></td><td><div><div><p>String</p></div></div></td><td><p>ID of the permission.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Supports All Drives</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Whether the requesting application supports both My Drives and shared drives.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Pretty Print</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Returns the response with indentations and line breaks.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Quota User</p></td><td><div><div><p>String</p></div></div></td><td><p>An opaque string that represents a user for quota purposes. Must not exceed 40 characters.</p></td><td></td><td></td></tr><tr><td><p>key</p></td><td><div><div><p>String</p></div></div></td><td><p>API key that identifies your project and provides you with API access, quota, and reports. Required unless you provide an OAuth 2.0 token.</p></td><td></td><td></td></tr><tr><td><p>User Ip</p></td><td><div><div><p>String</p></div></div></td><td><p>Deprecated. Use quotaUser instead.</p></td><td></td><td></td></tr><tr><td><p>Oauth token</p></td><td><div><div><p>String</p></div></div></td><td><p>OAuth 2.0 token for the current user.</p></td><td></td><td></td></tr><tr><td><p>Use Domain Admin Access</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Issue the request as a domain administrator. If set to true, the requester is granted access if the file ID parameter refers to a shared drive and the requester is an administrator of the domain to which the shared drive belongs.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>alt</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>JSON</p></li><li><p>MEDIA</p></li></ul></div></div></td><td><p>Data format for the response.</p></td><td></td><td></td></tr><tr><td><p>fields</p></td><td><div><div><p>String</p></div></div></td><td><p>Selector specifying which fields to include in a partial response.</p></td><td></td><td></td></tr><tr><td><p>Supports Team Drives</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Deprecated. Use supportsAllDrives instead.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom query parameters to include in the request. The specified query parameters are merged with the default query parameters that are specified in the configuration.</p></td><td><p>#[null]</p></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom headers to include in the request. The specified custom headers are merged with the default headers that are specified in the configuration.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for requests to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit for the <strong>Response Timeout</strong> field.</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><div><div><p>Specifies how the connector streams request content to the remote service:</p></div><div><ul><li><p><code>AUTO</code> (default)</p><div><p>Connector automatically uses the best streaming strategy based on the request content.</p></div></li><li><p><code>ALWAYS</code></p><div><p>Connector always streams the request content.</p></div></li><li><p><code>NEVER</code></p><div><p>Connector does not stream the request content.</p></div></li></ul></div></div></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong>.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Configurations](#Config)

### Throws

- GOOGLE-DRIVE:BAD\_REQUEST

- GOOGLE-DRIVE:CLIENT\_ERROR

- GOOGLE-DRIVE:CONNECTIVITY

- GOOGLE-DRIVE:INTERNAL\_SERVER\_ERROR

- GOOGLE-DRIVE:NOT\_ACCEPTABLE

- GOOGLE-DRIVE:NOT\_FOUND

- GOOGLE-DRIVE:RETRY\_EXHAUSTED

- GOOGLE-DRIVE:SERVER\_ERROR

- GOOGLE-DRIVE:SERVICE\_UNAVAILABLE

- GOOGLE-DRIVE:TIMEOUT

- GOOGLE-DRIVE:TOO\_MANY\_REQUESTS

- GOOGLE-DRIVE:UNAUTHORIZED

- GOOGLE-DRIVE:UNSUPPORTED\_MEDIA\_TYPE

## Delete files revisions by file ID revision id

`<google-drive:delete-files-revisions-by-file-id-revision-id>`

Permanently deletes a file version. You can only delete revisions for files with binary content in
Google Drive, like images or videos. Revisions for other files, like Google Docs or Sheets, and the
last remaining file version can’t be deleted. This operation makes an HTTP DELETE request to the
/files/{fileId}/revisions/{revisionId} endpoint.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>File Id</p></td><td><div><div><p>String</p></div></div></td><td><p>ID of the file.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Revision Id</p></td><td><div><div><p>String</p></div></div></td><td><p>ID of the revision.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Pretty Print</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Returns the response with indentations and line breaks.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Quota User</p></td><td><div><div><p>String</p></div></div></td><td><p>An opaque string that represents a user for quota purposes. Must not exceed 40 characters.</p></td><td></td><td></td></tr><tr><td><p>key</p></td><td><div><div><p>String</p></div></div></td><td><p>API key that identifies your project and provides you with API access, quota, and reports. Required unless you provide an OAuth 2.0 token.</p></td><td></td><td></td></tr><tr><td><p>User Ip</p></td><td><div><div><p>String</p></div></div></td><td><p>Deprecated. Use quotaUser instead.</p></td><td></td><td></td></tr><tr><td><p>Oauth token</p></td><td><div><div><p>String</p></div></div></td><td><p>OAuth 2.0 token for the current user.</p></td><td></td><td></td></tr><tr><td><p>alt</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>JSON</p></li><li><p>MEDIA</p></li></ul></div></div></td><td><p>Data format for the response.</p></td><td></td><td></td></tr><tr><td><p>fields</p></td><td><div><div><p>String</p></div></div></td><td><p>Selector specifying which fields to include in a partial response.</p></td><td></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom query parameters to include in the request. The specified query parameters are merged with the default query parameters that are specified in the configuration.</p></td><td><p>#[null]</p></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom headers to include in the request. The specified custom headers are merged with the default headers that are specified in the configuration.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for requests to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit for the <strong>Response Timeout</strong> field.</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><div><div><p>Specifies how the connector streams request content to the remote service:</p></div><div><ul><li><p><code>AUTO</code> (default)</p><div><p>Connector automatically uses the best streaming strategy based on the request content.</p></div></li><li><p><code>ALWAYS</code></p><div><p>Connector always streams the request content.</p></div></li><li><p><code>NEVER</code></p><div><p>Connector does not stream the request content.</p></div></li></ul></div></div></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong>.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Configurations](#Config)

### Throws

- GOOGLE-DRIVE:BAD\_REQUEST

- GOOGLE-DRIVE:CLIENT\_ERROR

- GOOGLE-DRIVE:CONNECTIVITY

- GOOGLE-DRIVE:INTERNAL\_SERVER\_ERROR

- GOOGLE-DRIVE:NOT\_ACCEPTABLE

- GOOGLE-DRIVE:NOT\_FOUND

- GOOGLE-DRIVE:RETRY\_EXHAUSTED

- GOOGLE-DRIVE:SERVER\_ERROR

- GOOGLE-DRIVE:SERVICE\_UNAVAILABLE

- GOOGLE-DRIVE:TIMEOUT

- GOOGLE-DRIVE:TOO\_MANY\_REQUESTS

- GOOGLE-DRIVE:UNAUTHORIZED

- GOOGLE-DRIVE:UNSUPPORTED\_MEDIA\_TYPE

## Delete files trash

`<google-drive:delete-files-trash>`

Permanently deletes all of the user’s trashed files. This operation makes an HTTP DELETE request to
the /files/trash endpoint.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Enforce Single Parent</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Deprecated. If an item is not in a shared drive and its last parent is deleted but the item itself is not, the item will be placed under its owner’s root.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Pretty Print</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Returns the response with indentations and line breaks.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Quota User</p></td><td><div><div><p>String</p></div></div></td><td><p>An opaque string that represents a user for quota purposes. Must not exceed 40 characters.</p></td><td></td><td></td></tr><tr><td><p>key</p></td><td><div><div><p>String</p></div></div></td><td><p>API key that identifies your project and provides you with API access, quota, and reports. Required unless you provide an OAuth 2.0 token.</p></td><td></td><td></td></tr><tr><td><p>User Ip</p></td><td><div><div><p>String</p></div></div></td><td><p>Deprecated. Use quotaUser instead.</p></td><td></td><td></td></tr><tr><td><p>Oauth token</p></td><td><div><div><p>String</p></div></div></td><td><p>OAuth 2.0 token for the current user.</p></td><td></td><td></td></tr><tr><td><p>alt</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>JSON</p></li><li><p>MEDIA</p></li></ul></div></div></td><td><p>Data format for the response.</p></td><td></td><td></td></tr><tr><td><p>fields</p></td><td><div><div><p>String</p></div></div></td><td><p>Selector specifying which fields to include in a partial response.</p></td><td></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom query parameters to include in the request. The specified query parameters are merged with the default query parameters that are specified in the configuration.</p></td><td><p>#[null]</p></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom headers to include in the request. The specified custom headers are merged with the default headers that are specified in the configuration.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for requests to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit for the <strong>Response Timeout</strong> field.</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><div><div><p>Specifies how the connector streams request content to the remote service:</p></div><div><ul><li><p><code>AUTO</code> (default)</p><div><p>Connector automatically uses the best streaming strategy based on the request content.</p></div></li><li><p><code>ALWAYS</code></p><div><p>Connector always streams the request content.</p></div></li><li><p><code>NEVER</code></p><div><p>Connector does not stream the request content.</p></div></li></ul></div></div></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong>.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Configurations](#Config)

### Throws

- GOOGLE-DRIVE:BAD\_REQUEST

- GOOGLE-DRIVE:CLIENT\_ERROR

- GOOGLE-DRIVE:CONNECTIVITY

- GOOGLE-DRIVE:INTERNAL\_SERVER\_ERROR

- GOOGLE-DRIVE:NOT\_ACCEPTABLE

- GOOGLE-DRIVE:NOT\_FOUND

- GOOGLE-DRIVE:RETRY\_EXHAUSTED

- GOOGLE-DRIVE:SERVER\_ERROR

- GOOGLE-DRIVE:SERVICE\_UNAVAILABLE

- GOOGLE-DRIVE:TIMEOUT

- GOOGLE-DRIVE:TOO\_MANY\_REQUESTS

- GOOGLE-DRIVE:UNAUTHORIZED

- GOOGLE-DRIVE:UNSUPPORTED\_MEDIA\_TYPE

## Delete teamdrives by team drive id

`<google-drive:delete-teamdrives-by-team-drive-id>`

Deprecated. Use drives.delete instead. This operation makes an HTTP DELETE request to the
/teamdrives/{teamDriveId} endpoint.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Team Drive Id</p></td><td><div><div><p>String</p></div></div></td><td><p>ID of the Team Drive</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Pretty Print</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Returns the response with indentations and line breaks.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Quota User</p></td><td><div><div><p>String</p></div></div></td><td><p>An opaque string that represents a user for quota purposes. Must not exceed 40 characters.</p></td><td></td><td></td></tr><tr><td><p>key</p></td><td><div><div><p>String</p></div></div></td><td><p>API key that identifies your project and provides you with API access, quota, and reports. Required unless you provide an OAuth 2.0 token.</p></td><td></td><td></td></tr><tr><td><p>User Ip</p></td><td><div><div><p>String</p></div></div></td><td><p>Deprecated. Use quotaUser instead.</p></td><td></td><td></td></tr><tr><td><p>Oauth token</p></td><td><div><div><p>String</p></div></div></td><td><p>OAuth 2.0 token for the current user.</p></td><td></td><td></td></tr><tr><td><p>alt</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>JSON</p></li><li><p>MEDIA</p></li></ul></div></div></td><td><p>Data format for the response.</p></td><td></td><td></td></tr><tr><td><p>fields</p></td><td><div><div><p>String</p></div></div></td><td><p>Selector specifying which fields to include in a partial response.</p></td><td></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom query parameters to include in the request. The specified query parameters are merged with the default query parameters that are specified in the configuration.</p></td><td><p>#[null]</p></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom headers to include in the request. The specified custom headers are merged with the default headers that are specified in the configuration.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for requests to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit for the <strong>Response Timeout</strong> field.</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><div><div><p>Specifies how the connector streams request content to the remote service:</p></div><div><ul><li><p><code>AUTO</code> (default)</p><div><p>Connector automatically uses the best streaming strategy based on the request content.</p></div></li><li><p><code>ALWAYS</code></p><div><p>Connector always streams the request content.</p></div></li><li><p><code>NEVER</code></p><div><p>Connector does not stream the request content.</p></div></li></ul></div></div></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong>.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Configurations](#Config)

### Throws

- GOOGLE-DRIVE:BAD\_REQUEST

- GOOGLE-DRIVE:CLIENT\_ERROR

- GOOGLE-DRIVE:CONNECTIVITY

- GOOGLE-DRIVE:INTERNAL\_SERVER\_ERROR

- GOOGLE-DRIVE:NOT\_ACCEPTABLE

- GOOGLE-DRIVE:NOT\_FOUND

- GOOGLE-DRIVE:RETRY\_EXHAUSTED

- GOOGLE-DRIVE:SERVER\_ERROR

- GOOGLE-DRIVE:SERVICE\_UNAVAILABLE

- GOOGLE-DRIVE:TIMEOUT

- GOOGLE-DRIVE:TOO\_MANY\_REQUESTS

- GOOGLE-DRIVE:UNAUTHORIZED

- GOOGLE-DRIVE:UNSUPPORTED\_MEDIA\_TYPE

## Get about

`<google-drive:get-about>`

Gets information about the user, the user’s Drive, and system capabilities. This operation makes an
HTTP GET request to the /about endpoint.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Pretty Print</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Returns the response with indentations and line breaks.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Quota User</p></td><td><div><div><p>String</p></div></div></td><td><p>An opaque string that represents a user for quota purposes. Must not exceed 40 characters.</p></td><td></td><td></td></tr><tr><td><p>key</p></td><td><div><div><p>String</p></div></div></td><td><p>API key that identifies your project and provides you with API access, quota, and reports. Required unless you provide an OAuth 2.0 token.</p></td><td></td><td></td></tr><tr><td><p>User Ip</p></td><td><div><div><p>String</p></div></div></td><td><p>Deprecated. Use quotaUser instead.</p></td><td></td><td></td></tr><tr><td><p>Oauth token</p></td><td><div><div><p>String</p></div></div></td><td><p>OAuth 2.0 token for the current user.</p></td><td></td><td></td></tr><tr><td><p>alt</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>JSON</p></li><li><p>MEDIA</p></li></ul></div></div></td><td><p>Data format for the response.</p></td><td></td><td></td></tr><tr><td><p>fields</p></td><td><div><div><p>String</p></div></div></td><td><p>Selector specifying which fields to include in a partial response.</p></td><td></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configures how Mule processes streams. Repeatable streams are the default behavior.</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom query parameters to include in the request. The specified query parameters are merged with the default query parameters that are specified in the configuration.</p></td><td><p>#[null]</p></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom headers to include in the request. The specified custom headers are merged with the default headers that are specified in the configuration.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for requests to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit for the <strong>Response Timeout</strong> field.</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><div><div><p>Specifies how the connector streams request content to the remote service:</p></div><div><ul><li><p><code>AUTO</code> (default)</p><div><p>Connector automatically uses the best streaming strategy based on the request content.</p></div></li><li><p><code>ALWAYS</code></p><div><p>Connector always streams the request content.</p></div></li><li><p><code>NEVER</code></p><div><p>Connector does not stream the request content.</p></div></li></ul></div></div></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong>.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Configurations](#Config)

### Throws

- GOOGLE-DRIVE:BAD\_REQUEST

- GOOGLE-DRIVE:CLIENT\_ERROR

- GOOGLE-DRIVE:CONNECTIVITY

- GOOGLE-DRIVE:INTERNAL\_SERVER\_ERROR

- GOOGLE-DRIVE:NOT\_ACCEPTABLE

- GOOGLE-DRIVE:NOT\_FOUND

- GOOGLE-DRIVE:RETRY\_EXHAUSTED

- GOOGLE-DRIVE:SERVER\_ERROR

- GOOGLE-DRIVE:SERVICE\_UNAVAILABLE

- GOOGLE-DRIVE:TIMEOUT

- GOOGLE-DRIVE:TOO\_MANY\_REQUESTS

- GOOGLE-DRIVE:UNAUTHORIZED

- GOOGLE-DRIVE:UNSUPPORTED\_MEDIA\_TYPE

## Drive changes list

`<google-drive:get-changes>`

Lists the changes for a user or shared drive. This operation makes an HTTP GET request to the
/changes endpoint.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Include Items From All Drives</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Whether to include both My Drive and shared drive items in results.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Supports All Drives</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Whether the requesting application supports both My Drives and shared drives.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Page Size</p></td><td><div><div><p>Number</p></div></div></td><td><p>The maximum number of changes to return per page.</p></td><td></td><td></td></tr><tr><td><p>Pretty Print</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Returns the response with indentations and line breaks.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Include Team Drive Items</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Deprecated. Use includeItemsFromAllDrives instead.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Page Token</p></td><td><div><div><p>String</p></div></div></td><td><p>The token for continuing a previous list request on the next page. Set to the value of <code>nextPageToken</code> from the previous response or to the response from the getStartPageToken method.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Quota User</p></td><td><div><div><p>String</p></div></div></td><td><p>An opaque string that represents a user for quota purposes. Must not exceed 40 characters.</p></td><td></td><td></td></tr><tr><td><p>key</p></td><td><div><div><p>String</p></div></div></td><td><p>API key that identifies your project and provides you with API access, quota, and reports. Required unless you provide an OAuth 2.0 token.</p></td><td></td><td></td></tr><tr><td><p>Team Drive Id</p></td><td><div><div><p>String</p></div></div></td><td><p>Deprecated. Use driveId instead.</p></td><td></td><td></td></tr><tr><td><p>User Ip</p></td><td><div><div><p>String</p></div></div></td><td><p>Deprecated. Use quotaUser instead.</p></td><td></td><td></td></tr><tr><td><p>Oauth token</p></td><td><div><div><p>String</p></div></div></td><td><p>OAuth 2.0 token for the current user.</p></td><td></td><td></td></tr><tr><td><p>Include Permissions For View</p></td><td><div><div><p>String</p></div></div></td><td><p>Specifies which additional view’s permissions to include in the response. Only <code>published</code> is supported.</p></td><td></td><td></td></tr><tr><td><p>alt</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>JSON</p></li><li><p>MEDIA</p></li></ul></div></div></td><td><p>Data format for the response.</p></td><td></td><td></td></tr><tr><td><p>fields</p></td><td><div><div><p>String</p></div></div></td><td><p>Selector specifying which fields to include in a partial response.</p></td><td></td><td></td></tr><tr><td><p>Restrict To My Drive</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Whether to restrict the results to changes inside the My Drive hierarchy. This omits changes to files such as those in the Application Data folder or shared files which have not been added to My Drive.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Drive Id</p></td><td><div><div><p>String</p></div></div></td><td><p>The shared drive from which changes are returned. If specified, the change IDs will be reflective of the shared drive; use the combined drive ID and change ID as an identifier.</p></td><td></td><td></td></tr><tr><td><p>Include Corpus Removals</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Whether to include the file resource in changes if the file is still accessible by the user at the time of the request, even when a file was removed from the list of changes and there will be no further change entries for this file.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Supports Team Drives</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Deprecated. Use supportsAllDrives instead.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Include Removed</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Whether to include changes indicating that items have been removed from the list of changes, for example by deletion or loss of access.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>spaces</p></td><td><div><div><p>String</p></div></div></td><td><p>A comma-separated list of spaces to query within the user corpus. Supported values are <code>drive</code>, <code>appDataFolder</code> and <code>photos</code>.</p></td><td></td><td></td></tr><tr><td><p>Output Mime Type</p></td><td><div><div><p>String</p></div></div></td><td><p>The mime type of the payload that this operation outputs.</p></td><td></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryIterable">Repeatable In Memory Iterable</a></p></li><li><p><a href="#RepeatableFileStoreIterable">Repeatable File Store Iterable</a></p></li><li><p>non-repeatable-iterable</p></li></ul></div></div></td><td><p>Configures how Mule processes streams. Repeatable streams are the default behavior.</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom query parameters to include in the request. The specified query parameters are merged with the default query parameters that are specified in the configuration.</p></td><td><p>#[null]</p></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom headers to include in the request. The specified custom headers are merged with the default headers that are specified in the configuration.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for requests to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit for the <strong>Response Timeout</strong> field.</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><div><div><p>Specifies how the connector streams request content to the remote service:</p></div><div><ul><li><p><code>AUTO</code> (default)</p><div><p>Connector automatically uses the best streaming strategy based on the request content.</p></div></li><li><p><code>ALWAYS</code></p><div><p>Connector always streams the request content.</p></div></li><li><p><code>NEVER</code></p><div><p>Connector does not stream the request content.</p></div></li></ul></div></div></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong>.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Array of Any</p></td></tr></tbody></table>

### For Configurations

- [Configurations](#Config)

### Throws

- GOOGLE-DRIVE:BAD\_REQUEST

- GOOGLE-DRIVE:CLIENT\_ERROR

- GOOGLE-DRIVE:CONNECTIVITY

- GOOGLE-DRIVE:INTERNAL\_SERVER\_ERROR

- GOOGLE-DRIVE:NOT\_ACCEPTABLE

- GOOGLE-DRIVE:NOT\_FOUND

- GOOGLE-DRIVE:SERVER\_ERROR

- GOOGLE-DRIVE:SERVICE\_UNAVAILABLE

- GOOGLE-DRIVE:TIMEOUT

- GOOGLE-DRIVE:TOO\_MANY\_REQUESTS

- GOOGLE-DRIVE:UNAUTHORIZED

- GOOGLE-DRIVE:UNSUPPORTED\_MEDIA\_TYPE

## Get changes start page token

`<google-drive:get-changes-start-page-token>`

Gets the starting pageToken for listing future changes. This operation makes an HTTP GET request to
the /changes/startPageToken endpoint.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Supports All Drives</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Whether the requesting application supports both My Drives and shared drives.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Pretty Print</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Returns the response with indentations and line breaks.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Quota User</p></td><td><div><div><p>String</p></div></div></td><td><p>An opaque string that represents a user for quota purposes. Must not exceed 40 characters.</p></td><td></td><td></td></tr><tr><td><p>key</p></td><td><div><div><p>String</p></div></div></td><td><p>API key that identifies your project and provides you with API access, quota, and reports. Required unless you provide an OAuth 2.0 token.</p></td><td></td><td></td></tr><tr><td><p>Team Drive Id</p></td><td><div><div><p>String</p></div></div></td><td><p>Deprecated. Use driveId instead.</p></td><td></td><td></td></tr><tr><td><p>User Ip</p></td><td><div><div><p>String</p></div></div></td><td><p>Deprecated. Use quotaUser instead.</p></td><td></td><td></td></tr><tr><td><p>Oauth token</p></td><td><div><div><p>String</p></div></div></td><td><p>OAuth 2.0 token for the current user.</p></td><td></td><td></td></tr><tr><td><p>alt</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>JSON</p></li><li><p>MEDIA</p></li></ul></div></div></td><td><p>Data format for the response.</p></td><td></td><td></td></tr><tr><td><p>fields</p></td><td><div><div><p>String</p></div></div></td><td><p>Selector specifying which fields to include in a partial response.</p></td><td></td><td></td></tr><tr><td><p>Drive Id</p></td><td><div><div><p>String</p></div></div></td><td><p>ID of the shared drive for which the starting pageToken for listing future changes from that shared drive is returned.</p></td><td></td><td></td></tr><tr><td><p>Supports Team Drives</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Deprecated. Use supportsAllDrives instead.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configures how Mule processes streams. Repeatable streams are the default behavior.</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom query parameters to include in the request. The specified query parameters are merged with the default query parameters that are specified in the configuration.</p></td><td><p>#[null]</p></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom headers to include in the request. The specified custom headers are merged with the default headers that are specified in the configuration.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for requests to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit for the <strong>Response Timeout</strong> field.</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><div><div><p>Specifies how the connector streams request content to the remote service:</p></div><div><ul><li><p><code>AUTO</code> (default)</p><div><p>Connector automatically uses the best streaming strategy based on the request content.</p></div></li><li><p><code>ALWAYS</code></p><div><p>Connector always streams the request content.</p></div></li><li><p><code>NEVER</code></p><div><p>Connector does not stream the request content.</p></div></li></ul></div></div></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong>.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Configurations](#Config)

### Throws

- GOOGLE-DRIVE:BAD\_REQUEST

- GOOGLE-DRIVE:CLIENT\_ERROR

- GOOGLE-DRIVE:CONNECTIVITY

- GOOGLE-DRIVE:INTERNAL\_SERVER\_ERROR

- GOOGLE-DRIVE:NOT\_ACCEPTABLE

- GOOGLE-DRIVE:NOT\_FOUND

- GOOGLE-DRIVE:RETRY\_EXHAUSTED

- GOOGLE-DRIVE:SERVER\_ERROR

- GOOGLE-DRIVE:SERVICE\_UNAVAILABLE

- GOOGLE-DRIVE:TIMEOUT

- GOOGLE-DRIVE:TOO\_MANY\_REQUESTS

- GOOGLE-DRIVE:UNAUTHORIZED

- GOOGLE-DRIVE:UNSUPPORTED\_MEDIA\_TYPE

## Drive drives list

`<google-drive:get-drives>`

Lists the user’s shared drives. This operation makes an HTTP GET request to the /drives endpoint.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Page Size</p></td><td><div><div><p>Number</p></div></div></td><td><p>Maximum number of shared drives to return.</p></td><td></td><td></td></tr><tr><td><p>Pretty Print</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Returns the response with indentations and line breaks.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Page Token</p></td><td><div><div><p>String</p></div></div></td><td><p>Page token for shared drives.</p></td><td></td><td></td></tr><tr><td><p>Quota User</p></td><td><div><div><p>String</p></div></div></td><td><p>An opaque string that represents a user for quota purposes. Must not exceed 40 characters.</p></td><td></td><td></td></tr><tr><td><p>key</p></td><td><div><div><p>String</p></div></div></td><td><p>API key that identifies your project and provides you with API access, quota, and reports. Required unless you provide an OAuth 2.0 token.</p></td><td></td><td></td></tr><tr><td><p>User Ip</p></td><td><div><div><p>String</p></div></div></td><td><p>Deprecated. Use quotaUser instead.</p></td><td></td><td></td></tr><tr><td><p>Oauth token</p></td><td><div><div><p>String</p></div></div></td><td><p>OAuth 2.0 token for the current user.</p></td><td></td><td></td></tr><tr><td><p>q</p></td><td><div><div><p>String</p></div></div></td><td><p>Query string for searching shared drives.</p></td><td></td><td></td></tr><tr><td><p>Use Domain Admin Access</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Issue the request as a domain administrator. If set to true, all shared drives of the domain in which the requester is an administrator are returned.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>alt</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>JSON</p></li><li><p>MEDIA</p></li></ul></div></div></td><td><p>Data format for the response.</p></td><td></td><td></td></tr><tr><td><p>fields</p></td><td><div><div><p>String</p></div></div></td><td><p>Selector specifying which fields to include in a partial response.</p></td><td></td><td></td></tr><tr><td><p>Output Mime Type</p></td><td><div><div><p>String</p></div></div></td><td><p>The mime type of the payload that this operation outputs.</p></td><td></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryIterable">Repeatable In Memory Iterable</a></p></li><li><p><a href="#RepeatableFileStoreIterable">Repeatable File Store Iterable</a></p></li><li><p>non-repeatable-iterable</p></li></ul></div></div></td><td><p>Configures how Mule processes streams. Repeatable streams are the default behavior.</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom query parameters to include in the request. The specified query parameters are merged with the default query parameters that are specified in the configuration.</p></td><td><p>#[null]</p></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom headers to include in the request. The specified custom headers are merged with the default headers that are specified in the configuration.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for requests to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit for the <strong>Response Timeout</strong> field.</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><div><div><p>Specifies how the connector streams request content to the remote service:</p></div><div><ul><li><p><code>AUTO</code> (default)</p><div><p>Connector automatically uses the best streaming strategy based on the request content.</p></div></li><li><p><code>ALWAYS</code></p><div><p>Connector always streams the request content.</p></div></li><li><p><code>NEVER</code></p><div><p>Connector does not stream the request content.</p></div></li></ul></div></div></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong>.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Array of Any</p></td></tr></tbody></table>

### For Configurations

- [Configurations](#Config)

### Throws

- GOOGLE-DRIVE:BAD\_REQUEST

- GOOGLE-DRIVE:CLIENT\_ERROR

- GOOGLE-DRIVE:CONNECTIVITY

- GOOGLE-DRIVE:INTERNAL\_SERVER\_ERROR

- GOOGLE-DRIVE:NOT\_ACCEPTABLE

- GOOGLE-DRIVE:NOT\_FOUND

- GOOGLE-DRIVE:SERVER\_ERROR

- GOOGLE-DRIVE:SERVICE\_UNAVAILABLE

- GOOGLE-DRIVE:TIMEOUT

- GOOGLE-DRIVE:TOO\_MANY\_REQUESTS

- GOOGLE-DRIVE:UNAUTHORIZED

- GOOGLE-DRIVE:UNSUPPORTED\_MEDIA\_TYPE

## Get drives by drive id

`<google-drive:get-drives-by-drive-id>`

Gets a shared drive’s metadata by ID. This operation makes an HTTP GET request to the
/drives/{driveId} endpoint.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Drive Id</p></td><td><div><div><p>String</p></div></div></td><td><p>ID of the shared drive.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Pretty Print</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Returns the response with indentations and line breaks.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Quota User</p></td><td><div><div><p>String</p></div></div></td><td><p>An opaque string that represents a user for quota purposes. Must not exceed 40 characters.</p></td><td></td><td></td></tr><tr><td><p>key</p></td><td><div><div><p>String</p></div></div></td><td><p>API key that identifies your project and provides you with API access, quota, and reports. Required unless you provide an OAuth 2.0 token.</p></td><td></td><td></td></tr><tr><td><p>User Ip</p></td><td><div><div><p>String</p></div></div></td><td><p>Deprecated. Use quotaUser instead.</p></td><td></td><td></td></tr><tr><td><p>Oauth token</p></td><td><div><div><p>String</p></div></div></td><td><p>OAuth 2.0 token for the current user.</p></td><td></td><td></td></tr><tr><td><p>Use Domain Admin Access</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Issue the request as a domain administrator. If set to true, the requester is granted access if they are an administrator of the domain to which the shared drive belongs.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>alt</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>JSON</p></li><li><p>MEDIA</p></li></ul></div></div></td><td><p>Data format for the response.</p></td><td></td><td></td></tr><tr><td><p>fields</p></td><td><div><div><p>String</p></div></div></td><td><p>Selector specifying which fields to include in a partial response.</p></td><td></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configures how Mule processes streams. Repeatable streams are the default behavior.</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom query parameters to include in the request. The specified query parameters are merged with the default query parameters that are specified in the configuration.</p></td><td><p>#[null]</p></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom headers to include in the request. The specified custom headers are merged with the default headers that are specified in the configuration.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for requests to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit for the <strong>Response Timeout</strong> field.</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><div><div><p>Specifies how the connector streams request content to the remote service:</p></div><div><ul><li><p><code>AUTO</code> (default)</p><div><p>Connector automatically uses the best streaming strategy based on the request content.</p></div></li><li><p><code>ALWAYS</code></p><div><p>Connector always streams the request content.</p></div></li><li><p><code>NEVER</code></p><div><p>Connector does not stream the request content.</p></div></li></ul></div></div></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong>.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Configurations](#Config)

### Throws

- GOOGLE-DRIVE:BAD\_REQUEST

- GOOGLE-DRIVE:CLIENT\_ERROR

- GOOGLE-DRIVE:CONNECTIVITY

- GOOGLE-DRIVE:INTERNAL\_SERVER\_ERROR

- GOOGLE-DRIVE:NOT\_ACCEPTABLE

- GOOGLE-DRIVE:NOT\_FOUND

- GOOGLE-DRIVE:RETRY\_EXHAUSTED

- GOOGLE-DRIVE:SERVER\_ERROR

- GOOGLE-DRIVE:SERVICE\_UNAVAILABLE

- GOOGLE-DRIVE:TIMEOUT

- GOOGLE-DRIVE:TOO\_MANY\_REQUESTS

- GOOGLE-DRIVE:UNAUTHORIZED

- GOOGLE-DRIVE:UNSUPPORTED\_MEDIA\_TYPE

## Drive files list

`<google-drive:get-files>`

Lists or searches files. This operation makes an HTTP GET request to the /files endpoint.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Include Items From All Drives</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Whether to include both My Drive and shared drive items in results.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>corpora</p></td><td><div><div><p>String</p></div></div></td><td><p>Groupings of files to which the query applies. Supported groupings are: <code>user</code> (files created by, opened by, or shared directly with the user), <code>drive</code> (files in the specified shared drive as indicated by the <code>driveId</code>), <code>domain</code> (files shared to the user’s domain), and <code>allDrives</code> (A combination of <code>user</code> and <code>drive</code> for all drives where the user is a member). When able, use <code>user</code> or <code>drive</code>, instead of <code>allDrives</code>, for efficiency.</p></td><td></td><td></td></tr><tr><td><p>Supports All Drives</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Whether the requesting application supports both My Drives and shared drives.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>corpus</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>DOMAIN</p></li><li><p>USER</p></li></ul></div></div></td><td><p>The source of files to list. Deprecated. Use <code>corpora</code> instead.</p></td><td></td><td></td></tr><tr><td><p>Page Size</p></td><td><div><div><p>Number</p></div></div></td><td><p>The maximum number of files to return per page. Partial or empty result pages are possible even before the end of the files list has been reached.</p></td><td></td><td></td></tr><tr><td><p>Pretty Print</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Returns the response with indentations and line breaks.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Include Team Drive Items</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Deprecated use includeItemsFromAllDrives instead.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Page Token</p></td><td><div><div><p>String</p></div></div></td><td><p>The token for continuing a previous list request on the next page. Set to the value of <code>nextPageToken</code> from the previous response.</p></td><td></td><td></td></tr><tr><td><p>Quota User</p></td><td><div><div><p>String</p></div></div></td><td><p>An opaque string that represents a user for quota purposes. Must not exceed 40 characters.</p></td><td></td><td></td></tr><tr><td><p>key</p></td><td><div><div><p>String</p></div></div></td><td><p>API key that identifies your project and provides you with API access, quota, and reports. Required unless you provide an OAuth 2.0 token.</p></td><td></td><td></td></tr><tr><td><p>Team Drive Id</p></td><td><div><div><p>String</p></div></div></td><td><p>Deprecated. Use driveId instead.</p></td><td></td><td></td></tr><tr><td><p>User Ip</p></td><td><div><div><p>String</p></div></div></td><td><p>Deprecated. Use quotaUser instead.</p></td><td></td><td></td></tr><tr><td><p>Oauth token</p></td><td><div><div><p>String</p></div></div></td><td><p>OAuth 2.0 token for the current user.</p></td><td></td><td></td></tr><tr><td><p>q</p></td><td><div><div><p>String</p></div></div></td><td><p>A query for filtering the file results. See the "Search for Files" guide for supported syntax.</p></td><td></td><td></td></tr><tr><td><p>Include Permissions For View</p></td><td><div><div><p>String</p></div></div></td><td><p>Specifies which additional view’s permissions to include in the response. Only <code>published</code> is supported.</p></td><td></td><td></td></tr><tr><td><p>alt</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>JSON</p></li><li><p>MEDIA</p></li></ul></div></div></td><td><p>Data format for the response.</p></td><td></td><td></td></tr><tr><td><p>fields</p></td><td><div><div><p>String</p></div></div></td><td><p>Selector specifying which fields to include in a partial response.</p></td><td></td><td></td></tr><tr><td><p>Order By</p></td><td><div><div><p>String</p></div></div></td><td><p>A comma-separated list of sort keys. Valid keys are <code>createdTime</code>, <code>folder</code>, <code>modifiedByMeTime</code>, <code>modifiedTime</code>, <code>name</code>, <code>name_natural</code>, <code>quotaBytesUsed</code>, <code>recency</code>, <code>sharedWithMeTime</code>, <code>starred</code>, and <code>viewedByMeTime</code>. Each key sorts ascending by default, but may be reversed with the <code>desc</code> modifier. Example usage: ?orderBy=folder,modifiedTime desc,name. Please note that there is a current limitation for users with approximately one million files in which the requested sort order is ignored.</p></td><td></td><td></td></tr><tr><td><p>Drive Id</p></td><td><div><div><p>String</p></div></div></td><td><p>ID of the shared drive to search.</p></td><td></td><td></td></tr><tr><td><p>Supports Team Drives</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Deprecated use supportsAllDrives instead.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>spaces</p></td><td><div><div><p>String</p></div></div></td><td><p>A comma-separated list of spaces to query within the corpus. Supported values are <code>drive</code>, <code>appDataFolder</code> and <code>photos</code>.</p></td><td></td><td></td></tr><tr><td><p>Output Mime Type</p></td><td><div><div><p>String</p></div></div></td><td><p>The mime type of the payload that this operation outputs.</p></td><td></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryIterable">Repeatable In Memory Iterable</a></p></li><li><p><a href="#RepeatableFileStoreIterable">Repeatable File Store Iterable</a></p></li><li><p>non-repeatable-iterable</p></li></ul></div></div></td><td><p>Configures how Mule processes streams. Repeatable streams are the default behavior.</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom query parameters to include in the request. The specified query parameters are merged with the default query parameters that are specified in the configuration.</p></td><td><p>#[null]</p></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom headers to include in the request. The specified custom headers are merged with the default headers that are specified in the configuration.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for requests to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit for the <strong>Response Timeout</strong> field.</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><div><div><p>Specifies how the connector streams request content to the remote service:</p></div><div><ul><li><p><code>AUTO</code> (default)</p><div><p>Connector automatically uses the best streaming strategy based on the request content.</p></div></li><li><p><code>ALWAYS</code></p><div><p>Connector always streams the request content.</p></div></li><li><p><code>NEVER</code></p><div><p>Connector does not stream the request content.</p></div></li></ul></div></div></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong>.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Array of Any</p></td></tr></tbody></table>

### For Configurations

- [Configurations](#Config)

### Throws

- GOOGLE-DRIVE:BAD\_REQUEST

- GOOGLE-DRIVE:CLIENT\_ERROR

- GOOGLE-DRIVE:CONNECTIVITY

- GOOGLE-DRIVE:INTERNAL\_SERVER\_ERROR

- GOOGLE-DRIVE:NOT\_ACCEPTABLE

- GOOGLE-DRIVE:NOT\_FOUND

- GOOGLE-DRIVE:SERVER\_ERROR

- GOOGLE-DRIVE:SERVICE\_UNAVAILABLE

- GOOGLE-DRIVE:TIMEOUT

- GOOGLE-DRIVE:TOO\_MANY\_REQUESTS

- GOOGLE-DRIVE:UNAUTHORIZED

- GOOGLE-DRIVE:UNSUPPORTED\_MEDIA\_TYPE

## Get files by file id

`<google-drive:get-files-by-file-id>`

Gets a file’s metadata or content by ID. This operation makes an HTTP GET request to the
/files/{fileId} endpoint.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>File Id</p></td><td><div><div><p>String</p></div></div></td><td><p>ID of the file.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Supports All Drives</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Whether the requesting application supports both My Drives and shared drives.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Pretty Print</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Returns the response with indentations and line breaks.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Quota User</p></td><td><div><div><p>String</p></div></div></td><td><p>An opaque string that represents a user for quota purposes. Must not exceed 40 characters.</p></td><td></td><td></td></tr><tr><td><p>key</p></td><td><div><div><p>String</p></div></div></td><td><p>API key that identifies your project and provides you with API access, quota, and reports. Required unless you provide an OAuth 2.0 token.</p></td><td></td><td></td></tr><tr><td><p>User Ip</p></td><td><div><div><p>String</p></div></div></td><td><p>Deprecated. Use quotaUser instead.</p></td><td></td><td></td></tr><tr><td><p>Oauth token</p></td><td><div><div><p>String</p></div></div></td><td><p>OAuth 2.0 token for the current user.</p></td><td></td><td></td></tr><tr><td><p>Include Permissions For View</p></td><td><div><div><p>String</p></div></div></td><td><p>Specifies which additional view’s permissions to include in the response. Only <code>published</code> is supported.</p></td><td></td><td></td></tr><tr><td><p>alt</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>JSON</p></li><li><p>MEDIA</p></li></ul></div></div></td><td><p>Data format for the response.</p></td><td></td><td></td></tr><tr><td><p>fields</p></td><td><div><div><p>String</p></div></div></td><td><p>Selector specifying which fields to include in a partial response.</p></td><td></td><td></td></tr><tr><td><p>Supports Team Drives</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Deprecated. Use Supports All Drives instead.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Acknowledge Abuse</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Whether the user is acknowledging the risk of downloading known malware or other abusive files. This is only applicable when alt=media.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configures how Mule processes streams. Repeatable streams are the default behavior.</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom query parameters to include in the request. The specified query parameters are merged with the default query parameters that are specified in the configuration.</p></td><td><p>#[null]</p></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom headers to include in the request. The specified custom headers are merged with the default headers that are specified in the configuration.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for requests to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit for the <strong>Response Timeout</strong> field.</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><div><div><p>Specifies how the connector streams request content to the remote service:</p></div><div><ul><li><p><code>AUTO</code> (default)</p><div><p>Connector automatically uses the best streaming strategy based on the request content.</p></div></li><li><p><code>ALWAYS</code></p><div><p>Connector always streams the request content.</p></div></li><li><p><code>NEVER</code></p><div><p>Connector does not stream the request content.</p></div></li></ul></div></div></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong>.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Configurations](#Config)

### Throws

- GOOGLE-DRIVE:BAD\_REQUEST

- GOOGLE-DRIVE:CLIENT\_ERROR

- GOOGLE-DRIVE:CONNECTIVITY

- GOOGLE-DRIVE:INTERNAL\_SERVER\_ERROR

- GOOGLE-DRIVE:NOT\_ACCEPTABLE

- GOOGLE-DRIVE:NOT\_FOUND

- GOOGLE-DRIVE:RETRY\_EXHAUSTED

- GOOGLE-DRIVE:SERVER\_ERROR

- GOOGLE-DRIVE:SERVICE\_UNAVAILABLE

- GOOGLE-DRIVE:TIMEOUT

- GOOGLE-DRIVE:TOO\_MANY\_REQUESTS

- GOOGLE-DRIVE:UNAUTHORIZED

- GOOGLE-DRIVE:UNSUPPORTED\_MEDIA\_TYPE

## Drive comments list

`<google-drive:get-files-comments-by-file-id>`

Lists a file’s comments. This operation makes an HTTP GET request to the /files/{fileId}/comments
endpoint.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>File Id</p></td><td><div><div><p>String</p></div></div></td><td><p>ID of the file.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Page Size</p></td><td><div><div><p>Number</p></div></div></td><td><p>The maximum number of comments to return per page.</p></td><td></td><td></td></tr><tr><td><p>Pretty Print</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Returns the response with indentations and line breaks.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Page Token</p></td><td><div><div><p>String</p></div></div></td><td><p>The token for continuing a previous list request on the next page. Set to the value of <code>nextPageToken</code> from the previous response.</p></td><td></td><td></td></tr><tr><td><p>Quota User</p></td><td><div><div><p>String</p></div></div></td><td><p>An opaque string that represents a user for quota purposes. Must not exceed 40 characters.</p></td><td></td><td></td></tr><tr><td><p>key</p></td><td><div><div><p>String</p></div></div></td><td><p>API key that identifies your project and provides you with API access, quota, and reports. Required unless you provide an OAuth 2.0 token.</p></td><td></td><td></td></tr><tr><td><p>User Ip</p></td><td><div><div><p>String</p></div></div></td><td><p>Deprecated. Use quotaUser instead.</p></td><td></td><td></td></tr><tr><td><p>Oauth token</p></td><td><div><div><p>String</p></div></div></td><td><p>OAuth 2.0 token for the current user.</p></td><td></td><td></td></tr><tr><td><p>Include Deleted</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Whether to include deleted comments. Deleted comments will not include their original content.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>alt</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>JSON</p></li><li><p>MEDIA</p></li></ul></div></div></td><td><p>Data format for the response.</p></td><td></td><td></td></tr><tr><td><p>fields</p></td><td><div><div><p>String</p></div></div></td><td><p>Selector specifying which fields to include in a partial response.</p></td><td></td><td></td></tr><tr><td><p>Start Modified Time</p></td><td><div><div><p>String</p></div></div></td><td><p>The minimum value of <code>modifiedTime</code> for the result comments (RFC 3339 date-time).</p></td><td></td><td></td></tr><tr><td><p>Output Mime Type</p></td><td><div><div><p>String</p></div></div></td><td><p>The mime type of the payload that this operation outputs.</p></td><td></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryIterable">Repeatable In Memory Iterable</a></p></li><li><p><a href="#RepeatableFileStoreIterable">Repeatable File Store Iterable</a></p></li><li><p>non-repeatable-iterable</p></li></ul></div></div></td><td><p>Configures how Mule processes streams. Repeatable streams are the default behavior.</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom query parameters to include in the request. The specified query parameters are merged with the default query parameters that are specified in the configuration.</p></td><td><p>#[null]</p></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom headers to include in the request. The specified custom headers are merged with the default headers that are specified in the configuration.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for requests to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit for the <strong>Response Timeout</strong> field.</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><div><div><p>Specifies how the connector streams request content to the remote service:</p></div><div><ul><li><p><code>AUTO</code> (default)</p><div><p>Connector automatically uses the best streaming strategy based on the request content.</p></div></li><li><p><code>ALWAYS</code></p><div><p>Connector always streams the request content.</p></div></li><li><p><code>NEVER</code></p><div><p>Connector does not stream the request content.</p></div></li></ul></div></div></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong>.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Array of Any</p></td></tr></tbody></table>

### For Configurations

- [Configurations](#Config)

### Throws

- GOOGLE-DRIVE:BAD\_REQUEST

- GOOGLE-DRIVE:CLIENT\_ERROR

- GOOGLE-DRIVE:CONNECTIVITY

- GOOGLE-DRIVE:INTERNAL\_SERVER\_ERROR

- GOOGLE-DRIVE:NOT\_ACCEPTABLE

- GOOGLE-DRIVE:NOT\_FOUND

- GOOGLE-DRIVE:SERVER\_ERROR

- GOOGLE-DRIVE:SERVICE\_UNAVAILABLE

- GOOGLE-DRIVE:TIMEOUT

- GOOGLE-DRIVE:TOO\_MANY\_REQUESTS

- GOOGLE-DRIVE:UNAUTHORIZED

- GOOGLE-DRIVE:UNSUPPORTED\_MEDIA\_TYPE

## Get files comments by file ID comment id

`<google-drive:get-files-comments-by-file-id-comment-id>`

Gets a comment by ID. This operation makes an HTTP GET request to the
/files/{fileId}/comments/{commentId} endpoint.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>File Id</p></td><td><div><div><p>String</p></div></div></td><td><p>ID of the file.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Comment Id</p></td><td><div><div><p>String</p></div></div></td><td><p>ID of the comment.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Pretty Print</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Returns the response with indentations and line breaks.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Quota User</p></td><td><div><div><p>String</p></div></div></td><td><p>An opaque string that represents a user for quota purposes. Must not exceed 40 characters.</p></td><td></td><td></td></tr><tr><td><p>key</p></td><td><div><div><p>String</p></div></div></td><td><p>API key that identifies your project and provides you with API access, quota, and reports. Required unless you provide an OAuth 2.0 token.</p></td><td></td><td></td></tr><tr><td><p>User Ip</p></td><td><div><div><p>String</p></div></div></td><td><p>Deprecated. Use quotaUser instead.</p></td><td></td><td></td></tr><tr><td><p>Oauth token</p></td><td><div><div><p>String</p></div></div></td><td><p>OAuth 2.0 token for the current user.</p></td><td></td><td></td></tr><tr><td><p>Include Deleted</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Whether to return deleted comments. Deleted comments will not include their original content.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>alt</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>JSON</p></li><li><p>MEDIA</p></li></ul></div></div></td><td><p>Data format for the response.</p></td><td></td><td></td></tr><tr><td><p>fields</p></td><td><div><div><p>String</p></div></div></td><td><p>Selector specifying which fields to include in a partial response.</p></td><td></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configures how Mule processes streams. Repeatable streams are the default behavior.</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom query parameters to include in the request. The specified query parameters are merged with the default query parameters that are specified in the configuration.</p></td><td><p>#[null]</p></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom headers to include in the request. The specified custom headers are merged with the default headers that are specified in the configuration.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for requests to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit for the <strong>Response Timeout</strong> field.</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><div><div><p>Specifies how the connector streams request content to the remote service:</p></div><div><ul><li><p><code>AUTO</code> (default)</p><div><p>Connector automatically uses the best streaming strategy based on the request content.</p></div></li><li><p><code>ALWAYS</code></p><div><p>Connector always streams the request content.</p></div></li><li><p><code>NEVER</code></p><div><p>Connector does not stream the request content.</p></div></li></ul></div></div></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong>.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Configurations](#Config)

### Throws

- GOOGLE-DRIVE:BAD\_REQUEST

- GOOGLE-DRIVE:CLIENT\_ERROR

- GOOGLE-DRIVE:CONNECTIVITY

- GOOGLE-DRIVE:INTERNAL\_SERVER\_ERROR

- GOOGLE-DRIVE:NOT\_ACCEPTABLE

- GOOGLE-DRIVE:NOT\_FOUND

- GOOGLE-DRIVE:RETRY\_EXHAUSTED

- GOOGLE-DRIVE:SERVER\_ERROR

- GOOGLE-DRIVE:SERVICE\_UNAVAILABLE

- GOOGLE-DRIVE:TIMEOUT

- GOOGLE-DRIVE:TOO\_MANY\_REQUESTS

- GOOGLE-DRIVE:UNAUTHORIZED

- GOOGLE-DRIVE:UNSUPPORTED\_MEDIA\_TYPE

## Drive replies list

`<google-drive:get-files-comments-replies-by-file-id-comment-id>`

Lists a comment’s replies. This operation makes an HTTP GET request to the
/files/{fileId}/comments/{commentId}/replies endpoint.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>File Id</p></td><td><div><div><p>String</p></div></div></td><td><p>ID of the file.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Comment Id</p></td><td><div><div><p>String</p></div></div></td><td><p>ID of the comment.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Page Size</p></td><td><div><div><p>Number</p></div></div></td><td><p>The maximum number of replies to return per page.</p></td><td></td><td></td></tr><tr><td><p>Pretty Print</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Returns the response with indentations and line breaks.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Page Token</p></td><td><div><div><p>String</p></div></div></td><td><p>The token for continuing a previous list request on the next page. This should be set to the value of <code>nextPageToken</code> from the previous response.</p></td><td></td><td></td></tr><tr><td><p>Quota User</p></td><td><div><div><p>String</p></div></div></td><td><p>An opaque string that represents a user for quota purposes. Must not exceed 40 characters.</p></td><td></td><td></td></tr><tr><td><p>key</p></td><td><div><div><p>String</p></div></div></td><td><p>API key that identifies your project and provides you with API access, quota, and reports. Required unless you provide an OAuth 2.0 token.</p></td><td></td><td></td></tr><tr><td><p>User Ip</p></td><td><div><div><p>String</p></div></div></td><td><p>Deprecated. Use quotaUser instead.</p></td><td></td><td></td></tr><tr><td><p>Oauth token</p></td><td><div><div><p>String</p></div></div></td><td><p>OAuth 2.0 token for the current user.</p></td><td></td><td></td></tr><tr><td><p>Include Deleted</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Whether to include deleted replies. Deleted replies will not include their original content.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>alt</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>JSON</p></li><li><p>MEDIA</p></li></ul></div></div></td><td><p>Data format for the response.</p></td><td></td><td></td></tr><tr><td><p>fields</p></td><td><div><div><p>String</p></div></div></td><td><p>Selector specifying which fields to include in a partial response.</p></td><td></td><td></td></tr><tr><td><p>Output Mime Type</p></td><td><div><div><p>String</p></div></div></td><td><p>The mime type of the payload that this operation outputs.</p></td><td></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryIterable">Repeatable In Memory Iterable</a></p></li><li><p><a href="#RepeatableFileStoreIterable">Repeatable File Store Iterable</a></p></li><li><p>non-repeatable-iterable</p></li></ul></div></div></td><td><p>Configures how Mule processes streams. Repeatable streams are the default behavior.</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom query parameters to include in the request. The specified query parameters are merged with the default query parameters that are specified in the configuration.</p></td><td><p>#[null]</p></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom headers to include in the request. The specified custom headers are merged with the default headers that are specified in the configuration.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for requests to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit for the <strong>Response Timeout</strong> field.</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><div><div><p>Specifies how the connector streams request content to the remote service:</p></div><div><ul><li><p><code>AUTO</code> (default)</p><div><p>Connector automatically uses the best streaming strategy based on the request content.</p></div></li><li><p><code>ALWAYS</code></p><div><p>Connector always streams the request content.</p></div></li><li><p><code>NEVER</code></p><div><p>Connector does not stream the request content.</p></div></li></ul></div></div></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong>.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Array of Any</p></td></tr></tbody></table>

### For Configurations

- [Configurations](#Config)

### Throws

- GOOGLE-DRIVE:BAD\_REQUEST

- GOOGLE-DRIVE:CLIENT\_ERROR

- GOOGLE-DRIVE:CONNECTIVITY

- GOOGLE-DRIVE:INTERNAL\_SERVER\_ERROR

- GOOGLE-DRIVE:NOT\_ACCEPTABLE

- GOOGLE-DRIVE:NOT\_FOUND

- GOOGLE-DRIVE:SERVER\_ERROR

- GOOGLE-DRIVE:SERVICE\_UNAVAILABLE

- GOOGLE-DRIVE:TIMEOUT

- GOOGLE-DRIVE:TOO\_MANY\_REQUESTS

- GOOGLE-DRIVE:UNAUTHORIZED

- GOOGLE-DRIVE:UNSUPPORTED\_MEDIA\_TYPE

## Get files comments replies by file ID comment ID reply id

`<google-drive:get-files-comments-replies-by-file-id-comment-id-reply-id>`

Gets a reply by ID. This operation makes an HTTP GET request to the
/files/{fileId}/comments/{commentId}/replies/{replyId} endpoint.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>File Id</p></td><td><div><div><p>String</p></div></div></td><td><p>ID of the file.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Comment Id</p></td><td><div><div><p>String</p></div></div></td><td><p>ID of the comment.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Reply Id</p></td><td><div><div><p>String</p></div></div></td><td><p>ID of the reply.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Pretty Print</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Returns the response with indentations and line breaks.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Quota User</p></td><td><div><div><p>String</p></div></div></td><td><p>An opaque string that represents a user for quota purposes. Must not exceed 40 characters.</p></td><td></td><td></td></tr><tr><td><p>key</p></td><td><div><div><p>String</p></div></div></td><td><p>API key that identifies your project and provides you with API access, quota, and reports. Required unless you provide an OAuth 2.0 token.</p></td><td></td><td></td></tr><tr><td><p>User Ip</p></td><td><div><div><p>String</p></div></div></td><td><p>Deprecated. Use quotaUser instead.</p></td><td></td><td></td></tr><tr><td><p>Oauth token</p></td><td><div><div><p>String</p></div></div></td><td><p>OAuth 2.0 token for the current user.</p></td><td></td><td></td></tr><tr><td><p>Include Deleted</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Whether to return deleted replies. Deleted replies will not include their original content.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>alt</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>JSON</p></li><li><p>MEDIA</p></li></ul></div></div></td><td><p>Data format for the response.</p></td><td></td><td></td></tr><tr><td><p>fields</p></td><td><div><div><p>String</p></div></div></td><td><p>Selector specifying which fields to include in a partial response.</p></td><td></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configures how Mule processes streams. Repeatable streams are the default behavior.</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom query parameters to include in the request. The specified query parameters are merged with the default query parameters that are specified in the configuration.</p></td><td><p>#[null]</p></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom headers to include in the request. The specified custom headers are merged with the default headers that are specified in the configuration.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for requests to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit for the <strong>Response Timeout</strong> field.</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><div><div><p>Specifies how the connector streams request content to the remote service:</p></div><div><ul><li><p><code>AUTO</code> (default)</p><div><p>Connector automatically uses the best streaming strategy based on the request content.</p></div></li><li><p><code>ALWAYS</code></p><div><p>Connector always streams the request content.</p></div></li><li><p><code>NEVER</code></p><div><p>Connector does not stream the request content.</p></div></li></ul></div></div></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong>.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Configurations](#Config)

### Throws

- GOOGLE-DRIVE:BAD\_REQUEST

- GOOGLE-DRIVE:CLIENT\_ERROR

- GOOGLE-DRIVE:CONNECTIVITY

- GOOGLE-DRIVE:INTERNAL\_SERVER\_ERROR

- GOOGLE-DRIVE:NOT\_ACCEPTABLE

- GOOGLE-DRIVE:NOT\_FOUND

- GOOGLE-DRIVE:RETRY\_EXHAUSTED

- GOOGLE-DRIVE:SERVER\_ERROR

- GOOGLE-DRIVE:SERVICE\_UNAVAILABLE

- GOOGLE-DRIVE:TIMEOUT

- GOOGLE-DRIVE:TOO\_MANY\_REQUESTS

- GOOGLE-DRIVE:UNAUTHORIZED

- GOOGLE-DRIVE:UNSUPPORTED\_MEDIA\_TYPE

## Get files export by file id

`<google-drive:get-files-export-by-file-id>`

Exports a Google Doc to the requested MIME type and returns the exported content. The exported
content is limited to 10MB. This operation makes an HTTP GET request to the /files/{fileId}/export
endpoint.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>File Id</p></td><td><div><div><p>String</p></div></div></td><td><p>ID of the file.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Pretty Print</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Returns the response with indentations and line breaks.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Quota User</p></td><td><div><div><p>String</p></div></div></td><td><p>An opaque string that represents a user for quota purposes. Must not exceed 40 characters.</p></td><td></td><td></td></tr><tr><td><p>Mime Type</p></td><td><div><div><p>String</p></div></div></td><td><p>The MIME type of the format requested for this export.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>key</p></td><td><div><div><p>String</p></div></div></td><td><p>API key that identifies your project and provides you with API access, quota, and reports. Required unless you provide an OAuth 2.0 token.</p></td><td></td><td></td></tr><tr><td><p>User Ip</p></td><td><div><div><p>String</p></div></div></td><td><p>Deprecated. Use quotaUser instead.</p></td><td></td><td></td></tr><tr><td><p>Oauth token</p></td><td><div><div><p>String</p></div></div></td><td><p>OAuth 2.0 token for the current user.</p></td><td></td><td></td></tr><tr><td><p>alt</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>JSON</p></li><li><p>MEDIA</p></li></ul></div></div></td><td><p>Data format for the response.</p></td><td></td><td></td></tr><tr><td><p>fields</p></td><td><div><div><p>String</p></div></div></td><td><p>Selector specifying which fields to include in a partial response.</p></td><td></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configures how Mule processes streams. Repeatable streams are the default behavior.</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom query parameters to include in the request. The specified query parameters are merged with the default query parameters that are specified in the configuration.</p></td><td><p>#[null]</p></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom headers to include in the request. The specified custom headers are merged with the default headers that are specified in the configuration.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for requests to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit for the <strong>Response Timeout</strong> field.</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><div><div><p>Specifies how the connector streams request content to the remote service:</p></div><div><ul><li><p><code>AUTO</code> (default)</p><div><p>Connector automatically uses the best streaming strategy based on the request content.</p></div></li><li><p><code>ALWAYS</code></p><div><p>Connector always streams the request content.</p></div></li><li><p><code>NEVER</code></p><div><p>Connector does not stream the request content.</p></div></li></ul></div></div></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong>.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Configurations](#Config)

### Throws

- GOOGLE-DRIVE:BAD\_REQUEST

- GOOGLE-DRIVE:CLIENT\_ERROR

- GOOGLE-DRIVE:CONNECTIVITY

- GOOGLE-DRIVE:INTERNAL\_SERVER\_ERROR

- GOOGLE-DRIVE:NOT\_ACCEPTABLE

- GOOGLE-DRIVE:NOT\_FOUND

- GOOGLE-DRIVE:RETRY\_EXHAUSTED

- GOOGLE-DRIVE:SERVER\_ERROR

- GOOGLE-DRIVE:SERVICE\_UNAVAILABLE

- GOOGLE-DRIVE:TIMEOUT

- GOOGLE-DRIVE:TOO\_MANY\_REQUESTS

- GOOGLE-DRIVE:UNAUTHORIZED

- GOOGLE-DRIVE:UNSUPPORTED\_MEDIA\_TYPE

## Get files generate ids

`<google-drive:get-files-generate-ids>`

Generates a set of file IDs to provide in create or copy requests. This operation makes an HTTP GET
request to the /files/generateIds endpoint.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>count</p></td><td><div><div><p>Number</p></div></div></td><td><p>The number of IDs to return.</p></td><td></td><td></td></tr><tr><td><p>Pretty Print</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Returns the response with indentations and line breaks.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Quota User</p></td><td><div><div><p>String</p></div></div></td><td><p>An opaque string that represents a user for quota purposes. Must not exceed 40 characters.</p></td><td></td><td></td></tr><tr><td><p>key</p></td><td><div><div><p>String</p></div></div></td><td><p>API key that identifies your project and provides you with API access, quota, and reports. Required unless you provide an OAuth 2.0 token.</p></td><td></td><td></td></tr><tr><td><p>User Ip</p></td><td><div><div><p>String</p></div></div></td><td><p>Deprecated. Use quotaUser instead.</p></td><td></td><td></td></tr><tr><td><p>Oauth token</p></td><td><div><div><p>String</p></div></div></td><td><p>OAuth 2.0 token for the current user.</p></td><td></td><td></td></tr><tr><td><p>space</p></td><td><div><div><p>String</p></div></div></td><td><p>The space in which the IDs can be used to create new files. Supported values are <code>drive</code> and <code>appDataFolder</code>.</p></td><td></td><td></td></tr><tr><td><p>alt</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>JSON</p></li><li><p>MEDIA</p></li></ul></div></div></td><td><p>Data format for the response.</p></td><td></td><td></td></tr><tr><td><p>fields</p></td><td><div><div><p>String</p></div></div></td><td><p>Selector specifying which fields to include in a partial response.</p></td><td></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configures how Mule processes streams. Repeatable streams are the default behavior.</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom query parameters to include in the request. The specified query parameters are merged with the default query parameters that are specified in the configuration.</p></td><td><p>#[null]</p></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom headers to include in the request. The specified custom headers are merged with the default headers that are specified in the configuration.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for requests to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit for the <strong>Response Timeout</strong> field.</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><div><div><p>Specifies how the connector streams request content to the remote service:</p></div><div><ul><li><p><code>AUTO</code> (default)</p><div><p>Connector automatically uses the best streaming strategy based on the request content.</p></div></li><li><p><code>ALWAYS</code></p><div><p>Connector always streams the request content.</p></div></li><li><p><code>NEVER</code></p><div><p>Connector does not stream the request content.</p></div></li></ul></div></div></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong>.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Configurations](#Config)

### Throws

- GOOGLE-DRIVE:BAD\_REQUEST

- GOOGLE-DRIVE:CLIENT\_ERROR

- GOOGLE-DRIVE:CONNECTIVITY

- GOOGLE-DRIVE:INTERNAL\_SERVER\_ERROR

- GOOGLE-DRIVE:NOT\_ACCEPTABLE

- GOOGLE-DRIVE:NOT\_FOUND

- GOOGLE-DRIVE:RETRY\_EXHAUSTED

- GOOGLE-DRIVE:SERVER\_ERROR

- GOOGLE-DRIVE:SERVICE\_UNAVAILABLE

- GOOGLE-DRIVE:TIMEOUT

- GOOGLE-DRIVE:TOO\_MANY\_REQUESTS

- GOOGLE-DRIVE:UNAUTHORIZED

- GOOGLE-DRIVE:UNSUPPORTED\_MEDIA\_TYPE

## Drive permissions list

`<google-drive:get-files-permissions-by-file-id>`

Lists a file’s or shared drive’s permissions. This operation makes an HTTP GET request to the
/files/{fileId}/permissions endpoint.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>File Id</p></td><td><div><div><p>String</p></div></div></td><td><p>ID of the file or shared drive.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Supports All Drives</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Whether the requesting application supports both My Drives and shared drives.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Page Size</p></td><td><div><div><p>Number</p></div></div></td><td><p>Maximum number of permissions to return per page. When not set for files in a shared drive, at most 100 results will be returned. When not set for files that are not in a shared drive, the entire list will be returned.</p></td><td></td><td></td></tr><tr><td><p>Pretty Print</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Returns the response with indentations and line breaks.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Page Token</p></td><td><div><div><p>String</p></div></div></td><td><p>The token for continuing a previous list request on the next page. This should be set to the value of <code>nextPageToken</code> from the previous response.</p></td><td></td><td></td></tr><tr><td><p>Quota User</p></td><td><div><div><p>String</p></div></div></td><td><p>An opaque string that represents a user for quota purposes. Must not exceed 40 characters.</p></td><td></td><td></td></tr><tr><td><p>key</p></td><td><div><div><p>String</p></div></div></td><td><p>API key that identifies your project and provides you with API access, quota, and reports. Required unless you provide an OAuth 2.0 token.</p></td><td></td><td></td></tr><tr><td><p>User Ip</p></td><td><div><div><p>String</p></div></div></td><td><p>Deprecated. Use quotaUser instead.</p></td><td></td><td></td></tr><tr><td><p>Oauth token</p></td><td><div><div><p>String</p></div></div></td><td><p>OAuth 2.0 token for the current user.</p></td><td></td><td></td></tr><tr><td><p>Include Permissions For View</p></td><td><div><div><p>String</p></div></div></td><td><p>Specifies which additional view’s permissions to include in the response. Only <code>published</code> is supported.</p></td><td></td><td></td></tr><tr><td><p>Use Domain Admin Access</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Issue the request as a domain administrator. If set to true, the requester is granted access if the file ID parameter refers to a shared drive and the requester is an administrator of the domain to which the shared drive belongs.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>alt</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>JSON</p></li><li><p>MEDIA</p></li></ul></div></div></td><td><p>Data format for the response.</p></td><td></td><td></td></tr><tr><td><p>fields</p></td><td><div><div><p>String</p></div></div></td><td><p>Selector specifying which fields to include in a partial response.</p></td><td></td><td></td></tr><tr><td><p>Supports Team Drives</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Deprecated use supportsAllDrives instead.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Output Mime Type</p></td><td><div><div><p>String</p></div></div></td><td><p>The mime type of the payload that this operation outputs.</p></td><td></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryIterable">Repeatable In Memory Iterable</a></p></li><li><p><a href="#RepeatableFileStoreIterable">Repeatable File Store Iterable</a></p></li><li><p>non-repeatable-iterable</p></li></ul></div></div></td><td><p>Configures how Mule processes streams. Repeatable streams are the default behavior.</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom query parameters to include in the request. The specified query parameters are merged with the default query parameters that are specified in the configuration.</p></td><td><p>#[null]</p></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom headers to include in the request. The specified custom headers are merged with the default headers that are specified in the configuration.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for requests to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit for the <strong>Response Timeout</strong> field.</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><div><div><p>Specifies how the connector streams request content to the remote service:</p></div><div><ul><li><p><code>AUTO</code> (default)</p><div><p>Connector automatically uses the best streaming strategy based on the request content.</p></div></li><li><p><code>ALWAYS</code></p><div><p>Connector always streams the request content.</p></div></li><li><p><code>NEVER</code></p><div><p>Connector does not stream the request content.</p></div></li></ul></div></div></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong>.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Array of Any</p></td></tr></tbody></table>

### For Configurations

- [Configurations](#Config)

### Throws

- GOOGLE-DRIVE:BAD\_REQUEST

- GOOGLE-DRIVE:CLIENT\_ERROR

- GOOGLE-DRIVE:CONNECTIVITY

- GOOGLE-DRIVE:INTERNAL\_SERVER\_ERROR

- GOOGLE-DRIVE:NOT\_ACCEPTABLE

- GOOGLE-DRIVE:NOT\_FOUND

- GOOGLE-DRIVE:SERVER\_ERROR

- GOOGLE-DRIVE:SERVICE\_UNAVAILABLE

- GOOGLE-DRIVE:TIMEOUT

- GOOGLE-DRIVE:TOO\_MANY\_REQUESTS

- GOOGLE-DRIVE:UNAUTHORIZED

- GOOGLE-DRIVE:UNSUPPORTED\_MEDIA\_TYPE

## Get files permissions by file ID permission id

`<google-drive:get-files-permissions-by-file-id-permission-id>`

Gets a permission by ID. This operation makes an HTTP GET request to the
/files/{fileId}/permissions/{permissionId} endpoint.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>File Id</p></td><td><div><div><p>String</p></div></div></td><td><p>ID of the file.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Permission Id</p></td><td><div><div><p>String</p></div></div></td><td><p>ID of the permission.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Supports All Drives</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Whether the requesting application supports both My Drives and shared drives.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Pretty Print</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Returns the response with indentations and line breaks.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Quota User</p></td><td><div><div><p>String</p></div></div></td><td><p>An opaque string that represents a user for quota purposes. Must not exceed 40 characters.</p></td><td></td><td></td></tr><tr><td><p>key</p></td><td><div><div><p>String</p></div></div></td><td><p>API key that identifies your project and provides you with API access, quota, and reports. Required unless you provide an OAuth 2.0 token.</p></td><td></td><td></td></tr><tr><td><p>User Ip</p></td><td><div><div><p>String</p></div></div></td><td><p>Deprecated. Use quotaUser instead.</p></td><td></td><td></td></tr><tr><td><p>Oauth token</p></td><td><div><div><p>String</p></div></div></td><td><p>OAuth 2.0 token for the current user.</p></td><td></td><td></td></tr><tr><td><p>Use Domain Admin Access</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Issue the request as a domain administrator. If set to true, the requester is granted access if the file ID parameter refers to a shared drive and the requester is an administrator of the domain to which the shared drive belongs.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>alt</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>JSON</p></li><li><p>MEDIA</p></li></ul></div></div></td><td><p>Data format for the response.</p></td><td></td><td></td></tr><tr><td><p>fields</p></td><td><div><div><p>String</p></div></div></td><td><p>Selector specifying which fields to include in a partial response.</p></td><td></td><td></td></tr><tr><td><p>Supports Team Drives</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Deprecated. Use supportsAllDrives instead.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configures how Mule processes streams. Repeatable streams are the default behavior.</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom query parameters to include in the request. The specified query parameters are merged with the default query parameters that are specified in the configuration.</p></td><td><p>#[null]</p></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom headers to include in the request. The specified custom headers are merged with the default headers that are specified in the configuration.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for requests to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit for the <strong>Response Timeout</strong> field.</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><div><div><p>Specifies how the connector streams request content to the remote service:</p></div><div><ul><li><p><code>AUTO</code> (default)</p><div><p>Connector automatically uses the best streaming strategy based on the request content.</p></div></li><li><p><code>ALWAYS</code></p><div><p>Connector always streams the request content.</p></div></li><li><p><code>NEVER</code></p><div><p>Connector does not stream the request content.</p></div></li></ul></div></div></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong>.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Configurations](#Config)

### Throws

- GOOGLE-DRIVE:BAD\_REQUEST

- GOOGLE-DRIVE:CLIENT\_ERROR

- GOOGLE-DRIVE:CONNECTIVITY

- GOOGLE-DRIVE:INTERNAL\_SERVER\_ERROR

- GOOGLE-DRIVE:NOT\_ACCEPTABLE

- GOOGLE-DRIVE:NOT\_FOUND

- GOOGLE-DRIVE:RETRY\_EXHAUSTED

- GOOGLE-DRIVE:SERVER\_ERROR

- GOOGLE-DRIVE:SERVICE\_UNAVAILABLE

- GOOGLE-DRIVE:TIMEOUT

- GOOGLE-DRIVE:TOO\_MANY\_REQUESTS

- GOOGLE-DRIVE:UNAUTHORIZED

- GOOGLE-DRIVE:UNSUPPORTED\_MEDIA\_TYPE

## Drive revisions list

`<google-drive:get-files-revisions-by-file-id>`

Lists a file’s revisions. This operation makes an HTTP GET request to the /files/{fileId}/revisions
endpoint.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>File Id</p></td><td><div><div><p>String</p></div></div></td><td><p>ID of the file.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Page Size</p></td><td><div><div><p>Number</p></div></div></td><td><p>The maximum number of revisions to return per page.</p></td><td></td><td></td></tr><tr><td><p>Pretty Print</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Returns the response with indentations and line breaks.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Page Token</p></td><td><div><div><p>String</p></div></div></td><td><p>The token for continuing a previous list request on the next page. Set to the value of <code>nextPageToken</code> from the previous response.</p></td><td></td><td></td></tr><tr><td><p>Quota User</p></td><td><div><div><p>String</p></div></div></td><td><p>An opaque string that represents a user for quota purposes. Must not exceed 40 characters.</p></td><td></td><td></td></tr><tr><td><p>key</p></td><td><div><div><p>String</p></div></div></td><td><p>API key that identifies your project and provides you with API access, quota, and reports. Required unless you provide an OAuth 2.0 token.</p></td><td></td><td></td></tr><tr><td><p>User Ip</p></td><td><div><div><p>String</p></div></div></td><td><p>Deprecated. Use quotaUser instead.</p></td><td></td><td></td></tr><tr><td><p>Oauth token</p></td><td><div><div><p>String</p></div></div></td><td><p>OAuth 2.0 token for the current user.</p></td><td></td><td></td></tr><tr><td><p>alt</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>JSON</p></li><li><p>MEDIA</p></li></ul></div></div></td><td><p>Data format for the response.</p></td><td></td><td></td></tr><tr><td><p>fields</p></td><td><div><div><p>String</p></div></div></td><td><p>Selector specifying which fields to include in a partial response.</p></td><td></td><td></td></tr><tr><td><p>Output Mime Type</p></td><td><div><div><p>String</p></div></div></td><td><p>The mime type of the payload that this operation outputs.</p></td><td></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryIterable">Repeatable In Memory Iterable</a></p></li><li><p><a href="#RepeatableFileStoreIterable">Repeatable File Store Iterable</a></p></li><li><p>non-repeatable-iterable</p></li></ul></div></div></td><td><p>Configures how Mule processes streams. Repeatable streams are the default behavior.</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom query parameters to include in the request. The specified query parameters are merged with the default query parameters that are specified in the configuration.</p></td><td><p>#[null]</p></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom headers to include in the request. The specified custom headers are merged with the default headers that are specified in the configuration.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for requests to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit for the <strong>Response Timeout</strong> field.</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><div><div><p>Specifies how the connector streams request content to the remote service:</p></div><div><ul><li><p><code>AUTO</code> (default)</p><div><p>Connector automatically uses the best streaming strategy based on the request content.</p></div></li><li><p><code>ALWAYS</code></p><div><p>Connector always streams the request content.</p></div></li><li><p><code>NEVER</code></p><div><p>Connector does not stream the request content.</p></div></li></ul></div></div></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong>.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Array of Any</p></td></tr></tbody></table>

### For Configurations

- [Configurations](#Config)

### Throws

- GOOGLE-DRIVE:BAD\_REQUEST

- GOOGLE-DRIVE:CLIENT\_ERROR

- GOOGLE-DRIVE:CONNECTIVITY

- GOOGLE-DRIVE:INTERNAL\_SERVER\_ERROR

- GOOGLE-DRIVE:NOT\_ACCEPTABLE

- GOOGLE-DRIVE:NOT\_FOUND

- GOOGLE-DRIVE:SERVER\_ERROR

- GOOGLE-DRIVE:SERVICE\_UNAVAILABLE

- GOOGLE-DRIVE:TIMEOUT

- GOOGLE-DRIVE:TOO\_MANY\_REQUESTS

- GOOGLE-DRIVE:UNAUTHORIZED

- GOOGLE-DRIVE:UNSUPPORTED\_MEDIA\_TYPE

## Get files revisions by file ID revision id

`<google-drive:get-files-revisions-by-file-id-revision-id>`

Gets a revision’s metadata or content by ID. This operation makes an HTTP GET request to the
/files/{fileId}/revisions/{revisionId} endpoint.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>File Id</p></td><td><div><div><p>String</p></div></div></td><td><p>ID of the file.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Revision Id</p></td><td><div><div><p>String</p></div></div></td><td><p>ID of the revision.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Pretty Print</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Returns the response with indentations and line breaks.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Quota User</p></td><td><div><div><p>String</p></div></div></td><td><p>An opaque string that represents a user for quota purposes. Must not exceed 40 characters.</p></td><td></td><td></td></tr><tr><td><p>key</p></td><td><div><div><p>String</p></div></div></td><td><p>API key that identifies your project and provides you with API access, quota, and reports. Required unless you provide an OAuth 2.0 token.</p></td><td></td><td></td></tr><tr><td><p>User Ip</p></td><td><div><div><p>String</p></div></div></td><td><p>Deprecated. Use quotaUser instead.</p></td><td></td><td></td></tr><tr><td><p>Oauth token</p></td><td><div><div><p>String</p></div></div></td><td><p>OAuth 2.0 token for the current user.</p></td><td></td><td></td></tr><tr><td><p>alt</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>JSON</p></li><li><p>MEDIA</p></li></ul></div></div></td><td><p>Data format for the response.</p></td><td></td><td></td></tr><tr><td><p>fields</p></td><td><div><div><p>String</p></div></div></td><td><p>Selector specifying which fields to include in a partial response.</p></td><td></td><td></td></tr><tr><td><p>Acknowledge Abuse</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Whether the user is acknowledging the risk of downloading known malware or other abusive files. This is only applicable when alt=media.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configures how Mule processes streams. Repeatable streams are the default behavior.</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom query parameters to include in the request. The specified query parameters are merged with the default query parameters that are specified in the configuration.</p></td><td><p>#[null]</p></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom headers to include in the request. The specified custom headers are merged with the default headers that are specified in the configuration.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for requests to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit for the <strong>Response Timeout</strong> field.</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><div><div><p>Specifies how the connector streams request content to the remote service:</p></div><div><ul><li><p><code>AUTO</code> (default)</p><div><p>Connector automatically uses the best streaming strategy based on the request content.</p></div></li><li><p><code>ALWAYS</code></p><div><p>Connector always streams the request content.</p></div></li><li><p><code>NEVER</code></p><div><p>Connector does not stream the request content.</p></div></li></ul></div></div></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong>.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Configurations](#Config)

### Throws

- GOOGLE-DRIVE:BAD\_REQUEST

- GOOGLE-DRIVE:CLIENT\_ERROR

- GOOGLE-DRIVE:CONNECTIVITY

- GOOGLE-DRIVE:INTERNAL\_SERVER\_ERROR

- GOOGLE-DRIVE:NOT\_ACCEPTABLE

- GOOGLE-DRIVE:NOT\_FOUND

- GOOGLE-DRIVE:RETRY\_EXHAUSTED

- GOOGLE-DRIVE:SERVER\_ERROR

- GOOGLE-DRIVE:SERVICE\_UNAVAILABLE

- GOOGLE-DRIVE:TIMEOUT

- GOOGLE-DRIVE:TOO\_MANY\_REQUESTS

- GOOGLE-DRIVE:UNAUTHORIZED

- GOOGLE-DRIVE:UNSUPPORTED\_MEDIA\_TYPE

## Get teamdrives

`<google-drive:get-teamdrives>`

Deprecated. Use drives.list instead. This operation makes an HTTP GET request to the /teamdrives
endpoint.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Page Size</p></td><td><div><div><p>Number</p></div></div></td><td><p>Maximum number of Team Drives to return.</p></td><td></td><td></td></tr><tr><td><p>Pretty Print</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Returns the response with indentations and line breaks.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Page Token</p></td><td><div><div><p>String</p></div></div></td><td><p>Page token for Team Drives.</p></td><td></td><td></td></tr><tr><td><p>Quota User</p></td><td><div><div><p>String</p></div></div></td><td><p>An opaque string that represents a user for quota purposes. Must not exceed 40 characters.</p></td><td></td><td></td></tr><tr><td><p>key</p></td><td><div><div><p>String</p></div></div></td><td><p>API key that identifies your project and provides you with API access, quota, and reports. Required unless you provide an OAuth 2.0 token.</p></td><td></td><td></td></tr><tr><td><p>User Ip</p></td><td><div><div><p>String</p></div></div></td><td><p>Deprecated. Use quotaUser instead.</p></td><td></td><td></td></tr><tr><td><p>Oauth token</p></td><td><div><div><p>String</p></div></div></td><td><p>OAuth 2.0 token for the current user.</p></td><td></td><td></td></tr><tr><td><p>q</p></td><td><div><div><p>String</p></div></div></td><td><p>Query string for searching Team Drives.</p></td><td></td><td></td></tr><tr><td><p>Use Domain Admin Access</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Issue the request as a domain administrator. If set to true, all Team Drives of the domain in which the requester is an administrator are returned.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>alt</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>JSON</p></li><li><p>MEDIA</p></li></ul></div></div></td><td><p>Data format for the response.</p></td><td></td><td></td></tr><tr><td><p>fields</p></td><td><div><div><p>String</p></div></div></td><td><p>Selector specifying which fields to include in a partial response.</p></td><td></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configures how Mule processes streams. Repeatable streams are the default behavior.</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom query parameters to include in the request. The specified query parameters are merged with the default query parameters that are specified in the configuration.</p></td><td><p>#[null]</p></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom headers to include in the request. The specified custom headers are merged with the default headers that are specified in the configuration.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for requests to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit for the <strong>Response Timeout</strong> field.</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><div><div><p>Specifies how the connector streams request content to the remote service:</p></div><div><ul><li><p><code>AUTO</code> (default)</p><div><p>Connector automatically uses the best streaming strategy based on the request content.</p></div></li><li><p><code>ALWAYS</code></p><div><p>Connector always streams the request content.</p></div></li><li><p><code>NEVER</code></p><div><p>Connector does not stream the request content.</p></div></li></ul></div></div></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong>.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Configurations](#Config)

### Throws

- GOOGLE-DRIVE:BAD\_REQUEST

- GOOGLE-DRIVE:CLIENT\_ERROR

- GOOGLE-DRIVE:CONNECTIVITY

- GOOGLE-DRIVE:INTERNAL\_SERVER\_ERROR

- GOOGLE-DRIVE:NOT\_ACCEPTABLE

- GOOGLE-DRIVE:NOT\_FOUND

- GOOGLE-DRIVE:RETRY\_EXHAUSTED

- GOOGLE-DRIVE:SERVER\_ERROR

- GOOGLE-DRIVE:SERVICE\_UNAVAILABLE

- GOOGLE-DRIVE:TIMEOUT

- GOOGLE-DRIVE:TOO\_MANY\_REQUESTS

- GOOGLE-DRIVE:UNAUTHORIZED

- GOOGLE-DRIVE:UNSUPPORTED\_MEDIA\_TYPE

## Get teamdrives by team drive id

`<google-drive:get-teamdrives-by-team-drive-id>`

Deprecated. Use drives.get instead. This operation makes an HTTP GET request to the
/teamdrives/{teamDriveId} endpoint.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Team Drive Id</p></td><td><div><div><p>String</p></div></div></td><td><p>ID of the Team Drive</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Pretty Print</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Returns the response with indentations and line breaks.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Quota User</p></td><td><div><div><p>String</p></div></div></td><td><p>An opaque string that represents a user for quota purposes. Must not exceed 40 characters.</p></td><td></td><td></td></tr><tr><td><p>key</p></td><td><div><div><p>String</p></div></div></td><td><p>API key that identifies your project and provides you with API access, quota, and reports. Required unless you provide an OAuth 2.0 token.</p></td><td></td><td></td></tr><tr><td><p>User Ip</p></td><td><div><div><p>String</p></div></div></td><td><p>Deprecated. Use quotaUser instead.</p></td><td></td><td></td></tr><tr><td><p>Oauth token</p></td><td><div><div><p>String</p></div></div></td><td><p>OAuth 2.0 token for the current user.</p></td><td></td><td></td></tr><tr><td><p>Use Domain Admin Access</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Issue the request as a domain administrator. If set to true, the requester is granted access if they are an administrator of the domain to which the Team Drive belongs.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>alt</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>JSON</p></li><li><p>MEDIA</p></li></ul></div></div></td><td><p>Data format for the response.</p></td><td></td><td></td></tr><tr><td><p>fields</p></td><td><div><div><p>String</p></div></div></td><td><p>Selector specifying which fields to include in a partial response.</p></td><td></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configures how Mule processes streams. Repeatable streams are the default behavior.</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom query parameters to include in the request. The specified query parameters are merged with the default query parameters that are specified in the configuration.</p></td><td><p>#[null]</p></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom headers to include in the request. The specified custom headers are merged with the default headers that are specified in the configuration.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for requests to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit for the <strong>Response Timeout</strong> field.</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><div><div><p>Specifies how the connector streams request content to the remote service:</p></div><div><ul><li><p><code>AUTO</code> (default)</p><div><p>Connector automatically uses the best streaming strategy based on the request content.</p></div></li><li><p><code>ALWAYS</code></p><div><p>Connector always streams the request content.</p></div></li><li><p><code>NEVER</code></p><div><p>Connector does not stream the request content.</p></div></li></ul></div></div></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong>.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Configurations](#Config)

### Throws

- GOOGLE-DRIVE:BAD\_REQUEST

- GOOGLE-DRIVE:CLIENT\_ERROR

- GOOGLE-DRIVE:CONNECTIVITY

- GOOGLE-DRIVE:INTERNAL\_SERVER\_ERROR

- GOOGLE-DRIVE:NOT\_ACCEPTABLE

- GOOGLE-DRIVE:NOT\_FOUND

- GOOGLE-DRIVE:RETRY\_EXHAUSTED

- GOOGLE-DRIVE:SERVER\_ERROR

- GOOGLE-DRIVE:SERVICE\_UNAVAILABLE

- GOOGLE-DRIVE:TIMEOUT

- GOOGLE-DRIVE:TOO\_MANY\_REQUESTS

- GOOGLE-DRIVE:UNAUTHORIZED

- GOOGLE-DRIVE:UNSUPPORTED\_MEDIA\_TYPE

## Patch drives by drive id

`<google-drive:patch-drives-by-drive-id>`

Updates the metadate for a shared drive. This operation makes an HTTP PATCH request to the
/drives/{driveId} endpoint.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Drive Id</p></td><td><div><div><p>String</p></div></div></td><td><p>ID of the shared drive.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Pretty Print</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Returns the response with indentations and line breaks.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Quota User</p></td><td><div><div><p>String</p></div></div></td><td><p>An opaque string that represents a user for quota purposes. Must not exceed 40 characters.</p></td><td></td><td></td></tr><tr><td><p>key</p></td><td><div><div><p>String</p></div></div></td><td><p>API key that identifies your project and provides you with API access, quota, and reports. Required unless you provide an OAuth 2.0 token.</p></td><td></td><td></td></tr><tr><td><p>User Ip</p></td><td><div><div><p>String</p></div></div></td><td><p>Deprecated. Use quotaUser instead.</p></td><td></td><td></td></tr><tr><td><p>Oauth token</p></td><td><div><div><p>String</p></div></div></td><td><p>OAuth 2.0 token for the current user.</p></td><td></td><td></td></tr><tr><td><p>Use Domain Admin Access</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Issue the request as a domain administrator. If set to true, the requester is granted access if they are an administrator of the domain to which the shared drive belongs.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>alt</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>JSON</p></li><li><p>MEDIA</p></li></ul></div></div></td><td><p>Data format for the response.</p></td><td></td><td></td></tr><tr><td><p>fields</p></td><td><div><div><p>String</p></div></div></td><td><p>Selector specifying which fields to include in a partial response.</p></td><td></td><td></td></tr><tr><td><p>Body</p></td><td><div><div><p>Any</p></div></div></td><td><p>Content to use.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configures how Mule processes streams. Repeatable streams are the default behavior.</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom query parameters to include in the request. The specified query parameters are merged with the default query parameters that are specified in the configuration.</p></td><td></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom headers to include in the request. The specified custom headers are merged with the default headers that are specified in the configuration.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for requests to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit for the <strong>Response Timeout</strong> field.</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><div><div><p>Specifies how the connector streams request content to the remote service:</p></div><div><ul><li><p><code>AUTO</code> (default)</p><div><p>Connector automatically uses the best streaming strategy based on the request content.</p></div></li><li><p><code>ALWAYS</code></p><div><p>Connector always streams the request content.</p></div></li><li><p><code>NEVER</code></p><div><p>Connector does not stream the request content.</p></div></li></ul></div></div></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong>.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Configurations](#Config)

### Throws

- GOOGLE-DRIVE:BAD\_REQUEST

- GOOGLE-DRIVE:CLIENT\_ERROR

- GOOGLE-DRIVE:CONNECTIVITY

- GOOGLE-DRIVE:INTERNAL\_SERVER\_ERROR

- GOOGLE-DRIVE:NOT\_ACCEPTABLE

- GOOGLE-DRIVE:NOT\_FOUND

- GOOGLE-DRIVE:RETRY\_EXHAUSTED

- GOOGLE-DRIVE:SERVER\_ERROR

- GOOGLE-DRIVE:SERVICE\_UNAVAILABLE

- GOOGLE-DRIVE:TIMEOUT

- GOOGLE-DRIVE:TOO\_MANY\_REQUESTS

- GOOGLE-DRIVE:UNAUTHORIZED

- GOOGLE-DRIVE:UNSUPPORTED\_MEDIA\_TYPE

## Patch files by file id

`<google-drive:patch-files-by-file-id>`

Updates a file’s metadata and content. This method supports patch semantics. This operation makes an
HTTP PATCH request to the /files/{fileId} endpoint.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>File Id</p></td><td><div><div><p>String</p></div></div></td><td><p>ID of the file.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Supports All Drives</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Whether the requesting application supports both My Drives and shared drives.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Enforce Single Parent</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Deprecated. Adding files to multiple folders is no longer supported. Use shortcuts instead.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Pretty Print</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Returns the response with indentations and line breaks.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Keep Revision Forever</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Whether to set the <code>keepForever</code> field in the new head revision. This is only applicable to files with binary content in Google Drive. Only 200 revisions for the file can be kept forever. If the limit is reached, try deleting pinned revisions.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Use Content As Indexable Text</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Whether to use the uploaded content as indexable text.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Quota User</p></td><td><div><div><p>String</p></div></div></td><td><p>An opaque string that represents a user for quota purposes. Must not exceed 40 characters.</p></td><td></td><td></td></tr><tr><td><p>key</p></td><td><div><div><p>String</p></div></div></td><td><p>API key that identifies your project and provides you with API access, quota, and reports. Required unless you provide an OAuth 2.0 token.</p></td><td></td><td></td></tr><tr><td><p>User Ip</p></td><td><div><div><p>String</p></div></div></td><td><p>Deprecated. Use quotaUser instead.</p></td><td></td><td></td></tr><tr><td><p>Oauth token</p></td><td><div><div><p>String</p></div></div></td><td><p>OAuth 2.0 token for the current user.</p></td><td></td><td></td></tr><tr><td><p>Include Permissions For View</p></td><td><div><div><p>String</p></div></div></td><td><p>Specifies which additional view’s permissions to include in the response. Only <code>published</code> is supported.</p></td><td></td><td></td></tr><tr><td><p>alt</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>JSON</p></li><li><p>MEDIA</p></li></ul></div></div></td><td><p>Data format for the response.</p></td><td></td><td></td></tr><tr><td><p>fields</p></td><td><div><div><p>String</p></div></div></td><td><p>Selector specifying which fields to include in a partial response.</p></td><td></td><td></td></tr><tr><td><p>Ocr Language</p></td><td><div><div><p>String</p></div></div></td><td><p>A language hint for OCR processing during image import (ISO 639-1 code).</p></td><td></td><td></td></tr><tr><td><p>Supports Team Drives</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Deprecated use supportsAllDrives instead.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Upload Type</p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The type of upload request to the /upload URI. If you are uploading data using an /upload URI, this field is required. If you are creating a metadata-only file, this field is not required. Additionally, this field is not shown in the <strong>Try this API</strong> widget because the widget doesn’t support data uploads. Acceptable values are:</p></div><div><ul><li><p>media - Simple upload. Upload the media only, without any metadata.</p></li><li><p>multipart - Multipart upload. Upload both the media and its metadata, in a single request.</p></li><li><p>resumable - Resumable upload. Upload the file in a resumable way, using a series of at least two requests where the first request includes the metadata.</p></li></ul></div></div></td><td></td><td><p>x</p></td></tr><tr><td><p>Remove Parents</p></td><td><div><div><p>String</p></div></div></td><td><p>A comma-separated list of parent IDs to remove.</p></td><td></td><td></td></tr><tr><td><p>Add Parents</p></td><td><div><div><p>String</p></div></div></td><td><p>A comma-separated list of parent IDs to add.</p></td><td></td><td></td></tr><tr><td><p>Body</p></td><td><div><div><p>Any</p></div></div></td><td><p>The content to use.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configures how Mule processes streams. Repeatable streams are the default behavior.</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom query parameters to include in the request. The specified query parameters are merged with the default query parameters that are specified in the configuration.</p></td><td></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom headers to include in the request. The specified custom headers are merged with the default headers that are specified in the configuration.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for requests to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit for the <strong>Response Timeout</strong> field.</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><div><div><p>Specifies how the connector streams request content to the remote service:</p></div><div><ul><li><p><code>AUTO</code> (default)</p><div><p>Connector automatically uses the best streaming strategy based on the request content.</p></div></li><li><p><code>ALWAYS</code></p><div><p>Connector always streams the request content.</p></div></li><li><p><code>NEVER</code></p><div><p>Connector does not stream the request content.</p></div></li></ul></div></div></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong>.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Configurations](#Config)

### Throws

- GOOGLE-DRIVE:BAD\_REQUEST

- GOOGLE-DRIVE:CLIENT\_ERROR

- GOOGLE-DRIVE:CONNECTIVITY

- GOOGLE-DRIVE:INTERNAL\_SERVER\_ERROR

- GOOGLE-DRIVE:NOT\_ACCEPTABLE

- GOOGLE-DRIVE:NOT\_FOUND

- GOOGLE-DRIVE:RETRY\_EXHAUSTED

- GOOGLE-DRIVE:SERVER\_ERROR

- GOOGLE-DRIVE:SERVICE\_UNAVAILABLE

- GOOGLE-DRIVE:TIMEOUT

- GOOGLE-DRIVE:TOO\_MANY\_REQUESTS

- GOOGLE-DRIVE:UNAUTHORIZED

- GOOGLE-DRIVE:UNSUPPORTED\_MEDIA\_TYPE

## Patch files comments by file ID comment id

`<google-drive:patch-files-comments-by-file-id-comment-id>`

Updates a comment with patch semantics. This operation makes an HTTP PATCH request to the
/files/{fileId}/comments/{commentId} endpoint.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>File Id</p></td><td><div><div><p>String</p></div></div></td><td><p>ID of the file.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Comment Id</p></td><td><div><div><p>String</p></div></div></td><td><p>ID of the comment.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Pretty Print</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Returns the response with indentations and line breaks.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Quota User</p></td><td><div><div><p>String</p></div></div></td><td><p>An opaque string that represents a user for quota purposes. Must not exceed 40 characters.</p></td><td></td><td></td></tr><tr><td><p>key</p></td><td><div><div><p>String</p></div></div></td><td><p>API key that identifies your project and provides you with API access, quota, and reports. Required unless you provide an OAuth 2.0 token.</p></td><td></td><td></td></tr><tr><td><p>User Ip</p></td><td><div><div><p>String</p></div></div></td><td><p>Deprecated. Use quotaUser instead.</p></td><td></td><td></td></tr><tr><td><p>Oauth token</p></td><td><div><div><p>String</p></div></div></td><td><p>OAuth 2.0 token for the current user.</p></td><td></td><td></td></tr><tr><td><p>alt</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>JSON</p></li><li><p>MEDIA</p></li></ul></div></div></td><td><p>Data format for the response.</p></td><td></td><td></td></tr><tr><td><p>fields</p></td><td><div><div><p>String</p></div></div></td><td><p>Selector specifying which fields to include in a partial response.</p></td><td></td><td></td></tr><tr><td><p>Body</p></td><td><div><div><p>Any</p></div></div></td><td><p>The content to use.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configures how Mule processes streams. Repeatable streams are the default behavior.</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom query parameters to include in the request. The specified query parameters are merged with the default query parameters that are specified in the configuration.</p></td><td></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom headers to include in the request. The specified custom headers are merged with the default headers that are specified in the configuration.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for requests to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit for the <strong>Response Timeout</strong> field.</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><div><div><p>Specifies how the connector streams request content to the remote service:</p></div><div><ul><li><p><code>AUTO</code> (default)</p><div><p>Connector automatically uses the best streaming strategy based on the request content.</p></div></li><li><p><code>ALWAYS</code></p><div><p>Connector always streams the request content.</p></div></li><li><p><code>NEVER</code></p><div><p>Connector does not stream the request content.</p></div></li></ul></div></div></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong>.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Configurations](#Config)

### Throws

- GOOGLE-DRIVE:BAD\_REQUEST

- GOOGLE-DRIVE:CLIENT\_ERROR

- GOOGLE-DRIVE:CONNECTIVITY

- GOOGLE-DRIVE:INTERNAL\_SERVER\_ERROR

- GOOGLE-DRIVE:NOT\_ACCEPTABLE

- GOOGLE-DRIVE:NOT\_FOUND

- GOOGLE-DRIVE:RETRY\_EXHAUSTED

- GOOGLE-DRIVE:SERVER\_ERROR

- GOOGLE-DRIVE:SERVICE\_UNAVAILABLE

- GOOGLE-DRIVE:TIMEOUT

- GOOGLE-DRIVE:TOO\_MANY\_REQUESTS

- GOOGLE-DRIVE:UNAUTHORIZED

- GOOGLE-DRIVE:UNSUPPORTED\_MEDIA\_TYPE

## Patch files comments replies by file ID comment ID reply id

`<google-drive:patch-files-comments-replies-by-file-id-comment-id-reply-id>`

Updates a reply with patch semantics. This operation makes an HTTP PATCH request to the
/files/{fileId}/comments/{commentId}/replies/{replyId} endpoint.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>File Id</p></td><td><div><div><p>String</p></div></div></td><td><p>ID of the file.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Comment Id</p></td><td><div><div><p>String</p></div></div></td><td><p>ID of the comment.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Reply Id</p></td><td><div><div><p>String</p></div></div></td><td><p>ID of the reply.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Pretty Print</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Returns the response with indentations and line breaks.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Quota User</p></td><td><div><div><p>String</p></div></div></td><td><p>An opaque string that represents a user for quota purposes. Must not exceed 40 characters.</p></td><td></td><td></td></tr><tr><td><p>key</p></td><td><div><div><p>String</p></div></div></td><td><p>API key that identifies your project and provides you with API access, quota, and reports. Required unless you provide an OAuth 2.0 token.</p></td><td></td><td></td></tr><tr><td><p>User Ip</p></td><td><div><div><p>String</p></div></div></td><td><p>Deprecated. Use quotaUser instead.</p></td><td></td><td></td></tr><tr><td><p>Oauth token</p></td><td><div><div><p>String</p></div></div></td><td><p>OAuth 2.0 token for the current user.</p></td><td></td><td></td></tr><tr><td><p>alt</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>JSON</p></li><li><p>MEDIA</p></li></ul></div></div></td><td><p>Data format for the response.</p></td><td></td><td></td></tr><tr><td><p>fields</p></td><td><div><div><p>String</p></div></div></td><td><p>Selector specifying which fields to include in a partial response.</p></td><td></td><td></td></tr><tr><td><p>Body</p></td><td><div><div><p>Any</p></div></div></td><td><p>Content to use</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configures how Mule processes streams. Repeatable streams are the default behavior.</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom query parameters to include in the request. The specified query parameters are merged with the default query parameters that are specified in the configuration.</p></td><td></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom headers to include in the request. The specified custom headers are merged with the default headers that are specified in the configuration.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for requests to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit for the <strong>Response Timeout</strong> field.</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><div><div><p>Specifies how the connector streams request content to the remote service:</p></div><div><ul><li><p><code>AUTO</code> (default)</p><div><p>Connector automatically uses the best streaming strategy based on the request content.</p></div></li><li><p><code>ALWAYS</code></p><div><p>Connector always streams the request content.</p></div></li><li><p><code>NEVER</code></p><div><p>Connector does not stream the request content.</p></div></li></ul></div></div></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong>.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Configurations](#Config)

### Throws

- GOOGLE-DRIVE:BAD\_REQUEST

- GOOGLE-DRIVE:CLIENT\_ERROR

- GOOGLE-DRIVE:CONNECTIVITY

- GOOGLE-DRIVE:INTERNAL\_SERVER\_ERROR

- GOOGLE-DRIVE:NOT\_ACCEPTABLE

- GOOGLE-DRIVE:NOT\_FOUND

- GOOGLE-DRIVE:RETRY\_EXHAUSTED

- GOOGLE-DRIVE:SERVER\_ERROR

- GOOGLE-DRIVE:SERVICE\_UNAVAILABLE

- GOOGLE-DRIVE:TIMEOUT

- GOOGLE-DRIVE:TOO\_MANY\_REQUESTS

- GOOGLE-DRIVE:UNAUTHORIZED

- GOOGLE-DRIVE:UNSUPPORTED\_MEDIA\_TYPE

## Patch files permissions by file ID permission id

`<google-drive:patch-files-permissions-by-file-id-permission-id>`

Updates a permission with patch semantics. This operation makes an HTTP PATCH request to the
/files/{fileId}/permissions/{permissionId} endpoint.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>File Id</p></td><td><div><div><p>String</p></div></div></td><td><p>ID of the file or shared drive.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Permission Id</p></td><td><div><div><p>String</p></div></div></td><td><p>ID of the permission.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Supports All Drives</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Whether the requesting application supports both My Drives and shared drives.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Pretty Print</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Returns the response with indentations and line breaks.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Remove Expiration</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Whether to remove the expiration date.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Quota User</p></td><td><div><div><p>String</p></div></div></td><td><p>An opaque string that represents a user for quota purposes. Must not exceed 40 characters.</p></td><td></td><td></td></tr><tr><td><p>Transfer Ownership</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Whether to transfer ownership to the specified user and downgrade the current owner to a writer. This parameter is required as an acknowledgment of the side effect.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>key</p></td><td><div><div><p>String</p></div></div></td><td><p>API key that identifies your project and provides you with API access, quota, and reports. Required unless you provide an OAuth 2.0 token.</p></td><td></td><td></td></tr><tr><td><p>User Ip</p></td><td><div><div><p>String</p></div></div></td><td><p>Deprecated. Use quotaUser instead.</p></td><td></td><td></td></tr><tr><td><p>Oauth token</p></td><td><div><div><p>String</p></div></div></td><td><p>OAuth 2.0 token for the current user.</p></td><td></td><td></td></tr><tr><td><p>Use Domain Admin Access</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Issue the request as a domain administrator. If set to true, the requester is granted access if the file ID parameter refers to a shared drive and the requester is an administrator of the domain to which the shared drive belongs.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>alt</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>JSON</p></li><li><p>MEDIA</p></li></ul></div></div></td><td><p>Data format for the response.</p></td><td></td><td></td></tr><tr><td><p>fields</p></td><td><div><div><p>String</p></div></div></td><td><p>Selector specifying which fields to include in a partial response.</p></td><td></td><td></td></tr><tr><td><p>Supports Team Drives</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Deprecated. Use supportsAllDrives instead.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Body</p></td><td><div><div><p>Any</p></div></div></td><td><p>Content to use</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configures how Mule processes streams. Repeatable streams are the default behavior.</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom query parameters to include in the request. The specified query parameters are merged with the default query parameters that are specified in the configuration.</p></td><td></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom headers to include in the request. The specified custom headers are merged with the default headers that are specified in the configuration.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for requests to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit for the <strong>Response Timeout</strong> field.</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><div><div><p>Specifies how the connector streams request content to the remote service:</p></div><div><ul><li><p><code>AUTO</code> (default)</p><div><p>Connector automatically uses the best streaming strategy based on the request content.</p></div></li><li><p><code>ALWAYS</code></p><div><p>Connector always streams the request content.</p></div></li><li><p><code>NEVER</code></p><div><p>Connector does not stream the request content.</p></div></li></ul></div></div></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong>.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Configurations](#Config)

### Throws

- GOOGLE-DRIVE:BAD\_REQUEST

- GOOGLE-DRIVE:CLIENT\_ERROR

- GOOGLE-DRIVE:CONNECTIVITY

- GOOGLE-DRIVE:INTERNAL\_SERVER\_ERROR

- GOOGLE-DRIVE:NOT\_ACCEPTABLE

- GOOGLE-DRIVE:NOT\_FOUND

- GOOGLE-DRIVE:RETRY\_EXHAUSTED

- GOOGLE-DRIVE:SERVER\_ERROR

- GOOGLE-DRIVE:SERVICE\_UNAVAILABLE

- GOOGLE-DRIVE:TIMEOUT

- GOOGLE-DRIVE:TOO\_MANY\_REQUESTS

- GOOGLE-DRIVE:UNAUTHORIZED

- GOOGLE-DRIVE:UNSUPPORTED\_MEDIA\_TYPE

## Patch files revisions by file ID revision id

`<google-drive:patch-files-revisions-by-file-id-revision-id>`

Updates a revision with patch semantics. This operation makes an HTTP PATCH request to the
/files/{fileId}/revisions/{revisionId} endpoint.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>File Id</p></td><td><div><div><p>String</p></div></div></td><td><p>ID of the file.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Revision Id</p></td><td><div><div><p>String</p></div></div></td><td><p>ID of the revision.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Pretty Print</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Returns the response with indentations and line breaks.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Quota User</p></td><td><div><div><p>String</p></div></div></td><td><p>An opaque string that represents a user for quota purposes. Must not exceed 40 characters.</p></td><td></td><td></td></tr><tr><td><p>key</p></td><td><div><div><p>String</p></div></div></td><td><p>API key that identifies your project and provides you with API access, quota, and reports. Required unless you provide an OAuth 2.0 token.</p></td><td></td><td></td></tr><tr><td><p>User Ip</p></td><td><div><div><p>String</p></div></div></td><td><p>Deprecated. Use quotaUser instead.</p></td><td></td><td></td></tr><tr><td><p>Oauth token</p></td><td><div><div><p>String</p></div></div></td><td><p>OAuth 2.0 token for the current user.</p></td><td></td><td></td></tr><tr><td><p>alt</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>JSON</p></li><li><p>MEDIA</p></li></ul></div></div></td><td><p>Data format for the response.</p></td><td></td><td></td></tr><tr><td><p>fields</p></td><td><div><div><p>String</p></div></div></td><td><p>Selector specifying which fields to include in a partial response.</p></td><td></td><td></td></tr><tr><td><p>Body</p></td><td><div><div><p>Any</p></div></div></td><td><p>The content to use.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configures how Mule processes streams. Repeatable streams are the default behavior.</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom query parameters to include in the request. The specified query parameters are merged with the default query parameters that are specified in the configuration.</p></td><td></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom headers to include in the request. The specified custom headers are merged with the default headers that are specified in the configuration.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for requests to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit for the <strong>Response Timeout</strong> field.</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><div><div><p>Specifies how the connector streams request content to the remote service:</p></div><div><ul><li><p><code>AUTO</code> (default)</p><div><p>Connector automatically uses the best streaming strategy based on the request content.</p></div></li><li><p><code>ALWAYS</code></p><div><p>Connector always streams the request content.</p></div></li><li><p><code>NEVER</code></p><div><p>Connector does not stream the request content.</p></div></li></ul></div></div></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong>.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Configurations](#Config)

### Throws

- GOOGLE-DRIVE:BAD\_REQUEST

- GOOGLE-DRIVE:CLIENT\_ERROR

- GOOGLE-DRIVE:CONNECTIVITY

- GOOGLE-DRIVE:INTERNAL\_SERVER\_ERROR

- GOOGLE-DRIVE:NOT\_ACCEPTABLE

- GOOGLE-DRIVE:NOT\_FOUND

- GOOGLE-DRIVE:RETRY\_EXHAUSTED

- GOOGLE-DRIVE:SERVER\_ERROR

- GOOGLE-DRIVE:SERVICE\_UNAVAILABLE

- GOOGLE-DRIVE:TIMEOUT

- GOOGLE-DRIVE:TOO\_MANY\_REQUESTS

- GOOGLE-DRIVE:UNAUTHORIZED

- GOOGLE-DRIVE:UNSUPPORTED\_MEDIA\_TYPE

## Patch teamdrives by team drive id

`<google-drive:patch-teamdrives-by-team-drive-id>`

Deprecated. Use drives.update instead. This operation makes an HTTP PATCH request to the
/teamdrives/{teamDriveId} endpoint.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Team Drive Id</p></td><td><div><div><p>String</p></div></div></td><td><p>ID of the Team Drive</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Pretty Print</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Returns the response with indentations and line breaks.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Quota User</p></td><td><div><div><p>String</p></div></div></td><td><p>An opaque string that represents a user for quota purposes. Must not exceed 40 characters.</p></td><td></td><td></td></tr><tr><td><p>key</p></td><td><div><div><p>String</p></div></div></td><td><p>API key that identifies your project and provides you with API access, quota, and reports. Required unless you provide an OAuth 2.0 token.</p></td><td></td><td></td></tr><tr><td><p>User Ip</p></td><td><div><div><p>String</p></div></div></td><td><p>Deprecated. Use quotaUser instead.</p></td><td></td><td></td></tr><tr><td><p>Oauth token</p></td><td><div><div><p>String</p></div></div></td><td><p>OAuth 2.0 token for the current user.</p></td><td></td><td></td></tr><tr><td><p>Use Domain Admin Access</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Issue the request as a domain administrator. If set to true, the requester is granted access if they are an administrator of the domain to which the Team Drive belongs.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>alt</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>JSON</p></li><li><p>MEDIA</p></li></ul></div></div></td><td><p>Data format for the response.</p></td><td></td><td></td></tr><tr><td><p>fields</p></td><td><div><div><p>String</p></div></div></td><td><p>Selector specifying which fields to include in a partial response.</p></td><td></td><td></td></tr><tr><td><p>Body</p></td><td><div><div><p>Any</p></div></div></td><td><p>The content to use.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configures how Mule processes streams. Repeatable streams are the default behavior.</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom query parameters to include in the request. The specified query parameters are merged with the default query parameters that are specified in the configuration.</p></td><td></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom headers to include in the request. The specified custom headers are merged with the default headers that are specified in the configuration.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for requests to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit for the <strong>Response Timeout</strong> field.</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><div><div><p>Specifies how the connector streams request content to the remote service:</p></div><div><ul><li><p><code>AUTO</code> (default)</p><div><p>Connector automatically uses the best streaming strategy based on the request content.</p></div></li><li><p><code>ALWAYS</code></p><div><p>Connector always streams the request content.</p></div></li><li><p><code>NEVER</code></p><div><p>Connector does not stream the request content.</p></div></li></ul></div></div></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong>.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Configurations](#Config)

### Throws

- GOOGLE-DRIVE:BAD\_REQUEST

- GOOGLE-DRIVE:CLIENT\_ERROR

- GOOGLE-DRIVE:CONNECTIVITY

- GOOGLE-DRIVE:INTERNAL\_SERVER\_ERROR

- GOOGLE-DRIVE:NOT\_ACCEPTABLE

- GOOGLE-DRIVE:NOT\_FOUND

- GOOGLE-DRIVE:RETRY\_EXHAUSTED

- GOOGLE-DRIVE:SERVER\_ERROR

- GOOGLE-DRIVE:SERVICE\_UNAVAILABLE

- GOOGLE-DRIVE:TIMEOUT

- GOOGLE-DRIVE:TOO\_MANY\_REQUESTS

- GOOGLE-DRIVE:UNAUTHORIZED

- GOOGLE-DRIVE:UNSUPPORTED\_MEDIA\_TYPE

## Unauthorize

`<google-drive:unauthorize>`

Deletes all the access token information of a given resource owner ID so that it’s impossible to
execute any operation for that user without doing the authorization dance again

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Resource Owner Id</p></td><td><div><div><p>String</p></div></div></td><td><p>The ID of the resource owner which access should be invalidated</p></td><td></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr></tbody></table>

### For Configurations

- [Configurations](#Config)

## Types

### Default Header

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Key</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr></tbody></table>

### Default Query Param

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Key</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr></tbody></table>

### Proxy

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Host</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Port</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Username</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Password</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Non Proxy Hosts</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Tls

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Enabled Protocols</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>A comma-separated list of protocols enabled for this context.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Enabled Cipher Suites</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>A comma-separated list of cipher suites enabled for this context.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Trust Store</strong></p></td><td><div><div><p><a href="#TrustStore">Trust Store</a></p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Key Store</strong></p></td><td><div><div><p><a href="#KeyStore">Key Store</a></p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Revocation Check</strong></p></td><td><div><div><ul><li><p><a href="#StandardRevocationCheck">Standard Revocation Check</a></p></li><li><p><a href="#CustomOcspResponder">Custom Ocsp Responder</a></p></li><li><p><a href="#CrlFile">Crl File</a></p></li></ul></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Trust Store

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Path</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The location (which will be resolved relative to the current classpath and file system, if possible) of the trust store.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Password</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The password used to protect the trust store.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Type</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The type of store used.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Algorithm</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The algorithm used by the trust store.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Insecure</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>If true, no certificate validations will be performed, rendering connections vulnerable to attacks. Use at your own risk.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Key Store

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Path</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The location (which will be resolved relative to the current classpath and file system, if possible) of the key store.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Type</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The type of store used.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Alias</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>When the key store contains many private keys, this attribute indicates the alias of the key that should be used. If not defined, the first key in the file will be used by default.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Key Password</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The password used to protect the private key.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Password</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The password used to protect the key store.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Algorithm</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The algorithm used by the key store.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Standard Revocation Check

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Only End Entities</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Only verify the last element of the certificate chain.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Prefer Crls</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Try CRL instead of OCSP first.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>No Fallback</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Do not use the secondary checking method (the one not selected before).</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Soft Fail</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Avoid verification failure when the revocation server can not be reached or is busy.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Custom Ocsp Responder

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Url</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The URL of the OCSP responder.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Cert Alias</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Alias of the signing certificate for the OCSP response (must be in the trust store), if present.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Crl File

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Path</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The path to the CRL file.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Reconnection

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Fails Deployment</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>When the application is deployed, a connectivity test is performed on all connectors. If set to true, deployment fails if the test doesn’t pass after exhausting the associated reconnection strategy.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>The reconnection strategy to use.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Reconnect

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Frequency</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>How often in milliseconds to reconnect</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Blocking</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>If false, the reconnection strategy will run in a separate, non-blocking thread</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Count</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>How many reconnection attempts to make.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Reconnect Forever

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Frequency</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>How often in milliseconds to reconnect</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Blocking</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>If false, the reconnection strategy will run in a separate, non-blocking thread</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Expiration Policy

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Max Idle Time</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>A scalar time value for the maximum amount of time a dynamic configuration instance should be allowed to be idle before it’s considered eligible for expiration</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Time Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><div><div><p>A time unit that qualifies the maxIdleTime attribute</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Http Response Attributes

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Status Code</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Headers</strong></p></td><td><div><div><p>Object</p></div></div></td><td><div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Reason Phrase</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr></tbody></table>

### Repeatable In Memory Stream

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Initial Buffer Size</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The amount of memory that will be allocated to consume the stream and provide random access to it. If the stream contains more data than can be fit into this buffer, then the buffer expands according to the bufferSizeIncrement attribute, with an upper limit of maxInMemorySize.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Buffer Size Increment</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>This is by how much the buffer size expands if it exceeds its initial size. Setting a value of zero or lower means that the buffer should not expand, meaning that a STREAM_MAXIMUM_SIZE_EXCEEDED error is raised when the buffer gets full.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Max Buffer Size</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The maximum amount of memory to use. If more than that is used then a STREAM_MAXIMUM_SIZE_EXCEEDED error is raised. A value lower than or equal to zero means no limit.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Buffer Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>BYTE</p></li><li><p>KB</p></li><li><p>MB</p></li><li><p>GB</p></li></ul></div></div></td><td><div><div><p>The unit in which all these attributes are expressed</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Repeatable File Store Stream

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>In Memory Size</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Defines the maximum memory that the stream should use to keep data in memory. If more than that is consumed content on the disk is buffered.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Buffer Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>BYTE</p></li><li><p>KB</p></li><li><p>MB</p></li><li><p>GB</p></li></ul></div></div></td><td><div><div><p>The unit in which maxInMemorySize is expressed</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Redelivery Policy

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Max Redelivery Count</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The maximum number of times a message can be redelivered and processed unsuccessfully before triggering process-failed-message</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Message Digest Algorithm</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The secure hashing algorithm to use. If not set, the default is SHA-256.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Message Identifier</strong></p></td><td><div><div><p><a href="#RedeliveryPolicyMessageIdentifier">Redelivery Policy Message Identifier</a></p></div></div></td><td><div><div><p>Defines which strategy is used to identify the messages.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Object Store</strong></p></td><td><div><div><p>ObjectStore</p></div></div></td><td><div><div><p>The object store where the redelivery counter for each message is stored.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Redelivery Policy Message Identifier

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Use Secure Hash</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Whether to use a secure hash algorithm to identify a redelivered message.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Id Expression</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Defines one or more expressions to use to determine when a message has been redelivered. This property may only be set if useSecureHash is false.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Repeatable In Memory Iterable

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Initial Buffer Size</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The number of instances to initially keep in memory to consume the stream and provide random access to it. If the stream contains more data than can fit into this buffer, then the buffer expands according to the bufferSizeIncrement attribute, with an upper limit of maxInMemorySize. Default value is 100 instances.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Buffer Size Increment</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>This is by how much the buffer size expands if it exceeds its initial size. Setting a value of zero or lower means that the buffer should not expand, meaning that a STREAM_MAXIMUM_SIZE_EXCEEDED error is raised when the buffer gets full. Default value is 100 instances.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Max Buffer Size</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The maximum amount of memory to use. If more than that is used then a STREAM_MAXIMUM_SIZE_EXCEEDED error is raised. A value lower than or equal to zero means no limit.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Repeatable File Store Iterable

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>In Memory Objects</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The maximum amount of instances to keep in memory. If more than that is required, content on the disk is buffered.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Buffer Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>BYTE</p></li><li><p>KB</p></li><li><p>MB</p></li><li><p>GB</p></li></ul></div></div></td><td><div><div><p>The unit in which maxInMemorySize is expressed</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>
