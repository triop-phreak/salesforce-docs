---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9575e4dbbeba73dcb0eb26032a5b5bed1e39641a28e937761c49fdc5c1cc59e0
title: Credit Memo Line Applied
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/responses/connect-responses-credit-memo-line-applied.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-credit-memo-line-applied.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c35c3bae0cd440791daae9444a2254e7afb7b8bf27632397fe5e59f8195107de
products:
  - Revenue Cloud
---

# Credit Memo Line Applied

Output representation of the list of applied credit memo line results.

## JSON Example


```nolang
  {
  "appliedCreditResponses": [
   {
    "creditMemoLineInvoiceLineId": "4sGSG0000002pMb2AI",
    "errors": null,
    "invoiceLineId": "5TVSG0000003CuH4AU",
    "success": true
   }
  ]
 }
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`applied​CreditResponses`|[Credit Memo Line Applied Response](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-credit-memo-line-applied-response.md)[]|Output list for the applied credit memo line results.|Big, 62.0|62.0|

