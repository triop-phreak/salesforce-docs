---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 8ebe9f5e019d66d7c9d92b7b9a1a64770f9286751cdb9f9a73db92b1c5078cd0
title: File Connector Reference
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/file-connector/latest/file-documentation.md
canonical_url: https://docs.mulesoft.com/file-connector/latest/file-documentation
source_site: docs.mulesoft.com
content_type: documentation
content_hash: da28819a2d7f48d3c7ccbc79e6c864149d1680225db93443f9415d5a4e8503ee
description: MuleSoft Documentation Site
products:
  - File Connector
release: "1.5"
latest: true
---
---
product: File Connector
version: 1.5
is-latest-version: true
---

# File Connector Reference

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

File Connector v1.5

Anypoint Connector for File (File Connector) manipulates file systems mounted on a host operation
system.

This class serves as both extension definition and configuration. Operations are based on the
standard `BaseFileSystemOperations`.

Release Notes: [File Connector Release Notes](https://docs.mulesoft.com/release-notes/connector/connector-file)

## Configurations

---

### Default Configuration

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Name</p></td><td><p>String</p></td><td><p>The name for this configuration. Connectors reference the configuration with this name.</p></td><td></td><td><p><strong>x</strong></p></td></tr><tr><td><p>Connection</p></td><td><div><div><p><a href="#config_connection">Local FileSystem Connection</a></p></div></div></td><td><p>The connection types that can be provided to this configuration.</p></td><td></td><td><p><strong>x</strong></p></td></tr><tr><td><p>Default write encoding (DEPRECATED)</p></td><td><div><div><p>String</p></div></div></td><td><p>This parameter is deprecated and is ignored.</p></td><td></td><td></td></tr><tr><td><p><a href="#time-between-size-check">Time Between Size Check</a></p></td><td><div><div><p>Number</p></div></div></td><td><p>Wait time between size checks to determine if a file is ready to read. This allows a file write to complete before processing. If no value is provided, the check is not performed. When enabled, Mule performs two size checks, waiting the specified time between calls. If both checks return the same value, the file is ready to be read. This attribute works in tandem with <strong>Time between size check unit</strong>.</p></td><td></td><td></td></tr><tr><td><p>Time Between Size Check Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>A <strong>Time unit</strong> that qualifies the <strong>Time between size check</strong> attribute.</p></td><td><p><code>MILLISECONDS</code></p></td><td></td></tr><tr><td><p>Expiration Policy</p></td><td><div><div><p><a href="#ExpirationPolicy">Expiration Policy</a></p></div></div></td><td><p>Configures the minimum amount of time that a dynamic configuration instance can remain idle before the runtime considers it eligible for expiration. This does not mean that the platform will expire the instance at the exact moment that it becomes eligible. The runtime will actually purge the instances when it sees it fit.</p></td><td></td><td></td></tr></tbody></table>

#### Connection Types

##### Local FileSystem Connection

A Connection Provider that provides instances of File System from instances of File Connector.

###### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Working Directory</p></td><td><div><div><p>String</p></div></div></td><td><p>The directory to consider the root of every relative path used with this connector. If not provided, it defaults to the value of the <code>user.home</code> system property. If that system property is not set, then the connector fails to initialize.</p></td><td></td><td></td></tr><tr><td><p>Reconnection</p></td><td><div><div><p><a href="#Reconnection">Reconnection</a></p></div></div></td><td><p>When an application deploys, a connectivity test is performed on all connectors. If set to <code>true</code>, deployment fails if the test doesn’t pass after exhausting the associated reconnection strategy.</p></td><td></td><td></td></tr></tbody></table>

## Operations

- [Copy](#copy)

- [Create Directory](#createDirectory)

- [Delete](#delete)

- [List](#list)

- [Move](#move)

- [Read](#read)

- [Rename](#rename)

- [Write](#write)

## Associated Sources

- [On New or Updated File](#listener)

### Copy

`<file:copy>`

Copies the file or directory specified in **Source Path** into the **Target Path**. The source path
can be either a file or a directory. If it points to a directory, then it is copied recursively.

If the target path doesn’t exist, and neither does its parent, then a parent folder is created if
**Create parent directories** is set to `true`. If **Create parent directories** is set to `false`,
then a `FILE:ILLEGAL_PATH` error is thrown.

If **Overwrite** is set to `true` and the target file already exists, then the target file is
overwritten. Otherwise, a `FILE:FILE_ALREADY_EXISTS` error is thrown.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p><strong>x</strong></p></td></tr><tr><td><p>Source Path</p></td><td><div><div><p>String</p></div></div></td><td><p>The path to the file to be copied.</p></td><td></td><td><p><strong>x</strong></p></td></tr><tr><td><p>Target Path</p></td><td><div><div><p>String</p></div></div></td><td><p>The target directory where to copy the file.</p></td><td></td><td><p><strong>x</strong></p></td></tr><tr><td><p>Create Parent Directories</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Whether or not to create parent directories if they don’t exist.</p></td><td><p><code>true</code></p></td><td></td></tr><tr><td><p>Overwrite</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Whether or not to overwrite the file if the target destination already exists.</p></td><td><p><code>false</code></p></td><td></td></tr><tr><td><p>Rename To</p></td><td><div><div><p>String</p></div></div></td><td><p>The new name for the copied file. If not provided, original file name is kept.</p></td><td></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

#### For Configurations

- [Default Configuration](#config)

#### Throws

- FILE:CONNECTIVITY

- FILE:ILLEGAL\_PATH

- FILE:FILE\_ALREADY\_EXISTS

- FILE:RETRY\_EXHAUSTED

### Create Directory

`<file:create-directory>`

Creates a new directory on **Directory path**.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p><strong>x</strong></p></td></tr><tr><td><p>Directory Path</p></td><td><div><div><p>String</p></div></div></td><td><p>The new directory’s name.</p></td><td></td><td><p><strong>x</strong></p></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

#### For Configurations

- [Default Configuration](#config)

#### Throws

- FILE:CONNECTIVITY

- FILE:ILLEGAL\_PATH

- FILE:FILE\_ALREADY\_EXISTS

- FILE:RETRY\_EXHAUSTED

- FILE:ACCESS\_DENIED

### Delete

`<file:delete>`

Deletes the file that the path field points to, provided that the file is not locked.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p><strong>x</strong></p></td></tr><tr><td><p>Path</p></td><td><div><div><p>String</p></div></div></td><td><p>The path to the file to be deleted.</p></td><td></td><td><p><strong>x</strong></p></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

#### For Configurations

- [Default Configuration](#config)

#### Throws

- FILE:CONNECTIVITY

- FILE:ILLEGAL\_PATH

- FILE:RETRY\_EXHAUSTED

- FILE:ACCESS\_DENIED

### List

`<file:list>`

Lists all the files in the **Directory path** that match a matcher.

If the listing encounters a directory, the output list includes its contents depending on the value
of the **Recursive** parameter.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p><strong>x</strong></p></td></tr><tr><td><p>Directory Path</p></td><td><div><div><p>String</p></div></div></td><td><p>The path to the directory to be listed.</p></td><td></td><td><p><strong>x</strong></p></td></tr><tr><td><p>Recursive</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Whether to include the contents of subdirectories.</p></td><td><p><code>false</code></p></td><td></td></tr><tr><td><p>File Matching Rules</p></td><td><div><div><p><a href="#matcher">Matcher</a></p></div></div></td><td><p>A matcher used to filter the output list.</p></td><td></td><td></td></tr><tr><td><p><a href="#time-between-size-check">Time Between Size Check</a></p></td><td><div><div><p>Number</p></div></div></td><td><p>Wait time between size checks to determine if a file is ready to read.</p></td><td></td><td></td></tr><tr><td><p>Time Between Size Check Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit to be used in the wait time between size checks.</p></td><td></td><td></td></tr><tr><td><p>Subset</p></td><td><div><div><p><a href="#LocalSubsetList">Local Subset List</a></p></div></div></td><td><p>Limit and sort the number of files returned.</p></td><td></td><td></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#repeatable-in-memory-iterable">Repeatable In Memory Iterable</a></p></li><li><p><a href="#repeatable-file-store-iterable">Repeatable File Store Iterable</a></p></li><li><p>non-repeatable-iterable</p></li></ul></div></div></td><td><p>Configure if repeatable streams should be used and their behavior.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable on which the operation’s output is placed.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and the outcome of that expression is stored in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p><strong>Type</strong></p></td><td><div><div><p>Array of Message of [CursorProvider] payload and [<a href="#LocalFileAttributes">Local File Attributes</a>] attributes</p></div></div></td></tr></tbody></table>

#### For Configurations

- [Default Configuration](#config)

#### Throws

- FILE:ILLEGAL\_PATH

- FILE:ACCESS\_DENIED

### Move

`<file:move>`

Moves the file or directory from the **Source Path** into the **Target Path**. The source path can
be either a file or a directory. If it points to a directory, then it will be moved recursively.

If the target path doesn’t exist, and neither does its parent, then a parent folder is created if
**Create parent directories** is set to `true`. If **Create parent directories** is set to `false`,
then a `FILE:ILLEGAL_PATH` error is thrown.

If the target file already exists, then it will be overwritten if **Overwrite** is set to `true`. If
**Overwrite** is set to `false`, a `FILE:FILE_ALREADY_EXISTS` error will be thrown.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p><strong>x</strong></p></td></tr><tr><td><p>Source Path</p></td><td><div><div><p>String</p></div></div></td><td><p>The path to the file to be copied.</p></td><td></td><td><p><strong>x</strong></p></td></tr><tr><td><p>Target Path</p></td><td><div><div><p>String</p></div></div></td><td><p>The target directory.</p></td><td></td><td><p><strong>x</strong></p></td></tr><tr><td><p>Create Parent Directories</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Whether or not to attempt creating any parent directories which don’t exists.</p></td><td><p>true</p></td><td></td></tr><tr><td><p>Overwrite</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Whether or not overwrite the file if the target destination already exists.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Rename To</p></td><td><div><div><p>String</p></div></div></td><td><p>Moved file’s new name. If not provided, original file name is kept.</p></td><td></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

#### For Configurations

- [Default Configuration](#config)

#### Throws

- FILE:CONNECTIVITY

- FILE:ILLEGAL\_PATH

- FILE:FILE\_ALREADY\_EXISTS

- FILE:RETRY\_EXHAUSTED

### Read

`<file:read>`

Obtains the content and metadata of a file at a given path. The operation itself returns a Message
which payload is a InputStream with the file’s content, and the metadata is represent as a
LocalFileAttributes object that’s placed as the message `Message#getAttributes()` attributes.

If the lock parameter is set to true, then a file system level lock is placed on the file until the
input stream this operation returns is closed or fully consumed. Because the lock is actually
provided by the host file system, its behavior might change depending on the mounted drive and the
operation system on which Mule is running. Take that into consideration before blindly relying on
this lock.

This method also makes a best effort to determine the MIME type of the file being read. The file’s
extension is used to make an educated guess on the file’s MIME type. The user also has the chance to
force the output encoding and `mimeType` through the `outputEncoding` and `outputMimeType` optional
parameters.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p><strong>x</strong></p></td></tr><tr><td><p>File Path</p></td><td><div><div><p>String</p></div></div></td><td><p>The path to the file to be read</p></td><td></td><td><p><strong>x</strong></p></td></tr><tr><td><p>Lock</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Whether or not to lock the file. Defaults to false.</p></td><td><p>false</p></td><td></td></tr><tr><td><p><a href="#time-between-size-check">Time Between Size Check</a></p></td><td><div><div><p>Number</p></div></div></td><td><p>Wait time between size checks to determine if a file is ready to be read.</p></td><td></td><td></td></tr><tr><td><p>Time Between Size Check Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>time unit to be used in the wait time between size checks.</p></td><td></td><td></td></tr><tr><td><p>Output Mime Type</p></td><td><div><div><p>String</p></div></div></td><td><p>The MIME type of the payload that this operation outputs.</p></td><td></td><td></td></tr><tr><td><p>Encoding</p></td><td><div><div><p>String</p></div></div></td><td><p>The encoding of the payload that this operation outputs.</p></td><td></td><td></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#repeatable-in-memory-stream">Repeatable In Memory Stream</a></p></li><li><p><a href="#repeatable-file-store-stream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configure if repeatable streams should be used and their behavior</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable on which the operation’s output will be placed</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and the outcome of that expression will be stored in the target variable</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p><strong>Type</strong></p></td><td><div><div><p>Binary</p></div></div></td></tr><tr><td><p><strong>Attributes Type</strong></p></td><td><div><div><p><a href="#LocalFileAttributes">Local File Attributes</a></p></div></div></td></tr></tbody></table>

#### For Configurations

- [Default Configuration](#config)

#### Throws

- FILE:CONNECTIVITY

- FILE:FILE\_LOCK

- FILE:ILLEGAL\_PATH

- FILE:RETRY\_EXHAUSTED

- FILE:ACCESS\_DENIED

### Rename

`<file:rename>`

Renames the file pointed by the path to the name provided on the `to` parameter. The `to` argument
should not contain any path separator. FILE:ILLEGAL\_PATH is thrown if this precondition is not
honored.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><div><div><p>Configuration</p></div></div></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p><strong>x</strong></p></div></div></td></tr><tr><td><div><div><p>Path</p></div></div></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The path to the file to be renamed.</p></div></div></td><td><div></div></td><td><div><div><p><strong>x</strong></p></div></div></td></tr><tr><td><div><div><p>New Name</p></div></div></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The file’s new name.</p></div></div></td><td><div></div></td><td><div><div><p><strong>x</strong></p></div></div></td></tr><tr><td><div><div><p>Overwrite</p></div></div></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Whether or not overwrite the file if the target destination already exists.</p></div></div></td><td><div><div><p>false</p></div></div></td><td><div></div></td></tr><tr><td><div><div><p>Reconnection Strategy</p></div></div></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### For Configurations

- [Default Configuration](#config)

#### Throws

- FILE:CONNECTIVITY

- FILE:ILLEGAL\_PATH

- FILE:FILE\_ALREADY\_EXISTS

- FILE:RETRY\_EXHAUSTED

- FILE:ACCESS\_DENIED

### Write

`<file:write>`

Writes the content into the file pointed by path.

If the directory on which the file is attempting to be written doesn’t exist, then the operation
will either throw FILE:ILLEGAL\_PATH error or create such folder depending on the value of the
createParentDirectory.

If the file itself already exists, then the behavior depends on the supplied mode.

This operation also supports locking support depending on the value of the lock argument, but
following the same rules and considerations as described in the read operation.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p><strong>x</strong></p></td></tr><tr><td><p>Path</p></td><td><div><div><p>String</p></div></div></td><td><p>The path of the file to be written</p></td><td></td><td><p><strong>x</strong></p></td></tr><tr><td><p>Content</p></td><td><div><div><p>Binary</p></div></div></td><td><p>The content to be written into the file. Defaults to the current Message payload</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Encoding (DEPRECATED)</p></td><td><div><div><p>String</p></div></div></td><td><p>This parameter is deprecated and does nothing if configured.</p></td><td></td><td></td></tr><tr><td><p>Create Parent Directories</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Whether or not to attempt creating any parent directories which don’t exists.</p></td><td><p>true</p></td><td></td></tr><tr><td><p>Lock</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Whether or not to lock the file. Defaults to false</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Write Mode</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>OVERWRITE</p></li><li><p>APPEND</p></li><li><p>CREATE_NEW</p></li></ul></div></div></td><td><p>a FileWriteMode. Defaults to OVERWRITE</p></td><td><p>OVERWRITE</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

#### For Configurations

- [Default Configuration](#config)

#### Throws

- FILE:ILLEGAL\_CONTENT

- FILE:CONNECTIVITY

- FILE:ILLEGAL\_PATH

- FILE:FILE\_ALREADY\_EXISTS

- FILE:RETRY\_EXHAUSTED

- FILE:ACCESS\_DENIED

## Sources

### On New or Updated File

`<file:listener>`

Polls a directory looking for files that have been created or updated. One message is generated for
each file that is found.

The key part of this functionality is how to determine that a file is actually new.

These are the strategies for that:

- Set the `autoDelete` parameter to `true`: This deletes each processed file after it has been
  processed, causing all files obtained in the next poll to be necessarily new.

- Set `moveToDirectory` parameter: This moves each processed file to a different directory after it
  has been processed, achieving the same effect as `autoDelete<` but without losing the file.

- Use the watermarkMode parameter to pick only files that are created or updated after the last poll
  was executed.

A matcher can also be used for additional filtering of files.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p><strong>x</strong></p></td></tr><tr><td><p>Directory</p></td><td><div><div><p>String</p></div></div></td><td><p>The directory on which polled files are contained.</p></td><td></td><td></td></tr><tr><td><p>Recursive</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Whether or not to also files contained in sub directories.</p></td><td><p>true</p></td><td></td></tr><tr><td><p>Matcher</p></td><td><div><div><p><a href="#matcher">Matcher</a></p></div></div></td><td><p>A matcher used to filter events on files which do not meet the matcher’s criteria.</p></td><td></td><td></td></tr><tr><td><p>Watermark Mode</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>DISABLED</p></li><li><p>MODIFIED_TIMESTAMP</p></li><li><p>CREATED_TIMESTAMP</p></li></ul></div></div></td><td><p>Controls whether or not to do watermarking, and if so, if the watermark should consider the file’s modification or creation timestamps</p></td><td><p>DISABLED</p></td><td></td></tr><tr><td><p><a href="#time-between-size-check">Time Between Size Check</a></p></td><td><div><div><p>Number</p></div></div></td><td><p>Wait time in milliseconds between size checks to determine if a file is ready to be read. This allows a file write to complete before processing. You can disable this feature by omitting a value. When enabled, Mule performs two size checks waiting the specified time between calls. If both checks return the same value, the file is ready to be read.</p></td><td></td><td></td></tr><tr><td><p>Time Between Size Check Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>A <strong>Time unit</strong> that qualifies the <strong>Time between size check</strong>.</p></td><td></td><td></td></tr><tr><td><p>Output Mime Type</p></td><td><div><div><p>String</p></div></div></td><td><p>The MIME type of the payload that this operation outputs.</p></td><td></td><td></td></tr><tr><td><p>Encoding</p></td><td><div><div><p>String</p></div></div></td><td><p>The encoding of the payload that this operation outputs.</p></td><td></td><td></td></tr><tr><td><p>Primary Node Only</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Whether this source should be executed only on the primary node when running in a cluster.</p></td><td></td><td></td></tr><tr><td><p>Scheduling Strategy</p></td><td><div><div><p>scheduling-strategy</p></div></div></td><td><p>Configures the scheduler that triggers the polling.</p></td><td></td><td><p><strong>x</strong></p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#repeatable-in-memory-stream">Repeatable In Memory Stream</a></p></li><li><p><a href="#repeatable-file-store-stream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configure if repeatable streams should be used and their behavior.</p></td><td></td><td></td></tr><tr><td><p>Redelivery Policy</p></td><td><div><div><p><a href="#RedeliveryPolicy">Redelivery Policy</a></p></div></div></td><td><p>Defines a policy for processing the redelivery of the same message</p></td><td></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr><tr><td><p>Auto Delete</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Whether each file should be deleted after processing or not.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Move To Directory</p></td><td><div><div><p>String</p></div></div></td><td><p>If provided, each processed file will be moved to a directory pointed by this path.</p></td><td></td><td></td></tr><tr><td><p>Rename To</p></td><td><div><div><p>String</p></div></div></td><td><p>This parameter works in tandem with <strong>Move to directory</strong>. Use this parameter to enter the name under which the file should be moved. Do not set this parameter if moveToDirectory hasn’t been set as well.</p></td><td></td><td></td></tr><tr><td><p>Apply Post Action When Failed</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Whether any of the post actions (<strong>Auto delete</strong> and <strong>Move to directory</strong>) should also be applied in case the file failed to be processed. If set to <code>false</code>, no failed files are moved nor deleted.</p></td><td><p><code>true</code></p></td><td></td></tr><tr><td><p>Overwrite</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Enables you to overwrite the target file when the destination file has the same name.</p></td><td><p><code>false</code></p></td><td></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p><strong>Type</strong></p></td><td><div><div><p>Binary</p></div></div></td></tr><tr><td><p><strong>Attributes Type</strong></p></td><td><div><div><p><a href="#LocalFileAttributes">Local File Attributes</a></p></div></div></td></tr></tbody></table>

#### For Configurations

- [Default Configuration](#config)

## Types

### Reconnection

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Fails Deployment</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>When the application is deployed, a connectivity test is performed on all connectors. If set to true, deployment will fail if the test doesn’t pass after exhausting the associated reconnection strategy</p></td><td></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>The reconnection strategy to use</p></td><td></td><td></td></tr></tbody></table>

### Reconnect

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Frequency</p></td><td><div><div><p>Number</p></div></div></td><td><p>How often in milliseconds to reconnect.</p></td><td></td><td></td></tr><tr><td><p>Count</p></td><td><div><div><p>Number</p></div></div></td><td><p>How many reconnection attempts to make.</p></td><td></td><td></td></tr><tr><td><p>blocking</p></td><td><p>Boolean</p></td><td><p>If false, the reconnection strategy runs in a separate, non-blocking thread.</p></td><td><p>true</p></td><td></td></tr></tbody></table>

### Reconnect Forever

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Frequency</p></td><td><div><div><p>Number</p></div></div></td><td><p>How often in milliseconds to reconnect.</p></td><td></td><td></td></tr><tr><td><p>blocking</p></td><td><p>Boolean</p></td><td><p>If false, the reconnection strategy runs in a separate, non-blocking thread.</p></td><td><p>true</p></td><td></td></tr></tbody></table>

### Expiration Policy

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Max Idle Time</p></td><td><div><div><p>Number</p></div></div></td><td><p>A scalar time value for the maximum amount of time a dynamic configuration instance should be allowed to be idle before it’s considered eligible for expiration</p></td><td></td><td></td></tr><tr><td><p>Time Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>A time unit that qualifies the <strong>Max idle time</strong> attribute.</p></td><td></td><td></td></tr></tbody></table>

### Local File Attributes

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Last Modified Time</p></td><td><div><div><p>DateTime</p></div></div></td><td></td><td></td><td><p>x</p></td></tr><tr><td><p>Last Access Time</p></td><td><div><div><p>DateTime</p></div></div></td><td></td><td></td><td><p>x</p></td></tr><tr><td><p>Creation Time</p></td><td><div><div><p>DateTime</p></div></div></td><td></td><td></td><td><p>x</p></td></tr><tr><td><p>Size</p></td><td><div><div><p>Number</p></div></div></td><td></td><td></td><td><p>x</p></td></tr><tr><td><p>Regular File</p></td><td><div><div><p>Boolean</p></div></div></td><td></td><td><p>false</p></td><td></td></tr><tr><td><p>Directory</p></td><td><div><div><p>Boolean</p></div></div></td><td></td><td><p>false</p></td><td></td></tr><tr><td><p>Symbolic Link</p></td><td><div><div><p>Boolean</p></div></div></td><td></td><td><p>false</p></td><td></td></tr><tr><td><p>Path</p></td><td><div><div><p>String</p></div></div></td><td></td><td></td><td><p>x</p></td></tr><tr><td><p>File Name</p></td><td><div><div><p>String</p></div></div></td><td></td><td></td><td><p>x</p></td></tr></tbody></table>

### Matcher

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Created Since</p></td><td><div><div><p>DateTime</p></div></div></td><td><p>Files created before this date are rejected. Any timezone specification in this value is ignored and the Mule server’s time zone is used instead.</p></td><td></td><td></td></tr><tr><td><p>Created Until</p></td><td><div><div><p>DateTime</p></div></div></td><td><p>Files created after this date are rejected. Any timezone specification in this value is ignored and the Mule server’s time zone is used instead.</p></td><td></td><td></td></tr><tr><td><p>Updated Since</p></td><td><div><div><p>DateTime</p></div></div></td><td><p>Files modified before this date are rejected. Any timezone specification in this value is ignored and the Mule server’s time zone is used instead.</p></td><td></td><td></td></tr><tr><td><p>Updated Until</p></td><td><div><div><p>DateTime</p></div></div></td><td><p>Files modified after this date are rejected. Any timezone specification in this value is ignored and the Mule server’s time zone is used instead.</p></td><td></td><td></td></tr><tr><td><p>Accessed Since</p></td><td><div><div><p>DateTime</p></div></div></td><td><p>Files that were last accessed before this date are rejected. Any timezone specification in this value is ignored and the Mule server’s time zone is used instead.</p></td><td></td><td></td></tr><tr><td><p>Accessed Until</p></td><td><div><div><p>DateTime</p></div></div></td><td><p>Files that were last accessed after this date are rejected. Any timezone specification in this value is ignored and the Mule server’s time zone is used instead.</p></td><td></td><td></td></tr><tr><td><p>Not Updated In The Last</p></td><td><div><div><p>Number</p></div></div></td><td><p>Minimum time that should pass since a file was last updated for it not to be rejected. This attribute works in tandem with <strong>Time unit</strong>.</p></td><td></td><td></td></tr><tr><td><p>Updated In The Last</p></td><td><div><div><p>Number</p></div></div></td><td><p>Maximum time that should pass since a file was last updated for it not to be rejected. This attribute works in tandem with <strong>Time unit</strong>.</p></td><td></td><td></td></tr><tr><td><p>Time Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>A <strong>Time unit</strong> that qualifies the <strong>Updated in the last</strong> and the <strong>Not updated in the last</strong> attributes.</p></td><td><p>MILLISECONDS</p></td><td></td></tr><tr><td><p>Filename Pattern</p></td><td><div><div><p>String</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Path Pattern</p></td><td><div><div><p>String</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Directories</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>REQUIRE</p></li><li><p>INCLUDE</p></li><li><p>EXCLUDE</p></li></ul></div></div></td><td><p>Controls whether directories are included in the results.</p></td><td><p>INCLUDE</p></td><td></td></tr><tr><td><p>Regular Files</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>REQUIRE</p></li><li><p>INCLUDE</p></li><li><p>EXCLUDE</p></li></ul></div></div></td><td></td><td><p>INCLUDE</p></td><td></td></tr><tr><td><p>Sym Links</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>REQUIRE</p></li><li><p>INCLUDE</p></li><li><p>EXCLUDE</p></li></ul></div></div></td><td></td><td><p>INCLUDE</p></td><td></td></tr><tr><td><p>Min Size</p></td><td><div><div><p>Number</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Max Size</p></td><td><div><div><p>Number</p></div></div></td><td></td><td></td><td></td></tr></tbody></table>

### Repeatable In Memory Stream

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Initial Buffer Size</p></td><td><div><div><p>Number</p></div></div></td><td><p>This is the amount of memory that will be allocated in order to consume the stream and provide random access to it. If the stream contains more data than fits into this buffer, then the buffer expands according to the <strong>Buffer size increment</strong> attribute, with an upper limit of the <strong>Max in memory size</strong>.</p></td><td></td><td></td></tr><tr><td><p>Buffer Size Increment</p></td><td><div><div><p>Number</p></div></div></td><td><p>How much to expand the buffer size if it exceeds its initial size. Setting a value of zero or lower will mean that the buffer should not expand, meaning that a <code>STREAM_MAXIMUM_SIZE_EXCEEDED</code> error is thrown when the buffer gets full.</p></td><td></td><td></td></tr><tr><td><p>Max in Memory Size</p></td><td><div><div><p>Number</p></div></div></td><td><p>This is the maximum amount of memory to use. If more than the specified maximum is used, then a <code>STREAM_MAXIMUM_SIZE_EXCEEDED</code> error is thrown. A value lower than, or equal to, zero means no limit.</p></td><td></td><td></td></tr><tr><td><p>Buffer Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>BYTE</p></li><li><p>KB</p></li><li><p>MB</p></li><li><p>GB</p></li></ul></div></div></td><td><p>The unit in which all these attributes are expressed</p></td><td></td><td></td></tr></tbody></table>

### Repeatable File Store Stream

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Max In Memory Size</p></td><td><div><div><p>Number</p></div></div></td><td><p>Defines the maximum memory that the stream should use to keep data in memory. If more than that is consumed then it will start to buffer the content on disk.</p></td><td></td><td></td></tr><tr><td><p>Buffer Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>BYTE</p></li><li><p>KB</p></li><li><p>MB</p></li><li><p>GB</p></li></ul></div></div></td><td><p>The unit in which <strong>Max in memory size</strong> is expressed</p></td><td></td><td></td></tr><tr><td><p>In Memory Objects</p></td><td><div><div><p>Number</p></div></div></td><td><p>Defines the maximum memory the stream uses to keep data in memory. If more than the specified memory is consumed, then the system starts to buffer the content on disk.</p></td><td><p>500</p></td><td></td></tr></tbody></table>

### Redelivery Policy

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Max Redelivery Count</p></td><td><div><div><p>Number</p></div></div></td><td><p>The maximum number of times a message can be redelivered and processed unsuccessfully before triggering <code>process-failed-message</code>.</p></td><td></td><td></td></tr><tr><td><p>Use Secure Hash</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Whether to use a secure hash algorithm to identify a redelivered message.</p></td><td></td><td></td></tr><tr><td><p>Message Digest Algorithm</p></td><td><div><div><p>String</p></div></div></td><td><p>The secure hashing algorithm to use. If not set, the default is <code>SHA-256</code>.</p></td><td></td><td></td></tr><tr><td><p>Id Expression</p></td><td><div><div><p>String</p></div></div></td><td><p>Defines one or more expressions to use to determine when a message has been redelivered. You can set this property only if <strong>Use secure hash</strong> is not selected.</p></td><td></td><td></td></tr><tr><td><p>Object Store</p></td><td><div><div><p>ObjectStore</p></div></div></td><td><p>The object store where the redelivery counter for each message is stored.</p></td><td></td><td></td></tr></tbody></table>

### Local Subset List

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Limit</p></td><td><div><div><p>Number</p></div></div></td><td></td><td><p>0</p></td><td></td></tr><tr><td><p>Offset</p></td><td><div><div><p>Number</p></div></div></td><td></td><td><p>1</p></td><td></td></tr><tr><td><p>Criteria</p></td><td><div><div><p>Enumeration, one of: <strong>ALPHABETICALLY </strong>DATE_MODIFIED <strong>DATE_CREATED </strong>SIZE ** PATH</p></div></div></td><td></td><td><p>DATE_MODIFIED</p></td><td></td></tr><tr><td><p>Order</p></td><td><div><div><p>Enumeration, one of: <strong>ASCENDING </strong>DESCENDING</p></div></div></td><td></td><td><p>DESCENDING</p></td><td></td></tr></tbody></table>

### Repeatable In Memory Iterable

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Initial Buffer Size</p></td><td><div><div><p>Number</p></div></div></td><td><p>This is the amount of instances that will be initially be allowed to be kept in memory in order to consume the stream and provide random access to it. If the stream contains more data than fits into this buffer, then the buffer expands according to the <strong>Buffer size increment</strong> attribute, with an upper limit of <strong>Max in memory instances</strong>. Default value is 100 instances.</p></td><td></td><td></td></tr><tr><td><p>Buffer Size Increment</p></td><td><div><div><p>Number</p></div></div></td><td><p>This is by how much the buffer size expands if it exceeds its initial size. Setting a value of zero or lower will mean that the buffer should not expand, meaning that a <code>STREAM_MAXIMUM_SIZE_EXCEEDED</code> error will be raised when the buffer gets full. Default value is 100 instances.</p></td><td></td><td></td></tr><tr><td><p>Max in Memory instances</p></td><td><div><div><p>Number</p></div></div></td><td><p>This is the maximum number of memory instances to use. If more than the specified maximum is used, then a <code>STREAM_MAXIMUM_SIZE_EXCEEDED</code> error is thrown. A value lower than, or equal to, zero means no limit.</p></td><td></td><td></td></tr></tbody></table>

### Repeatable File Store Iterable

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Max In Memory Size</p></td><td><div><div><p>Number</p></div></div></td><td><p>This is the maximum amount of instances that will be kept in memory. If more than that is required, then it will start to buffer the content on disk.</p></td><td></td><td></td></tr><tr><td><p>Buffer Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>BYTE</p></li><li><p>KB</p></li><li><p>MB</p></li><li><p>GB</p></li></ul></div></div></td><td><p>The unit in which maxInMemorySize is expressed</p></td><td></td><td></td></tr></tbody></table>

### Time Between Size Check Parameter Behavior

The Write operation on a file can take time to complete and get the file ready to read or access.
Use the `timeBetweenSizeCheck` parameter to prevent an operation from accessing an incomplete file.
When you set this parameter, it verifies the file’s size before accessing the file contents. The
verification validates that the file’s size does not vary after waiting for the amount of time
specified by the parameters `timeBetweenSizeCheck` and `timeBetweenSizeCheckUnit`. The
`timeBetweenSizeCheck` parameter then indicates the time to wait between each verification, which is
performed twice. If the file’s size remains the same during both times, this assumes that the Write
operation is complete and the access operation can continue, otherwise an exception is thrown. The
performed wait indicates that the thread executing the operation goes to sleep for the indicated
period of time. This wait occurs at the moment of retrieving the content of the file. If the flow
never accesses the content of the file, the check is not performed.

> [!NOTE] In Mule runtime engine version 4.1 and 4.2, this wait can take place in multiple message
> processors, and the File Connector has no control over which thread is the one performing the
> wait. Any thread from any thread pool, even a CPU-intensive thread, which is not meant for this
> kind of task, can be the one performing the wait.

## See Also

[Salesforce Help](https://help.salesforce.com)
