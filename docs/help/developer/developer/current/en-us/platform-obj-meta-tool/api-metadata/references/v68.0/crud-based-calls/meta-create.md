---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e392b694127f20eef8ce18ea70818203f1fe7113135554cea450955c6926f5bd
title: create()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/crud-based-calls/meta-create.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/crud-based-calls/meta-create.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 804f2b5f9fee9738e7ac1bef0d2be42af0ac02868d34318ba7e15183baac2276
products:
  - Salesforce Platform
---

# `create()`

Deprecated. Adds one or more new metadata components to your organization asynchronously. This call is removed as of API version 31.0 and is available in earlier versions only. Use `createMetadata()` instead.

## Syntax



```java
 AsyncResult[] = metadatabinding.create(Metadata[] metadata);
```

## Usage

Use this call to add one or more metadata components to your organization.

## Version

This call is available in API version 30.0 and earlier only. This call isn’t available in API version 31.0 and later. Use [createMetadata()](https://developer.salesforce.com/docs/platform/api-metadata/references/crud-based-calls/meta-createmetadata.md) instead.

## Permissions

Your client application must be logged in with the Modify Metadata Through Metadata API Functions or Modify All Data permission.

**note:** If a user requires access to metadata but not to data, enable the [Modify Metadata Through Metadata API Functions](https://developer.salesforce.com/docs/platform/api-metadata/guide/meta-metadata-perm.html) permission. Otherwise, enable the Modify All Data permission.

## Required Fields

The metadata components being created determine required fields. For more information about specific component types, see [Metadata Components and Types](https://developer.salesforce.com/docs/platform/guides/introduction/meta-objects-intro.md).

## Valid Data Values

You must supply values that are valid for the field’s data type, such as integers for integer fields (not alphabetic characters). In your client application, follow the data formatting rules specified for your programming language and development tool. (Your development tool handles the appropriate mapping of data types in SOAP messages).

## String Values

When storing values in string fields, the API trims any leading and trailing whitespace. For example, if the value of a label field is entered as `"MyObject "`, the value is stored in the database as `"MyObject"`.

## Basic Steps for Creating Metadata Components

Use the following process to create metadata components:

1.  Design an array, and populate it with the components you want to create. All components must be of the same type.
2.  Call [create()](https://developer.salesforce.com/docs/platform/api-metadata/references/crud-based-calls/meta-create.md) with the component array passed in as an argument.
3.  An [AsyncResult](https://developer.salesforce.com/docs/platform/api-metadata/references/result-objects/meta-asyncresult.md) object is returned for each component you try to create, and is updated with status information as the operation moves from a queue to completed or error state. Call [checkStatus()](https://developer.salesforce.com/docs/platform/api-metadata/references/utility-calls/meta-checkstatus.md) in a loop until the status values in [AsyncResult](https://developer.salesforce.com/docs/platform/api-metadata/references/result-objects/meta-asyncresult.md) indicate that all create operations are completed. Start with a wait time of 1 second between iterations of [checkStatus()](https://developer.salesforce.com/docs/platform/api-metadata/references/utility-calls/meta-checkstatus.md) calls, and double the wait time each time you make a subsequent call.

## Sample Code—Java

See [Step 3: Walk Through the Java Sample Code](https://developer.salesforce.com/docs/platform/api-metadata/guide/meta-quickstart-java-sample.html) for sample Java code using the `create()` call.

## Arguments

### metadata

- **Type**: [Metadata](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/metadata.htm)[]
- **Description**: Array of one or more metadata components.

  Limit: 10.

  You must submit arrays of only one type of component. For example, you could submit an array of 10 custom objects or 10 profiles, but not a mix of both types.

## Response

[AsyncResult](https://developer.salesforce.com/docs/platform/api-metadata/references/result-objects/meta-asyncresult.md)[]
