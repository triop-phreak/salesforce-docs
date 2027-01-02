---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 47ba816f373c5dee0370b1a72211236d95052549bc7196eb593fcaadf4481ae1
title: Inventory Deallocation Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/responses/connect-responses-inventory-deallocation-output.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/connect-responses-inventory-deallocation-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fe82ec8cf0f457f09725a4fa7b1fef0dd1ca51c1321fe79d76be10e0b1782a88
products:
  - Manufacturing
---

# Inventory Deallocation Output

Output representation to cancel product item allocations.

## JSON Example


```nolang
{
  "isSuccess": true,
  "errorCode": "",
  "errorMessage": "",
  "errorDetails": []
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errorCode`|String|The code of the error due to which the request failed.|Big, 66.0|66.0|
|`errorDetails`|String[]|List of detailed error information if the operation failed.|Big, 66.0|66.0|
|`errorMessage`|String|The details of the error if the operation failed.|Big, 66.0|66.0|
|`isSuccess`|Boolean|Indicates if the operation was successful (true) or not (false).|Big, 66.0|66.0|

