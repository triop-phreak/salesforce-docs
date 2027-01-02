---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 581bd10d9880f08fb66fe102efd2afb929315ce4daa4be7cd90a36914964853a
title: Credit Memo Apply Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/requests/connect-requests-credit-memo-apply-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-credit-memo-apply-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0f881f55d81ecede1bed6dd9c52295ba4ed5731efd3ea4974fa37b04f12ff668
products:
  - Revenue Cloud
---

# Credit Memo Apply Input

Input representation of the request to apply a credit memo to an invoice.

## JSON Example


```nolang
{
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
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`applications`|[Credit Memo Apply Application Input](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-credit-memo-apply-application-input.md)[]|List of one or more applications to apply the credit memo for. Each application represents an invoice that’s credited by using the balance of the specified credit memo.|Required|62.0|

