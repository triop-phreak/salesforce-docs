---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f536490b5d50384b9faaf1315e57588fea2392fded8db46505b9f8034e48ff75
title: ConnectApi.PayClaimCoveragePaymentDetailOptionsInputRep
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-pay-claim-coverage-payment-detail-options.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-pay-claim-coverage-payment-detail-options.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fc6e38fd46713545fdc4d40488c41e766d7597e9d49c7fc2c04e0d33ec91c8d6
products:
  - Insurance
---

# ConnectApi.PayClaimCoveragePaymentDetailOptionsInputRep

Optional toggles that control which pre-payment checks run for a claim coverage payment detail.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`shouldCheckFinancialAuthority`|Boolean|Indicates whether the user financial authority (UFA) check runs before payment (`true`) or not (`false`).|Optional|68.0|
|`shouldVerifyReserveLimit`|Boolean|Indicates whether the reserve-limit check runs before payment (`true`) or not (`false`).|Optional|68.0|

