---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 85def416c500cc7a5ff51b2d838121fab1ed4a94ced8d8c87e3c40558ced9e50
title: Binding Object Rate
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/usage-management/business-apis/responses/connect-responses-binding-object-rate-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-binding-object-rate-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 221167b2c0f00351311582e255af03ee36d069ee2095d818995a62e8e77fae37
products:
  - Revenue Cloud
---

# Binding Object Rate

Output representation of the details of Binding Object Rates object or Asset Rates object.

## JSON Example

This example includes the details of a binding object rate.


```nolang
{
  "bindingObjectRate": {
    "id": "1QNSB0000001JyH4AU,1QNSB0000001JyI4AU",
    "negotiatedRate": null,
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
    ],
    "rate": 100,
    "rateCardEntryId": "1CJSB000000207R4AQ,1CJSB000000207S4AQ",
    "rateUnitOfMeasureName": "USD"
  }
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`id`|String|ID of the `Binding Object Rate Card Entry` or `Asset Rate Card Entry` object.|Big, 65.0|65.0|
|`negotiated​Rate`|Double|Negotiated rate available in the `Binding Object Rate Card Entry` or `Asset Rate Card Entry` object.|Big, 65.0|65.0|
|`negotiatedRate​Adjustments`|[Binding Object Rate Adjustments](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-binding-object-rate-adjustments-output.md)[]|List of rate adjustments available in the `Binding Object Rate Adjustment` or `Asset Rate Adjustment`.|Big, 65.0|65.0|
|`rate`|Double|Rate of the rate card entry associated to the `Binding Object Rate Card Entry` or `Asset Rate Card Entry` object.|Big, 65.0|65.0|
|`rateCard​EntryId`|String|ID of the rate card entry associated to the `Binding Object Rate Card Entry` or `Asset Rate Card Entry` object.|Big, 65.0|65.0|
|`rateUnitOf​MeasureName`|String|Rate unit of measure of the rates.|Big, 65.0|65.0|

