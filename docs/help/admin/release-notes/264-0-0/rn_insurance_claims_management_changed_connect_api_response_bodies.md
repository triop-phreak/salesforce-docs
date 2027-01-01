---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b913525bed6c67a12572b28dbc3aadefd91e61c3343e299ce19e59c48f02e7d7
title: Changed Connect REST API Response Bodies in Insurance Claims Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_insurance_claims_management_changed_connect_api_response_bodies.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_insurance_claims_management_changed_connect_api_response_bodies.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 25d36260561f30a0f1546f1a4df633df8d345ac4797c673ad1be0e1ff5ebab6c
description: Retrieve the current loss and expense reserve amounts when you get claim details, get warnings when a claim coverage reserve exceeds the claim-level reserve, and retrieve financial authority details, remaining reserve amounts, and warnings after payment or an ex gratia payment.
products:
  - Cross Cloud
release: "264"
---
# Changed Connect REST API Response Bodies in Insurance Claims Management

Retrieve the current loss and expense reserve amounts when you get claim details, get warnings when a claim coverage reserve exceeds the claim-level reserve, and retrieve financial authority details, remaining reserve amounts, and warnings after payment or an ex gratia payment.

Claim Details

This response body has these new properties.

- `expenseReserveAmount`—Amount that's reserved to cover potential expenses while handling the claim, such as administrative or legal costs.
- `lossReserveAmount`—Amount that's reserved to cover a potential payment for a loss.

Claim Coverage

This response body has this new property.

- `warnings`—Warning messages that are generated when a claim coverage reserve amount exceeds the reserve amount defined at the claim level. The API operation still completes successfully. The messages identify which reserve limits are exceeded and by how much.

Pay Claim Coverage Payment Detail

This response body has these new properties.

- `hasFinancialAuthority`—Indicates whether the current user has the financial authority to approve payment of the adjusted amount. Returned when `shouldCheckFinancialAuthority` is `true` and the claim coverage payment detail is in Draft status.
- `isFinancialAuthorityConfigured`—Indicates whether a User Financial Authority (UFA) record is configured for the current user. Returned when `shouldCheckFinancialAuthority` is `true` and the claim coverage payment detail is in Draft status.
- `remainingReserves`—List of remaining reserves, including the remaining amount and scope of each reserve after the payment is processed. Returned when `shouldVerifyReserveLimit` is `true`.
- `warnings`—Warning messages that describe which reserves were exceeded and by how much. Returned when `shouldVerifyReserveLimit` is `true` and a reserve is exceeded. The payment is still processed successfully.

Pay Ex Gratia Claim Coverage Payment Detail

This response body has these new properties.

- `hasFinancialAuthority`—Indicates whether the current user has the financial authority to approve payment of the adjusted amount. Returned when `shouldCheckFinancialAuthority` is `true` and the claim coverage payment detail is in Draft status.
- `isFinancialAuthorityConfigured`—Indicates whether a User Financial Authority (UFA) record is configured for the current user. Returned when `shouldCheckFinancialAuthority` is `true` and the claim coverage payment detail is in Draft status.
- `remainingReserves`—List of remaining reserves, including the remaining amount and scope of each reserve after the payment is processed. Returned when `shouldVerifyReserveLimit` is `true`.
- `warnings`—Warning messages that describe which reserves were exceeded and by how much. Returned when `shouldVerifyReserveLimit` is `true` and a reserve is exceeded. The payment is still processed successfully.

#### See Also

- [_Insurance Developer Guide_: Claim Details](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/connect_responses_claim_output.htm)
- [_Insurance Developer Guide_: Claim (GET, PATCH)](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/connect_resources_claim.htm)
- [_Insurance Developer Guide_: Claim Coverage](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/connect_responses_claim_coverage.htm)
- [_Insurance Developer Guide_: Claim Coverage (POST)](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/connect_resources_create_claim_coverage.htm)
- [_Insurance Developer Guide_: Claim Coverage (PATCH)](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/connect_resources_update_claim_coverage.htm)
- [_Insurance Developer Guide_: Pay Claim Coverage Payment Detail](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/connect_responses_pay_claim_coverage_payment_detail.htm)
- [_Insurance Developer Guide_: Pay Claim Coverage Payment Detail (POST)](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/connect_resources_pay_claim_coverage_payment_detail.htm)
- [_Insurance Developer Guide_: Pay Ex Gratia Claim Coverage Payment Detail](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/connect_responses_pay_ex_gratia_claim_cvr_payment_detail.htm)
- [_Insurance Developer Guide_: Remaining Reserve](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/connect_responses_remaining_reserve.htm)
- [_Insurance Developer Guide_: Pay Ex Gratia Claim Coverage Payment Detail (POST)](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/connect_resources_pay_ex_gratia_claim_coverage_payment_detail.htm)