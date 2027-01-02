---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c65abe36b04d724d624f803736d9d23dd14d0464fe12a5628314ce0b5e16de44
title: Credit Memo Line Application Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/requests/connect-requests-credit-memo-line-application-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-credit-memo-line-application-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bdbe90076d239f059416ccd44721a72dcccd654ade14a8cb5ca46a9c9bf8e641
products:
  - Revenue Cloud
---

# Credit Memo Line Application Input

Input representation of the request to specify one or more applications to apply a credit memo line for, with each application representing an invoice line.

## JSON Example


```nolang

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
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`appliedAmount`|Double|Credit amount to be applied to the invoice line.|Required|62.0|
|`description`|String|Explanation or reason for applying the credit memo line.|Optional|62.0|
|`effectiveDate`|String|Effective date for the credit memo line.|Optional|62.0|
|`invoiceLineId`|String|ID of the invoice line record to apply the credit for.|Required|62.0|

