---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 91051ad8f972aa50853b594b7d521653a731736f730497aea62a96c3ac0b44e1
title: Payment Line Unapply Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/requests/connect-requests-payment-line-unapply-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-payment-line-unapply-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5e1ff0785ce382f3892ef5904b9e882e37a7d9d5a8cc970ebbfd6e8bc1d5ee28
products:
  - Revenue Cloud
---

# Payment Line Unapply Input

Input representation of the payment line details. This representation covers fields that you can specify to revert a payment line application to their preapplication state.

## JSON Example


```nolang
{
  "effectiveDate": "2025-05-22T11:30:25.000Z",
  "comments": "Unapply payment"
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`comments`|String|Comments that you can add when you revert a payment line application.|Optional|64.0|
|`effective​Date`|String|Date from when the reversal of the payment line application is in effect.|Optional|64.0|

