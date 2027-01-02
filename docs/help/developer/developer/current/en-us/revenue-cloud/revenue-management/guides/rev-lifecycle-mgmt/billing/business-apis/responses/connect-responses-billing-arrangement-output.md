---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ebb143ad5208b487ad97e6818297730915d93106ba250bfcdf2c83c66b03adc2
title: Billing Arrangement
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/responses/connect-responses-billing-arrangement-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-billing-arrangement-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5c8f54c6f4d52b8db9a46e68c48fdc46f272b8dfeef5c04ea9fa90408c34b6a2
products:
  - Revenue Cloud
---

# Billing Arrangement

Output representation that contains the details of a billing arrangement, including its status, configuration settings, and associated lines.

## JSON Example


```nolang
{
  "billingArrangementId": "1bdxx000000004rAAA",
  "name": "Acme Shared Billing Definition",
  "isAdjustmentToOwnAccount": true,
  "remainderPercentage": 15,
  "versionNumber": 1,
  "numOfAssociatedBSGs": 5,
  "status": "Active",
  "billingArrangementLines": [
    {
      "billingArrangementLineId": "1blxx000000006TAAQ",
      "accountId": "accId1",
      "billingAccountId": "bAccId1",
      "isRemainderAdjustmentAccount": false,
      "percentage": 60
    },
    {
      "billingArrangementLineId": "1blxx000000001dAAA",
      "accountId": "accId2",
      "billingAccountId": "bAccId2",
      "isRemainderAdjustmentAccount": false,
      "percentage": 25
    }
  ],
  "isSuccess": true,
  "error": null
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`billing​ArrangementId`|String|Unique ID of the billing arrangement.|Big, 66.0|66.0|
|`billing​ArrangementLines`|[Billing Arrangement Line](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-billing-arrangement-line.md)[]|List of billing arrangement lines associated with the latest version of the billing arrangement.|Big, 66.0|66.0|
|`error`|[Error Response Output](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_responses_error_response.htm)|Error details if the request was unsuccessful.|Big, 66.0|66.0|
|`isAdjustment​ToOwnAccount`|Boolean|Indicates whether the remainder of the bill is adjusted to the owning account (`true`) or not (`false`).|Big, 66.0|66.0|
|`isSuccess`|Boolean|Indicates whether the request was successfully processed (`true`) or not (`false`).|Big, 66.0|66.0|
|`name`|String|Name of the billing arrangement.|Big, 66.0|66.0|
|`numOf​AssociatedBSGs`|Integer|Total number of billing schedule groups associated with the billing arrangement.|Big, 66.0|66.0|
|`remainderPercentage`|Double|Remaining percentage of the bill after all line allocations are calculated.|Big, 66.0|66.0|
|`status`|String|Status of the billing arrangement. Valid values are `Draft`, `Active`, or `Inactive`.|Big, 66.0|66.0|
|`versionNumber`|Integer|Current version number of the billing arrangement.|Big, 66.0|66.0|

