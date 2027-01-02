---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e1de27e4261804dbea97682d985e5c7e64f5515cf5252b2dd570dcec540bd5b8
title: Billing Period
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/usage-management/business-apis/responses/connect-responses-billing-period-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-billing-period-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c1f29d440eb3c81faad793f7d2cbc5250104a359fd260435994153fab99fa210
products:
  - Revenue Cloud
---

# Billing Period

Output representation of the details of a specific billing period.

## JSON Example


```nolang
{
  "billingPeriods": [
    {
      "startDate": "2025-01-01",
      "endDate": "2025-01-31",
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
  ]
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`endDate`|String|End date of the billing period.|Big, 66.0|66.0|
|`resources`|[Resource Detail](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-resource-detail-output.md)[]|List of usage resources within the billing period.|Big, 66.0|66.0|
|`startDate`|String|Start date of the billing period.|Big, 66.0|66.0|

