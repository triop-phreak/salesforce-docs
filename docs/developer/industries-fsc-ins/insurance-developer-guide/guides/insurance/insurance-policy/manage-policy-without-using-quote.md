---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7d63eae42dd9a287533c7682fe5f4ecf72e76f60e5804615820fa1d941996e31
title: Create and Manage Insurance Policies Without Using Salesforce Quoting
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-policy/manage-policy-without-using-quote.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/manage-policy-without-using-quote.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f5a568a0024e00023dfd1b8acf56bbd83688d7b7bdd51a6553205409bf809b7e
products:
  - Insurance
---

# Create and Manage Insurance Policies Without Using Salesforce Quoting

Learn how to use the Insurance Policy APIs and invocable actions to manage the policy lifecycle when Salesforce quoting isn't used, or when a third-party system handles the quoting process.

-   **[Endorse Policy](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/endorse-policy-without-using-quote.md)**  


    Policy endorsement, also known as a Mid-Term Adjustment (MTA), is a process where you change an active insurance policy. The endorsement process changes the policy version and the premiums. This user journey shows you how to endorse a policy when Salesforce's quoting capabilities aren't used.

-   **[Issue Policy](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/issue-policy-without-using-quote.md)**  


    Issue a new insurance policy when quoting is managed outside Salesforce, by a third-party system. This process results in the creation of a policy record in Salesforce, formally establishing coverage for the customer.

-   **[Renew Policy](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/renew-policy-without-using-quote.md)**  


    Policy renewal extends insurance coverage for an additional term, creating a new policy record. This journey details renewing a policy without using Salesforce quoting, relying on the Rating API for pricing the new term.

-   **[Create Out of Sequence Policy Endorsement](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/out-of-sequence-policy-endorsement-without-using-quote.md)**  


    Perform a backdated change on a policy in the past, current, or future policy term, even when another policy version with an effective date later than the endorsement date already exists. The impacted policy versions are canceled and replaced with new, repriced versions that include the change. The premium impact for each affected policy term is captured in an individual out-of-sequence endorsement transaction.

-   **[Issue Multi-Root Policy](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/issue-multi-root-policy-without-using-quote.md)**  


    Creates a new multi-root insurance policy when quoting is managed outside Salesforce by a third-party system. This process uses the Rating API to generate a priced context and create a parent–child policy structure without persisting a quote record.

-   **[Endorse Multi-Root Policy](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/endorse-multi-root-policy-without-using-quote.md)**  


    Perform a mid-term adjustment on an active multi-root policy when pricing is handled through the Rating API instead of a Salesforce Quote. This process bypasses the creation of a Quote record while ensuring accurate pricing and versioned updates to the parent and child policies.

-   **[Renew Multi-Root Policy](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/renew-multi-root-policy-without-using-quote.md)**  


    Creates a new policy term for a multi-root policy when pricing is handled through the Rating API instead of a quote. This process bypasses the creation of a quote record while generating new parent and child policy records for the renewed term.


