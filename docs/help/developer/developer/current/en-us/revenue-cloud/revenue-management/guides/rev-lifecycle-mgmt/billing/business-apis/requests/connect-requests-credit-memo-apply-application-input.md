---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c677881eb7f3957f0e42cfa1c592d423d25090e94716a1cd269f4f63c54e877e
title: Credit Memo Apply Application Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/requests/connect-requests-credit-memo-apply-application-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-credit-memo-apply-application-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2e2b794f34c151760fccb0fb20f630c27f8d4da5bcce0546fb347284565f3d73
products:
  - Revenue Cloud
---

# Credit Memo Apply Application Input

Input representation of the request to specify one or more applications to apply a credit memo for, with each application representing an invoice.

## JSON Example


```nolang
  "applications": [
    {
      "appliedToId": "3ttxx000000003FAAQ",
      "amount": 10,
      "description": "Apply to invoice for refund",
      "effectiveDate": "2024-07-01"
    },
    {
      "appliedToId": "3ttxx0000000001AAA",
      "amount": 100
    }
  ]
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`amount`|Double|Credit amount to be applied to the invoice.|Required|62.0|
|`appliedToId`|String|ID of the invoice record to apply the credit for.|Required|62.0|
|`description`|String|Explanation or reason for applying the credit memo.|Optional|62.0|
|`effectiveDate`|String|Effective date for the credit memo.|Optional|62.0|

