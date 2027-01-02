---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d0dc5c51579b0e4abaac2d12e4185ca082d382ee43bbf258ca4ff1e59f969150
title: ConnectApi.AttributeLimitingExpressionInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-attribute-limiting-expression.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-attribute-limiting-expression.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5ac4f30fe6038c41261ab67417809bbc07a6c9570f636b5271cd54219e542ed5
products:
  - Salesforce Platform
---

# ConnectApi.AttributeLimitingExpressionInput

Represents the limiting expression input for an activation.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`attributeName`|String|Name of the attribute.| |63.0|
|`entityName`|String|Name of the entity.| |63.0|
|`order`|[`FilterSortOrderEnum`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifiltersortorder)|The sort order for filtering.<ul><li>`FilterSortOrderAsc`</li><li>`FilterSortOrderDesc`</li></ul>| |63.0|
|`queryPathConfig`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\< [`ConnectApi.QueryPathInputConfig`>](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-query-path-config.md)|Query path configuration input.| |63.0|
|`type`|String|Type of attribute.| |63.0|

