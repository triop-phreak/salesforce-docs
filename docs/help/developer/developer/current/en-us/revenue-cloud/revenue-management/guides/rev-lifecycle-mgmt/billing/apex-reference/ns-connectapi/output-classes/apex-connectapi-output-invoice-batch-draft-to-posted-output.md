---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 671b987f5b2659391d6b0b011bd2bd07f85688f3964d492d8acd63b48e937f37
title: ConnectApi.InvoiceBatchDraftToPostedResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-invoice-batch-draft-to-posted-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-connectapi-output-invoice-batch-draft-to-posted-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5d40ff58f6d6641f6c04740449f9839e305917594b641a725dd5fc226fb0cd2e
products:
  - Revenue Cloud
---

# ConnectApi.InvoiceBatchDraftToPostedResult

Output representation of the batch update details of the invoices from `Draft` to `Posted` status.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`invoiceBatchDraftToPostedId`|String|ID of the invoice batch draft to posted run record that’s created to track the batch process of posting the draft invoices that are associated with the parent invoice batch run record.|62.0|
|`success`|Boolean|Indicates whether the API request is successful (`true`) or not (`false`).|62.0|

