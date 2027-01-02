---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f31dd30363726de941dbf0b3f7f4f9fc13292f3a7228a45275d106bc4fec72dc
title: InsuranceBrokerageFamily Methods
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-brokerage/apex-reference/ns-connectapi/insurancebrokeragefamily/apex-connectapi-insurancebrokeragefamily-methods.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-insurancebrokeragefamily-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 00f2e267145d4f7d6f3e9c8cf34ba32f253f8bca04de63b4b3c37755f7881533
products:
  - Insurance
---

# InsuranceBrokerageFamily Methods

These methods are for `InsuranceBrokerageFamily`. All methods are static.

-   **[bulkCancelInsurancePolicy(insurancePolicyBulkInput)](https://developer.salesforce.com/docs/industries/ns-connectapi/insurancebrokeragefamily/apex-connectapi-insurancebrokeragefamily-bulkcancelinsurancepolicy-1.md)**  


    Cancel policies in bulk for the specified Insurance Policy IDs.

-   **[bulkEndorseDraftInsurancePolicy(insurancePolicyBulkFieldMapInput)](https://developer.salesforce.com/docs/industries/ns-connectapi/insurancebrokeragefamily/apex-connectapi-insurancebrokeragefamily-bulkendorsedraftinsurancepolicy-1.md)**  


    Endorse draft policies in bulk for the specified insurance policy IDs.

-   **[bulkEndorseInsurancePolicy(insurancePolicyBulkInput)](https://developer.salesforce.com/docs/industries/ns-connectapi/insurancebrokeragefamily/apex-connectapi-insurancebrokeragefamily-bulkendorseinsurancepolicy-1.md)**  


    Endorse policies in bulk for the specified insurance policy IDs.

-   **[bulkIssueInsurancePolicy(insurancePolicyBulkInput)](https://developer.salesforce.com/docs/industries/ns-connectapi/insurancebrokeragefamily/apex-connectapi-insurancebrokeragefamily-bulkissueinsurancepolicy-1.md)**  


    Issue policies in bulk for the specified insurance policy IDs.

-   **[bulkReinstateInsurancePolicy(insurancePolicyBulkFieldMapInput)](https://developer.salesforce.com/docs/industries/ns-connectapi/insurancebrokeragefamily/apex-connectapi-insurancebrokeragefamily-bulkreinstateinsurancepolicy-1.md)**  


    Reinstate policies in bulk for the specified insurance policy IDs.

-   **[bulkRenewInsurancePolicy(insurancePolicyBulkInput)](https://developer.salesforce.com/docs/industries/ns-connectapi/insurancebrokeragefamily/apex-connectapi-insurancebrokeragefamily-bulkrenewinsurancepolicy-1.md)**  


    Renew policies in bulk for the specified Insurance Policy IDs.

-   **[cancelInsurancePolicy(insurancePolicyCancelInput, policyId)](https://developer.salesforce.com/docs/industries/ns-connectapi/insurancebrokeragefamily/apex-connectapi-insurancebrokeragefamily-cancelinsurancepolicy-1.md)**  


    Cancel a specific insurance policy by providing the cancellation details and the policy ID.

-   **[createBillingSchedulesFromTransaction(InsuranceTransactionBillingInput)](https://developer.salesforce.com/docs/industries/ns-connectapi/insurancebrokeragefamily/apex-connectapi-insurancebillingfamily-createbillingschedulesfromtransaction.md)**  


    Create billing schedules from an insurance transaction.

-   **[endorseDraftInsurancePolicy(insurancePolicyDraftProcessInput, policyId)](https://developer.salesforce.com/docs/industries/ns-connectapi/insurancebrokeragefamily/apex-connectapi-insurancebrokeragefamily-endorsedraftinsurancepolicy-1.md)**  


    Create an endorsement draft for a specific insurance policy by providing the draft input details and the policy ID.

-   **[endorseInsurancePolicy(policyId)](https://developer.salesforce.com/docs/industries/ns-connectapi/insurancebrokeragefamily/apex-connectapi-insurancebrokeragefamily-endorseinsurancepolicy-1.md)**  


    Endorse a specific insurance policy by providing the policy ID.

-   **[getCommissionProcessing(commissionProcessingInput)](https://developer.salesforce.com/docs/industries/ns-connectapi/insurancebrokeragefamily/apex-connectapi-insurancebrokeragefamily-getcommissionprocessing-1.md)**  


    Process commission statements in an asynchronous manner by using the preconfigured batch job.

-   **[issueInsurancePolicy(policyId)](https://developer.salesforce.com/docs/industries/ns-connectapi/insurancebrokeragefamily/apex-connectapi-insurancebrokeragefamily-issueinsurancepolicy-1.md)**  


    Issue a specific insurance policy by providing the policy ID.

-   **[previewPolicyPremium(premiumPreviewInput, policyId)](https://developer.salesforce.com/docs/industries/ns-connectapi/insurancebrokeragefamily/apex-connectapi-insurancebrokeragefamily-previewpolicypremium-1.md)**  


    Preview prorated and rolled-up premium amounts across a draft insurance policy hierarchy without creating or updating changes.

-   **[reinstateInsurancePolicy(insurancePolicyReinstatementInput, policyId)](https://developer.salesforce.com/docs/industries/ns-connectapi/insurancebrokeragefamily/apex-connectapi-insurancebrokeragefamily-reinstateinsurancepolicy-1.md)**  


    Reinstate a previously canceled insurance policy by providing the reinstatement details and the policy ID.

-   **[renewInsurancePolicy(insurancePolicyProcessInput, policyId)](https://developer.salesforce.com/docs/industries/ns-connectapi/insurancebrokeragefamily/apex-connectapi-insurancebrokeragefamily-renewinsurancepolicy-1.md)**  


    Renew policy for the specified insurance policy ID.


