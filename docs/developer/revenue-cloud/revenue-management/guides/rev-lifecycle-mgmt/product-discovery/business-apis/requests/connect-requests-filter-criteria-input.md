---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 19d57b9a343e1ed6cebc446dbe6ae65fecb0bd743c2396514587a22915bdbc84
title: Filter Criteria Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-discovery/business-apis/requests/connect-requests-filter-criteria-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-filter-criteria-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 56d08dcb6ce8310430778f941e29765a1b5be388db8b531b08b3254c619a94fa
products:
  - Revenue Cloud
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
|`attributeType`|String|Search attribute type of the facet for a faceted search.|Optional|63.0|
|`operator`|String|Operator used for the filter criteria.|Required|60.0|
|`property`|String|Property name to use in the filter, which must be the same as the object field. The supported property is `name`.|Required|60.0|
|`value`|Object|Value for the filter criteria.|Required|60.0|

Valid values are:

-   `ProductStandard`
-   `ProductCustom`
-   `ProductDynamicAttribute`
-   `ProductAttributeStandard`
-   `ProductAttributeCustom`

The supported operators are:

-   `eq`
-   `in`
-   `contains`
-   `gt`—Specifies a greater than criteria. Available from API version 63.0 and later for Number, Date, and Datetime data types only.
-   `lt`—Specifies a less than criteria. Available from API version 63.0 and later for Number, Date, and Datetime data types only.
-   `gte`—Specifies a greater than or equal to criteria. Available from API version 63.0 and later for Number, Date, and Datetime data types only.
-   `lte`—Specifies a less than or equal to criteria. Available from API version 63.0 and later for Number, Date, and Datetime data types only.

