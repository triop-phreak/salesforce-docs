---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bff4706a04cd63eb38ffc1287279274ebb07ed23cecb6424eb2af6e55d0afd6a
title: ConnectApi.RefinementInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-refinement.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-refinement.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 861436bd1736e14cab7652fb15d7e94b7f9ffafc707042973120271a62ec4dd2
products:
  - Salesforce Platform
---

# ConnectApi.RefinementInput

Attribute-based refinement input for product search.

This class is abstract and is a superclass of [ConnectApi.DistinctValueRefinementInput](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-distinct-value-refinement.md).

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`attributeType`|[`ConnectApi.​CommerceSearch​AttributeType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapicommercesearchattributetype)|Search attribute type.<ul><li>`Custom`</li><li>`ProductAttribute`</li><li>`Standard`</li></ul>|Required|52.0|
|`nameOrId`|String|Developer name of the attribute.In version 52.0 and later, the ID of the attribute isn’t supported.|Required|52.0|
|`type`|[`ConnectApi.​CommerceSearch​FacetType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapicommercesearchfacettype)|Search facet type. Value is:<ul><li>`DistinctValue`</li><li>`Range`</li></ul>|Required|52.0|

