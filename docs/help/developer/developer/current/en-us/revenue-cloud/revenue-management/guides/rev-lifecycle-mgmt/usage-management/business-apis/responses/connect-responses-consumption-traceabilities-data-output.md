---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 666d6854437de8938ebd148b769bb7dd769fcc5a3d63dba66dd3c7deb95297a9
title: Consumption Traceabilities Data
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/usage-management/business-apis/responses/connect-responses-consumption-traceabilities-data-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-consumption-traceabilities-data-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 19a4876855dc86ab578d6b08215196f2d1ff3df533fe2ec4e11ec7ade7a527d1
products:
  - Revenue Cloud
---

# Consumption Traceabilities Data

Output representation of the list of asset details.

## JSON Example


```nolang
{
  "data": {
    "assets": [
      {
        "assetId": "ASSET1",
        "usageEntitlementAccountId": "1EA000000000001",
        "grantBindingTargetId": "1GB000000000001",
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
    ]
  }
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`assets`|[Asset Detail](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-asset-detail-output.md)[]|List of assets for the specified liable summaries.|Big, 66.0|66.0|

