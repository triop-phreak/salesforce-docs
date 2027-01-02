---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f862cb09aad6f34e3285f20223e1c0a0f0b2fab09aefd09eb6022542a7313c9e
title: Level Enum
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-compression/level/apex-enum-compression-level.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-enum-compression-level.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 094962b3d125659581f7ca14f5b3ed589908c964e030aa4bef16ca69976bfed0
products:
  - Salesforce Platform
---

# Level Enum

Specifies the compression level for creating a zip file.

## Usage

Use `Level` enum with the `getLevel()` and `setLevel(value)` methods in the `ZipWriter` class.

## Enum Values

The following are the values of the `Compression.Level` enum.

|Value|Description|
|-----|-----------|
|`BEST_COMPRESSION`|Compression level for best compression.|
|`BEST_SPEED`|Compression level for fastest compression.|
|`DEFAULT_LEVEL`|Default compression level.|
|`NO_COMPRESSION`|Compression level for no compression.|

