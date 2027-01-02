---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 653a28bd6d9de8e95e524300830fc8ec66f3240a92825d72bd74a5eaa8b6dfb1
title: Credit Memo Line Apply Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/requests/connect-requests-credit-memo-line-apply-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-credit-memo-line-apply-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 86c95d7e5bdf32984557e7b9028b826294ccc4282645b54050bdb5eb00829dcb
products:
  - Revenue Cloud
---

# Credit Memo Line Apply Input

Input representation of the details of the request to apply a credit memo line to an invoice line.

## JSON Example


```nolang

{
 "applyCreditDetails": [
 {
 "invoiceLineId": "5TVSG0000002ZJR4A2",
 "appliedAmount": 5,
 "description": "Apply to invoice line 1",
 "effectiveDate": "2024-07-01"
 },
 {
 "invoiceLineId": "5TVSG0000002ZJS4A2",
 "appliedAmount": 10,
 "description": "Apply to invoice line 2",
 "effectiveDate": "2024-07-01"
 }
 ]
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`applyCredit​Details`|[Credit Memo Line Application Input](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-credit-memo-line-application-input.md)[]|List of one or more applications to apply the credit memo line for. Each application represents an invoice line that’s credited by using the balance of the specified credit memo line.|Required|62.0|

