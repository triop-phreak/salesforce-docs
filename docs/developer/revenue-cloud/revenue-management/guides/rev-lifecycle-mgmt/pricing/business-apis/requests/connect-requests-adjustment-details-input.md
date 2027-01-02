---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 37f6a58e5730070d9b102aad60667a9c0bf6f23f0d22dd2e1f5d894ad8fe98be
title: Adjustment Details Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/pricing/business-apis/requests/connect-requests-adjustment-details-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-adjustment-details-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 51830367bcd5b5fd746d15003a0c40ccddae06a36d5963ca4d2bc84ed6e2863e
products:
  - Revenue Cloud
---

# Adjustment Details Input

Input representation of the adjustment details.

## JSON Example


```nolang

   "pricingElement": {
     "adjustments": [{
     "AdjustmentValue": "15.00",
     "AdjustmentType": "Percentage"
  }],
   "description": null,
   "elementType": "VolumeDiscount",
   "name": "Volume Discount"
 }
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`adjustments`|Map\<String, Object>[]|Details of the pricing element.|Optional|60.0|
|`description`|String|Description of the pricing element.|Optional|60.0|
|`elementType`|String|Type of the pricing element.|Optional|60.0|
|`name`|String|Name of the pricing element.|Optional|60.0|

