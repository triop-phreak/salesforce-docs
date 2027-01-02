---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e54e1114cc9abfe25de8308e481296181a215eefc023a7f79db1ef58e12b49bb
title: Price Comparison Impact Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/responses/connect-responses-price-comparison-impact.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-price-comparison-impact.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9173ecefdc20cb4ad75e5900db1b7c64687954b7c7ae8c4b1118528e627ed409
products:
  - Insurance
---

# Price Comparison Impact Details

Output representation of the priced amounts for one side of a comparison. Each comparison item returns this representation twice, once as the previous amounts and once as the current amounts, so that you can show the price impact of the change.

## JSON Example


```nolang
{
  "attributes": [
    {
      "name": "copay",
      "type": "Currency",
      "value": "$100"
    },
    {
      "name": "coinsurance",
      "type": "Percent",
      "value": "10%"
    }
  ],
  "fee": 20.00,
  "id": "0rHxx000000001aEAA",
  "premium": 2000.00,
  "tax": 180.00,
  "total": 2200.00
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`attributes`|[Price Comparison Attribute Details](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-price-comparison-attribute.md)[]|List of the plan or coverage attributes, such as copay and coinsurance, that apply to this side of the comparison. The list is populated only when the request sets `fetchAttributes` to `true`.|Small, 68.0|68.0|
|`fee`|Double|Rolled-up fee amount for this node.|Small, 68.0|68.0|
|`id`|String|ID of the priced record, such as the group census member plan, that this side of the comparison was calculated from. Use this ID to correlate the amounts with the underlying record.|Small, 68.0|68.0|
|`premium`|Double|Premium amount for this node, before taxes and fees.|Small, 68.0|68.0|
|`tax`|Double|Rolled-up tax amount for this node.|Small, 68.0|68.0|
|`total`|Double|Total of all the charges for this node, including the premium, taxes, and fees.|Small, 68.0|68.0|

