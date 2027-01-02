---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7a9bf89d9531cad7fa1941e0059b2e46ebeb153ffc8bc8c4f74c85ad7b42817b
title: Insurance Claims Developer Journey
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/insurace-claims-dev-journey.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/insurace-claims-dev-journey.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 78896b81c70289a04295815f66f5b3bdac0dbdefd98879afddc039b56f4723d4
products:
  - Insurance
---

# Insurance Claims Developer Journey

Learn how to effectively use the Insurance Claims Connect APIs, along with the associated invocable actions, to automate end-to-end claims processing workflows, from initial coverage verification to final payment settlement or cancellation by using Salesforce Flows and Omniscripts.

This guide walks you through the complete claims lifecycle, explaining:

-   The business scenario behind a claim.
-   The sequence of API calls across the Claims and Financial domains.
-   The data states and system transitions at each step.
-   The standard claim resolution flow for successful payments.
-   The exception paths for voiding or canceling payments.

|Key TERMS|DESCRIPTIONS|
|---------|------------|
|Coverage Validation|Confirms policy status, coverage type, and claim eligibility.|
|Claim Coverage Payment Detail (CCPD)|The payment record that’s created for each coverage-level payment request.|
|Claim Status|Represents lifecycle stages, such as Submitted, Pending Review, Approved, and Paid.|
|Deductible|The portion of loss the policyholder pays before insurer coverage applies.|
|Limit|The maximum payout that’s allowed for a policy coverage type.|

-   **[Claims Processing Journey](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/claims-workflow.md)**  


    A claim is a formal request submitted by a policyholder to receive benefits or compensation for a covered loss under an active insurance policy. A claim journey begins when the policyholder reports an incident, such as damage, injury, or another qualifying event that they believe is covered by their policy.


