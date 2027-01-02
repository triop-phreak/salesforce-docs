---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d85722133361396f93ae43f5211c1bcafbdf377b47c747d1ce5e08012e500641
title: Pay Claim Coverage Payment Detail Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/business-apis/requests/connect-requests-pay-claim-coverage-payment-detail-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-pay-claim-coverage-payment-detail-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: af43f1ea0d3014255fce349eb8406228dd60b7aba9727146da3787ba09be7f1a
products:
  - Insurance
---

# Pay Claim Coverage Payment Detail Input

Input representation for paying a claim coverage payment detail.

## JSON Example


```nolang
{
  "options": {
    "shouldCheckFinancialAuthority": true,
    "shouldVerifyReserveLimit": true
  }
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`options`|[Pay Claim Coverage Payment Detail Options Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-pay-claim-coverage-payment-detail-options-input.md)|Options to control the pre-payment checks.|Optional|68.0|

