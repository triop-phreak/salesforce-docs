---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 461f8cb953e7ee256fd3733cc06bb24d1b1af1bbaaaa5022a92a1adc64bebab8
title: Context-Aware Billing Schedule Error
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/responses/connect-responses-context-aware-billing-schedule-error.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-context-aware-billing-schedule-error.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b669aa9d8d722e8cf55a74795e75af22b564194d1cae76750557ab70b59e432e
products:
  - Revenue Cloud
---

# Context-Aware Billing Schedule Error

Output representation of the error response related to the generation of the billing schedule.


```nolang
    "errors": [ 
        { 
            "errorCode": "REQUIRED_FIELD_MISSING",
            "errorMessage": "Required fields are missing: billToContact", 
            "referenceId": "802xx000001nmb5"
        } 
    ]
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errorCode`|String|Code for the resultant error.|Big, 62.0|62.0|
|`errorMessage`|String|Error message for the resultant error.|Big, 62.0|62.0|
|`referenceId`|String|Reference ID of the source item that resulted in the error.|Big, 62.0|62.0|

