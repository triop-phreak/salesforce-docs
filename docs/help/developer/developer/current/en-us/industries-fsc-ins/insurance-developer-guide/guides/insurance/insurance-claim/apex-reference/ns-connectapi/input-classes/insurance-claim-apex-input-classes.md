---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 014720c42961924e02f884f16bb36fe630d93e1e9a601657d8fca6dfef467622
title: ConnectApi Input Classes
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/apex-reference/ns-connectapi/input-classes/insurance-claim-apex-input-classes.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/insurance-claim-apex-input-classes.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 108fa1dcc0c87bb9a557fae25b8b665cc07386b4da5da9b11cb52e90b34fc683
products:
  - Insurance
---

# ConnectApi Input Classes

Some `ConnectApi` methods take arguments that are instances of `ConnectApi` input classes.

Input classes are concrete unless marked abstract in this documentation. Concrete input classes have public constructors that have no parameters.

Some methods have parameters that are typed with an abstract class. You must pass in an instance of a concrete child class for these parameters.

Most input class properties can be set. Read-only properties are noted in this documentation.

Insurance Claim includes these Apex input classes.

-   **[ConnectApi.BulkPayClaimCvrPaymentDetailInputRep](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-bulk-pay-claim-cvr-payment-detail.md)**  


    Input representation to process bulk payments for the claim coverage payment detail records.

-   **[ConnectApi.BulkPayClaimCvrPaymentDetailOptionsInputRep](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-bulk-pay-claim-cvr-payment-detail-options.md)**  


    Optional toggles that control which pre-payment checks run for the bulk claim coverage payment detail request.

-   **[ConnectApi.CalculateAdjustmentsInputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-calculate-adjustments.md)**  


    Input representation for calculating adjustments for claim loss items.

-   **[ConnectApi.ClaimAdditionalFieldInputRep](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-claim-additional-field-input-re.md)**  


    Input representation for the details of the additional field.

-   **[ConnectApi.ClaimInputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-claim.md)**  


    Input representation for creating or updating a claim.

-   **[ConnectApi.ClaimAttributeInputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-claim-attribute.md)**  


    Input representation for claim attributes.

-   **[ConnectApi.ClaimAttributeInputRep](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-claim-attribute-input-re.md)**  


    Invocable action input representation for claim attributes.

-   **[ConnectApi.ClaimItemInputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-claim-item.md)**  


    Input representation for claim items.

-   **[ConnectApi.ClaimItemInputRep](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-claim-item-input-re.md)**  


    Invocable action input representation for claim item.

-   **[ConnectApi.ClaimItemRelatedObjectInputRep](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-claim-item-related-object-input-re.md)**  


    Invocable action input representation for the related object in claim items.

-   **[ConnectApi.ClaimOptionsInputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-claim-options.md)**  


    Input representation for claim options.

-   **[ConnectApi.ClaimOptionInputRep](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-claim-options-input-re.md)**  


    Invocable action input representation for claim options

-   **[ConnectApi.ClaimParticipantInputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-claim-participant.md)**  


    Input representation for a claim participant.

-   **[ConnectApi.ClaimParticipantInputRep](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-claim-participant-input-re.md)**  


    Invocable Action Input representation for Claim Participant

-   **[ConnectApi.ClaimRelatedObjectInputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-claim-related-object.md)**  


    Input representation for a related object on a claim.

-   **[ConnectApi.CreateClaimInputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-create-claim.md)**  


    Input representation for the Create Claim action.

-   **[ConnectApi.CreateClaimCoverageInputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-create-claim-coverage.md)**  


    Input representation for creating a claim coverage.

-   **[ConnectApi.CreateClaimCovPaymentDetailInputRep](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-create-claim-coverage-payment-detail.md)**  


    Input representation for creating a claim coverage payment detail record.

-   **[ConnectApi.CreatePolicyLimitsInputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-create-policy-limits.md)**  


    Input representation for creating insurance policy limit records.

