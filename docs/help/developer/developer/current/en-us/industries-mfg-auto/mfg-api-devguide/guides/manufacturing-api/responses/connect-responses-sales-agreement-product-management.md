---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 91ba9571948a389498c82b861558d10a8b7ac808042e22140ed65326070c95de
title: Sales Agreement Product Management Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/responses/connect-responses-sales-agreement-product-management.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/connect-responses-sales-agreement-product-management.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3d9bd2113fe1542bb9e90b1c3e2da4dba03d2172628b226de42143df7e66b63d
products:
  - Manufacturing
---

# Sales Agreement Product Management Response

Output representation of the result of a sales agreement product request.

## JSON Example

Here’s an example of an unsuccessful request when pricing isn’t configured:


```nolang
{
  "errorDetails": [
    {
      "code": "INTERNAL_ERROR",
      "message": "We couldn't fetch the pricing information. Ask your Salesforce admin for help."
    }
  ],
  "isSuccess": false,
  "salesAgreementId": "0YAAAC00000B393"
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errorDetails`|[Sales Agreement Product Management Error Details](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/connect-responses-sales-agreement-product-management-error.md)[]|The details of the error if the operation was unsuccessful.|Small, 60.0|60.0|
|`isSuccess`|Boolean|Indicates whether the operation was successful (true) or not (false).|Small, 60.0|60.0|
|`salesAgreementId`|String|The ID of the sales agreement record.|Small, 60.0|60.0|

