---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 457c0a979e6c2bd1d554decf636061401c3984e82e7fec9dbf5a01e548ccdf9c
title: How the Group Benefits Policy Lifecycle Works
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_group_benefits_core_lifecycle_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_lifecycle_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e083519df89c723eb969fa472ca10381dedaa7b5cd7985902fcd2c79b50cf421
description: Track member pricing, plan configuration, and cost detail across quoting, enrollment, mid-term changes, contract changes, and renewal to ensure that members receive the right benefits and that group costs remain accurate throughout the contract lifecycle.
products:
  - Insurance
release: "264"
---
# How the Group Benefits Policy Lifecycle Works

Track member pricing, plan configuration, and cost detail across quoting, enrollment, mid-term changes, contract changes, and renewal to ensure that members receive the right benefits and that group costs remain accurate throughout the contract lifecycle.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions of Digital Insurance with Digital Insurance Product Admin Add On, Digital Insurance Group Benefits AddOn, Digital Insurance Group Enrollment AddOn,Digital Insurance Group Benefits Customer Community AddOn, and Digital Insurance Group Benefits Partner Community AddOn licenses</td></tr></tbody></table>

The group benefits policy lifecycle is the sequence of stages that a group's coverage moves through, from quoting and enrollment, through changes during the contract term, to renewal for the next term.

## Globex Inc. Group Benefits Journey

Globex Inc. is setting up group benefits for its employees for the 2027 contract term. The group includes employees in different group classes, each with different benefit requirements. Some members also need benefit configurations that differ from the standard plan offered to their group class.

The benefits administrator first establishes the group's coverage and pricing, including member-specific plan and benefit configurations. After the quote is finalized, the group moves into enrollment, where those configurations and member-level pricing carry forward into policies.

During the contract term, employees experience life or employment changes that affect their coverage. For example, Anita Sharma adds her spouse to her benefits, while Michael Peterson leaves the group. These changes affect their policies and costs without changing coverage for other members.

The group can also make changes that affect coverage across the contract. When the contract term ends, Globex Inc. moves into the next term through renewal, with new member policies created for the renewed coverage.

The examples in this guide follow Globex Inc. through a single group benefits lifecycle, from establishing coverage and pricing through enrollment, mid-term changes, contract changes, and renewal.

## Define Group Coverage and Member Needs

The journey starts with the company's employees and dependents. Each member belongs to a group class, and the group class establishes the standard plans, coverages, and benefit attributes available to members in that class.

A group class provides a common foundation, but individual members can have different benefit requirements. Some members require different benefit attributes, while others require additional benefits that aren't part of the standard configuration for their group class. Member-specific configuration addresses these requirements for an individual member without changing the standard configuration for other members in the group class.

For example, Globex Inc. has Associate, Executive, and Manager group classes. Its Dental Platinum coverage has different configurations for each class. Anita Sharma, a Manager, also has requirements that differ from the standard Manager configuration, so her coverage includes additional member-specific benefits.

To learn more, see [How Bespoke Plan Configuration Works](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_bespoke_plan_configuration.htm&release=264.0.0&type=5 "Use bespoke plan configuration to allow specific group members to override their default plans and coverage attributes within the guardrails set by their group class.").

To prepare member data for a quote, see [Group Census CSV for a New Group Quote](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_bespoke_census_csv.htm&release=264.0.0&type=5 "Prepare a group census CSV as the first step for setting up member benefits for a new group insurance quote."). To assign plans automatically from contract eligibility, see [Automated Member Plan Assignment for Group Benefits](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_auto_plan_assignment.htm&release=264.0.0&type=5 "Assign root plans and coverages to members and their dependents automatically from contract eligibility, eliminating redundant data entry across enrollment, endorsement, and renewal.").

## Quote and Enroll the Group

Once the group's coverage and member requirements are defined, the quote establishes the plans, coverages, and pricing for the group.

The quote provides the basis for the contract and the policies created for employees and their dependents. Member-specific plan selections and coverage attributes are included in the quote so that the proposed coverage reflects each member's requirements.

To learn more, see [Add and Configure Products on a Group Quote](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_add_and_configure_group_quote.htm&release=264.0.0&type=5 "Use the configurator to add a root product to a group quote and configure its group classes, members, and coverages."), [Choose How to Calculate Member Premiums](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_choose_member_premium_calculation.htm&release=264.0.0&type=5 "Select the rating approach that provides the pricing detail required for the group. After the member plan and coverage configuration is established, choose how the group census should be rated."), [Rate a Group Quote](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_rate_group_quote.htm&release=264.0.0&type=5 "Use rating to calculate premiums for group quotes based on census data, plan selection, and pricing procedures. Rating runs either at the member level or the group summary level depending on the value selected in the Census Rating Type field on the quote."), and [Create a Contract from a Quote](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_create_contract_from_quote.htm&release=264.0.0&type=5 "After you approve a group quote and the customer agrees to purchase coverage, create a contract from the quote.").

## Member-Level Cost Breakdown During Quote