-   **[ConnectApi.CreatePolicyLimitsInputRep](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-create-policy-limits-input-re.md)**  


    Input representation for the apex ConnectApi.CreatePolicyLimitsInputRep record that contains the details of the policy limits to be created.

-   **[ConnectApi.DeleteClaimCvrPymtDtlInputRep](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-delete-claim-cvr-pymt-dtl-input-re.md)**  


    Input representation for deleting claim coverage payment detail operations

-   **[ConnectApi.EditClaimCvrPaymentDetailInputRep](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-edit-claim-cvr-payment-detail.md)**  


    Input representation for editing claim coverage payment detail.

-   **[ConnectApi.GetClaimInputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-get-claim.md)**  


    Input representation to get the details of a claim.

-   **[ConnectApi.GetInsPlcyCurrStndInputRep](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-get-ins-plcy-curr-stnd-input-re.md)**  


    An Apex ConnectApi.GetInsPlcyLmtCurrStndInputRep record that contains the details needed to retrieve the consumed and available limits for the policy or claim.

-   **[ConnectApi.IPLStandingCalcOptions](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-i-p-l-standing-calc-option.md)**  


    Invocable action input representation for options to calculate standings.

-   **[ConnectApi.InsPolicyLmtCurrentStandingsInputRep](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-ins-policy-lmt-current-standings.md)**  


    Input representation for the current standings of the insurance policy limits.

-   **[ConnectApi.LimitStandingOptionInputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-limit-standing-option.md)**  


    Input representation for limit standing options.

-   **[ConnectApi.OpenClaimCoverageInputRep](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-open-claim-coverage-input-re.md)**  


    Input representation for the open claim coverage action.

-   **[ConnectApi.PayClaimCoveragePaymentDetailInputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-pay-claim-coverage-payment-detail.md)**  


    Input representation for paying a claim coverage payment detail.

-   **[ConnectApi.PayClaimCoveragePaymentDetailOptionsInputRep](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-pay-claim-coverage-payment-detail-options.md)**  


    Optional toggles that control which pre-payment checks run for a claim coverage payment detail.

-   **[ConnectApi.PayClaimCvrPymtDtlInputRep](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-pay-claim-cvr-pymt-dtl-input-re.md)**  


    Input representation for the Pay Claim Coverage Payment Detail action.

-   **[ConnectApi.PayExGratiaClaimCvrPaymentDetailInputRep](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-pay-ex-gratia-claim-cvr-payment-detail.md)**  


    Input representation for the ex gratia payment for the claim coverage payment detail.

-   **[ConnectApi.PayExGratiaClaimCvrPymtDtlInputRep](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-pay-ex-gratia-claim-cvr-pymt-dtl-input-re.md)**  


    Input representation for the Pay Ex Gratia Claim Coverage Payment Detail action.

-   **[ConnectApi.ProcessPolicyLimitsInputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-process-policy-limits.md)**  


    Input representation for processing policy limits for a claim loss item.

-   **[ConnectApi.RecalculateAdjustmentsInputRep](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-recalculate-adjustments.md)**  


    Input representation for recalculating the adjustments for existing payment details.

-   **[ConnectApi.UpdateClaimInputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-update-claim.md)**  


    Invocable action input representation for the update claim action.

-   **[ConnectApi.UpdateClaimCoverageInputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-update-claim-coverage.md)**  


    Input representation for updating a claim coverage.

-   **[ConnectApi.UpdateClaimCoverageInputRep](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-update-claim-coverage-input-re.md)**  


    Input representation for the update claim coverage action.

-   **[ConnectApi.VerifyPolicyCoverageInputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-verify-policy-coverage.md)**  


    Input representation for verifying a policy coverage's applicability for a specified loss date.

-   **[ConnectApi.VerifyPolicyCoverageInputRep](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-verify-policy-coverage-input-re.md)**  


    Invocable action input representation details to verify the coverage of a specific insurance policy.


