---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6c134e18c9a24371674dc7ede3d4580977bafa19b697161888768b3b40bc9e5b
title: Credit Memo Line Unapplied
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/responses/connect-responses-credit-memo-line-unapplied.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-credit-memo-line-unapplied.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6d3c33cd7b0289c7b99a9929f796d319f071ca1d8db2547670720aea28eba374
products:
  - Revenue Cloud
---

# Credit Memo Line Unapplied

Output representation of the details of the credit memo line invoice line record with the status of the request.

## JSON Example


```nolang
  {
  "creditMemoLineInvoiceLineId": "4sGSG0000002pOD2AY",
  "errors": [],
  "success": true
 }
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`creditMemo​LineInvoice​LineId`|String|ID of the credit memo line invoice line record.|Small, 62.0|62.0|
|`errors`|[Error Response](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_responses_error_response.htm)|List of errors encountered during the processing of the API request.|Big, 62.0|62.0|
|`success`|Boolean|Indicates whether the credit memo line is successfully unapplied (`true`) or not (`false`).|Small, 62.0|62.0|

