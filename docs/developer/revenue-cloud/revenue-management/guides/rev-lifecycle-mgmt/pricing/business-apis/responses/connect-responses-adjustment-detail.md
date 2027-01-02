---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 35333d0658b95f512c27eeba59a210fb8d43a952e1413364d33fee1bf75002d3
title: Adjustment Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/pricing/business-apis/responses/connect-responses-adjustment-detail.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-adjustment-detail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 590fa7a6cdefef11ed5c784eee8e291eecc00be5b975724efe63c0f031ae39a5
products:
  - Revenue Cloud
---

# Adjustment Details

Output representation of a pricing adjustment request.

## JSON Example


```nolang

 "pricingElement": {
      "adjustments": [{
      "adjustmentType": null,
      "adjustmentValue": null
    }],
      "name": "List Price",
      "elementType": "ListPrice"
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`adjustments`|Map\<String, Object>[]|Details of the pricing element.|Small, 60.0|60.0|
|`description`|String|Description of the pricing element.|Small, 60.0|60.0|
|`element​Type`|String|Type of the pricing element.|Small, 60.0|60.0|
|`name`|String|Name of the pricing element.|Small, 60.0|60.0|

