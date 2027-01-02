---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cf7e1cde17fec242353f574688d245f5d436d4200bef282d5646a4c04908b074
title: Send Email Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/responses/connect-responses-send-email-for-invoice-batch-run-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-send-email-for-invoice-batch-run-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3872c7d8da1be3e532ed6f4d0bc14c8d1c09cb88d8b6d94c577f084a0238250c
products:
  - Revenue Cloud
---

# Send Email Response

Output representation of the API request to send emails for posted invoices.

## JSON Example

This example shows a sample response when the request is successful.


```nolang
{
  "errors": [],
  "requestIdentifier": "5IRLT000001SIJB4A4",
  "success": true
}
```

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
|`errors`|[Send Email Error](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-send-email-for-invoice-batch-run-error.md)[]|List of errors that occurred while trying to enqueue the request. In case of errors while sending emails, you can check the Revenue Transaction Error Logs of the InvoiceBatchRun record and associated Invoice record. An error occurs for these scenarios. The contact email or user isn't configured; The configured email template isn't valid; or Email is sent through a contact email, and the contact doesn't have an associated user. In this scenario, the emails are counted against the general email limits. An error is thrown if you exceed the email limits.|Big, 65.0|65.0|
|`requestIdentifier`|String|Unique identifier for the request, which corresponds to the invoice batch run ID.|Big, 65.0|65.0|
|`success`|Boolean|Indicates whether the request to start the email sending process was successfully enqueued (`true`) or not (`false`).|Big, 65.0|65.0|

