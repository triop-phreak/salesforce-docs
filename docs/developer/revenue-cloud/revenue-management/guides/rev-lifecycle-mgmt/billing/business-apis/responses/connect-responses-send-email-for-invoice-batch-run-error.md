---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8ffa7052e0cf832e9d795e5a4f1c1c861f7d8520b3ab9696515f6812f9c12f80
title: Send Email Error
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/responses/connect-responses-send-email-for-invoice-batch-run-error.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-send-email-for-invoice-batch-run-error.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5357b02816e92eb2aaf4d540c031c10c07163e3a841d36910b21220f81543534
products:
  - Revenue Cloud
---

# Send Email Error

Output representation of the error response of the API request to send emails for posted invoices.

## JSON Example

This example shows a sample response with an error scenario.


```nolang
{
  "errors": [
    {
      "errorCode": "INVALID_API_INPUT",
      "errorMessage": "Specify a valid invoiceBatchRunId."
    }
  ],
  "requestIdentifier": "5IRxx0000004CKKGA2",
  "success": false
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errorCode`|String|Unique code for the error.|Big, 65.0|65.0|
|`errorMessage`|String|Descriptive message for the error.|Big, 65.0|65.0|

