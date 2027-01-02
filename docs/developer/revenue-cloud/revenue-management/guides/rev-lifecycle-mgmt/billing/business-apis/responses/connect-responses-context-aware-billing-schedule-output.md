---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 78a86b6674307682cd83bb5673e89010a63e21bea53ff8bc5db8cead1531c669
title: Context-Aware Billing Schedule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/responses/connect-responses-context-aware-billing-schedule-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-context-aware-billing-schedule-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8db5c669a2075804255b4bf6240ba16c39ec8d2321f3e8c68fdcc4f11a88ae1d
products:
  - Revenue Cloud
---

# Context-Aware Billing Schedule

Output representation of the context-aware billing schedule.

## JSON Example

This request shows a sample success response.


```nolang
{ 
    "errors": null, 
    "requestIdentifier": "16Pxx0000004CaS", 
    "statusURL": "/services/data/v68.0/sobjects/AsyncOperationTracker/16Pxx0000004CaSEAU", 
    "success": true 
}
```

This request shows a sample error response.


```nolang
{ 
    "errors": [ 
        { 
            "errorCode": "REQUIRED_FIELD_MISSING",
            "errorMessage": "Required fields are missing: billToContact", 
            "referenceId": "802xx000001nmb5"
        } 
    ],
    "requestIdentifier": "16Pxx0000004CYq", 
    "statusURL": "/services/data/v68.0/sobjects/AsyncOperationTracker/16Pxx0000004CYqEAM", 
    "success": false 
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errors`|[Context Aware Billing Schedule Error](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-context-aware-billing-schedule-error.md)[]|Error response if the generation of the billing schedule fails.|Big, 62.0|62.0|
|`request​Identifier`|String|Unique request identifier that you can use to poll the asynchronous request.|Big, 62.0|62.0|
|`statusURL`|String|Status URL to track the operation.|Big, 62.0|62.0|
|`success`|Boolean|Indicates whether the processing of the billing schedule is successful (`true`) or not (`false`).|Big, 62.0|62.0|

