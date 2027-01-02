---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 11cd50b2338e7eee2c5eabf66df22c4d2d2f39b4e67233b624737ebc3d3be77f
title: Statement of Account
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/responses/connect-responses-statement-of-account-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-statement-of-account-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a7d30757778d58953b4ee09730335949d4067787eabab67bb7eb915efebc9a05
products:
  - Revenue Cloud
---

# Statement of Account

Output representation of the details of the generated account statement with async tracking details.

## JSON Example

This example shows a sample successful response.


```nolang
{
  "requestIdentifier": "a0Bxx000000001ZEAQ",
  "statusURL": "/services/data/v60.0/commerce/billing/document-generation-process/a0Bxx000000001ZEAQ/status",
  "success": true,
  "accountId": "001xx000003DGb2AAG",
  "templateId": "0TRxx000000001XGAQ",
  "errors": null
}
```

This example shows a sample error response.


```nolang
{
  "success": false,
  "errors": [
    {
      "code": "ACCOUNT_NOT_FOUND",
      "message": "Account with ID 001XX000004DKy5YAG not found",
      "field": "accountId"
    }
  ]
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`accountId`|String|Primary account ID the statement is generated for.|Big, 66.0|66.0|
|`errors`|[Error Response](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-error-response.md)[]|List of errors encountered during the processing of the API request.|Big, 66.0|66.0|
|`requestIdentifier`|String|Unique identifier for the request.|Big, 66.0|66.0|
|`statusURL`|String|Status URL to track the operation.|Big, 66.0|66.0|
|`success`|Boolean|Indicates whether the API request is successful (`true`) or not (`false`).|Big, 66.0|66.0|
|`templateId`|String|Document template ID that's used to generate the PDF.|Big, 66.0|66.0|

