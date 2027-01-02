---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: acc5d0df19a3f4c7c64a44fc17649e44fa2ae25f07698624dde7398c718b4793
title: Pay Ex Gratia Claim Coverage Payment Detail Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/business-apis/requests/connect-requests-pay-ex-gratia-claim-cvr-payment-detail-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-pay-ex-gratia-claim-cvr-payment-detail-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b1f209eadde63d2657f41b278ab4688fe210f24b830d42f85b0c8cfacb4bbf84
products:
  - Insurance
---

# Pay Ex Gratia Claim Coverage Payment Detail Input

Input representation for the ex gratia payment for the claim coverage payment detail.

## JSON Example


```nolang
{
  "options": {
    "shouldCheckFinancialAuthority": true,
    "shouldVerifyReserveLimit": true
  },
  "reason": "Customer goodwill gesture despite exceeded limits."
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`options`|[Pay Claim Coverage Payment Detail Options Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-pay-claim-coverage-payment-detail-options-input.md)|Option to control the pre-payment checks.|Optional|68.0|
|`reason`|String|Reason for the ex gratia payment. Maximum character length is 255.|Optional|66.0|

