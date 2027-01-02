---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a87ae9b399218105aed8e1d01a379bd50f362a312134dbbcd47a72eff5c58f92
title: Product Catalog Management Error
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-catalog-mgmt/business-apis/responses/connect-responses-p-c-m-error-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-p-c-m-error-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7c50fa28f39f13fd367becfcd302c7d4692be2ba3634bf5300108811f759ffd9
products:
  - Revenue Cloud
---

# Product Catalog Management Error

Output representation that contains error details, including error codes and messages.

## JSON Example


```nolang
{
  "errorCode": "INSUFFICIENT_ACCESS",
  "message": "Insufficient access rights on cross-reference ID"
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errorCode`|String|Error code that identifies the type of error.|Small, 66.0|66.0|
|`message`|String|Message that explains the reason for the error.|Small, 66.0|66.0|

