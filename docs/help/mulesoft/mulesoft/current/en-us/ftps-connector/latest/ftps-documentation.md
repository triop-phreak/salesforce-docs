---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 46d4e6177b269a097cf671a1c5cba8a0f539f8c23aaf2f5b731d3edad8db9d28
title: FTPS Connector 3.0 Reference
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/ftps-connector/latest/ftps-documentation.md
canonical_url: https://docs.mulesoft.com/ftps-connector/latest/ftps-documentation
source_site: docs.mulesoft.com
content_type: documentation
content_hash: acc0c7379d0cfdc7fd97b506aca714d0461d0b4705e925c1f7af4fa15dc03d0d
description: MuleSoft Documentation Site
products:
  - FTPS Connector
release: "3.0"
latest: true
---
---
product: FTPS Connector
version: 3.0
is-latest-version: true
---

# FTPS Connector 3.0 Reference

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Support Category:
[Premium](https://www.salesforce.com/en-us/wp-content/uploads/sites/4/documents/legal/Agreements/versioning-back-support-policy.pdf)

Anypoint Connector for FTPS (FTPS Connector) enables you to manipulate files in an FTPS server.

## Configurations

---

### Config

Default configuration

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Name</p></td><td><p>String</p></td><td><p>The name for this configuration. Connectors reference the configuration with this name.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Connection</p></td><td><div><div><p><a href="#Config_Connection">FTPS Connection</a></p></div></div></td><td><p>The connection types that can be provided to this configuration.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Time Between Size Check</p></td><td><div><div><p>Number</p></div></div></td><td><p>Wait time between size checks to determine if a file is ready to be read. This allows a file write to complete before processing. If no value is provided, the check will not be performed. When enabled, Mule performs two size checks waiting the specified time between calls. If both checks return the same value, the file is ready to be read. This attribute works in tandem with <strong>Time Between Size Check Time Unit</strong>.</p></td><td></td><td></td></tr><tr><td><p>Time Between Size Check Time Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>A TimeUnit which qualifies <strong>Time Between Size Check</strong>. Defaults to SECONDS. In FTPS Connector 2.x, the default was MILLISECONDS.</p></td><td><p>SECONDS</p></td><td></td></tr><tr><td><p>Name</p></td><td><div><div><p>String</p></div></div></td><td><p>The identifier of this element used to reference it in other components</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Expiration Policy</p></td><td><div><div><p><a href="#ExpirationPolicy">Expiration Policy</a></p></div></div></td><td><p>Configures the minimum amount of time that a dynamic configuration instance can remain idle before the runtime considers it eligible for expiration. This does not mean that the platform will expire the instance at the exact moment that it becomes eligible. The runtime will actually purge the instances when it sees it fit.</p></td><td></td><td></td></tr></tbody></table>

#### Connection Types

##### FTPS Connection

Connection provider to connect against an FTP server over SSL

###### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Working Directory</p></td><td><div><div><p>String</p></div></div></td><td><p>The directory to be considered as the root of every relative path used with this connector. If not provided, it will default to the remote server default.</p></td><td></td><td></td></tr><tr><td><p>Passive</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Whether to use passive mode. Set to false to switch to active mode. Defaults to true.</p></td><td><p>true</p></td><td></td></tr><tr><td><p>Enable Remote Verification</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Enable/disable verification that the remote host taking part of a data connection is the same as the host to which the control connection is attached.</p></td><td><p>true</p></td><td></td></tr><tr><td><p>Control Encoding</p></td><td><div><div><p>String</p></div></div></td><td><p>Set the control encoding to use in the control channel with the remote server. This does NOT set the encoding for the content of the files to be transferred. Known control encodings: ISO-8859-1 UTF-8</p></td><td><p>ISO-8859-1</p></td><td></td></tr><tr><td><p>Transfer Mode</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>BINARY</p></li><li><p>ASCII</p></li></ul></div></div></td><td><p>The transfer mode to be used. Currently BINARY and ASCII are supported. Defaults to BINARY</p></td><td><p>BINARY</p></td><td></td></tr><tr><td><p>Proxy Configuration</p></td><td><div><div><p>One of:</p></div><div><ul><li><p><a href="#HttpTunnelProxy">Http Tunnel Proxy</a></p></li><li><p><a href="#HttpsTunnelProxy">Https Tunnel Proxy</a></p></li></ul></div></div></td><td><p>HTTP or HTTPS tunnel proxy through which the connection to the FTPS server is established. If not provided, the connector connects directly to the server.</p></td><td></td><td></td></tr><tr><td><p>Ftps Mode</p></td><td><div><div><p>One of:</p></div><div><ul><li><p><a href="#FtpsExplicitMode">Ftps Explicit Mode</a></p></li><li><p><a href="#FtpsImplicitMode">Ftps Implicit Mode</a></p></li></ul></div></div></td><td><p>The FTPS mode used to secure the connection: explicit (the connection starts in plain text and is upgraded to TLS) or implicit (TLS is used from the start, usually on port 990). Defaults to explicit mode.</p></td><td></td><td></td></tr><tr><td><p>TLS Configuration</p></td><td><div><div><p><a href="#Tls">Tls</a></p></div></div></td><td><p>TLS context used to establish the FTPS connection</p></td><td></td><td></td></tr><tr><td><p>Connection Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>A scalar value representing the amount of time to wait before a connection attempt times out. This attribute works in tandem with <strong>Connection Timeout Time Unit</strong>. Defaults to 10</p></td><td><p>10</p></td><td></td></tr><tr><td><p>Connection Timeout Time Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>A TimeUnit which qualifies <strong>Connection Timeout</strong>. Defaults to SECONDS</p></td><td><p>SECONDS</p></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>A scalar value representing the amount of time to wait before a request for data times out. This attribute works in tandem with <strong>Response Timeout Time Unit</strong>. Defaults to 10</p></td><td><p>10</p></td><td></td></tr><tr><td><p>Response Timeout Time Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>A TimeUnit which qualifies <strong>Response Timeout</strong>. Defaults to SECONDS</p></td><td><p>SECONDS</p></td><td></td></tr><tr><td><p>Host</p></td><td><div><div><p>String</p></div></div></td><td><p>The FTP server host, such as www.mulesoft.com, localhost, or 192.168.0.1, etc</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Port</p></td><td><div><div><p>Number</p></div></div></td><td><p>The port number of the FTP server to connect</p></td><td><p>21</p></td><td></td></tr><tr><td><p>Username</p></td><td><div><div><p>String</p></div></div></td><td><p>Username for the FTP Server. Required if the server is authenticated.</p></td><td></td><td></td></tr><tr><td><p>Password</p></td><td><div><div><p>String</p></div></div></td><td><p>Password for the FTP Server. Required if the server is authenticated.</p></td><td></td><td></td></tr><tr><td><p>Reconnection</p></td><td><div><div><p><a href="#Reconnection">Reconnection</a></p></div></div></td><td><p>When the application is deployed, a connectivity test is performed on all connectors. If set to true, deployment will fail if the test doesn’t pass after exhausting the associated reconnection strategy</p></td><td></td><td></td></tr><tr><td><p>Pooling Profile</p></td><td><div><div><p><a href="#PoolingProfile">Pooling Profile</a></p></div></div></td><td><p>Characteristics of the connection pool</p></td><td></td><td></td></tr></tbody></table>

#### Associated Operations

- [Copy](#Copy)

- [Create Directory](#CreateDirectory)

- [Delete](#Delete)

- [List](#List)

- [Move](#Move)

- [Read](#Read)

- [Rename](#Rename)

- [Write](#Write)

#### Associated Sources

- [On New or Updated File](#Listener)

## Operations

## Copy

`<ftps:copy>`

Copies the file at the sourcePath into the targetPath. If targetPath doesn’t exist, and neither does
its parent, then an attempt will be made to create depending on the value of the createParentFolder
argument. If such argument is false, then a FTPS:ILLEGAL\_PATH will be thrown. If the target file
already exists, then it will be overwritten if the overwrite argument is true. Otherwise,
FTPS:FILE\_ALREADY\_EXISTS error will be thrown. As for the sourcePath, it can either be a file or a
directory. If it points to a directory, then it will be copied recursively.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Source Path</p></td><td><div><div><p>String</p></div></div></td><td><p>the path to the file to be copied</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Target Path</p></td><td><div><div><p>String</p></div></div></td><td><p>the target directory where the file is going to be copied</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Create Parent Directories</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>whether or not to attempt creating any parent directories which don’t exists.</p></td><td><p>true</p></td><td></td></tr><tr><td><p>Overwrite</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>whether or not overwrite the file if the target destination already exists.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Rename To</p></td><td><div><div><p>String</p></div></div></td><td><p>copied file’s new name. If not provided, original file name will be kept.</p></td><td></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to be used to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Error Mappings</p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><p>Set of error mappings</p></td><td></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### For Configurations

- [Config](#Config)

### Throws

- FTPS:ACCESS\_DENIED

- FTPS:CONNECTIVITY

- FTPS:FILE\_ALREADY\_EXISTS

- FTPS:ILLEGAL\_PATH

- FTPS:RETRY\_EXHAUSTED

## Create Directory

`<ftps:create-directory>`

Creates a new directory on directoryPath

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Directory Path</p></td><td><div><div><p>String</p></div></div></td><td><p>the new directory’s name</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to be used to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Error Mappings</p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><p>Set of error mappings</p></td><td></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### For Configurations

- [Config](#Config)

### Throws

- FTPS:ACCESS\_DENIED

- FTPS:CONNECTIVITY

- FTPS:FILE\_ALREADY\_EXISTS

- FTPS:ILLEGAL\_PATH

- FTPS:RETRY\_EXHAUSTED

## Delete

`<ftps:delete>`

Deletes the file pointed by path, provided that it’s not locked

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Path</p></td><td><div><div><p>String</p></div></div></td><td><p>the path to the file to be deleted</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to be used to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Error Mappings</p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><p>Set of error mappings</p></td><td></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### For Configurations

- [Config](#Config)

### Throws

- FTPS:ACCESS\_DENIED

- FTPS:CONNECTIVITY

- FTPS:FILE\_LOCK

- FTPS:ILLEGAL\_PATH

- FTPS:RETRY\_EXHAUSTED

## List

`<ftps:list>`

Lists all the files in the directoryPath which match the given matcher. If the listing encounters a
directory, the output list will include its contents depending on the value of the recursive
parameter.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Directory Path</p></td><td><div><div><p>String</p></div></div></td><td><p>the path to the directory to be listed</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Recursive</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>whether to include the contents of sub-directories. Defaults to false.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>File Matching Rules</p></td><td><div><div><p><a href="#Matcher">Matcher</a></p></div></div></td><td><p>a matcher used to filter the output list</p></td><td></td><td></td></tr><tr><td><p>Output Mime Type</p></td><td><div><div><p>String</p></div></div></td><td><p>The mime type of the payload that this operation outputs.</p></td><td></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to be used to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryIterable">Repeatable In Memory Iterable</a></p></li><li><p><a href="#RepeatableFileStoreIterable">Repeatable File Store Iterable</a></p></li><li><p>non-repeatable-iterable</p></li></ul></div></div></td><td><p>Configure if repeatable streams should be used and their behaviour</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable on which the operation’s output will be placed</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression that will be evaluated against the operation’s output and the outcome of that expression will be stored in the target variable</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Error Mappings</p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><p>Set of error mappings</p></td><td></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p><strong>Type</strong></p></td><td><div><div><p>Array of Message of [String] payload and [<a href="#FtpsFileAttributes">Ftps File Attributes</a>] attributes</p></div></div></td></tr></tbody></table>

### For Configurations

- [Config](#Config)

### Throws

- FTPS:ACCESS\_DENIED

- FTPS:CONNECTIVITY

- FTPS:ILLEGAL\_PATH

- FTPS:RETRY\_EXHAUSTED

## Move

`<ftps:move>`

Moves the file at the sourcePath into the targetPath. If targetPath doesn’t exist, and neither does
its parent, then an attempt will be made to create depending on the value of the createParentFolder
argument. If such argument is false, then a FTPS:ILLEGAL\_PATH will be thrown. If the target file
already exists, then it will be overwritten if the overwrite argument is true. Otherwise,
FTPS:FILE\_ALREADY\_EXISTS error will be thrown. As for the sourcePath, it can either be a file or a
directory. If it points to a directory, then it will be moved recursively.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Source Path</p></td><td><div><div><p>String</p></div></div></td><td><p>the path to the file to be moved</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Target Path</p></td><td><div><div><p>String</p></div></div></td><td><p>the target directory</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Create Parent Directories</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>whether or not to attempt creating any parent directories which don’t exists.</p></td><td><p>true</p></td><td></td></tr><tr><td><p>Overwrite</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>whether or not overwrite the file if the target destination already exists.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Rename To</p></td><td><div><div><p>String</p></div></div></td><td><p>moved file’s new name. If not provided, original file name will be kept.</p></td><td></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to be used to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Error Mappings</p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><p>Set of error mappings</p></td><td></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### For Configurations

- [Config](#Config)

### Throws

- FTPS:ACCESS\_DENIED

- FTPS:CONNECTIVITY

- FTPS:FILE\_ALREADY\_EXISTS

- FTPS:ILLEGAL\_PATH

- FTPS:RETRY\_EXHAUSTED

## Read

`<ftps:read>`

Obtains the content and metadata of a file at a given path. The operation itself returns a Message
which payload is a InputStream with the file’s content, and the metadata is represent as a
[Ftps File Attributes](#FtpsFileAttributes) object that’s placed as the message
Message#getAttributes() attributes. If the lock parameter is set to true, then a file system level
lock will be placed on the file until the input stream this operation returns is closed or fully
consumed. Because the lock is actually provided by the host file system, its behavior might change
depending on the mounted drive and the operation system on which mule is running. Take that into
consideration before blindly relying on this lock. This method also makes a best effort to determine
the mime type of the file being read. The file’s extension will be used to make an educated guess on
the file’s mime type. The user also has the chance to force the output encoding and mimeType through
the outputEncoding and outputMimeType optional parameters.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>File Path</p></td><td><div><div><p>String</p></div></div></td><td><p>the path to the file to be read</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Lock</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>whether or not to lock the file. Defaults to false.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Time Between Size Check</p></td><td><div><div><p>Number</p></div></div></td><td><p>Wait time between size checks to determine if a file is ready to be read. This attribute works in tandem with <strong>Time Between Size Check Time Unit</strong>. Overrides the value set in the connector configuration. If not set, the configuration value is used.</p></td><td></td><td></td></tr><tr><td><p>Time Between Size Check Time Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit that qualifies <strong>Time Between Size Check</strong>. Overrides the value set in the connector configuration. If not set, the configuration value is used.</p></td><td></td><td></td></tr><tr><td><p>Output Mime Type</p></td><td><div><div><p>String</p></div></div></td><td><p>The mime type of the payload that this operation outputs.</p></td><td></td><td></td></tr><tr><td><p>Output Encoding</p></td><td><div><div><p>String</p></div></div></td><td><p>The encoding of the payload that this operation outputs.</p></td><td></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to be used to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configure if repeatable streams should be used and their behaviour</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable on which the operation’s output will be placed</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression that will be evaluated against the operation’s output and the outcome of that expression will be stored in the target variable</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Error Mappings</p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><p>Set of error mappings</p></td><td></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p><strong>Type</strong></p></td><td><div><div><p>Binary</p></div></div></td></tr><tr><td><p><strong>Attributes Type</strong></p></td><td><div><div><p><a href="#FtpsFileAttributes">Ftps File Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Config](#Config)

### Throws

- FTPS:ACCESS\_DENIED

- FTPS:CONNECTIVITY

- FTPS:FILE\_LOCK

- FTPS:ILLEGAL\_PATH

- FTPS:RETRY\_EXHAUSTED

## Rename

`<ftps:rename>`

Renames the file pointed by path to the name provided on the to parameter. The to argument should
not contain any path separator. FTPS:ILLEGAL\_PATH will be thrown if this precondition is not
honored.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Path</p></td><td><div><div><p>String</p></div></div></td><td><p>the path to the file to be renamed</p></td><td></td><td><p>x</p></td></tr><tr><td><p>New Name</p></td><td><div><div><p>String</p></div></div></td><td><p>the file’s new name</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Overwrite</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>whether or not overwrite the file if the target destination already exists.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to be used to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Error Mappings</p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><p>Set of error mappings</p></td><td></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### For Configurations

- [Config](#Config)

### Throws

- FTPS:ACCESS\_DENIED

- FTPS:CONNECTIVITY

- FTPS:FILE\_ALREADY\_EXISTS

- FTPS:ILLEGAL\_PATH

- FTPS:RETRY\_EXHAUSTED

## Write

`<ftps:write>`

Writes the content into the file pointed by path. If the directory on which the file is attempting
to be written doesn’t exist, then the operation will either throw FTPS:ILLEGAL\_PATH error or create
such folder depending on the value of the createParentDirectory. If the file itself already exists,
then the behavior depends on the supplied mode. This operation also supports locking support
depending on the value of the lock argument, but following the same rules and considerations as
described in the read operation.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Path</p></td><td><div><div><p>String</p></div></div></td><td><p>the path of the file to be written</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Content</p></td><td><div><div><p>Any</p></div></div></td><td><p>the content to be written into the file. Defaults to the current Message payload</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Create Parent Directories</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>whether or not to attempt creating any parent directories which don’t exists.</p></td><td><p>true</p></td><td></td></tr><tr><td><p>Lock</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>whether or not to lock the file. Defaults to false</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Write Mode</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>OVERWRITE</p></li><li><p>APPEND</p></li><li><p>CREATE_NEW</p></li></ul></div></div></td><td><p>a FileWriteMode. Defaults to OVERWRITE</p></td><td><p>OVERWRITE</p></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to be used to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Error Mappings</p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><p>Set of error mappings</p></td><td></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### For Configurations

- [Config](#Config)

### Throws

- FTPS:ACCESS\_DENIED

- FTPS:CONNECTIVITY

- FTPS:FILE\_ALREADY\_EXISTS

- FTPS:FILE\_DOESNT\_EXIST

- FTPS:FILE\_LOCK

- FTPS:ILLEGAL\_CONTENT

- FTPS:ILLEGAL\_PATH

- FTPS:RETRY\_EXHAUSTED

## Sources

## On New or Updated File

`<ftps:listener>`

Polls a directory looking for files that have been created on it. One message will be generated for
each file that is found. The key part of this functionality is how to determine that a file is
actually new. There’re three strategies for that: Set the autoDelete parameter to true: This will
delete each processed file after it has been processed, causing all files obtained in the next poll
to be necessarily new Set moveToDirectory parameter: This will move each processed file to a
different directory after it has been processed, achieving the same effect as autoDelete but without
loosing the file Use the watermarkEnabled parameter to only pick files that have been created or
updated after the last poll was executed. A matcher can also be used for additional filtering of
files.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Directory</p></td><td><div><div><p>String</p></div></div></td><td><p>The directory on which polled files are contained</p></td><td></td><td></td></tr><tr><td><p>Recursive</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Whether to also read files in subdirectories.</p></td><td><p>true</p></td><td></td></tr><tr><td><p>Matcher</p></td><td><div><div><p><a href="#Matcher">Matcher</a></p></div></div></td><td><p>A matcher used to filter events on files which do not meet the matcher’s criteria</p></td><td></td><td></td></tr><tr><td><p>Watermark Enabled</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Controls whether to do watermarking, and if so, if the watermark should consider the file’s modification or creation timestamps</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Time Between Size Check</p></td><td><div><div><p>Number</p></div></div></td><td><p>Wait time between size checks to determine if a file is ready to be read. This allows a file write to complete before processing. You can disable this feature by omitting a value. When enabled, Mule performs two size checks waiting the specified time between calls. If both checks return the same value, the file is ready to be read. Overrides the value set in the connector configuration. If not set, the configuration value is used.</p></td><td></td><td></td></tr><tr><td><p>Time Between Size Check Time Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>A TimeUnit which qualifies <strong>Time Between Size Check</strong>. Overrides the value set in the connector configuration. If not set, the configuration value is used.</p></td><td></td><td></td></tr><tr><td><p>Output Mime Type</p></td><td><div><div><p>String</p></div></div></td><td><p>The mime type of the payload that this operation outputs.</p></td><td></td><td></td></tr><tr><td><p>Output Encoding</p></td><td><div><div><p>String</p></div></div></td><td><p>The encoding of the payload that this operation outputs.</p></td><td></td><td></td></tr><tr><td><p>Primary Node Only</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Whether this source should only be executed on the primary node when running in Cluster</p></td><td><p>true</p></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to be used to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Scheduling Strategy</p></td><td><div><div><p>SchedulingStrategy</p></div></div></td><td><p>Configures the scheduler that triggers the polling</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configure if repeatable streams should be used and their behaviour</p></td><td></td><td></td></tr><tr><td><p>Redelivery Policy</p></td><td><div><div><p><a href="#RedeliveryPolicy">Redelivery Policy</a></p></div></div></td><td><p>Defines a policy for processing the redelivery of the same message</p></td><td></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr><tr><td><p>Auto Delete</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Whether each file should be deleted after processing or not</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Move To Directory</p></td><td><div><div><p>String</p></div></div></td><td><p>If provided, each processed file will be moved to a directory pointed by this path.</p></td><td></td><td></td></tr><tr><td><p>Rename To</p></td><td><div><div><p>String</p></div></div></td><td><p>This parameter works in tandem with moveToDirectory. Use this parameter to enter the name under which the file should be moved. Do not set this parameter if moveToDirectory hasn’t been set as well.</p></td><td></td><td></td></tr><tr><td><p>Apply Post Action When Failed</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Whether any of the post actions (autoDelete and moveToDirectory) should also be applied in case the file failed to be processed. If set to false, no failed files will be moved nor deleted.</p></td><td><p>true</p></td><td></td></tr><tr><td><p>Overwrite</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Enables you to overwrite the target file when the destination file has the same name</p></td><td><p>false</p></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p><strong>Type</strong></p></td><td><div><div><p>Any</p></div></div></td></tr><tr><td><p><strong>Attributes Type</strong></p></td><td><div><div><p><a href="#FtpsFileAttributes">Ftps File Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Config](#Config)

## Types

### Tls

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Enabled Protocols</p></td><td><div><div><p>String</p></div></div></td><td><p>A comma separated list of protocols enabled for this context.</p></td><td></td><td></td></tr><tr><td><p>Enabled Cipher Suites</p></td><td><div><div><p>String</p></div></div></td><td><p>A comma separated list of cipher suites enabled for this context.</p></td><td></td><td></td></tr><tr><td><p>Trust Store</p></td><td><div><div><p><a href="#TrustStore">Trust Store</a></p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Key Store</p></td><td><div><div><p><a href="#KeyStore">Key Store</a></p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Revocation Check</p></td><td><div><div><ul><li><p><a href="#StandardRevocationCheck">Standard Revocation Check</a></p></li><li><p><a href="#CustomOcspResponder">Custom Ocsp Responder</a></p></li><li><p><a href="#CrlFile">Crl File</a></p></li></ul></div></div></td><td></td><td></td><td></td></tr></tbody></table>

### Trust Store

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Path</p></td><td><div><div><p>String</p></div></div></td><td><p>The location (which will be resolved relative to the current classpath and file system, if possible) of the trust store.</p></td><td></td><td></td></tr><tr><td><p>Password</p></td><td><div><div><p>String</p></div></div></td><td><p>The password used to protect the trust store.</p></td><td></td><td></td></tr><tr><td><p>Type</p></td><td><div><div><p>String</p></div></div></td><td><p>The type of store used.</p></td><td></td><td></td></tr><tr><td><p>Algorithm</p></td><td><div><div><p>String</p></div></div></td><td><p>The algorithm used by the trust store.</p></td><td></td><td></td></tr><tr><td><p>Insecure</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>If true, no certificate validations will be performed, rendering connections vulnerable to attacks. Use at your own risk.</p></td><td></td><td></td></tr></tbody></table>

### Key Store

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Path</p></td><td><div><div><p>String</p></div></div></td><td><p>The location (which will be resolved relative to the current classpath and file system, if possible) of the key store.</p></td><td></td><td></td></tr><tr><td><p>Type</p></td><td><div><div><p>String</p></div></div></td><td><p>The type of store used.</p></td><td></td><td></td></tr><tr><td><p>Alias</p></td><td><div><div><p>String</p></div></div></td><td><p>When the key store contains many private keys, this attribute indicates the alias of the key that should be used. If not defined, the first key in the file will be used by default.</p></td><td></td><td></td></tr><tr><td><p>Key Password</p></td><td><div><div><p>String</p></div></div></td><td><p>The password used to protect the private key.</p></td><td></td><td></td></tr><tr><td><p>Password</p></td><td><div><div><p>String</p></div></div></td><td><p>The password used to protect the key store.</p></td><td></td><td></td></tr><tr><td><p>Algorithm</p></td><td><div><div><p>String</p></div></div></td><td><p>The algorithm used by the key store.</p></td><td></td><td></td></tr></tbody></table>

### Standard Revocation Check

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Only End Entities</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Only verify the last element of the certificate chain.</p></td><td></td><td></td></tr><tr><td><p>Prefer Crls</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Try CRL instead of OCSP first.</p></td><td></td><td></td></tr><tr><td><p>No Fallback</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Do not use the secondary checking method (the one not selected before).</p></td><td></td><td></td></tr><tr><td><p>Soft Fail</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Avoid verification failure when the revocation server can not be reached or is busy.</p></td><td></td><td></td></tr></tbody></table>

### Custom Ocsp Responder

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Url</p></td><td><div><div><p>String</p></div></div></td><td><p>The URL of the OCSP responder.</p></td><td></td><td></td></tr><tr><td><p>Cert Alias</p></td><td><div><div><p>String</p></div></div></td><td><p>Alias of the signing certificate for the OCSP response (must be in the trust store), if present.</p></td><td></td><td></td></tr></tbody></table>

### Crl File

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Path</p></td><td><div><div><p>String</p></div></div></td><td><p>The path to the CRL file.</p></td><td></td><td></td></tr></tbody></table>

### Reconnection

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Fails Deployment</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>When the application is deployed, a connectivity test is performed on all connectors. If set to true, deployment will fail if the test doesn’t pass after exhausting the associated reconnection strategy</p></td><td></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>The reconnection strategy to use</p></td><td></td><td></td></tr></tbody></table>

### Reconnect

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Frequency</p></td><td><div><div><p>Number</p></div></div></td><td><p>How often (in ms) to reconnect</p></td><td></td><td></td></tr><tr><td><p>Blocking</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>If false, the reconnection strategy will run in a separate, non-blocking thread</p></td><td></td><td></td></tr><tr><td><p>Count</p></td><td><div><div><p>Number</p></div></div></td><td><p>How many reconnection attempts to make</p></td><td></td><td></td></tr></tbody></table>

### Reconnect Forever

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Frequency</p></td><td><div><div><p>Number</p></div></div></td><td><p>How often (in ms) to reconnect</p></td><td></td><td></td></tr><tr><td><p>Blocking</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>If false, the reconnection strategy will run in a separate, non-blocking thread</p></td><td></td><td></td></tr></tbody></table>

### Pooling Profile

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Max Active</p></td><td><div><div><p>Number</p></div></div></td><td><p>Controls the maximum number of Mule components that can be borrowed from a session at one time. When set to a negative value, there is no limit to the number of components that may be active at one time. When maxActive is exceeded, the pool is said to be exhausted.</p></td><td></td><td></td></tr><tr><td><p>Max Idle</p></td><td><div><div><p>Number</p></div></div></td><td><p>Controls the maximum number of Mule components that can sit idle in the pool at any time. When set to a negative value, there is no limit to the number of Mule components that may be idle at one time.</p></td><td></td><td></td></tr><tr><td><p>Max Wait</p></td><td><div><div><p>Number</p></div></div></td><td><p>Specifies the number of milliseconds to wait for a pooled component to become available when the pool is exhausted and the exhaustedAction is set to WHEN_EXHAUSTED_WAIT.</p></td><td></td><td></td></tr><tr><td><p>Min Eviction Millis</p></td><td><div><div><p>Number</p></div></div></td><td><p>Determines the minimum amount of time an object may sit idle in the pool before it is eligible for eviction. When non-positive, no objects will be evicted from the pool due to idle time alone.</p></td><td></td><td></td></tr><tr><td><p>Eviction Check Interval Millis</p></td><td><div><div><p>Number</p></div></div></td><td><p>Specifies the number of milliseconds between runs of the object evictor. When non-positive, no object evictor is executed.</p></td><td></td><td></td></tr><tr><td><p>Exhausted Action</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>WHEN_EXHAUSTED_GROW</p></li><li><p>WHEN_EXHAUSTED_WAIT</p></li><li><p>WHEN_EXHAUSTED_FAIL</p></li></ul></div></div></td><td><p>Specifies the behavior of the Mule component pool when the pool is exhausted. Possible values are: "WHEN_EXHAUSTED_FAIL", which will throw a NoSuchElementException, "WHEN_EXHAUSTED_WAIT", which will block by invoking Object.wait(long) until a new or idle object is available, or WHEN_EXHAUSTED_GROW, which will create a new Mule instance and return it, essentially making maxActive meaningless. If a positive maxWait value is supplied, it will block for at most that many milliseconds, after which a NoSuchElementException will be thrown. If maxThreadWait is a negative value, it will block indefinitely.</p></td><td></td><td></td></tr><tr><td><p>Initialisation Policy</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>INITIALISE_NONE</p></li><li><p>INITIALISE_ONE</p></li><li><p>INITIALISE_ALL</p></li></ul></div></div></td><td><p>Determines how components in a pool should be initialized. The possible values are: INITIALISE_NONE (will not load any components into the pool on startup), INITIALISE_ONE (will load one initial component into the pool on startup), or INITIALISE_ALL (will load all components in the pool on startup)</p></td><td></td><td></td></tr><tr><td><p>Disabled</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Whether pooling should be disabled</p></td><td></td><td></td></tr></tbody></table>

### Expiration Policy

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Max Idle Time</p></td><td><div><div><p>Number</p></div></div></td><td><p>A scalar time value for the maximum amount of time a dynamic configuration instance should be allowed to be idle before it’s considered eligible for expiration</p></td><td></td><td></td></tr><tr><td><p>Time Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>A time unit that qualifies the maxIdleTime attribute</p></td><td></td><td></td></tr></tbody></table>

### Ftps File Attributes

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Directory</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Whether the entry is a directory</p></td><td></td><td></td></tr><tr><td><p>Name</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of the file, without its parent path</p></td><td></td><td></td></tr><tr><td><p>Path</p></td><td><div><div><p>String</p></div></div></td><td><p>The normalized full path of the file on the FTPS server, as given by the caller</p></td><td></td><td></td></tr><tr><td><p>Regular File</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Whether the entry is a regular file</p></td><td></td><td></td></tr><tr><td><p>Size</p></td><td><div><div><p>Number</p></div></div></td><td><p>The size of the file in bytes</p></td><td></td><td></td></tr><tr><td><p>Symbolic Link</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Whether the entry is a symbolic link</p></td><td></td><td></td></tr><tr><td><p>Timestamp</p></td><td><div><div><p>DateTime</p></div></div></td><td><p>The last time the file was modified, or null if the server does not provide it</p></td><td></td><td></td></tr></tbody></table>

### Matcher

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Timestamp Since</p></td><td><div><div><p>DateTime</p></div></div></td><td><p>Files created before this date are rejected. If no creation date is available, the File will be processed.</p></td><td></td><td></td></tr><tr><td><p>Timestamp Until</p></td><td><div><div><p>DateTime</p></div></div></td><td><p>Files created after this date are rejected. If no creation date is available, the File will be processed.</p></td><td></td><td></td></tr><tr><td><p>Not Updated In The Last</p></td><td><div><div><p>Number</p></div></div></td><td><p>Minimum time that should have passed since a file was updated to not be rejected. This attribute works in tandem with <strong>Not Updated In The Last Time Unit</strong>.</p></td><td></td><td></td></tr><tr><td><p>Not Updated In The Last Time Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit for <strong>Not Updated In The Last</strong>. Defaults to SECONDS.</p></td><td><p>SECONDS</p></td><td></td></tr><tr><td><p>Updated In The Last</p></td><td><div><div><p>Number</p></div></div></td><td><p>Maximum time that should have passed since a file was updated to not be rejected. This attribute works in tandem with <strong>Updated In The Last Time Unit</strong>.</p></td><td></td><td></td></tr><tr><td><p>Updated In The Last Time Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit for <strong>Updated In The Last</strong>. Defaults to SECONDS.</p></td><td><p>SECONDS</p></td><td></td></tr><tr><td><p>Case Sensitive</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Enables you to configure an external file system matcher as case sensitive or insensitive.</p></td><td><p>true</p></td><td></td></tr><tr><td><p>Filename Pattern</p></td><td><div><div><p>String</p></div></div></td><td><p>A matching pattern to be applied on the file name. It can be a glob or regex expression, qualified with the "glob:" or "regex:" prefixes. If no prefix is supplied, glob is assumed.</p></td><td></td><td></td></tr><tr><td><p>Path Pattern</p></td><td><div><div><p>String</p></div></div></td><td><p>A matching pattern to be applied on the file path. It can be a glob or regex expression, qualified with the "glob:" or "regex:" prefixes. If no prefix is supplied, glob is assumed.</p></td><td></td><td></td></tr><tr><td><p>Directories</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>REQUIRE</p></li><li><p>INCLUDE</p></li><li><p>EXCLUDE</p></li></ul></div></div></td><td><p>Indicates whether accept only directories or non directories files</p></td><td><p>INCLUDE</p></td><td></td></tr><tr><td><p>Regular Files</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>REQUIRE</p></li><li><p>INCLUDE</p></li><li><p>EXCLUDE</p></li></ul></div></div></td><td><p>Indicates whether accept only regular files (files which are not directories, nor symbolic links) or only not regular files</p></td><td><p>INCLUDE</p></td><td></td></tr><tr><td><p>Sym Links</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>REQUIRE</p></li><li><p>INCLUDE</p></li><li><p>EXCLUDE</p></li></ul></div></div></td><td><p>Indicates whether accept only symbolic links files or accept only not symbolic links files</p></td><td><p>INCLUDE</p></td><td></td></tr><tr><td><p>Min Size</p></td><td><div><div><p>Number</p></div></div></td><td><p>The minimum file size in bytes. Files smaller than this are rejected</p></td><td></td><td></td></tr><tr><td><p>Max Size</p></td><td><div><div><p>Number</p></div></div></td><td><p>The maximum file size in bytes. Files larger than this are rejected</p></td><td></td><td></td></tr></tbody></table>

### Repeatable In Memory Stream

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Initial Buffer Size</p></td><td><div><div><p>Number</p></div></div></td><td><p>This is the amount of memory that will be allocated in order to consume the stream and provide random access to it. If the stream contains more data than can be fit into this buffer, then it will be expanded by according to the bufferSizeIncrement attribute, with an upper limit of maxInMemorySize.</p></td><td></td><td></td></tr><tr><td><p>Buffer Size Increment</p></td><td><div><div><p>Number</p></div></div></td><td><p>This is by how much will be buffer size by expanded if it exceeds its initial size. Setting a value of zero or lower will mean that the buffer should not expand, meaning that a STREAM_MAXIMUM_SIZE_EXCEEDED error will be raised when the buffer gets full.</p></td><td></td><td></td></tr><tr><td><p>Max Buffer Size</p></td><td><div><div><p>Number</p></div></div></td><td><p>This is the maximum amount of memory that will be used. If more than that is used then a STREAM_MAXIMUM_SIZE_EXCEEDED error will be raised. A value lower or equal to zero means no limit.</p></td><td></td><td></td></tr><tr><td><p>Buffer Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>BYTE</p></li><li><p>KB</p></li><li><p>MB</p></li><li><p>GB</p></li></ul></div></div></td><td><p>The unit in which all these attributes are expressed</p></td><td></td><td></td></tr></tbody></table>

### Repeatable File Store Stream

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>In Memory Size</p></td><td><div><div><p>Number</p></div></div></td><td><p>Defines the maximum memory that the stream should use to keep data in memory. If more than that is consumed then it will start to buffer the content on disk.</p></td><td></td><td></td></tr><tr><td><p>Buffer Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>BYTE</p></li><li><p>KB</p></li><li><p>MB</p></li><li><p>GB</p></li></ul></div></div></td><td><p>The unit in which maxInMemorySize is expressed</p></td><td></td><td></td></tr></tbody></table>

### Redelivery Policy

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Max Redelivery Count</p></td><td><div><div><p>Number</p></div></div></td><td><p>The maximum number of times a message can be redelivered and processed unsuccessfully before triggering process-failed-message</p></td><td></td><td></td></tr><tr><td><p>Message Digest Algorithm</p></td><td><div><div><p>String</p></div></div></td><td><p>The secure hashing algorithm to use. If not set, the default is SHA-256.</p></td><td></td><td></td></tr><tr><td><p>Message Identifier</p></td><td><div><div><p><a href="#RedeliveryPolicyMessageIdentifier">Redelivery Policy Message Identifier</a></p></div></div></td><td><p>Defines which strategy is used to identify the messages.</p></td><td></td><td></td></tr><tr><td><p>Object Store</p></td><td><div><div><p>ObjectStore</p></div></div></td><td><p>The object store where the redelivery counter for each message is going to be stored.</p></td><td></td><td></td></tr></tbody></table>

### Redelivery Policy Message Identifier

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Use Secure Hash</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Whether to use a secure hash algorithm to identify a redelivered message</p></td><td></td><td></td></tr><tr><td><p>Id Expression</p></td><td><div><div><p>String</p></div></div></td><td><p>Defines one or more expressions to use to determine when a message has been redelivered. This property may only be set if useSecureHash is false.</p></td><td></td><td></td></tr></tbody></table>

### Error Mapping

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Source</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>ANY</p></li><li><p>REDELIVERY_EXHAUSTED</p></li><li><p>TRANSFORMATION</p></li><li><p>EXPRESSION</p></li><li><p>SECURITY</p></li><li><p>CLIENT_SECURITY</p></li><li><p>SERVER_SECURITY</p></li><li><p>ROUTING</p></li><li><p>CONNECTIVITY</p></li><li><p>RETRY_EXHAUSTED</p></li><li><p>TIMEOUT</p></li></ul></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Target</p></td><td><div><div><p>String</p></div></div></td><td></td><td></td><td><p>x</p></td></tr></tbody></table>

### Repeatable In Memory Iterable

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Initial Buffer Size</p></td><td><div><div><p>Number</p></div></div></td><td><p>This is the amount of instances that will be initially be allowed to be kept in memory in order to consume the stream and provide random access to it. If the stream contains more data than can fit into this buffer, then it will be expanded according to the bufferSizeIncrement attribute, with an upper limit of maxInMemorySize. Default value is 100 instances.</p></td><td></td><td></td></tr><tr><td><p>Buffer Size Increment</p></td><td><div><div><p>Number</p></div></div></td><td><p>This is by how much will the buffer size by expanded if it exceeds its initial size. Setting a value of zero or lower will mean that the buffer should not expand, meaning that a STREAM_MAXIMUM_SIZE_EXCEEDED error will be raised when the buffer gets full. Default value is 100 instances.</p></td><td></td><td></td></tr><tr><td><p>Max Buffer Size</p></td><td><div><div><p>Number</p></div></div></td><td><p>This is the maximum amount of memory that will be used. If more than that is used then a STREAM_MAXIMUM_SIZE_EXCEEDED error will be raised. A value lower or equal to zero means no limit.</p></td><td></td><td></td></tr></tbody></table>

### Repeatable File Store Iterable

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>In Memory Objects</p></td><td><div><div><p>Number</p></div></div></td><td><p>This is the maximum amount of instances that will be kept in memory. If more than that is required, then it will start to buffer the content on disk.</p></td><td></td><td></td></tr><tr><td><p>Buffer Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>BYTE</p></li><li><p>KB</p></li><li><p>MB</p></li><li><p>GB</p></li></ul></div></div></td><td><p>The unit in which maxInMemorySize is expressed</p></td><td></td><td></td></tr></tbody></table>

### Ftps Explicit Mode

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Prot Setting</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>CLEAR</p></li><li><p>PRIVATE</p></li></ul></div></div></td><td><p>The PROT setting sent to the server after the TLS handshake. PRIVATE encrypts the data channel and CLEAR sends file data and listings in plain text. Defaults to PRIVATE, so the data channel is encrypted unless CLEAR is chosen. In FTPS Connector 2.x, this parameter had no default value.</p></td><td><p>PRIVATE</p></td><td></td></tr></tbody></table>

### Ftps Implicit Mode

FTPS mode in which TLS is used from the start of the connection. This mode has no parameters.

### Http Tunnel Proxy

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Host</p></td><td><div><div><p>String</p></div></div></td><td><p>The FTPS Proxy server host, such as www.mulesoft.com, localhost, or 192.168.0.1, etc</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Port</p></td><td><div><div><p>Number</p></div></div></td><td><p>The port number of the FTPS Proxy server to connect</p></td><td><p>3128</p></td><td></td></tr><tr><td><p>Username</p></td><td><div><div><p>String</p></div></div></td><td><p>Username for the FTPS Proxy Server. Required if the Proxy server is authenticated.</p></td><td></td><td></td></tr><tr><td><p>Password</p></td><td><div><div><p>String</p></div></div></td><td><p>Password for the FTPS Proxy Server. Required if the Proxy server is authenticated.</p></td><td></td><td></td></tr></tbody></table>

### Https Tunnel Proxy

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Tls Context Factory</p></td><td><div><div><p><a href="#Tls">Tls</a></p></div></div></td><td><p>The TLS context used to establish the secure connection with the HTTPS proxy. If not provided, Mule’s default will be used</p></td><td></td><td></td></tr><tr><td><p>Host</p></td><td><div><div><p>String</p></div></div></td><td><p>The FTPS Proxy server host, such as www.mulesoft.com, localhost, or 192.168.0.1, etc</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Port</p></td><td><div><div><p>Number</p></div></div></td><td><p>The port number of the FTPS Proxy server to connect</p></td><td><p>3128</p></td><td></td></tr><tr><td><p>Username</p></td><td><div><div><p>String</p></div></div></td><td><p>Username for the FTPS Proxy Server. Required if the Proxy server is authenticated.</p></td><td></td><td></td></tr><tr><td><p>Password</p></td><td><div><div><p>String</p></div></div></td><td><p>Password for the FTPS Proxy Server. Required if the Proxy server is authenticated.</p></td><td></td><td></td></tr></tbody></table>
