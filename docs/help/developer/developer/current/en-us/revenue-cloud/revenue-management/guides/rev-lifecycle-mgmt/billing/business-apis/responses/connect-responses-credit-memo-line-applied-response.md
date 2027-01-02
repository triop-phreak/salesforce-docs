---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d5af0a8b5623eb30b77cf33671ae553c9b257a56a003cd6b88a3085832c3afeb
title: Credit Memo Line Applied Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/responses/connect-responses-credit-memo-line-applied-response.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-credit-memo-line-applied-response.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0d5944601933739d036fa2a347347ae6dbaa1e617dc06e2c51c8630251f5c768
products:
  - Revenue Cloud
---

# Credit Memo Line Applied Response

Output representation of the list of applied credit memo line results.

## JSON Example


```nolang
  "appliedCreditResponses": [
   {
    "creditMemoLineInvoiceLineId": "4sGSG0000002pMb2AI",
    "errors": null,
    "invoiceLineId": "5TVSG0000003CuH4AU",
    "success": true
   }
  ]
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`creditMemo​LineInvoice​LineId`|String|ID of the credit memo line invoice line ID.|Big, 62.0|62.0|
|`errors`|[Error Response](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_responses_error_response.htm)|List of errors encountered during the processing of the API request.|Big, 62.0|62.0|
|`invoice​LineId`|String|ID of the invoice line record that the credit is applied to.|Big, 62.0|62.0|
|`success`|Boolean|Indicates whether the credit memo line is successfully applied (`true`) or not (`false`).|Big, 62.0|62.0|

