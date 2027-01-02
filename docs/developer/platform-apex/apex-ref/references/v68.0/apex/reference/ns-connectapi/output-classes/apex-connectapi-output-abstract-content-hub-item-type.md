---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a0e7881d6b38aee97b473f3cf234726182adc4ec8f7f7c4b9355f382ef97b66f
title: ConnectApi.AbstractContentHubItemType
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-abstract-content-hub-item-type.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-abstract-content-hub-item-type.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 447039919eb8c4909bed6f66a5b263705a44487392eb0b9c98a0d17ba041d5bf
products:
  - Salesforce Platform
---

# ConnectApi.AbstractContentHubItemType

An item type associated with a repository folder.

This class is abstract.

Superclass of:

-   [ConnectApi.ContentHubItemTypeDetail](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-content-hub-item-type-detail.md)
-   [ConnectApi.ContentHubItemTypeSummary](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-content-hub-item-type-summary.md)

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`contentStream​Support`|[`ConnectApi.​ContentHub​StreamSupport`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapicontenthubstreamsupport)|Support for content streaming. Values are:<ul><li>`ContentStreamAllowed`</li><li>`ContentStreamNotAllowed`</li><li>`ContentStreamRequired`</li></ul>|39.0|
|`description`|String|Description of the item type.|39.0|
|`displayName`|String|Display name of the item type.|39.0|
|`id`|String|ID of the item type.|39.0|
|`isVersionable`|Boolean|Indicates whether the item type can have versions.|39.0|
|`url`|String|URL to the detailed information of the item type.|39.0|

