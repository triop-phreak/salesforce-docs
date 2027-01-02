---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6a8f7a8584f61605f5d5fa57a52b8872c6f2b91efc08589fab99e2604882d910
title: Usage Details Error Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/usage-management/business-apis/responses/connect-responses-usage-detail-error-response.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-usage-detail-error-response.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7c03816982f14b3bfdf61b5892e3c998346a639263bca66089e82b33d4ec9e18
products:
  - Revenue Cloud
---

# Usage Details Error Response

Output representation of the details of an error related to usage details.

## JSON Example


```nolang
{
   "errors": [
        {
            "referenceId": "MyOrderItem",
            "errorCode": "INVALID_API_INPUT",
            "message": "Something has failed"
        }
   ]
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errorCode`|String|Code associated with the error.|Small, 63.0|63.0|
|`message`|String|Message associated with the error.|Small, 63.0|63.0|
|`referenceId`|String|Unique ID that’s associated with the specific error for tracking and reference purposes.|Small, 63.0|63.0|

