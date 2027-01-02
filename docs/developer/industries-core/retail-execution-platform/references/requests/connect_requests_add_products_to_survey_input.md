---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d13b9ffb188122ec87140c2bd6c7526ed203098b87a0b96ba452691ddce9aa42
title: Add Products to Survey Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/requests/connect_requests_add_products_to_survey_input.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/connect_requests_add_products_to_survey_input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: af2cbc2635c2b4b1842f1c8bb6562c8ee54123c2d4c19fda05f61ed639807023
products:
  - Consumer Goods
---
# Add Products to Survey Input

Input representation to add products to a visit's product survey.

## JSON Example

```
{
  "visitId": "a0Vxx0000000001AAA",
  "productIds": [
    "01txx0000000002AAA"
  ]
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`visitId`|String|Specifies the visit to add products to.|Optional|68.0|
|`productIds`|String[]|Specifies the products to add. At least one product is required. Duplicate product identifiers are ignored.|Optional|68.0|
