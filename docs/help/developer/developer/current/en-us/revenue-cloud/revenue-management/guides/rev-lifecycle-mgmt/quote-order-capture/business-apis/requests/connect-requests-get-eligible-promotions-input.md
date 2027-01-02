---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fa8f65d33e7955c29fa1b9c015800e7977eb7c1839f3fe6b58d419932f0142b9
title: Eligible Promotions Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/business-apis/requests/connect-requests-get-eligible-promotions-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-get-eligible-promotions-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 78d035f3ba8ae033e55311f4bcbedd2b8cce6f04f9dc60090f0ec554aebd3b81
products:
  - Revenue Cloud
---

# Eligible Promotions Input

Input representation of the request to get eligible promotions for line items. This representation includes the details to accept line item IDs and a sales transaction ID.

## JSON Example


```nolang
{
  "salesTransactionId": "0Q0xx0000004EOECA2",
  "lineItemIds": [
    "0QLxx0000004E7eGAE",
    "0QLxx0000004GCeGAM",
    "0QLxx0000004E7gGAE"
  ]
}

```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`lineItemIds`|String[]|List of line item IDs to evaluate for promotions. The object type is auto-determined from the sales transaction ID.|Required|66.0|
|`salesTransactionId`|String|The sales transaction ID, such as an order ID or a quote ID, for the promotion evaluation.|Required|66.0|

