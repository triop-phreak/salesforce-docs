---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 382eaf35234edb98866a0fbc7ae7afbe38677c894704425bf179fecdf9a91d24
title: Invoice Recovery
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/responses/connect-responses-invoice-recovery-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-invoice-recovery-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ad240a0100112fd39b5c9665c03bcc098c7f42f670cfa3953ca52574c1b9d4cf
products:
  - Revenue Cloud
---

# Invoice Recovery

Output representation of the details of the recovered invoice and billing schedules.

## JSON Example


```nolang
{
  "recoveryResults": [
    {
      "billingSchedules": [
        {
          "billingScheduleId": "44bDU00000000XX",
          "billingScheduleStatus": "ReadyForInvoicing"
        }
      ],
      "invoiceErrors": [],
      "invoiceId": null,
      "success": true
    }
  ]
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`billing​Schedules`|[Billing Schedule Recovery](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-billing-schedule-recovery-output.md)[]|Billing schedules associated with this invoice.|Big, 62.0|62.0|
|`invoice​Errors`|[Error Response](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_responses_error_response.htm)|List of errors encountered during the invoice recovery.|Big, 62.0|62.0|
|`invoice​Id`|String|ID of the recovered invoice.|Big, 62.0|62.0|
|`invoice​Status`|String|Flag that indicates the invoice status.|Big, 62.0|62.0|
|`success`|Boolean|Indicates whether the overall transaction was successful or not (`true`) or not (`false`).|Big, 62.0|62.0|

