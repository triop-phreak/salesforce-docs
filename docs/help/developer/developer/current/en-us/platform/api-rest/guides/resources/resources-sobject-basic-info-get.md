---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b8a1f484a3677c2ade7744472bebf5ca10a0ff3f0a1f917899fc768f3c6420c0
title: Get Object Metadata Using sObject Basic Information
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-rest/guides/resources/resources-sobject-basic-info-get.md
canonical_url: https://developer.salesforce.com/docs/platform/api-rest/guide/resources-sobject-basic-info-get.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4b66f6040f8bdda2bb8ffc7e5d9ab12be7c0817c91997ddd7da0c5856e2ef688
products:
  - Salesforce Platform
---

# Get Object Metadata Using sObject Basic Information

Gets basic metadata for a specified object, including some object properties, recent items, and URIs for other resources related to the object.

To retrieve the complete metadata for an object, use the [sObject Describe](https://developer.salesforce.com/docs/platform/api-rest/guide/resources-sobject-describe.md) resource.

## Syntax

**URI:** `/services/data/vXX.X/sobjects/sObject/`

**Formats:** JSON, XML

**HTTP Method:** GET

**Authentication:** `Authorization: Bearer token`

**Parameters**

|Parameter|Description|
|---------|-----------|
|`sObject`|The name of the object. For example, `Account`. A required path parameter.|

## Example

For an example of retrieving metadata for an object, see [Get Metadata for an Object](https://developer.salesforce.com/docs/platform/api-rest/do-me/dome-sobject-basic-info.md).

**See Also**  


-   [Object Reference for the Salesforce Platform](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/)

