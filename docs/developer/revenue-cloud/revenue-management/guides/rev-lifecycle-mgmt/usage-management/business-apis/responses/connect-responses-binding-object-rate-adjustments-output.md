---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d98f0c8dede66a87a72f8287aa243273b7a8e951bdf9103fae586839e93984e8
title: Binding Object Rate Adjustments
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/usage-management/business-apis/responses/connect-responses-binding-object-rate-adjustments-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-binding-object-rate-adjustments-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 412136dff7c12a400d582f4a4e7cf08d2793f685d678d976eda0dfd26ed37bfe
products:
  - Revenue Cloud
---

# Binding Object Rate Adjustments

Output representation of the details of binding target rate adjustments.

## JSON Example

This example includes the details of binding target rate adjustments.


```nolang
{
  "negotiatedRateAdjustments": [
    {
      "lowerBound": 101,
      "name": null,
      "rateAdjustmentId": "1DMSB000001N3C74AK",
      "rateAdjustmentType": "Amount",
      "rateAdjustmentValue": 10,
      "tierUnitOfMeasure": "USD",
      "upperBound": null
    },
    {
      "lowerBound": 1,
      "name": null,
      "rateAdjustmentId": "1DMSB000001N3C64AK",
      "rateAdjustmentType": "Percentage",
      "rateAdjustmentValue": 30,
      "tierUnitOfMeasure": "USD",
      "upperBound": 100
    }
  ]
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`lowerBound`|Double|Minimum quantity for the adjustment to be applicable.|Small, 65.0|65.0|
|`name`|String|Name of the tier or binding object rate adjustment.|Small, 65.0|65.0|
|`rateAdjustmentId`|String|ID of the binding object rate adjustment.|Small, 65.0|65.0|
|`rateAdjustmentType`|String|Type of the binding object rate adjustment.|Small, 65.0|65.0|
|`rateAdjustmentValue`|Double|Value of the binding object rate adjustment.|Small, 65.0|65.0|
|`tierUnitOfMeasure`|String|Unit of measure that represents the tier or binding object rate adjustment.|Small, 65.0|65.0|
|`upperBound`|Double|Maximum quantity for the adjustment to be applicable.|Small, 65.0|65.0|

