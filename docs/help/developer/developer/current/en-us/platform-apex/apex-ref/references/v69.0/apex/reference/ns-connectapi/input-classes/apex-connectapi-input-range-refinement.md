---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dfd7b1f48ca6c9199d636543fb38c6919d5d977dd4ff0f8ae131b23743515cf4
title: ConnectApi.RangeRefinementInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-range-refinement.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-range-refinement.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 318f77078eb54cfe0b3859920c72cbdefd272633ced4386342aa285dc3dcc5d6
products:
  - Salesforce Platform
---

# ConnectApi.RangeRefinementInput

Attribute-based refinement with minimum or maximum numeric values for product search.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`attributeType`|String|Type of search attribute for the refinement. Values are:<ul><li>`Custom`</li><li>`Standard`</li><li>`PricebookEntry`</li></ul>|Required|64.0|
|`max`|String|Maximum value for range refinement.|Required if `min` isn't specified|64.0|
|`min`|String|Minimum value for range refinement.|Required if `max` isn't specified|64.0|
|`nameOrId`|String|Developer name of the attribute for the refinement.|Required|64.0|
|`type`|String|Type of the refinement. Values is:<ul><li>`Range`</li></ul>|Required|64.0|

