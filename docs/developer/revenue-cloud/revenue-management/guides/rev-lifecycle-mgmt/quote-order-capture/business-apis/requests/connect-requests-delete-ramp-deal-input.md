---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e61b3872ed1a9cda3f725d2f1765e17151c45c474ac67915fae105c323bbab3d
title: Delete Ramp Deal Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/business-apis/requests/connect-requests-delete-ramp-deal-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-delete-ramp-deal-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e28002ee95acb822b7bd91ca81fd8fbfa241925168d1b5074a1e5f48ffce64ef
products:
  - Revenue Cloud
---

# Delete Ramp Deal Input

Input representation of the request to delete a ramp deal.

## JSON Example


```nolang
{
  "rampDealIds": [
    "0Q0xx0000004CDxCAM",
    "0QLxx0000004CSOGA2"
  ]
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`rampDeal​Ids`|String[]|Ramp identifier on the quote line item or order item.|Required|62.0|

