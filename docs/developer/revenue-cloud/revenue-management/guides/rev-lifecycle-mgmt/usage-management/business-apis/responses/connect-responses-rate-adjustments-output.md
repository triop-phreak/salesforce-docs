---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6ce877841c0c6de526346c1b998199bdeffe9f44914312d4bc123524c5232e6f
title: Rate Adjustments
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/usage-management/business-apis/responses/connect-responses-rate-adjustments-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-rate-adjustments-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7f0d51e9592d8dd60a546121cb4f2153bd10a81ecc1d3b39379b009a7029ed82
products:
  - Revenue Cloud
---

# Rate Adjustments

Output representation of the details of a rate adjustment.

## JSON Example


```nolang
      "rateAdjustments": [
        {
           "fields": {},
           "lowerBound": 0.0,
           "name": null,
           "negotiatedRateAdjustmentId": null,
           "rateAdjustmentId": "1ENxx0000004C9BGAU",
           "rateAdjustmentType": "Percentage",
           "rateAdjustmentValue": 10.0,
           "tierUnitOfMeasure": "USD",
           "upperBound": 50.0
        }
    ]
```

If the `negotiable` property value that’s associated with a rate card entry is blank, then the data is derived from Product Catalog Management. If it isn’t blank, then the data is derived from Rate Management.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`fields`|Map\<String, [Fields Response](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-fields-output.md)>|List of optional fields and their values that belong to the rate adjustment object.|Big, 63.0|63.0|
|`lowerBound`|Double|Minimum quantity for the adjustment to be applicable.|Small, 63.0|63.0|
|`name`|String|Name of the tier.|Small, 63.0|63.0|
|`negotiatedRate​Adjustment​Id`|String|ID of the negotiated rate adjustment.|Small, 63.0|63.0|
|`rateAdjustment​Id`|String|ID of the rate adjustment.|Small, 63.0|63.0|
|`rateAdjustment​Type`|String|Type of the rate adjustment.|Small, 63.0|63.0|
|`rateAdjustment​Value`|Double|Value of the rate adjustment.|Small, 63.0|63.0|
|`tierUnitOf​Measure`|String|Unit of measure representing the tier.|Small, 63.0|63.0|
|`upperBound`|Double|Maximum quantity for the adjustment to be applicable.|Small, 63.0|63.0|

