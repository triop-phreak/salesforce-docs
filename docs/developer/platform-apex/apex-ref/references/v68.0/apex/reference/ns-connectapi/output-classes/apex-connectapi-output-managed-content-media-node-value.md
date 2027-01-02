---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 387cb03fd15536e9fb570e45b0fbbb59e247ac74c6ea6312160d78824f58880e
title: ConnectApi.ManagedContentMediaNodeValue
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-managed-content-media-node-value.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-managed-content-media-node-value.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b4b0aa32727cb756da00c8bad57e2c7b6fab8d952dbd32b87165bb7d18dbcc9c
products:
  - Salesforce Platform
---

# ConnectApi.ManagedContentMediaNodeValue

Managed content node of media type.

Subclass of [ConnectApi.ManagedContentNodeValue](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-managed-content-node-value.md).

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`altText`|String|Alternative text for the managed content node.|47.0|
|`altUrl`|String|Alternative URL to the managed content node.<br/>In version 49.0 and later, this information is returned in the `thumbnailUrl` property.|47.0–48.0|
|`contentKey`|String|Content key of the managed content.|51.0|
|`fileName`|String|File name of the managed content node.|48.0|
|`mediaType`|[`ConnectApi.ConnectManagedContentMediaType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapiconnectmanagedcontentmediatype)|Type of managed content media. Value is `Image`.|47.0|
|`mimeType`|String|MIME type of the managed content node.|47.0|
|`resourceUrl`|String|Resource URL to the image.<br/>In version 48.0, the resource URL is available if referencing asset files and is `null` if referencing media. In version 49.0 and later, the resource URL is available if referencing asset files or media.|48.0|
|`thumbnailUrl`|String|URL to the thumbnail of the media.|49.0|
|`title`|String|Title of the managed content node.|47.0|
|`unauthenticatedUrl`|String|Unauthenticated URL to the image or `null` if the image isn’t visible to external users.|48.0|
|`url`|String|URL to the image.|47.0|

