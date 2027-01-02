---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4025d51919b8642e269a7af1f99908066ebe3372297b197ba4d4b711bc77ea69
title: Filter Criteria Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme-dev/guides/comms-sales/business-apis/requests/connect-requests-filter-criteria-input.md
canonical_url: https://developer.salesforce.com/docs/industries/cme-dev/guide/connect-requests-filter-criteria-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3ddc867543ac3eda291f39f5d5e46ad0707940e6d6e751c82204d6cde251753c
products:
  - Industry Solutions
---

# Filter Criteria Input

Input representation of the criteria to filter records based on supported properties.

## JSON Example


```nolang

"criteria":
 [{
   "attributeType": "ProductStandard",
   "property": "name",
   "operator": "eq",
   "value": "iPhone"
 }]
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`attributeType`|String|Search attribute type of the facet for a faceted search. Valid values are:<br/><ul><li>`ProductStandard`</li><li>`ProductCustom`</li><li>`ProductDynamicAttribute`</li><li>`ProductAttributeStandard`</li><li>`ProductAttributeCustom`</li></ul>|Optional|63.0|
|`operator`|String|Operator used for the filter criteria.<br/> The supported operators are:<br/><ul><li>`eq`</li><li>`in`</li><li>`contains`</li><li>`gt`—Specifies a greater than criteria. Available from API version 63.0 and later for Number, Date, and Datetime data types only.</li><li>`lt`—Specifies a less than criteria. Available from API version 63.0 and later for Number, Date, and Datetime data types only.</li><li>`gte`—Specifies a greater than or equal to criteria. Available from API version 63.0 and later for Number, Date, and Datetime data types only.</li><li>`lte`—Specifies a less than or equal to criteria. Available from API version 63.0 and later for Number, Date, and Datetime data types only.</li></ul>|Required|60.0|
|`property`|String|Property name to use in the filter, which must be the same as the object field.<br/>The supported property is `name`.|Required|60.0|
|`value`|Object|Value for the filter criteria.|Required|60.0|

