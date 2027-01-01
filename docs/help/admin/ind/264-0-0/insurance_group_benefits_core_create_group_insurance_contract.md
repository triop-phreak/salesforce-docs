---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0712111d438a03b955d2e20f6281393e3ce6f735797d83b64ce321ed10147b17
title: Create the Group Insurance Contract
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_group_benefits_core_create_group_insurance_contract.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_create_group_insurance_contract.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 96ff83aa077961f982a200a2e21b310459a0e0c8ef6698a0677ff5b6ee6382f8
description: Issue a group insurance contract from a confirmed quote by using a screen flow. The contract establishes the coverage, group class eligibility, and member-specific configuration for the contract term, and it becomes the basis for the enrollment census and the member policies that follow.
products:
  - Insurance
release: "264"
---
# Create the Group Insurance Contract

Issue a group insurance contract from a confirmed quote by using a screen flow. The contract establishes the coverage, group class eligibility, and member-specific configuration for the contract term, and it becomes the basis for the enrollment census and the member policies that follow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions of Digital Insurance with Digital Insurance Product Admin Add On, Digital Insurance Group Benefits AddOn, Digital Insurance Group Enrollment AddOn,Digital Insurance Group Benefits Customer Community AddOn, and Digital Insurance Group Benefits Partner Community AddOn licenses</td></tr></tbody></table>

- The group insurance quote is confirmed.
- The quote contains the required products, plans, and member information.
- A screen flow is configured to run the issueContract invocable action.

The information and fields that the flow presents depend on how your organization configures the flow. The contract includes the products and coverages selected for the quote, along with the applicable group class eligibility and member-specific configuration.

Include the **Should Auto Assign Plan** option in your screen flow when you want the invocable action to assign plans automatically from contract eligibility. The assignment uses the contract group plans and the member's group class. An explicit member plan selection takes precedence over automatic assignment. Dependents inherit the primary member's plan configuration unless the census specifies a different eligible selection.

1. Open the confirmed group insurance quote.
2. Launch the screen flow configured to issue the contract.
3. Review or enter the contract information that your flow presents.
4. If applicable, select the **Should Auto Assign Plan** checkbox.
5. Wait for the contract creation process to complete.
6. Open the created contract.
7. Review the contract details and contract group plans.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_example.png)

Example

For Globex Inc., the confirmed 2027 quote becomes a contract with a start date of January 1, 2027 and an end date of December 31, 2027. Anita's member-specific Extended Care selection carries into the contract, and the corresponding contract group plan is marked with a restrictive plan allocation for the Manager group class.

#### See Also

- [Create a Contract from a Quote](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_create_contract_from_quote.htm&release=264.0.0&type=5 "After you approve a group quote and the customer agrees to purchase coverage, create a contract from the quote.")
- [Rate a Group Quote](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_rate_group_quote.htm&release=264.0.0&type=5 "Use rating to calculate premiums for group quotes based on census data, plan selection, and pricing procedures. Rating runs either at the member level or the group summary level depending on the value selected in the Census Rating Type field on the quote.")
- [Create the Enrollment Census From the Quote](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_create_enrollment_census_from_quote.htm&release=264.0.0&type=5 "Copy the member plans, pricing, and overrides from a finalized quote census into an enrollment census.")