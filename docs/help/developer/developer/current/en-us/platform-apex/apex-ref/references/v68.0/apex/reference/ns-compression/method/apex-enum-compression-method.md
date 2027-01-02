---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ba183d33080f47ed514bb6691f74d58c202125a9b4bcdef9dd0431aa69c99299
title: Method Enum
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-compression/method/apex-enum-compression-method.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-enum-compression-method.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8a56a115b83b3559b4df301159c0568a57ce52e06dcbfb4593bb7a0867881d8f
products:
  - Salesforce Platform
---

# Method Enum

Specifies the compression method for the zip entries.

## Usage

Use the `Method` enum with the `getMethod()` and `setMethod(method)` methods in the `ZipEntry` and `ZipWriter` classes.

## Enum Values

The following are the values of the `Compression.Method` enum.

|Value|Description|
|-----|-----------|
|`DEFLATED`|Deflated compression method for compressed entries.|
|`STORED`|No compression method for zip entries.|

