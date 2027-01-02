---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: be44a71912ae92bcd9e0708da2ba3df4614f03e6c3947c3b4700f81db3658d45
title: ConnectApi.AttributeFilterExpression
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-attribute-filter-expression.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-attribute-filter-expression.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: efc84b2d17a51c4888a22abf333b9966cb680862a8d9afef5a4ef375a5aafdfe
products:
  - Salesforce Platform
---

# ConnectApi.AttributeFilterExpression

Represents the activation attribute filter expression.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`conjunction`|[`FilterConjunctionEnum`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifilterconjunction)|Conjunction for the activation attribute filter expression.<ul><li>`FilterConjunctionAnd`</li><li>`FilterConjunctionOr`</li></ul>|60.0|
|`filters`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.AttributeFilter`>](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-attribute-filter.md)|List of attribute filters.|60.0|

