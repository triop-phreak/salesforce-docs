---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 82163339fa66684ec9e9b33f742da3114ec85a5128d1da45cb9b987b1e9384c5
title: Consumption Source Detail
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/usage-management/business-apis/responses/connect-responses-consumption-source-detail-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-consumption-source-detail-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ecf7ce9267a639ee241af92e63fbdce142fad83c38add8e9739c6c1d88cce463
products:
  - Revenue Cloud
---

# Consumption Source Detail

Output representation of the details of a specific consumption source.

## JSON Example


```nolang
{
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
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`cmtAssetRatable​SummaryId`|String|ID for querying rating waterfall.|Big, 66.0|66.0|
|`commitRate`|Double|Net unit rate at which drawdown is done for commitment products.|Big, 66.0|66.0|
|`consumption​SourceId`|String|Object on which the consumption was recorded.|Big, 66.0|66.0|
|`consumption​Unit`|Double|Recorded quantity of consumption.|Big, 66.0|66.0|
|`targetRate`|Double|Input unit rate which is used for commitment products.|Big, 66.0|66.0|

