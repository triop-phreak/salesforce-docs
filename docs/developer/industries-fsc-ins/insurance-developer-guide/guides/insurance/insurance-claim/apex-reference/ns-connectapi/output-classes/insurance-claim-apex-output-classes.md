---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 925572badf888782da91a1f11872a9340a3a84937b973f2e6ec590efbbd2a3cc
title: ConnectApi Output Classes
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/apex-reference/ns-connectapi/output-classes/insurance-claim-apex-output-classes.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/insurance-claim-apex-output-classes.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a79ce1821bb0426bb6922a680e92555dc4abf5a75afdd00e48744e930b36ddef
products:
  - Insurance
---

# ConnectApi Output Classes

Most `ConnectApi` methods return instances of `ConnectApi` output classes.

All properties are read-only, except for instances of output classes created within test code.

All output classes are concrete unless marked abstract in this documentation.

All concrete output classes have no-argument constructors that you can invoke only from test code. See [Testing ConnectApi Code](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/connectAPI_TestingApex.htm).

Insurance Claim includes these Apex output classes.

-   **[ConnectApi.BulkPayClaimCoveragePaymentDetailRep](https://developer.salesforce.com/docs/industries/ns-connectapi/output-classes/apex-connectapi-output-bulk-pay-claim-coverage-payment-detail.md)**  


    Output representation of the payment processing results for a list of claim coverage payment detail records.

-   **[ConnectApi.CalculateAdjustmentsRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/output-classes/apex-connectapi-output-calculate-adjustments.md)**  


    Output representation of the details for calculating the adjustments for the claim loss item.

-   **[ConnectApi.CancelClaimCoveragePaymentDetailRep](https://developer.salesforce.com/docs/industries/ns-connectapi/output-classes/apex-connectapi-output-cancel-claim-coverage-payment-detail.md)**  


    Output representation for the details of the cancel claim coverage payment detail record.

-   **[ConnectApi.CheckFinancialAuthorityRep](https://developer.salesforce.com/docs/industries/ns-connectapi/output-classes/apex-connectapi-output-check-financial-authority-rep.md)**  


    Contains the result of a financial authority check for a claim coverage payment detail, including whether payment is allowed and the user’s maximum approval amount.

-   **[ConnectApi.ClaimAttributeOutputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/output-classes/apex-connectapi-output-claim-attribute-output.md)**  


    Output representation for a claim attribute.

-   **[ConnectApi.ClaimCovPaymentAdjDetailsRep](https://developer.salesforce.com/docs/industries/ns-connectapi/output-classes/apex-connectapi-output-claim-cov-payment-adj-details.md)**  


    Output representation for the claim coverage payment adjustment details.

-   **[ConnectApi.ClaimCoverageRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/output-classes/apex-connectapi-output-claim-coverage.md)**  


    Output representation for a claim coverage operation.

-   **[ConnectApi.ClaimDetailOutputRep](https://developer.salesforce.com/docs/industries/ns-connectapi/output-classes/apex-connectapi-output-claim-detail-output-re.md)**  


    Invocable action output representation for claim details.

-   **[ConnectApi.ClaimItemOutputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/output-classes/apex-connectapi-output-claim-item-output.md)**  


    Output representation for a claim item.

-   **[ConnectApi.ClaimItemOutputRep](https://developer.salesforce.com/docs/industries/ns-connectapi/output-classes/apex-connectapi-output-claim-item-output-re.md)**  


    Invocable action output representation for claim item.

-   **[ConnectApi.ClaimItemOutputs](https://developer.salesforce.com/docs/industries/ns-connectapi/output-classes/apex-connectapi-output-claim-item-outputs.md)**  


    Invocable action output representation for a wrapper that contains a list of claim items.

-   **[ConnectApi.ClaimOutputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/output-classes/apex-connectapi-output-claim-output.md)**  


    Output representation for a retrieved claim.

-   **[ConnectApi.ClaimParticipantOutputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/output-classes/apex-connectapi-output-claim-participant-output.md)**  


    Output representation for a claim participant.

-   **[ConnectApi.ClaimParticipantOutputRep](https://developer.salesforce.com/docs/industries/ns-connectapi/output-classes/apex-connectapi-output-claim-participant-output-re.md)**  


    Invocable action output representation for claim participant.

-   **[ConnectApi.ClaimParticipantOutputs](https://developer.salesforce.com/docs/industries/ns-connectapi/output-classes/apex-connectapi-output-claim-participant-outputs.md)**  


    Invocable action output representation for a wrapper that contains a list of claim participants.

-   **[ConnectApi.ClaimRelatedObjectOutputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/output-classes/apex-connectapi-output-claim-related-object-output.md)**  


    Output representation for a related object.

-   **[ConnectApi.CreateClaimCoveragePaymentDetailRep](https://developer.salesforce.com/docs/industries/ns-connectapi/output-classes/apex-connectapi-output-create-claim-coverage-payment-detail.md)**  


    Output representation for the details of the create claim coverage payment detail record.

-   **[ConnectApi.CreateClaimOutputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/output-classes/apex-connectapi-output-create-claim-output.md)**  


    Output representation for a create or update claim operation.

-   **[ConnectApi.CreatePolicyLimitsRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/output-classes/apex-connectapi-output-create-policy-limits.md)**  


    Output representation of the created insurance policy limit records.

-   **[ConnectApi.DeleteClaimCoveragePaymentDetailRep](https://developer.salesforce.com/docs/industries/ns-connectapi/output-classes/apex-connectapi-output-delete-claim-coverage-payment-detail.md)**  


    Output representation for the Delete Claim Coverage Payment Detail resource.

-   **[ConnectApi.EditClaimCoveragePaymentDetailRep](https://developer.salesforce.com/docs/industries/ns-connectapi/output-classes/apex-connectapi-output-edit-claim-coverage-payment-detail.md)**  


    Output representation for editing claim coverage payment detail.

-   **[ConnectApi.ErrorDetail](https://developer.salesforce.com/docs/industries/ns-connectapi/output-classes/apex-connectapi-output-error-detail.md)**  


    Output representation of an error.

-   **[ConnectApi.GetClaimOutputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/output-classes/apex-connectapi-output-get-claim-output.md)**  


    Output representation for the Get Claim action.

-   **[ConnectApi.GetInsPlcyCurrStndOutputRep](https://developer.salesforce.com/docs/industries/ns-connectapi/output-classes/apex-connectapi-output-get-ins-plcy-curr-stnd-output-re.md)**  


    An Apex ConnectApi.GetInsPlcyCurrStndOutputRep record that contains the details of the consumed and available limits that are retrieved for the policy or claim.

-   **[ConnectApi.IPLStandingCalcAmounts](https://developer.salesforce.com/docs/industries/ns-connectapi/output-classes/apex-connectapi-output-i-p-l-standing-calc-amount.md)**  


    Invocable action output representation for insurance policy limit standing calculation amounts.

-   **[ConnectApi.IPLStandingCalcCoverageInfo](https://developer.salesforce.com/docs/industries/ns-connectapi/output-classes/apex-connectapi-output-i-p-l-standing-calc-coverage-inf.md)**  


    Output representation for insurance policy limit standing calculation.

-   **[ConnectApi.IPLStandingCalcLimitAttributes](https://developer.salesforce.com/docs/industries/ns-connectapi/output-classes/apex-connectapi-output-i-p-l-standing-calc-limit-attribute.md)**  


    Invocable action output representation for limit attributes.

-   **[ConnectApi.IPLStandingCalcOutputNode](https://developer.salesforce.com/docs/industries/ns-connectapi/output-classes/apex-connectapi-output-i-p-l-standing-calc-output-node.md)**  


    Node representation for the Insurance Policy Term Current Standing invocable action node.

-   **[ConnectApi.IPLStandingCalcValues](https://developer.salesforce.com/docs/industries/ns-connectapi/output-classes/apex-connectapi-output-i-p-l-standing-calc-value.md)**  


    Invocable Action Output representation for IPL Standing Calculation Values

-   **[ConnectApi.IPLStandingMappedScopes](https://developer.salesforce.com/docs/industries/ns-connectapi/output-classes/apex-connectapi-output-i-p-l-standing-mapped-scope.md)**  


    Invocable action output representation for insurance policy limit standing mapped scopes.

-   **[ConnectApi.InsPolicyLimitTrackingDetailsRep](https://developer.salesforce.com/docs/industries/ns-connectapi/output-classes/apex-connectapi-output-ins-policy-limit-tracking-details.md)**  


    Output representation for the insurance policy limit tracking details.

-   **[ConnectApi.InsPolicyLmtCalcStandingRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/output-classes/apex-connectapi-output-ins-policy-lmt-calc-standing.md)**  


    Output representation for the current standings of the insurance policy limits.

-   **[ConnectApi.InsPolicyLmtCalcStandingNode](https://developer.salesforce.com/docs/industries/ns-connectapi/output-classes/apex-connectapi-output-ins-policy-lmt-calc-standing-node.md)**  


    Node representation for an insurance policy limit standing calculation.

-   **[ConnectApi.PayClaimCoveragePaymentDetailRep](https://developer.salesforce.com/docs/industries/ns-connectapi/output-classes/apex-connectapi-output-pay-claim-coverage-payment-detail.md)**  


    Output representation for a claim coverage payment detail operation.

-   **[ConnectApi.PayClaimCvrPymtDtlOutputRep](https://developer.salesforce.com/docs/industries/ns-connectapi/output-classes/apex-connectapi-output-pay-claim-cvr-pymt-dtl-output-re.md)**  


    Output representation for the Pay Claim Coverage Payment Detail action.

-   **[ConnectApi.PayExGratiaClaimCvrPaymentDetailRep](https://developer.salesforce.com/docs/industries/ns-connectapi/output-classes/apex-connectapi-output-pay-ex-gratia-claim-cvr-payment-detail.md)**  


    Output representation for the details of the ex gratia payment that’s made for the claim coverage payment detail.

-   **[ConnectApi.PayExGratiaClaimCvrPymtDtlRep](https://developer.salesforce.com/docs/industries/ns-connectapi/output-classes/apex-connectapi-output-pay-ex-gratia-claim-cvr-pymt-dtl-rep.md)**  


    Output representation for the Pay Ex Gratia Claim Coverage Payment Detail action.

-   **[ConnectApi.ProcessPolicyLimitsRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/output-classes/apex-connectapi-output-process-policy-limits.md)**  


    Output representation for processing the policy limits for a claim loss item.

-   **[ConnectApi.RemainingReserveRep](https://developer.salesforce.com/docs/industries/ns-connectapi/output-classes/apex-connectapi-output-remaining-reserve.md)**  


    Output representation for the remaining reserve amount and scope after the payment is processed.

-   **[ConnectApi.RemainingReserveOutputRep](https://developer.salesforce.com/docs/industries/ns-connectapi/output-classes/apex-connectapi-output-remaining-reserve-output.md)**  


    Output representation for the remaining reserve amount and scope after the payment is processed.

-   **[ConnectApi.VerifyPolicyCoverageRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/output-classes/apex-connectapi-output-verify-policy-coverage.md)**  


    Output representation of a policy coverage's applicability for a specified loss date.

-   **[ConnectApi.VerifyPolicyCoverageOutputRep](https://developer.salesforce.com/docs/industries/ns-connectapi/output-classes/apex-connectapi-output-verify-policy-coverage-output-re.md)**  


    Invocable action output representation for verify policy coverage.


