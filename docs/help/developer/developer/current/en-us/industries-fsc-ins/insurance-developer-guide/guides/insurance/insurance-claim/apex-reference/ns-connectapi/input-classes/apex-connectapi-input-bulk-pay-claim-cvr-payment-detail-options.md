---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 47995da699870cce28af1a3b894265e1acbdf352761a6851c1e4850c7a7c13ad
title: ConnectApi.BulkPayClaimCvrPaymentDetailOptionsInputRep
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-bulk-pay-claim-cvr-payment-detail-options.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-bulk-pay-claim-cvr-payment-detail-options.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 85a512f2cde31b6bd8cd221fa2e8328223fdb94884f019caeced439591facdd7
products:
  - Insurance
---

# ConnectApi.BulkPayClaimCvrPaymentDetailOptionsInputRep

Input representation of the options that control which pre-payment checks run for the bulk claim coverage payment detail request.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`shouldCheckFinancialAuthority`|Boolean|Indicates whether to run the User Financial Authority (UFA) check before payment (`true`) or not (`false`). The default value is `false`. Applies to a claim coverage payment detail in `Draft` status.|Optional|68.0|
|`shouldVerifyReserveLimit`|Boolean|Indicates whether to run the reserve-limit check before payment (`true`) or not (`false`). The default value is `false`. If set to `true`, the API evaluates the payment against claim-level and claim-coverage-level reserves. If set to `true` and the amount exceeds a reserve, the API blocks the payment and returns an error.|Optional|68.0|