---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c115b37eb01cb7996d492c13e1c0c640d4fec0dc7f827248dc5cc206fe8dbdc9
title: InsurancePolicyAdminFamily Methods
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-policy/apex-reference/ns-connectapi/insurancepolicyadminfamily/apex-connectapi-insurancepolicyadminfamily-methods.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-insurancepolicyadminfamily-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1fad93312b3f978d8de33debf1a3e34752947862dec1243f5ace0b168829923d
products:
  - Insurance
---

# InsurancePolicyAdminFamily Methods

These methods are for `InsurancePolicyAdminFamily`. All methods are static.

-   **[CancelPolicy(CancelPolicyInput, policyId)](https://developer.salesforce.com/docs/industries/ns-connectapi/insurancepolicyadminfamily/apex-connectapi-insurancepolicyadminfamily-cancelpolicy-1.md)**  


    Cancel an insurance policy version. The API takes the effective date of cancellation from the input JSON. You can advance the cancellation date within the policy term, but you can’t postpone the cancellation.

-   **[EndorsePolicy(EndorsePolicyInput, policyId)](https://developer.salesforce.com/docs/industries/ns-connectapi/insurancepolicyadminfamily/apex-connectapi-insurancepolicyadminfamily-endorsepolicy-1.md)**  


    Endorse the latest version of the insurance policy based on the context ID and effective date. You can also include other optional fields and additional details in the input JSON.

-   **[GetPolicy(policyId, connectDynamicParameters)](https://developer.salesforce.com/docs/industries/ns-connectapi/insurancepolicyadminfamily/apex-connectapi-insurancepolicyadminfamily-getpolicy-1.md)**  


    Get details of an insurance policy. Pass additional context or metadata to customize the information that's fetched.

-   **[IssuePolicy(IssuePolicyInput)](https://developer.salesforce.com/docs/industries/ns-connectapi/insurancepolicyadminfamily/apex-connectapi-insurancepolicyadminfamily-issuepolicy-1.md)**  


    Use the context ID provided in the input JSON to generate a new insurance policy.

-   **[MultiRootEndorsePolicy(EndorsePolicyInput, policyId)](https://developer.salesforce.com/docs/industries/ns-connectapi/insurancepolicyadminfamily/pex-connectapi-insurancepolicyadminfamily-multirootendorsepolicy.md)**  


    Resource for the Insurance Multi Root Endorsement Policy Connect API POST Method.

-   **[MultiRootIssuePolicy(IssuePolicyInput)](https://developer.salesforce.com/docs/industries/ns-connectapi/insurancepolicyadminfamily/apex-connectapi-insurancepolicyadminfamily-multirootissuepolicy.md)**  


    Asynchronously create a multi-root insurance policy along with its child policies.

-   **[MultiRootRenewPolicy(RenewPolicyInput, policyId)](https://developer.salesforce.com/docs/industries/ns-connectapi/insurancepolicyadminfamily/apex-connectapi-insurancepolicyadminfamily-multirootrenewpolicy-1.md)**  


    Asynchronouly renew a multi-root insurance policy, create renewed records for the parent policy and the associated child policies. Use the priced context ID for the renewal process.

-   **[OutOfSequenceEndorsePolicy(OutOfSequenceEndorsePolicyInput, policyId)](https://developer.salesforce.com/docs/industries/ns-connectapi/insurancepolicyadminfamily/apex-connectapi-insurancepolicyadminfamily-outofsequenceendorsepolicy.md)**  


    Create an out-of-sequence endorsement for an insurance policy.

-   **[ReinstatePolicy(ReinstatePolicyInput, policyId)](https://developer.salesforce.com/docs/industries/ns-connectapi/insurancepolicyadminfamily/apex-connectapi-insurancepolicyadminfamily-reinstatepolicy-1.md)**  


    Reinstate a previously canceled insurance policy.

-   **[RenewPolicy(RenewPolicyInput, policyId)](https://developer.salesforce.com/docs/industries/ns-connectapi/insurancepolicyadminfamily/apex-connectapi-insurancepolicyadminfamily-renewpolicy-1.md)**  


    Use the context ID of an existing policy to renew a policy. Modify the renewal date, and add optional fields and additional information in the input JSON.


