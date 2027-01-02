---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 75b0df6107286321c89379966165ac838184ebfbc2a1b90b853ad1acb898ab83
title: ConnectApi Input Classes
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-brokerage/apex-reference/ns-connectapi/input-classes/insurance-brokerage-apex-input-classes.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/insurance-brokerage-apex-input-classes.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4332f255a38aa66bcd1407b17d080376c2cd02bc0a98ee9a127d43311ce96c01
products:
  - Insurance
---

# ConnectApi Input Classes

Some `ConnectApi` methods take arguments that are instances of `ConnectApi` input classes.

Input classes are concrete unless marked abstract in this documentation. Concrete input classes have public constructors that have no parameters.

Some methods have parameters that are typed with an abstract class. You must pass in an instance of a concrete child class for these parameters.

Most input class properties can be set. Read-only properties are noted in this documentation.

Insurance Brokerage includes these Apex input classes.

-   **[ConnectApi.InsuranceCommissionProcessingInputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-insurance-commission-processing.md)**  


    Input representation details of the insurance commission processing resource. The input includes the `commissionStatementIds` property required to process commission data.

-   **[ConnectApi.InsurancePolicyBulkFieldMapInputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-insurance-policy-bulk-field-map.md)**  


    Input representation for Insurance Policy Bulk Lifecycle process APIs with per-policy field value maps.

-   **[ConnectApi.InsurancePolicyBulkInputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-insurance-policy-bulk.md)**  


    Input representation details to manage policies in bulk.

-   **[ConnectApi.InsurancePolicyBulkRenewInputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-insurance-policy-bulk-renew.md)**  


    Input representation details of the renew insurance policies in bulk resource. The input includes the list of insurance policy IDs to be renewed and the details of the associated fields of the insurance policies.

-   **[ConnectApi.InsurancePolicyRenewInputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-insurance-policy-renew.md)**  


    Input representation details of the resource to renew an insurance policy.

-   **[ConnectApi.InsuranceTransactionBillingInputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-insurance-transaction-billing.md)**  


    Input representation of the details to create billing schedules from an insurance transaction.

-   **[ConnectApi.InsurancePolicyReinstatementInputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-insurance-policy-reinstatement.md)**  


    Input representation for the reinstate policy request. Includes insurance policy field overrides and the reinstatement date.

-   **[ConnectApi.InsurancePolicyDraftInputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-insurance-policy-draft.md)**  


    Input representation for the endorsement draft request. Includes a field value map that specifies the insurance policy fields to override in the draft.

-   **[ConnectApi.InsurancePolicyCancellationInputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-insurance-policy-cancellation.md)**  


    Input representation for the cancel policy request. Includes the cancellation effective date, the cancellation reason, and the target status for the canceled policy.

-   **[ConnectApi.PremiumPreviewInputRep](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-premium-preview-input-rep.md)**  


    Input representation for a draft-state premium preview. Specify hierarchy-node references to compute, or leave the list empty to return only the policy-root amounts.

-   **[ConnectApi.PremiumPreviewReferenceRep](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-premium-preview-reference-rep.md)**  


    Input representation of a reference to a node in the insurance policy hierarchy whose rolled-up premium amounts you want to preview.


