---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3e156584c3ab627873a17770f7f3440c1c136b863024f8d59e9e042ad408b495
title: Resource Detail
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/usage-management/business-apis/responses/connect-responses-resource-detail-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-resource-detail-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bf99b469715c9e13aaf8e5db276a411fe1bd9b9a553e2111ac20d601a68c514a
products:
  - Revenue Cloud
---

# Resource Detail

Output representation of the details of a specific usage resource.

## JSON Example


```nolang
{
  "resources": [
    {
      "liableSummaryId": "1HG000000000001",
      "usageResourceId": "1BX000000000004",
      "usageResourceName": "SF Credits",
      "usageResourceUomId": "1UM000000000001",
      "usageResourceUomUnitCode": "CREDIT",
      "resourceTotalOverageQuantity": 333.33,
      "resourceTotalOverageAmount": 333.33,
      "resourceTotalConsumption": 1500,
      "rateAndConsumptionSources": [
        {
          "startDate": "2025-01-01",
          "endDate": "2025-01-31",
          "rateUomId": "USD",
          "ratableSummaryId": "URS3",
          "ratingExecutionId": "1RE000000000001",
          "overageQuantity": 333.33,
          "overageAmount ": 333.33,
          "totalConsumption": 1500,
          "netUnitRate": 1,
          "consumptionSources": [
            {
              "consumptionSourceId": "1AE000000000001",
              "consumptionUnit": 500
            },
            {
              "consumptionSourceId": "1CO000000000001",
              "consumptionUnit": 375,
              "commitRate": 1.5,
              "targetRate": 2,
              "cmtAssetRatableSummaryId": "URSCARID1"
            },
            {
              "consumptionSourceId": "1CO000000000002",
              "consumptionUnit": 125,
              "commitRate": 0.75,
              "targetRate": 1,
              "cmtAssetRatableSummaryId": "URSCARID2"
            }
          ]
        }
      ]
    }
  ]
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`liableSummaryId`|String|Unique identifier for the consumption summary.|Big, 66.0|66.0|
|`liableSummary​Status`|String|Status of liable summary.|Big, 66.0|66.0|
|`rateAnd​Consumption​Sources`|[Rate And Consumption Source Detail](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-rate-and-consumption-source-detail-output.md)[]|Details on rates and consumption sources.|Big, 66.0|66.0|
|`resourceTotal​Consumption`|Double|Total quantity of consumption for the resource.|Big, 66.0|66.0|
|`resourceTotal​OverageAmount`|Double|Total amount for the overage.|Big, 66.0|66.0|
|`resourceTotal​OverageQuantity`|Double|Total overage quantity.|Big, 66.0|66.0|
|`usageResource​Id`|String|ID of the specific usage resource.|Big, 66.0|66.0|
|`usageResource​Name`|String|Name of the usage resource.|Big, 66.0|66.0|
|`usageResource​UomId`|String|Unit of measure ID for the usage resource.|Big, 66.0|66.0|
|`usageResource​UomUnitCode`|String|Unit of measure code for the usage resource.|Big, 66.0|66.0|

