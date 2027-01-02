---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0ff29faf2a13520b0a11d962df78d801543234bc857fc113eb242b781b5a8717
title: ConnectApi.ManagedContentMediaSourceNodeValue
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-managed-content-media-source-node-value.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-managed-content-media-source-node-value.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 44d66e0b0b9c2770e208e5b9967dfb2a07a67cd9c6079b3dcbe0137db0570b3b
products:
  - Salesforce Platform
---

# ConnectApi.ManagedContentMediaSourceNodeValue

Source of managed content media.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`fileName`|String|File name of the media source.|49.0|
|`isExternal`|Boolean|Specifies whether the media source is referenced via an external URL (`true`) or uploaded (`false`).|49.0|
|`mediaType`|[`ConnectApi.ConnectManagedContentMediaType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapiconnectmanagedcontentmediatype)|Type of managed content media. Values are:<ul><li>`Document`</li><li>`Image`</li></ul>|49.0|
|`mimeType`|String|MIME type of the media source.|49.0|
|`referenceId`|String|Reference ID of the uploaded media source.|49.0|
|`resourceUrl`|String|Resource URL of the media source.|49.0|
|`unauthenticatedUrl`|String|URL to the media source for unauthenticated users, or `null` if the media source isn’t available to external users.|49.0|
|`url`|String|URL to the media source for authenticated users.|49.0|

