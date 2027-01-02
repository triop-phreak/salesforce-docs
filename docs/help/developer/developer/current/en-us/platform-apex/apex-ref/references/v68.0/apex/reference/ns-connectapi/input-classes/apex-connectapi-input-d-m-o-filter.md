---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ce2c6eacd7ebc595a06c7667fd83b949a2d97dcced3c3169c15644c0211379f3
title: ConnectApi.DMOFilterInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-d-m-o-filter.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-d-m-o-filter.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 84bb02ec4d518df696de427e23efad2aa196389a372705d06100272613a98702
products:
  - Salesforce Platform
---

# ConnectApi.DMOFilterInput

Represents the DMO filter input.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`entityFilter`|[`BaseComparisonInputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-base-comparison.md)|Entity filter.| |60.0|
|`entityFilterType`|String|Type of the entity filter.| |60.0|
|`entityName`|String|Name of the entity.| |60.0|
|`filterLimit`|[`DmoFilterLimitInputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-dmo-filter-limit.md)|Filter limit.| |60.0|
|`inheritedFilter`|[`BaseComparisonInputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-base-comparison.md)|Inherited filter.| |60.0|
|`inheritedFilterType`|String|Type of the inherited filter.| |60.0|
|`queryPathConfigForActivateOnToContainer`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\< [`ConnectApi.QueryPathInputConfig`>](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-query-path-config.md)|Path from the activation to the container.| |60.0|
|`queryPathConfigFromContainerToEntity`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\< [`ConnectApi.QueryPathInputConfig`>](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-query-path-config.md)|Path from the container to the entity.| |60.0|

