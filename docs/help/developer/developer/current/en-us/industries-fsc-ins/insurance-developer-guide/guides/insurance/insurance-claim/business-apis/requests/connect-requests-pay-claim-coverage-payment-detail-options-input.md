---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: be63f5d34c480d4cfbfc8c2d6f1ef4d2e0ab91313433c61d2aeaef5d9d7daf9b
title: Pay Claim Coverage Payment Detail Options Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/business-apis/requests/connect-requests-pay-claim-coverage-payment-detail-options-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-pay-claim-coverage-payment-detail-options-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d6babcf246e613ffcdd2d566e728f5c2a71a67934e7998a3efe0158c67851250
products:
  - Insurance
---

# Pay Claim Coverage Payment Detail Options Input

Input representation of the options to control which pre-payment check to run for a claim coverage payment detail.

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
|`shouldCheckFinancial​Authority`|Boolean|Indicates whether to run the User Financial Authority (UFA) check before payment (`true`) or not (`false`). The default value is `false`. Applies to a claim coverage payment detail in `Draft` status.<br/>If set to `true` and the claim coverage payment detail is in `Draft` status, the response includes `hasFinancialAuthority` and `isFinancialAuthorityConfigured`.<br/>If set to `true`, and the user doesn’t have sufficient authority, this API routes the claim coverage payment detail to `PendingAuthority` for approval.|Optional|68.0|
|`shouldVerifyReserve​Limit`|Boolean|Indicates whether to run the reserve-limit check before payment (`true`) or not (`false`). The default value is `false`. <br/>If set to `true`, the response includes `remainingReserves`. If the payment exceeds a reserve, the response also includes `warnings` that describe which reserves were exceeded and by how much. The payment is still processed successfully. This behavior applies to the [Pay Claim Coverage Payment Detail](https://developer.salesforce.com/docs/industries/insurance-developer-guide/resources/connect-resources-pay-claim-coverage-payment-detail.md) and [Pay Ex Gratia Claim Coverage Payment Detail](https://developer.salesforce.com/docs/industries/insurance-developer-guide/resources/connect-resources-pay-ex-gratia-claim-coverage-payment-detail.md) resources.|Optional|68.0|

