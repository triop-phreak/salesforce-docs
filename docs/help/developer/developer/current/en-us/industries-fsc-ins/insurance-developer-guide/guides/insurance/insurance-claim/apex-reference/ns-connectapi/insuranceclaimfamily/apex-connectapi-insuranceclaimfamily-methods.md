---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a5b80a4470b2f441c9b0e8fc60f95e0f70d29d479b0ecf75077ad96102b6fe69
title: InsuranceClaimFamily Methods
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/apex-reference/ns-connectapi/insuranceclaimfamily/apex-connectapi-insuranceclaimfamily-methods.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-insuranceclaimfamily-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3668a4372f7f1692aed4d7948ad5418d4cea576abd0a99f87228b7139d75812b
products:
  - Insurance
---

# InsuranceClaimFamily Methods

These methods are for `InsuranceClaimFamily`. All methods are static.

-   **[BulkPayClaimCoveragePaymentDetail(BulkPayClaimCoveragePaymentDetailInput)](https://developer.salesforce.com/docs/industries/ns-connectapi/insuranceclaimfamily/apex-connectapi-insuranceclaimfamily-bulkpayclaimcoveragepaymentdetail.md)**  


    Process bulk payments for claim coverage payment detail records.

-   **[CalculateAdjustments(CalculateAdjustmentsInput, claimId, coverageId)](https://developer.salesforce.com/docs/industries/ns-connectapi/insuranceclaimfamily/apex-connectapi-insuranceclaimfamily-calculateadjustments.md)**  


    Calculate adjustments for a loss item and determine the final payable amount for a specific claim loss item.

-   **[CancelClaimCoveragePaymentDetail(claimId, coverageId, paymentDetailId)](https://developer.salesforce.com/docs/industries/ns-connectapi/insuranceclaimfamily/apex-connectapi-insuranceclaimfamily-cancelclaimcoveragepaymentdetail.md)**  


    Cancel payment for a claim coverage payment detail record.

-   **[CheckFinancialAuthority(paymentDetailId)](https://developer.salesforce.com/docs/industries/ns-connectapi/insuranceclaimfamily/apex-connectapi-insuranceclaimfamily-checkfinancialauthority.md)**  


    Check whether the current user has the financial authority to pay a specified claim coverage payment detail record.

-   **[CreateClaim(CreateClaimInput)](https://developer.salesforce.com/docs/industries/ns-connectapi/insuranceclaimfamily/apex-connectapi-claimfamily-createclaim.md)**  


    Create a claim record.

-   **[CreateClaimCoverage(claimId, CreateClaimCoverageInput)](https://developer.salesforce.com/docs/industries/ns-connectapi/insuranceclaimfamily/apex-connectapi-claimfamily-createclaimcoverage.md)**  


    Create a claim coverage record.

-   **[CreateClaimCoveragePaymentDetail(CreateClaimCoveragePaymentDetailInput, claimId, coverageId)](https://developer.salesforce.com/docs/industries/ns-connectapi/insuranceclaimfamily/apex-connectapi-insuranceclaimfamily-createclaimcoveragepaymentdetail.md)**  


    Create a claim coverage payment detail record.

-   **[CreatePolicyLimits(policyId, CreatePolicyLimitsInput)](https://developer.salesforce.com/docs/industries/ns-connectapi/insuranceclaimfamily/apex-connectapi-insuranceclaimfamily-createpolicylimits.md)**  


    insurance policy limit records for the specified policy based on the defined attributes and coverages of the insurance policy.

-   **[DeleteClaimCoveragePaymentDetail(claimId, coverageId, paymentDetailId)](https://developer.salesforce.com/docs/industries/ns-connectapi/insuranceclaimfamily/apex-connectapi-insuranceclaimfamily-deleteclaimcoveragepaymentdetail.md)**  


    Delete a claim coverage payment detail record.

-   **[EditClaimCoveragePaymentDetail(EditClaimCoveragePaymentDetailInput, claimId, coverageId, paymentDetailId)](https://developer.salesforce.com/docs/industries/ns-connectapi/insuranceclaimfamily/apex-connectapi-insuranceclaimfamily-editclaimcoveragepaymentdetail-1.md)**  


    Modify a claim coverage payment detail record.

-   **[GetClaim(claimId)](https://developer.salesforce.com/docs/industries/ns-connectapi/insuranceclaimfamily/apex-connectapi-claimfamily-getclaim.md)**  


    Get the details of a specific claim.

-   **[PayClaimCoveragePaymentDetail(claimId, coverageId, paymentDetailId, PayClaimCoveragePaymentDetailInput)](https://developer.salesforce.com/docs/industries/ns-connectapi/insuranceclaimfamily/apex-connectapi-insuranceclaimfamily-payclaimcoveragepaymentdetail.md)**  


    Process payment for a specific claim coverage payment detail record.

-   **[PolicyLimitStandingCalculation(InsurancePolicyLimitStandingCalculationInput)](https://developer.salesforce.com/docs/industries/ns-connectapi/insuranceclaimfamily/apex-connectapi-insuranceclaimfamily-policylimitstandingcalculation.md)**  


    Calculate the current standing for policy limits.

-   **[postVerifyPolicyCoverage(policyId, coverageId, verifyPolicyCoverageInput)](https://developer.salesforce.com/docs/industries/ns-connectapi/insuranceclaimfamily/apex-connectapi-insuranceclaimfamily-postverifypolicycoverage.md)**  


    Verify the applicability of a policy coverage for a specified loss date under an insurance policy, so that only eligible coverages are processed for claims.

-   **[PayExGratiaClaimCvrPaymentDetail(claimId, coverageId, paymentDetailId, PayExGratiaClaimCvrPaymentDetailInput)](https://developer.salesforce.com/docs/industries/ns-connectapi/insuranceclaimfamily/apex-connectapi-insuranceclaimfamily-payexgratiaclaimcvrpaymentdetail.md)**  


    Process an ex gratia payment for a claim coverage payment detail record.

-   **[ProcessPolicyLimits(ProcessPolicyLimitsInput, claimId, coverageId)](https://developer.salesforce.com/docs/industries/ns-connectapi/insuranceclaimfamily/apex-connectapi-insuranceclaimfamily-processpolicylimits.md)**  


    Process the policy limits for a loss item in a claim by using the current standings of the insurance policy limits.

-   **[RecalculateAdjustments(claimId, coverageId, RecalculateAdjustmentsInput)](https://developer.salesforce.com/docs/industries/ns-connectapi/insuranceclaimfamily/apex-connectapi-insuranceclaimfamily-recalculateadjustments.md)**  


    Recalculate adjustments for existing payment details.

-   **[UpdateClaim(claimId, UpdateClaimInput)](https://developer.salesforce.com/docs/industries/ns-connectapi/insuranceclaimfamily/apex-connectapi-claimfamily-updateclaim.md)**  


    Update the details of a specific claim.

-   **[UpdateClaimCoverage(claimId, coverageId, UpdateClaimCoverageInput)](https://developer.salesforce.com/docs/industries/ns-connectapi/insuranceclaimfamily/apex-connectapi-claimfamily-updateclaimcoverage.md)**  


    Update the details of a specific coverage in a claim.


