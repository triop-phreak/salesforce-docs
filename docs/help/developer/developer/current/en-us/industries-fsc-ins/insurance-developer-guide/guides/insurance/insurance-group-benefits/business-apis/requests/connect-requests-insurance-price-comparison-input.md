---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 29950c247a3db02cd9a4ffcbc2b479d82b5099cc24eec1122b6c6774e63d76fc
title: Insurance Price Comparison Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/requests/connect-requests-insurance-price-comparison-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-price-comparison-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 61270ad3e347b00a19337ef7e54a88e4f89b6a1867f10a56ff78d4564b910969
products:
  - Insurance
---

# Insurance Price Comparison Input

Input representation of the optional filters that scope a price comparison for a group census. Use these settings to narrow the comparison to a product category or to specific members, and to control whether to get the plan and coverage attributes in the response.

## JSON Example


```nolang
{
  "category": "0ZGIO0000000gAX4AY",
  "fetchAttributes": false,
  "memberIds": {
    "values": [
      "0r6IO0000004F25AE"
    ]
  }
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`category`|String|ID of the product category to filter the comparison. If not specified, the API returns only the overall summary and the list of available categories.|Optional|68.0|
|`fetchAttributes`|Boolean|Indicates whether to return the attributes of the root products and coverages, such as copay and coinsurance (`true`) or not (`false`). The default value is `false`.<br/>If set to true, the API returns plan attribute differences instead of price comparison details.|Optional|68.0|
|`memberIds`|String[]|List of group census member IDs to compare prices for. If not specified, the API returns the summary view of the census instead of member-level comparisons.|Optional|68.0|

