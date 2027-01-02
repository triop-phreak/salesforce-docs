---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 659a2b256906756a50dff919bb25e968d43f970ac01f8cec43c7d19383e5ac1f
title: ConnectApi.DmoFilterLimitInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-dmo-filter-limit.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-dmo-filter-limit.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 178cf313e96490949982adc29ab4d47cec900898dad08c686fd7ecaacacf4572
products:
  - Salesforce Platform
---

# ConnectApi.DmoFilterLimitInput

Represents the DMO filter limit input.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`attributeName`|String|Name of the attribute.| |60.0|
|`maxNumberOfValues`|Integer|Max number of values to return.| |60.0|
|`order`|[`FilterSortOrderEnum`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifiltersortorder)|The sort order for filtering.<ul><li>`FilterSortOrderAsc`</li><li>`FilterSortOrderDesc`</li></ul>| |60.0|

