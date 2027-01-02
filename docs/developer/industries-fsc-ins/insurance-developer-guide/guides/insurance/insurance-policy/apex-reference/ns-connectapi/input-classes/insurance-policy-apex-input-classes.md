---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 33b4b4fbea76479975d061ad7c870e5b99dd3f764dd0284a5eae5969fc533887
title: ConnectApi Input Classes
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-policy/apex-reference/ns-connectapi/input-classes/insurance-policy-apex-input-classes.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/insurance-policy-apex-input-classes.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 32749ce81b7f28c6866e4a40f1bfb945ff7c16175a4b4254a0dac60734eae3f0
products:
  - Insurance
---

# ConnectApi Input Classes

Some `ConnectApi` methods take arguments that are instances of `ConnectApi` input classes.

Input classes are concrete unless marked abstract in this documentation. Concrete input classes have public constructors that have no parameters.

Some methods have parameters that are typed with an abstract class. You must pass in an instance of a concrete child class for these parameters.

Most input class properties can be set. Read-only properties are noted in this documentation.

Insurance Policy Administration includes these Apex input classes.

-   **[ConnectApi.AdditionalFieldIARep](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-additional-field-i-a-re.md)**  


    Input representation for the additional fields.

-   **[ConnectApi.AdditionalFieldsMapValue](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-additional-fields-map-valu.md)**  


    AdditionalFieldsMapValue wrapper object for use as child wrapper of AdditionalFieldsMap.

-   **[ConnectApi.AdditionalFieldsFieldSetInputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-additional-fields-field-set.md)**  


    Input Representation for Additional Fields Field Set

-   **[ConnectApi.CancelPolicyInputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-cancel-policy.md)**  


    Input representation of the request to cancel a policy.

-   **[ConnectApi.EndorsePolicyInputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-endorse-policy.md)**  


    Input representation of the request to endorse a policy. Context ID of the quote that’s used for endorsement and date that the endorsed policy version is effective from must be passed in the request.

-   **[ConnectApi.FieldSetIDsInputRep](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-field-set-ids-input-re.md)**  


    List of the field set IDs for asset, coverage, participant, and policy objects.

-   **[ConnectApi.InsPolicyAddlInputIARep](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-ins-policy-addl-input-i-a-re.md)**  


    Input representation for the additional fields of an insurance policy.

-   **[ConnectApi.InsurancePolicyBillingInfoInputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-insurance-policy-billing-info.md)**  


    Input representation for insurance policy billing.

-   **[ConnectApi.InsPolicyIAInputRep](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-ins-policy-i-a-input-re.md)**  


    Input representation details of an insurance policy.

-   **[ConnectApi.InsurancePolicyInputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-insurance-policy.md)**  


    Input representation details of an insurance policy.

-   **[ConnectApi.InsPolicyTrxnIAInputRep](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-ins-policy-trxn-i-a-input-re.md)**  


    Input representation details of an insurance policy transaction.

-   **[ConnectApi.InsurancePolicyTransactionInputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-insurance-policy-transaction.md)**  


    Input representation details of an insurance policy transaction.

-   **[ConnectApi.IssuePolicyInputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-issue-policy.md)**  


    Input representation of the request to issue an insurance policy.

-   **[ConnectApi.OutOfSequencePolicyEndorsementInputRep](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-out-of-sequence-endorse-policy-i-a-input-re.md)**  


    Input representation of the details to perform an out-of-sequence endorsement on an insurance policy.

-   **[ConnectApi.OutOfSequenceEndorsePolicyInputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-out-of-sequence-endorse-policy.md)**  


    Input representation of the details to perform an out-of-sequence endorsement on an insurance policy.

-   **[ConnectApi.ReinstatePolicyInputRep](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-reinstate-policy-i-a-input-re.md)**  


    Input representation for the Reinstate Insurance Policy Invocable Action.

-   **[ConnectApi.ReinstatePolicyInputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-reinstate-policy.md)**  


    Input representation for reinstating an insurance policy.

-   **[ConnectApi.RenewPolicyInputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-renew-policy.md)**  


    Input representation of the request to renew a policy.

-   **[ConnectApi.RenewInsurancePoliciesIAInputRep](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-renew-ins-policy-async-i-a-input-re.md)**  


    An Apex ConnectApi.RenewInsurancePoliciesIAInputRep record that contains the details of the insurance policies to be renewed.


