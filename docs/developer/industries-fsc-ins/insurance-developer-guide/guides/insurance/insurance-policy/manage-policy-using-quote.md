---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 92e5e36cf74fd702fa5dac4aec2dcdacdd9ea633799a2e99b52320e1a189d6d8
title: Create and Manage Insurance Policies by Using Salesforce Quoting
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-policy/manage-policy-using-quote.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/manage-policy-using-quote.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6bfde00473e877350a67c5fdd5bbad4162911b1fd02eb7d85b569e88763b5498
products:
  - Insurance
---

# Create and Manage Insurance Policies by Using Salesforce Quoting

Learn how to effectively use the Insurance Policy and Quoting Connect APIs, along with the associated invocable actions, to build comprehensive user journeys by using Salesforce Flows and Omniscripts.

The Salesforce Insurance Policy and Quoting APIs, and the related invocable actions provide a complete set of tools to manage the entire insurance policy lifecycle. These APIs support key policy administration processes, such as policy issuance, endorsement, renewal, and cancellation. By using these APIs and invocable actions, you can create user journeys for insurance representatives who use the Salesforce console, as well as the policyholders and partners who access the services through community portals.

-   **[Endorse Policy](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/endorse-policy-using-quote.md)**  


    Policy endorsement, also known as Mid-Term Adjustment (MTA), is the process of making modifications to an active insurance policy during its term. Common modifications include adding or removing coverage, or updating policy attributes, such as limits and deductibles. Endorsements usually affect the policy price and create a new policy version instead of updating the existing record. This new version includes the applied changes, along with a recalculated standard premium. It also contains a prorated term premium that’s calculated based on the effective date of the endorsement.

-   **[Issue Policy](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/issue-policy-using-quote.md)**  


    The policy issuance process begins after the policyholder accepts the quote provided by the insurance company.

-   **[Renew Policy](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/renew-policy-using-quote.md)**  


    Policy renewal is the process of extending insurance coverage for an additional policy term, typically as the current policy approaches its effective-to date. A key part of renewal is that a renewed policy creates a new policy record.

-   **[Create Out of Sequence Policy Endorsement](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/out-of-sequence-policy-endorsement-using-quote.md)**  


    Perform a backdated change on a policy in the past, current, or future policy term, even when another policy version with an effective date later than the endorsement date already exists. The impacted policy versions are canceled and replaced with new, repriced versions that include the change. The premium impact for each affected policy term is captured in an individual out-of-sequence endorsement transaction.

-   **[Issue Multi-Root Policy](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/issue-multi-root-policy-using-quote.md)**  


    The policy issuance process begins after the policyholder accepts the quote provided by the insurance company. This process creates a parent–child insurance policy structure in which a parent policy serves as a lifecycle container for one or more insured child policies.

-   **[Endorse Multi-Root Policy](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/endorse-multi-root-policy-using-quote.md)**  


    Modifies an active multi-root insurance policy by creating new versions of the parent policy and all child policies, regardless of which child policy is changed. The resulting policy versions include recalculated standard and prorated premiums based on the endorsement effective date.

-   **[Renew Multi-Root Policy](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/renew-multi-root-policy-using-quote.md)**  


    Renew a multi-root policy to create a new policy term for the parent policy and all associated child policies. The parent–child policy structure is preserved in the renewed term.


