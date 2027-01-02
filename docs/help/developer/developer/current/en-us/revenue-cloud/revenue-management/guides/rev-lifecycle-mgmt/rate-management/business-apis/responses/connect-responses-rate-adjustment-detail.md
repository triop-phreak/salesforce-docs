---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 584c10686b5b6387e8a66efab4464ee8f5686f9cec3176c1f177ce45e17706be
title: Adjustment Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/rate-management/business-apis/responses/connect-responses-rate-adjustment-detail.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-rate-adjustment-detail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d8b2279e1c8ce8be2fb2972bd19a320dbb60a19daee7d220086408d9ed1b9da5
products:
  - Revenue Cloud
---

# Adjustment Details

Output representation of a rate adjustment request.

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
|`adjustments`|Map\<String, Object>[]|Details of the rate element.|Small, 60.0|60.0|
|`description`|String|Description of the rate element.|Small, 60.0|60.0|
|`element​Type`|String|Type of the rate element.|Small, 60.0|60.0|
|`name`|String|Name of the rate element.|Small, 60.0|60.0|

