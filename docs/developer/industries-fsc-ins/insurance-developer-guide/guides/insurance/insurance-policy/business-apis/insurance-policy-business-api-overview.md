---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5d03e3ba078ea8ce8d4b6eda1165b92565dc511a156399afde4562c0e8b72f16
title: Insurance Policy Business APIs
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-policy/business-apis/insurance-policy-business-api-overview.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/insurance-policy-business-api-overview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 849534f51c0145a48fe04d559e967855d9d68dd4126d6e1d03e9e80aa8ad88b3
products:
  - Insurance
---

# Insurance Policy Business APIs

Manage policy transactions such as issuance, endorsement, renewal, and cancellation. Calculate term taxes based on transaction types and policy durations.

This table lists the available Insurance Policy Administration resources.

| Resource                                                                                                                                             | Description                                                                                                                                                                                      |
| ---------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| [`/connect/insurance/policies/policyId/cancel`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/resources/connect-resources-cancel-policy.md) (POST)                                                 | Cancel an insurance policy version. The API takes the effective date of cancellation from the input JSON.                                                                                        |
| [`/connect/insurance/policies/policyId/endorse`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/resources/connect-resources-endorse-policy.md) (POST)                                               | Endorse the latest version of the insurance policy based on the context ID and effective date.                                                                                                   |
| [`/connect/insurance/policies/policyId?_qs=contextOnly=true`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/resources/connect-resources-get-policy.md) (GET)                                       | Get the ID of the context and the insurance policy details. This includes related assets, participants, and coverages. Use query parameters to request additional information.                   |
| [`/connect/insurance/policies`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/resources/connect-resources-issue-policy.md) (POST)                                                                  | Use the context ID provided in the input JSON to generate a new insurance policy.                                                                                                                |
| [`/connect/insurance/policies/policyId/renew`](https://developer.salesforce.com/docs/industries/insurance-brokerage/business-apis/resources/connect-resources-brokerage-renew-policy.md) (POST) | Use the context ID of an existing policy to renew a policy. Modify the renewal date and also add optional fields and additional information in the input JSON.                                   |
| [/connect/insurance/policies/_policyId_/out-of-sequence-endorsement](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/resources/connect-resources-out-of-sequence-endorsement.md) (POST)              | Create an out-of-sequence endorsement for an insurance policy.                                                                                                                                   |
| [/connect/insurance/policies/_policyId_/reinstate](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/resources/connect-resources-insurance-policy-reinstate.md) (POST)                                 | Reinstate a previously canceled insurance policy.                                                                                                                                                |
| [/connect/insurance/policies/multi-root](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/resources/connect-resources-multi-root-issue-policy.md) (POST)                                              | Asynchronoulsy create a multi-root insurance policy along with its child policies. A multi-root policy includes multiple child policies of different product types under a single parent policy. |
| [/connect/insurance/policies/multi-root/endorse](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/resources/connect-resources-insurance-multi-root-endorsement-policy.md) (POST)                      | Asynchronously endorse a multi-root insurance policy along with its child policies.                                                                                                              |
| [/connect/insurance/policies/multi-root/renew](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/resources/connect-resources-insurance-policy-multi-root-renew.md) (POST)                              | Asynchronously renew a multi-root insurance policy, create renewed records for the parent policy and the associated child policies.                                                              |

- **[Resources](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/insurance-policy-business-apis-resources.md)**


    Learn more about the available Insurance Policy API resources.

- **[Requests](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/insurance-policy-business-apis-requests.md)**


    Learn more about the available Insurance Policy requests.

- **[Responses](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/insurance-policy-business-apis-responses.md)**


    Learn more about the available response bodies of Insurance Policy APIs.
