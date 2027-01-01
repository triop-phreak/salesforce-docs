---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 529cd54e6ff0e7455497c4d5a655f786e516c74128a2dad7dab2ec7e5b1ccab7
title: Group Quoting
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_group_benefits_core_group_quoting.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_group_quoting.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 000a6c873c0f9d9c464e7fb46558d5ab17c23c5cf8c08d369705c06f58f0e7a0
description: Quickly and efficiently configure, reprice, and view group quotes to help your customers provide their employees with exactly the coverage they need. Group quoting is supported for member-based, member stored, and summary-based quotes.
products:
  - Insurance
release: "264"
---
# Group Quoting

Quickly and efficiently configure, reprice, and view group quotes to help your customers provide their employees with exactly the coverage they need. Group quoting is supported for member-based, member stored, and summary-based quotes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions of Digital Insurance with Digital Insurance Product Admin Add On, Digital Insurance Group Benefits AddOn, Digital Insurance Group Enrollment AddOn,Digital Insurance Group Benefits Customer Community AddOn, and Digital Insurance Group Benefits Partner Community AddOn licenses</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note By default, admins create group quotes from opportunities. If your business process doesn’t use opportunities, enable the setting to create quotes directly. [Learn more about creating quotes without opportunities](https://help.salesforce.com/s/articleView?id=sales.cpq_quotes_without_opportunities.htm&language=en_US).

Considerations and validations for adding a group quote:

- Insurance Quote Type must be set to New Group Business.
- To change the group's current contract during the term, start from the group's current quote and create an endorsement quote. To renew the contract for the next term, create a renewal quote. See [Create an Endorsement Quote](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_create_endorsement_quote.htm&release=264.0.0&type=5 "Capture the proposed contract changes and review their pricing before the endorsed contract version is created.") and [Create a Renewal Quote](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_create_renewal_quote.htm&release=264.0.0&type=5 "Define and price the proposed group coverage for the upcoming contract term.").
- Group census must be linked to the quote.
- Quote account must match the census account.
- Quote start and end dates must fall within the census effective and expiration dates.
- Use the Insurance Quote Line Item Grid Lightning Web Component (LWC) to:
    - View and manage quote line items in a hierarchy.
    - Perform row-level actions such as Rate and Configure.
    - Rate a quote.
    - From a group class summary row's action menu, override a member's plan configuration or view member-level cost. See [Override Member Plan Configurations on a Quote](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_bespoke_override_member_plan.htm&release=264.0.0&type=5 "Configure an individual group member with plan, coverage, or attribute values that differ from the standard group class configuration. The quote remains based on the group's standard group class configuration while the selected member receives the required exception.") and [Review Member-Level Costs](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_review_member_level_costs.htm&release=264.0.0&type=5 "See how costs break down by coverage for each member and dependent, and identify member-specific configurations that affect pricing.").
    - Open the side panel to view product, pricing, and attribute details.

- **[Set Up Product Configuration Flow](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_set_up_product_configuration_flow.htm&release=264.0.0&type=5)**  
    Before you configure products on a group quote, set up a product configuration flow for the Group Summary product classification. The flow automatically loads group census group class records into the configurator and so that users don’t have to add group classes and members manually.
- **[Add and Configure Products on a Group Quote](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_add_and_configure_group_quote.htm&release=264.0.0&type=5)**  
    Use the configurator to add a root product to a group quote and configure its group classes, members, and coverages.
- **[How Bespoke Plan Configuration Works](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_bespoke_plan_configuration.htm&release=264.0.0&type=5)**  
    Use bespoke plan configuration to allow specific group members to override their default plans and coverage attributes within the guardrails set by their group class.
- **[Choose How to Calculate Member Premiums](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_choose_member_premium_calculation.htm&release=264.0.0&type=5)**  
    Select the rating approach that provides the pricing detail required for the group. After the member plan and coverage configuration is established, choose how the group census should be rated.
- **[Taxes and Fees for Group Benefits](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_taxes_and_fees.htm&release=264.0.0&type=5)**  
    Apply taxes and fees to group benefit products as configurable surcharges that calculate, sequence, and persist through the full policy lifecycle, from quoting and rating through endorsement, cancellation, and renewal.
- **[External Pricing for Group Benefits](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_external_pricing.htm&release=264.0.0&type=5)**  
    Use an external pricing service to calculate premium amounts for group benefit products, with configurable aggregation across the group hierarchy and proration behavior throughout the policy lifecycle.
- **[Rate a Group Quote](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_rate_group_quote.htm&release=264.0.0&type=5)**  
    Use rating to calculate premiums for group quotes based on census data, plan selection, and pricing procedures. Rating runs either at the member level or the group summary level depending on the value selected in the Census Rating Type field on the quote.
- **[How Member-Level Cost Breakdown Works](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_member_level_cost_breakdown.htm&release=264.0.0&type=5)**  
    Review how group insurance pricing is calculated and stored for individual members and dependents, including premium, tax, and fee amounts at the coverage level.