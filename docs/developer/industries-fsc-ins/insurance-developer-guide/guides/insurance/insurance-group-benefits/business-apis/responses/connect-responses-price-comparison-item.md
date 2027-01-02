---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b06ef96e68fe2b40add020d9746e998f90e424bf7c39a273a94e412c435bb55b
title: Price Comparison Item Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/responses/connect-responses-price-comparison-item.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-price-comparison-item.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bb152a080f71e1a5cc5c1805da670865dc57ac54e869bd62f24d6f0f1bb75f24
products:
  - Insurance
---

# Price Comparison Item Details

Output representation of the details of a single node in the price comparison, such as the overall summary, a plan, a group class, a member, or a coverage. The comparison is returned as a flat list of items. Build the hierarchy by matching the `parent` value of an item with the `id` value of another item.

## JSON Example


```nolang
{
  "category": "vision",
  "current": {
    "attributes": [],
    "fee": 40.00,
    "id": "0rHxx000000002bEAA",
    "premium": 2000.00,
    "tax": 180.00,
    "total": 2220.00
  },
  "durationKey": "dur1",
  "id": "identifier2",
  "name": "Vision Gold",
  "node": "plan",
  "parent": null,
  "previous": {
    "attributes": [],
    "fee": 20.00,
    "id": "0rHxx000000001aEAA",
    "premium": 1800.00,
    "tax": 180.00,
    "total": 2000.00
  }
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`category`|String|Product category that the item belongs to, such as `dental` or `vision`. The value is `null` for the overall summary item.|Small, 68.0|68.0|
|`current`|[Price Comparison Impact Details](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-price-comparison-impact.md)|New amounts for the item, after the change that's being analyzed.|Small, 68.0|68.0|
|`durationKey`|String|Key of the rating period that the item's amounts apply to. The key matches the `key` value of an entry in the `durations` list.|Small, 68.0|68.0|
|`id`|String|Identifier of the item within the response. Child items refer to this value through their `parent` property.|Small, 68.0|68.0|
|`name`|String|Display name of the item, such as the plan name, group class name, coverage name, or member name. The value is null for the overall summary item.|Small, 68.0|68.0|
|`node`|String|Type of the element that the item represents. Valid values are `summary`, `plan`, `class`, `member`, and `coverage`.|Small, 68.0|68.0|
|`parent`|String|Identifier of the parent item in the comparison hierarchy. The value is `null` for the top-level items, such as the overall summary and the plans.|Small, 68.0|68.0|
|`previous`|[Price Comparison Impact Details](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-price-comparison-impact.md)|Old amounts for the item, before the change that's being analyzed. The amounts are zero for a fresh enrollment, where no earlier price exists.|Small, 68.0|68.0|

