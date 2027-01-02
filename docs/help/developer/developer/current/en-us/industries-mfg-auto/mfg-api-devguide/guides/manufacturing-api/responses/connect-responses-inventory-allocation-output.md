---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 16250c19c2f32a5a5b1bc54a0a59acc0bd1cbba4efbc3756a6351ad0fcd179d8
title: Inventory Allocation Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/responses/connect-responses-inventory-allocation-output.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/connect-responses-inventory-allocation-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8ba6b77a8f65230b630c96e5cc7da9958bc9a421ac7e4854465da493732e0177
products:
  - Manufacturing
---

# Inventory Allocation Output

Output representation for inventory allocation.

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
|`errorDetails`|String[]|List of error details.|Big, 66.0|66.0|
|`errorMessage`|String|The details of the error if the operation failed.|Big, 66.0|66.0|
|`isSuccess`|Boolean|Indicates if the operation was successful (true) or not (false).|Big, 66.0|66.0|

