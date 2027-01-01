---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 89182603ecd9d59ba302b5804d7f9e8c59213723b04e1c7aa40aba3418c2b937
title: Changed Connect in Apex Input Classes in Insurance Claims Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_insurance_claims_management_changed_connect_in_apex_input_classes.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_insurance_claims_management_changed_connect_in_apex_input_classes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4316acc2b6330cdc40e5548661b75304135b6f8e05e6830c4d28e64dabe162b3
description: Set loss and expense reserves when you create or update a claim, and control which pre-payment checks run when you pay or make an ex gratia payment for a claim coverage payment detail.
products:
  - Cross Cloud
release: "264"
---
# Changed Connect in Apex Input Classes in Insurance Claims Management

Set loss and expense reserves when you create or update a claim, and control which pre-payment checks run when you pay or make an ex gratia payment for a claim coverage payment detail.

ConnectApi.ClaimInputRepresentation

This input class has these new properties.

- `expenseReserveAdjustmentReason`—Reason for the expense reserve adjustment.
- `expenseReserveAmount`—Amount that's reserved to cover potential expenses while handling the claim, such as administrative or legal costs.
- `lossReserveAdjustmentReason`—Reason for the loss reserve adjustment.
- `lossReserveAmount`—Amount that's reserved to cover a potential payment for a loss.

ConnectApi.CreateClaimInputRepresentation

This input class has these new properties.

- `expenseReserveAdjustmentReason`—Reason for the expense reserve adjustment.
- `expenseReserveAmount`—Amount that's reserved to cover potential expenses while handling the claim, such as administrative or legal costs.
- `lossReserveAdjustmentReason`—Reason for the loss reserve adjustment.
- `lossReserveAmount`—Amount that's reserved to cover a potential payment for a loss.

ConnectApi.UpdateClaimInputRepresentation

This input class has these new properties.

- `expenseReserveAdjustmentReason`—Reason for the expense reserve adjustment.
- `expenseReserveAmount`—Amount that's reserved to cover potential expenses while handling the claim, such as administrative or legal costs.
- `lossReserveAdjustmentReason`—Reason for the loss reserve adjustment.
- `lossReserveAmount`—Amount that's reserved to cover a potential payment for a loss.

ConnectApi.PayClaimCoveragePaymentDetailInputRepresentation

This input class has this new property.

- `options`—Optional toggles that control which pre-payment checks run.

ConnectApi.PayClaimCoveragePaymentDetailOptionsInputRep

This input class has these new properties.

- `shouldCheckFinancialAuthority`—Indicates whether the user financial authority (UFA) check runs before payment.
- `shouldVerifyReserveLimit`—Indicates whether the reserve-limit check runs before payment.

ConnectApi.PayClaimCvrPymtDtlInputRep

This input class has these new properties.

- `shouldCheckFinancialAuthority`—Indicates whether the user financial authority (UFA) check runs before payment. The default is `false` (the check is skipped).
- `shouldVerifyReserveLimit`—Indicates whether the reserve-limit check runs before payment. The default is `false` (the check is skipped).

ConnectApi.PayExGratiaClaimCvrPaymentDetailInputRep

This input class has this new property.

- `options`—Optional toggles that control which pre-payment checks run.

ConnectApi.PayExGratiaClaimCvrPymtDtlInputRep

This input class has these new properties.

- `shouldCheckFinancialAuthority`—Indicates whether the user financial authority (UFA) check runs before payment. The default is `false` (the check is skipped).
- `shouldVerifyReserveLimit`—Indicates whether the reserve-limit check runs before payment. The default is `false` (the check is skipped).

#### See Also

- [_Insurance Developer Guide_: ConnectApi.ClaimInputRepresentation](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/apex_connectapi_input_claim.htm)
- [_Insurance Developer Guide_: ConnectApi.CreateClaimInputRepresentation](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/apex_connectapi_input_create_claim.htm)
- [_Insurance Developer Guide_: ConnectApi.UpdateClaimInputRepresentation](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/apex_connectapi_input_update_claim.htm)
- [_Insurance Developer Guide_: ConnectApi.PayClaimCoveragePaymentDetailInputRepresentation](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/apex_connectapi_input_pay_claim_coverage_payment_detail.htm)
- [_Insurance Developer Guide_: ConnectApi.PayClaimCoveragePaymentDetailOptionsInputRep](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/apex_connectapi_input_pay_claim_coverage_payment_detail_options.htm)
- [_Insurance Developer Guide_: ConnectApi.PayClaimCvrPymtDtlInputRep](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/apex_connectapi_input_pay_claim_cvr_pymt_dtl_input_re.htm)
- [_Insurance Developer Guide_: ConnectApi.PayExGratiaClaimCvrPaymentDetailInputRep](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/apex_connectapi_input_pay_ex_gratia_claim_cvr_payment_detail.htm)
- [_Insurance Developer Guide_: ConnectApi.PayExGratiaClaimCvrPymtDtlInputRep](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/apex_connectapi_input_pay_ex_gratia_claim_cvr_pymt_dtl_input_re.htm)