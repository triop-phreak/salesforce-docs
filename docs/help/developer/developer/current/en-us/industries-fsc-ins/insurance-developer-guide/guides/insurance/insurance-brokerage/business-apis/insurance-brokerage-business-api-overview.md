---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9dd5fbd283145b2a848fe7b2f4249cb19ea2ef69fe2a12ecda1ea55f9f90ff4c
title: Insurance Brokerage Business APIs
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-brokerage/business-apis/insurance-brokerage-business-api-overview.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/insurance-brokerage-business-api-overview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c9c6663e965de5bcad900595f2441060e2a66770d2dc0a197751c4918f027105
products:
  - Insurance
---

# Insurance Brokerage Business APIs

Use the Insurance Brokerage Business APIs to manage policy lifecycle, brokerage commissions, and plan benefits.

This table lists the available Insurance Brokerage resources.

| Resource                                                                                                                                 | Description                                                                                                                                                                                                                |
| ---------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [`/connect/insurance/brokerage/commission/process`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/resources/connect-resources-commission-processing.md) (POST)                         | Process commission statements in an asynchronous manner using a preconfigured batch job.                                                                                                                                   |
| [`/connect/insurance/brokerage/policies/policyId/expected-rates`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/resources/connect-resources-cost-calculation.md) (PATCH)               | Calculate the premium, fee, or premium-equivalent amount at InsuranceRatePlanLineItem based on the underlying rate plan.                                                                                                   |
| [`/connect/insurance/brokerage/policies/policyId/expected-revenue`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/resources/connect-resources-expected-revenue.md) (PATCH)             | Calculate the expected revenue, which is derived both from an Insurance Rate Plan Commission object, such as a flat fee and percentage premium, and the premium, fee, or premium equivalent amount on Insurance Rate Plan. |
| [`/connect/insurance/brokerage/coverages/coverageId/benefits`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/resources/connect-resources-plan-benefits.md) (POST)                      | Get, create, update and delete Insurance Policy Coverage Networks and Insurance Policy Coverage Benefits of an Insurance Policy Coverage.                                                                                  |
| [`/connect/insurance/brokerage/coverages/coverageId/benefits/product`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/resources/connect-resources-plan-benefits-product-model.md) (GET) | Get the product model details along with child components and their attributes for a given insurance policy coverage.                                                                                                      |
| [`/connect/insurance/brokerage/policies/policyId/issue`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/resources/connect-resources-brokerage-issue-policy.md) (PATCH)                  | Issue a policy for the specified insurance policy ID.                                                                                                                                                                      |
| [`/connect/insurance/brokerage/policies/policyId/endorse`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/resources/connect-resources-brokerage-endorse-policy.md) (POST, PATCH)        | Endorse a policy or create a draft endorsement for the specified insurance policy ID.                                                                                                                                      |
| [`/connect/insurance/brokerage/policies/policyId/cancel`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/resources/connect-resources-brokerage-cancel-policy.md) (PATCH)                | Cancel an insurance brokerage policy.                                                                                                                                                                                      |
| [`/connect/insurance/brokerage/policies/policyId/reinstate`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/resources/connect-resources-brokerage-reinstate-policy.md) (POST)           | Reinstate a canceled policy for the specified insurance policy ID.                                                                                                                                                         |
| [`/connect/insurance/brokerage/policies/policyId/renew`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/resources/connect-resources-brokerage-renew-policy.md) (POST)                   | Renew policy for the specified insurance policy ID.                                                                                                                                                                        |
| [`/connect/insurance/billing/billing-schedules`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/resources/connect-resources-insurance-billing.md) (POST)                                | Create billing schedules from insurance policy transactions to generate financial records for policy lifecycle events.                                                                                                     |

- **[Resources](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/insurance-brokerage-business-apis-resources.md)**


    Learn about the available Insurance Brokerage API resources.

- **[Requests](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/insurance-brokerage-business-apis-requests.md)**


    Learn about the available Insurance Brokerage API requests.

- **[Responses](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/insurance-brokerage-business-apis-responses.md)**


    Learn about the response bodies of Insurance Brokerage APIs.
