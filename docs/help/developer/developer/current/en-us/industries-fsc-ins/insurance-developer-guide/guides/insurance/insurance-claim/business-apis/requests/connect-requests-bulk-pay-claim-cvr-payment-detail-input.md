---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c56c8bd4c1588b4bc7d898e9f39acdca0b08a098f28fb72c1a033bc31c995041
title: Bulk Pay Claim Coverage Payment Details Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/business-apis/requests/connect-requests-bulk-pay-claim-cvr-payment-detail-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-bulk-pay-claim-cvr-payment-detail-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 912f235ef4b32416fd019bfd0da218548feec9e8006ccdf83ffa1d9b58e20be0
products:
  - Insurance
---

# Bulk Pay Claim Coverage Payment Details Input

Input representation of the details for the bulk pay CCPD resource.

## JSON Example


```nolang
{
  "options": {
    "shouldCheckFinancialAuthority": true,
    "shouldVerifyReserveLimit": true
  },
  "recordIds": {
    "list": [
      "0l2kSG0000000WXl0AM",
      "0l2SG0000000WX20AM"
    ]
  }
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`options`|[Bulk Pay Claim Coverage Payment Details Options Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-bulk-pay-claim-cvr-payment-detail-options-input.md)|Options to control the pre-payment checks for the bulk payment request.|Optional|68.0|
|`recordIds`|List of String|Identifiers of the claim coverage payment detail records for which you want to run payment processing.|Required|67.0|
