---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b20b3a9aea2c3036d237b093d0bf9fdada0d4ceb0780eaa5cadf6ed525d71898
title: Resources
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-policy/business-apis/insurance-policy-business-apis-resources.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/insurance-policy-business-apis-resources.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5442495c7e01f1a0449c06765400e0f66bcbc1eb99d4e57f0f4f2f2eef4f73de
products:
  - Insurance
---

# Resources

Learn more about the available Insurance Policy API resources.

-   **[Cancel Insurance Policy (POST)](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/resources/connect-resources-cancel-policy.md)**  


    Cancel an insurance policy version. You can advance the cancellation date within the policy term, but you can’t postpone the cancellation.

-   **[Endorse Insurance Policy (POST)](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/resources/connect-resources-endorse-policy.md)**  


    Endorse the latest version of the insurance policy based on the context ID and effective date. You can also include other optional fields and additional details in the request body.

-   **[Insurance Policy Details (GET)](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/resources/connect-resources-get-policy.md)**  


    Get the context ID and the insurance policy details. This includes related assets, participants, and coverages. Use query parameters to request additional information.

-   **[Issue Insurance Policy (POST)](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/resources/connect-resources-issue-policy.md)**  


    Use the context ID provided in the request body to generate a new insurance policy.

-   **[Out-of-Sequence Endorse Policy (POST)](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/resources/connect-resources-out-of-sequence-endorsement.md)**  


    Create an out-of-sequence endorsement for an insurance policy.

-   **[Reinstate Insurance Policy (POST)](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/resources/connect-resources-insurance-policy-reinstate.md)**  


    Reinstate a previously canceled insurance policy.

-   **[Renew Insurance Policy (POST)](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/resources/connect-resources-renew-policy.md)**  


    Use the context ID of an existing policy to renew the policy. Modify the renewal date and also add optional fields and additional information in the request body.

-   **[Multi-Root Policy Issuance (POST)](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/resources/connect-resources-multi-root-issue-policy.md)**  


    Asynchronoulsy create a multi-root insurance policy along with its child policies. A multi-root policy includes multiple child policies of different product types under a single parent policy.

-   **[Multi-Root Policy Endorsement (POST)](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/resources/connect-resources-insurance-multi-root-endorsement-policy.md)**  


    Asynchronously endorse a multi-root insurance policy along with its child policies.

-   **[Multi-Root Policy Renewal (POST)](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/resources/connect-resources-insurance-policy-multi-root-renew.md)**  


    Asynchronously renew a multi-root insurance policy, create renewed records for the parent policy and the associated child policies.


