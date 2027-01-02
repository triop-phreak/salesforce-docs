---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 500a6618cf95179efe1c86f63317f3993cb7adb392528373ffe4c974afe63932
title: Invoice Batch Draft To Posted
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/responses/connect-responses-invoice-batch-draft-to-posted-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-invoice-batch-draft-to-posted-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2e2ba2363cd2e76752717ce5cd7cdcf9dd7acc8bf7eb7a20caa80e60b1fecab9
products:
  - Revenue Cloud
---

# Invoice Batch Draft To Posted

Output representation of the batch update details of the invoices from `Draft` to `Posted` status.

## JSON Example


```nolang
{
  "invoiceBatchDraftToPostedId": "4sFDU00000000652AA",
  "success": true
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`invoiceBatch​DraftToPostedId`|String|ID of the invoice batch draft to posted run record that’s created to track the batch process of posting the draft invoices that are associated with the parent invoice batch run record.|Small, 62.0|62.0|
|`success`|Boolean|Indicates whether the API request is successful (`true`) or not (`false`).|Small, 62.0|62.0|

