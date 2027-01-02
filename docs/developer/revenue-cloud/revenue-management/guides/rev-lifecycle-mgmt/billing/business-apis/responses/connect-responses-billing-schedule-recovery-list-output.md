---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8f3f283d8abaf46113ac1679824f2bfeb5adf886995be794e2591d64e921113e
title: Billing Schedule Recovery List
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/responses/connect-responses-billing-schedule-recovery-list-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-billing-schedule-recovery-list-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 74192933c02b3dc57eb9e55f66a6e1d67e16f801bafac1f1a145870623355a30
products:
  - Revenue Cloud
---

# Billing Schedule Recovery List

Output representation of the recovered details of the billing schedules and associated invoice.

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
|`recovery​Results`|[Invoice Recovery](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-invoice-recovery-output.md)[]|Details of the recovered invoice and billing schedules.|Big, 62.0|62.0|

