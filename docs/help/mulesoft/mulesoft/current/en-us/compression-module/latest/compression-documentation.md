---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 47f2c913851850916a73b0902a0703aaf0f7e4d9b4041f172574508879f12d4f
title: Compression Module Reference
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/compression-module/latest/compression-documentation.md
canonical_url: https://docs.mulesoft.com/compression-module/latest/compression-documentation
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 3e190d2234ce9e8fb9086973e9049bddf4e7e85a630477f544a7273b4b4e83b2
description: MuleSoft Documentation Site
products:
  - Compression Module
release: "2.2"
latest: true
---
---
product: Compression Module
version: 2.2
is-latest-version: true
---

# Compression Module Reference

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Compression Module v2.2

A module which provides functionality for compressing and decompressing data.

Release Notes:
[Compression Module Release Notes](https://docs.mulesoft.com/release-notes/mule-runtime/module-compression)

## Configurations

---

### Config

Default configuration

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Name</p></td><td><p>String</p></td><td><p>The name for this configuration. Connectors reference the configuration with this name.</p></td><td></td><td><p>x</p></td></tr></tbody></table>

## Operations

### Archive

`<compression:archive>`

Compresses all the given entries into a new file in the configured format.

Each entry passed to this operation is placed inside the compressed archive with the entry name you
provide in the DataWeave script. For example, for the following expression:

`{ file: vars.aTxtContent, 'dir/resume.pdf': vars.pdf }`

The resultant archive contains two entries: `file`, located at the root level, and `resume.pdf`,
located in the `dir` directory.

`- Archive | \- file1 | \ dir1 | \- file2`

In this example, the slash `/` in the name of an entry indicates a directory separation. All names
create directories inside the archive.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Entries</p></td><td><div><div><p>Object</p></div></div></td><td><p>Entries to add to the archive file.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr><tr><td><p>Archiver</p></td><td><div><div><p><a href="#zip-archiver">Zip Archiver</a></p></div></div></td><td><p>Archiver strategy that compresses multiple entries into an archive.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Output Mime Type</p></td><td><div><div><p>String</p></div></div></td><td><p>MIME type of the payload that this operation outputs.</p></td><td></td><td></td></tr><tr><td><p>Output Encoding</p></td><td><div><div><p>String</p></div></div></td><td><p>Encoding of the payload that this operation outputs.</p></td><td></td><td></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#repeatable-in-memory-stream">Repeatable In Memory Stream</a></p></li><li><p><a href="#repeatable-file-store-stream">Repeatable File Store Stream</a></p></li><li><p><a href="#non-repeatable-stream">Non-repeatable Stream</a></p></li></ul></div></div></td><td><p>Configures how Mule processes streams. Repeatable streams are the default behavior.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Expression that evaluates the operation’s output. The expression outcome is stored in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p><strong>Type</strong></p></td><td><div><div><p>Binary</p></div></div></td></tr></tbody></table>

#### Throws

- COMPRESSION:COULD\_NOT\_COMPRESS

### Compress

`<compression:compress>`

Compresses a given content using the configured format `Zip` or `GZip`.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Content</p></td><td><div><div><p>Binary</p></div></div></td><td><p>Content to compress.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr><tr><td><p>Compressor</p></td><td><div><div><p>One of:</p></div><div><ul><li><p>gzip-compressor</p></li><li><p><a href="#zip-compressor">Zip Compressor</a></p></li></ul></div></div></td><td><p>Compressor strategy that compresses a file or a single-entry archive.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Output Mime Type</p></td><td><div><div><p>String</p></div></div></td><td><p>MIME type of the payload that this operation outputs.</p></td><td></td><td></td></tr><tr><td><p>Output Encoding</p></td><td><div><div><p>String</p></div></div></td><td><p>Encoding of the payload that this operation outputs.</p></td><td></td><td></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#repeatable-in-memory-stream">Repeatable In Memory Stream</a></p></li><li><p><a href="#repeatable-file-store-stream">Repeatable File Store Stream</a></p></li><li><p><a href="#non-repeatable-stream">Non-repeatable Stream</a></p></li></ul></div></div></td><td><p>Configures how Mule processes streams. Repeatable streams are the default behavior.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Expression that evaluates the operation’s output. The expression outcome is stored in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p><strong>Type</strong></p></td><td><div><div><p>Binary</p></div></div></td></tr></tbody></table>

#### Throws

- COMPRESSION:COULD\_NOT\_COMPRESS

### Decompress

`<compression:decompress>`

Decompresses a single entry of compressed content in the configured format of `Zip` or `GZip`.
Compressed archives can have multiple entries. The **Decompress** operation manages only
single-entry archives because if the archive contains more than one entry, the operation does not
know which entry to return. For multiple entry archives, use this module’s **Extract** operation,
which enables you to select only formats that accept multiple entries.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Compressed</p></td><td><div><div><p>Binary</p></div></div></td><td><p>Content to decompress.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr><tr><td><p>Decompressor</p></td><td><div><div><p>One of:</p></div><div><ul><li><p>gzip-decompressor</p></li><li><p>zip-decompressor</p></li></ul></div></div></td><td><p>Decompressor strategy that decompress a file or a single-entry archive.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Output Mime Type</p></td><td><div><div><p>String</p></div></div></td><td><p>MIME type of the payload that this operation outputs.</p></td><td></td><td></td></tr><tr><td><p>Output Encoding</p></td><td><div><div><p>String</p></div></div></td><td><p>Encoding of the payload that this operation outputs.</p></td><td></td><td></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#repeatable-in-memory-stream">Repeatable In Memory Stream</a></p></li><li><p><a href="#repeatable-file-store-stream">Repeatable File Store Stream</a></p></li><li><p><a href="#non-repeatable-stream">Non-repeatable Stream</a></p></li></ul></div></div></td><td><p>Configures how Mule processes streams. Repeatable streams are the default behavior.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Expression that evaluates the operation’s output. The expression outcome is stored in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p><strong>Type</strong></p></td><td><div><div><p>Binary</p></div></div></td></tr></tbody></table>

#### Throws

- COMPRESSION:COULD\_NOT\_DECOMPRESS

- COMPRESSION:INVALID\_ARCHIVE

- COMPRESSION:TOO\_MANY\_ENTRIES

### Extract

`<compression:extract>`

Decompresses a given content that represent an archive in a compression format.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Compressed</p></td><td><div><div><p>Binary</p></div></div></td><td><p>Compressed archive content to decompress.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Extractor</p></td><td><div><div><p>One of:</p></div><div><ul><li><p>zip-extractor</p></li></ul></div></div></td><td><p>Extractor strategy that decompresses an archive with multiple entries that are compressed in a particular format.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#repeatable-in-memory-stream">Repeatable In Memory Stream</a></p></li><li><p><a href="#repeatable-file-store-stream">Repeatable File Store Stream</a></p></li><li><p><a href="#non-repeatable-stream">Non-repeatable Stream</a></p></li></ul></div></div></td><td><p>Configures how Mule processes streams. Repeatable streams are the default behavior.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Expression that evaluates the operation’s output. The expression outcome is stored in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p><strong>Type</strong></p></td><td><div><div><p>Object</p></div></div></td></tr></tbody></table>

#### Throws

- COMPRESSION:COULD\_NOT\_DECOMPRESS

- COMPRESSION:INVALID\_ARCHIVE

## Types

### Repeatable In Memory Stream

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Initial Buffer Size</p></td><td><div><div><p>Number</p></div></div></td><td><p>This is the amount of memory to allocate to consume the stream and provide random access to it. If the stream contains more data than can fit into this buffer, then the buffer expands according to the bufferSizeIncrement attribute, with an upper limit of maxInMemorySize.</p></td><td></td><td></td></tr><tr><td><p>Buffer Size Increment</p></td><td><div><div><p>Number</p></div></div></td><td><p>This is by how much the buffer size expands if it exceeds its initial size. Setting a value of zero or lower will mean that the buffer should not expand, meaning that a STREAM_MAXIMUM_SIZE_EXCEEDED error will be raised when the buffer gets full.</p></td><td></td><td></td></tr><tr><td><p>Max Buffer Size</p></td><td><div><div><p>Number</p></div></div></td><td><p>This is the maximum amount of memory that will be used. If more than that is used then a STREAM_MAXIMUM_SIZE_EXCEEDED error will be raised. A value lower or equal to zero means no limit.</p></td><td></td><td></td></tr><tr><td><p>Buffer Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>BYTE</p></li><li><p>KB</p></li><li><p>MB</p></li><li><p>GB</p></li></ul></div></div></td><td><p>The unit in which all these attributes are expressed</p></td><td></td><td></td></tr></tbody></table>

### Repeatable File Store Stream

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Max In Memory Size</p></td><td><div><div><p>Number</p></div></div></td><td><p>Defines the maximum memory that the stream should use to keep data in memory. If more than that is consumed then it will start to buffer the content on disk.</p></td><td></td><td></td></tr><tr><td><p>Buffer Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>BYTE</p></li><li><p>KB</p></li><li><p>MB</p></li><li><p>GB</p></li></ul></div></div></td><td><p>The unit in which maxInMemorySize is expressed</p></td><td></td><td></td></tr></tbody></table>

### Non-repeatable Stream

Disables the repeatable stream functionality and uses non-repeatable streams to have less
performance overhead, memory use, and cost.

### Zip Compressor

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Force Zip64</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Enables you to compress files and byte arrays greater than 4 GB.</p></td><td><p>false</p></td><td></td></tr></tbody></table>

### Zip Archiver

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Force Zip64</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Enables you to archive files and byte arrays greater than 4 GB.</p></td><td><p>false</p></td><td></td></tr></tbody></table>

## See Also

[Salesforce Help](https://help.salesforce.com)
