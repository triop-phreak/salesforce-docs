---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c38276e48d87c2e39df171dc261d7ed77f02552f87fc005e4c2b08bc8221d268
title: Criteria Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-catalog-mgmt/business-apis/requests/connect-requests-criteria.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-criteria.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b1d4e9753784a521d7c9e53cca5236d23a1b222b159bc52c5456a7028b0b3098
products:
  - Revenue Cloud
---

# Criteria Input

Input representation of the filter criteria item request.

**JSON Example**


```nolang

"criteria":
[{
   "attributeType": "ProductStandard",
   "property": "name",
   "operator": "eq",
   "value": "iPhone"
},
{
   "criteriaType": "CustomWhereCondition",
   "value": "(effectiveenddate = null OR effectiveenddate >= 2024-06-25)"
}
]
```

**Properties**

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`attributeType`|String|Search attribute type of the facet for a faceted search. Valid values are `ProductStandard`, `ProductCustom`, `ProductDynamicAttribute`, `ProductAttributeStandard`, or `ProductAttributeCustom`. This property is applicable if the **Use Indexed Data For Product Listing and Search** toggle from the Product Discovery Settings page from Setup is enabled.|Optional|63.0|
|`criteriaType`|String|Type of criteria for the filter. Valid value is `CustomWhereCondition`.|Required|60.0|
|`operator`|String|Operator used for the filter criteria.|Required|60.0|
|`property`|String|Property name to use in the filter, which must be the same as the object field.|Required|60.0|
|`value`|Object|Value for the filter criteria.|Required|60.0|

The supported operators are:

-   `eq`
-   `in`
-   `contains`—This value isn’t applicable if the **Use Indexed Data For Product Listing and Search** toggle from the Product Discovery Settings page from Setup is enabled.
-   `gt`—Specifies a greater than criteria. Available from API version 63.0 and later for Number, Date, and Datetime data types only.
-   `lt`—Specifies a less than criteria. Available from API version 63.0 and later for Number, Date, and Datetime data types only.
-   `gte`—Specifies a greater than or equal to criteria. Available from API version 63.0 and later for Number, Date, and Datetime data types only.
-   `lte`—Specifies a less than or equal to criteria. Available from API version 63.0 and later for Number, Date, and Datetime data types only.

