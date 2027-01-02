---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b17fa1e6649491d337baddae7dc6f664d6ec3a5819cd3173adefe8d40f8f1b1c
title: ARC Base Error
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/asset-lifecycle/business-apis/responses/connect-responses-assets-arc-error.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-assets-arc-error.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0e8e9b74e10b394baa2cfc52347513546a3a7f5ecb38911f2c8b89fccde39f0e
products:
  - Revenue Cloud
---

# ARC Base Error

Output representation of the error response related to the amendment, renewal, or cancellation of assets.


```nolang
    "errors": [ 
        { 
            "errorCode": "REQUIRED_FIELD_MISSING",
            "errorMessage": "Specify a value for quantityChange, and try again."
        } 
    ]
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`error​Code`|String|Code for the resultant error.|Big, 62.0|62.0|
|`error​Message`|String|Error message for the resultant error.|Big, 62.0|62.0|