Once the group's benefits are defined, pricing needs to reflect the people who receive that coverage. Members can have different plans, coverages, attributes, dependents, taxes, and fees, so group-level totals don't always provide enough detail.

Member-level pricing provides the cost associated with each member and dependent, down to the plan and coverage level. This gives you visibility into how individual member choices affect the overall cost and helps you review pricing before the group moves into enrollment.

For example, Globex Inc. has different Dental Platinum configurations across its group classes, and Anita Sharma has additional member-specific benefits. The member-level cost view shows her customized configuration along with the premium, tax, and fee amounts associated with her plan and coverage configuration.

To learn more, see [How Member-Level Cost Breakdown Works](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_member_level_cost_breakdown.htm&release=264.0.0&type=5 "Review how group insurance pricing is calculated and stored for individual members and dependents, including premium, tax, and fee amounts at the coverage level.").

## Cascade Plan and Coverage Configuration for Enrollment

After the company confirms the quote, the quoted coverage becomes the basis for the contract. The member information and plan configuration move into census for enrollment, where policies are created for members and their dependents.

This transition is important because enrollment starts with the coverage already established during quoting. Member plans, pricing, and member-specific configuration carry forward rather than requiring the same information to be entered again. The enrollment stage also provides a point where additional member requirements can be provided or updated before policies are created.

In the Globex example, Anita's customized coverage remains part of her enrollment configuration, and a bespoke Implants coverage is added before her policy is created. The resulting policy reflects her final plan and coverage selections.

To learn more, see [Create the Enrollment Census From the Quote](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_create_enrollment_census_from_quote.htm&release=264.0.0&type=5 "Copy the member plans, pricing, and overrides from a finalized quote census into an enrollment census."), [Census Lifecycle: Where Deep Clone and Field Mapping Apply](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_census_lifecycle_deep_clone_field_mapping.htm&release=264.0.0&type=5 "Deep Clone and Field Mapping apply at different points in the census lifecycle, depending on whether the group is moving from quote to enrollment or starting an endorsement or renewal."), and [Get to Know the Workflow for Group Benefits Enrollment](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_workflow_enrollment.htm&release=264.0.0&type=5 "The Enrollment Census Lightning Web component gives insurance carrier administrators a straightforward way to upload group benefits product enrollment data with census members and dependents. Also, give group members a straightforward way for self enrollment into selected plans from the customer portal.").

## Adjust Member Policies to Support Life Events

A group's coverage rarely stays unchanged for the entire contract term. Employees join the organization, leave the organization, get married, add dependents, and require changes to their existing coverage.

Member-level changes affect the applicable member or family while the rest of the group's coverage remains unchanged. The member's current policy provides the baseline for the change, and the effective date determines when the updated coverage takes effect. Pricing reflects the portion of the contract term affected by the change.

For example, Anita Sharma adds her spouse, Suraj Sharma, after a marriage event. Michael Peterson leaves the organization and his coverage ends during the contract term. These changes affect their policies without changing the coverage of other members.

Reviewing changes in configuration along with member and summary-level cost impact is an integral part of this process. Previous and updated costs can be compared across products, plans, coverages, premiums, taxes, and fees before the policy changes are applied. Applicable changes also reflect proration and surcharge refund behavior for the affected portion of the contract term.

To learn more, see [Manage Member Changes During the Current Term](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_member_mta_overview.htm&release=264.0.0&type=5 "A member mid-term adjustment (MTA) updates one member's active coverage during the contract term without changing coverage for the rest of the group.").

## Contract Servicing for Group-Level Endorsements

Some changes affect the group as a whole rather than an individual member. A company might add or remove a plan, change plan or coverage details, or change which members are eligible for a plan.

These changes update the group contract and then flow to the member policies affected by the change. A member who receives a newly selected plan gets a new policy, a member who continues an existing plan receives an updated policy version linked to the earlier policy, and a member who no longer has a selected plan has the applicable policy canceled. Members not included in the change remain unchanged.

Keeping group-level changes separate from individual member changes helps preserve the relationship between the group's contract and the policies issued to its members.

To learn more, see [Contract Mid-Term Adjustments for Group Insurance](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_contract_mta_overview.htm&release=264.0.0&type=5 "Change group plans, coverages, eligibility, or covered membership during the current contract term.").

## Seamless Contract and Policy Renewal for Continuous Coverage

When the contract term ends, the group moves into its next term through renewal. The members and plan selections for the new term provide the basis for the new policies.

Renewal creates new policies for the new term rather than changing the policies from the previous term. When a member continues the same plan, the new policy links to the corresponding policy from the previous term. When a member selects a plan for the first time, the new policy has no previous-policy link.

To learn more, see [Renew Member Policies for a New Contract Term](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_renewal_overview.htm&release=264.0.0&type=5 "Renewal creates member policies for the next contract term based on the plans members select on the renewal census."). To review the contract-level financial activity that results from these operations, see [Understand Contract Transactions](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_contract_transactions_overview.htm&release=264.0.0&type=5 "A contract transaction summarizes the financial activity of policy transactions under a group insurance contract.").