---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 223989a871627576453f36894bac8f251cc89637edcb1c5876fda069b63dbea9
title: Changed Connect in Apex Output Classes in Insurance Claims Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_insurance_claims_management_changed_connect_in_apex_output_classes.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_insurance_claims_management_changed_connect_in_apex_output_classes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8a75253c7029fe68c048452ce2960bbe279c6e600a892b9f7df99bc04dd6d49f
description: Retrieve the current loss and expense reserve amounts when you get a claim, get warnings when a claim coverage reserve exceeds the claim-level reserve, and retrieve financial authority details, remaining reserve amounts, and warnings after payment or an ex gratia payment.
products:
  - Cross Cloud
release: "264"
---
# Changed Connect in Apex Output Classes in Insurance Claims Management

Retrieve the current loss and expense reserve amounts when you get a claim, get warnings when a claim coverage reserve exceeds the claim-level reserve, and retrieve financial authority details, remaining reserve amounts, and warnings after payment or an ex gratia payment.

ConnectApi.ClaimOutputRepresentation

This output class has these new properties.

- `expenseReserveAmount`—Amount that's reserved to cover potential expenses while handling the claim, such as administrative or legal costs.
- `lossReserveAmount`—Amount that's reserved to cover a potential payment for a loss.

ConnectApi.GetClaimOutputRepresentation

This output class has these new properties.

- `expenseReserveAmount`—Amount that's reserved to cover potential expenses while handling the claim, such as administrative or legal costs.
- `lossReserveAmount`—Amount that's reserved to cover a potential payment for a loss.

ConnectApi.ClaimCoverageRepresentation

This output class has this new property.

- `warnings`—Warning messages that are generated when a claim coverage reserve amount exceeds the reserve amount defined at the claim level. The API operation still completes successfully. The messages identify which reserve limits are exceeded and by how much.

ConnectApi.PayClaimCoveragePaymentDetailRep

This output class has these new properties.

- `hasFinancialAuthority`—Indicates whether the current user has the financial authority to approve payment of the adjusted amount.
- `isFinancialAuthorityConfigured`—Indicates whether a User Financial Authority (UFA) record is configured for the current user.
- `remainingReserves`—List of remaining reserves, including the remaining amount and scope of each reserve after the payment is processed.
- `warnings`—Warning messages that are generated when the payment exceeds reserve limits, indicating which reserves are exceeded and by how much. The payment is still processed successfully.

ConnectApi.PayClaimCvrPymtDtlOutputRep

This output class has these new properties.

- `hasFinancialAuthority`—Indicates whether the current user has the financial authority to approve payment of the adjusted amount.
- `isFinancialAuthorityConfigured`—Indicates whether a User Financial Authority (UFA) record is configured for the current user.
- `remainingReserves`—List of remaining reserves, including the remaining amount and scope of each reserve after the payment is processed.
- `warnings`—Warning messages that are generated when the payment exceeds reserve limits, indicating which reserves are exceeded and by how much. The payment is still processed successfully.

ConnectApi.PayExGratiaClaimCvrPaymentDetailRep

This output class has these new properties.

- `hasFinancialAuthority`—Indicates whether the current user has the financial authority to approve payment of the adjusted amount.
- `isFinancialAuthorityConfigured`—Indicates whether a User Financial Authority (UFA) record is configured for the current user.
- `remainingReserves`—List of remaining reserves, including the remaining amount and scope of each reserve after the payment is processed.
- `warnings`—Warning messages that are generated when the payment exceeds reserve limits, indicating which reserves are exceeded and by how much. The payment is still processed successfully.

ConnectApi.PayExGratiaClaimCvrPymtDtlRep

This output class has these new properties.

- `hasFinancialAuthority`—Indicates whether the current user has the financial authority to approve payment of the adjusted amount.
- `isFinancialAuthorityConfigured`—Indicates whether a User Financial Authority (UFA) record is configured for the current user.
- `remainingReserves`—List of remaining reserves, including the remaining amount and scope of each reserve after the payment is processed.
- `warnings`—Warning messages that are generated when the payment exceeds reserve limits, indicating which reserves are exceeded and by how much. The payment is still processed successfully.

#### See Also

- [_Insurance Developer Guide_: ConnectApi.ClaimOutputRepresentation](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/apex_connectapi_output_claim_output.htm)
- [_Insurance Developer Guide_: ConnectApi.GetClaimOutputRepresentation](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/apex_connectapi_output_get_claim_output.htm)
- [_Insurance Developer Guide_: ConnectApi.ClaimCoverageRepresentation](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/apex_connectapi_output_claim_coverage.htm)
- [_Insurance Developer Guide_: ConnectApi.PayClaimCoveragePaymentDetailRep](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/apex_connectapi_output_pay_claim_coverage_payment_detail.htm)
- [_Insurance Developer Guide_: ConnectApi.PayClaimCvrPymtDtlOutputRep](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/apex_connectapi_output_pay_claim_cvr_pymt_dtl_output_re.htm)
- [_Insurance Developer Guide_: ConnectApi.PayExGratiaClaimCvrPaymentDetailRep](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/apex_connectapi_output_pay_ex_gratia_claim_cvr_payment_detail.htm)
- [_Insurance Developer Guide_: ConnectApi.PayExGratiaClaimCvrPymtDtlRep](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/apex_connectapi_output_pay_ex_gratia_claim_cvr_pymt_dtl_rep.htm)
- [_Insurance Developer Guide_: ConnectApi.RemainingReserveRep](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/apex_connectapi_output_remaining_reserve.htm)
- [_Insurance Developer Guide_: ConnectApi.RemainingReserveOutputRep](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/apex_connectapi_output_remaining_reserve_output.htm)