---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6177dbcb1d0df773ffeef0054a68c9b179c87ff82e41f51c3fba4010a35dec0c
title: Bulk Pay Claim Coverage Payment Details Options Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/business-apis/requests/connect-requests-bulk-pay-claim-cvr-payment-detail-options-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-bulk-pay-claim-cvr-payment-detail-options-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 780f09545ef73bc90449f236558a4d0f2c828a0d4d44eccb36074e51fc4a6938
products:
  - Insurance
---

# Bulk Pay Claim Coverage Payment Details Options Input

Input representation of the options that control which pre-payment checks run for the bulk claim coverage payment detail request.

## JSON Example


```nolang
{
  "shouldCheckFinancialAuthority": true,
  "shouldVerifyReserveLimit": true
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`shouldCheckFinancial​Authority`|Boolean|Indicates whether to run the User Financial Authority (UFA) check before payment (`true`) or not (`false`). The default value is `false`. Applies to a claim coverage payment detail in `Draft` status.|Optional|68.0|
|`shouldVerifyReserve​Limit`|Boolean|Indicates whether to run the reserve-limit check before payment (`true`) or not (`false`). The default value is `false`. If set to `true`, the API evaluates the payment against claim-level and claim-coverage-level reserves. If set to `true` and the amount exceeds a reserve, the API blocks the payment and returns an error.|Optional|68.0|
