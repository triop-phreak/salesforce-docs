---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fc457e1697450a199a87ffa14f0da8a058234b0201f5adfd35ebc70748b8061b
title: Suspend Resume Billing Object
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/responses/connect-responses-suspend-resume-billing-entity-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-suspend-resume-billing-entity-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4dcdcd625b3e377cada04fa7d46026a843a04e5959d44df47b034f3813a12ca5
products:
  - Revenue Cloud
---

# Suspend Resume Billing Object

Output representation of the details of accounts and billing schedule groups, which are suspended or resumed for billing operations, along with the status of the API request.

## JSON Example


```nolang
{
    "result":{
        {
        "referenceId": "1",
        "isSuccess": true,
        "errorcode": null,
        "errorMessage":null
        }
    }
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errorCode`|String|Code indicating the type of error.|Big, 63.0|63.0|
|`errorMessage`|String|Message stating the reason for the error, if any.|Big, 63.0|63.0|
|`isSuccess`|Boolean|Indicates whether the API request is successful (`true`) or not (`false`).|Big, 63.0|63.0|
|`referenceId`|String|ID of the account or billing schedule group that the suspend or resume billing request is initiated for.|Big, 63.0|63.0|

