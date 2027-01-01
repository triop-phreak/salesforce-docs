---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cf49527bc4b069b96f2bc9de5ec1715e6604fa1a943a66bc9e7ad47212fad633
title: How Bespoke Plan Configuration Works
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_group_benefits_core_bespoke_plan_configuration.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_bespoke_plan_configuration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5329f36edcff4b8af189946c57128d55a1fd3e2d018c9f321ccb0b23d2468cc4
description: Use bespoke plan configuration to allow specific group members to override their default plans and coverage attributes within the guardrails set by their group class.
products:
  - Insurance
release: "264"
---
# How Bespoke Plan Configuration Works

Use bespoke plan configuration to allow specific group members to override their default plans and coverage attributes within the guardrails set by their group class.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions of Digital Insurance with Digital Insurance Product Admin Add On, Digital Insurance Group Benefits AddOn, Digital Insurance Group Enrollment AddOn,Digital Insurance Group Benefits Customer Community AddOn, and Digital Insurance Group Benefits Partner Community AddOn licenses</td></tr></tbody></table>

Bespoke plan configuration is a way to give an individual group member plans, coverages, or attribute values that differ from the member's group class defaults.

Companies often want to give a specific employee benefits beyond what their group class provides by default, without creating an entirely new group class for one person. For example, a Manager at Globex Inc. might need dental coverage that isn't part of the standard Manager configuration, or a different deductible for an existing coverage.

Bespoke plan configuration lets you make these exceptions for an individual member while keeping the standard group class configuration unchanged for other members.

The member's configuration is tracked at the member level and can carry forward as the group moves through quoting, contract creation, and enrollment.

## Override Types for Group Members

Each group member has an Override Type Configuration that determines how the member can differ from the default configuration for their group class.

| Override Type | What It Allows |
| --- | --- |
| Default | The member receives the standard plan configuration for their group class. |
| Override Attributes | The member receives the standard plans and can customize applicable attribute values, such as deductibles, copays, or coverage limits. For example, a Manager at Globex Inc. can keep the standard Dental Platinum coverage but change the Out Patient deductible to $100. The member can't select a product or coverage outside the group class's available configuration. |
| Override Plans and Attributes | The member can select a plan outside their group class configuration and customize applicable attribute values. For example, a Manager at Globex Inc. can select Extended Care, which isn't part of the standard Manager configuration, and change applicable coverage attributes. |

Override Plans and Attributes is the most permissive override type for selecting plans, although the root plan remains subject to the member's group class eligibility.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note Override states are additive. A member can move to a more permissive override state, but an Override Plans and Attributes state can't be changed back to Override Attributes or Default.

## Group Class Eligibility Sets the Guardrails

Bespoke configuration starts with the member's group class eligibility. The group class determines the standard root product, mandatory coverages, and available optional coverages for its members.

An override changes the configuration for an individual member without changing the group class configuration or the configuration of other members in that class.

For example, Globex Inc. has Associate, Executive, and Manager group classes with different Dental Platinum configurations. Anita Sharma belongs to the Manager class, so her default eligibility comes from the Manager configuration. Her override lets her select additional coverage without changing the standard Manager configuration or the eligibility of other Managers.

## Dependent Plan Rules

Dependents inherit the root plan from the primary member, but their coverage selections can differ.

A dependent can't be assigned a different root plan from the primary member. A dependent also can't enroll in a coverage category that the primary member has declined.

A dependent can receive a coverage that the primary member hasn't explicitly selected, as long as the primary member holds the root product.

## Off-Contract Coverage

When a member is assigned a coverage that doesn't have an existing Contract Group Plan on the active contract, the system creates a new Contract Group Plan directly on the active contract without creating a new contract version.

The new Contract Group Plan is marked as an ad hoc addition. It can be mapped to a group class based on the root plan configuration, but it doesn't become the default plan for other members.

## Restrictive Plan Allocation on Contracts

A restrictive plan allocation identifies a contract group plan that is available only to members whose census configuration includes the applicable plan or attribute override. Other members in the same group class can't select the plan based on their standard group class eligibility.

For example, Extended Care is available to Anita through her overridden configuration even though it isn't part of the standard Manager configuration. The corresponding contract group plan is marked as restrictive for the Manager group class, so other Managers can't select Extended Care unless their own member configuration provides the applicable eligibility. Extended Care isn't restrictive for the Executive group class because it is part of that class's standard configuration.

When a plan is part of the standard configuration for every member of a group class, the plan allocation type isn't populated for that group class.

## Carry Member Overrides Through the Lifecycle

Member-specific plan and coverage configuration can carry forward as the group moves from quote to contract to enrollment. This preserves the configuration established for an individual member while the group progresses through the policy lifecycle.

For example, Anita Sharma is a Manager at Globex Inc. and needs benefits that go beyond the standard Manager configuration. During quoting, she uses Override Plans and Attributes to select Extended Care, which isn't part of the standard Manager configuration, and sets the Out Patient in-network coverage deductible to $100.

When the quote is used to create the contract, Anita's member-specific configuration carries into the contract. Extended Care is included as a contract group plan with a restrictive plan allocation for the Manager group class because it is available through Anita's overridden configuration rather than the standard Manager configuration.

During enrollment, Anita's quote configuration carries forward as the starting point for her benefits. Implants are then added to her configuration before enrollment, so her final policy includes both the member-specific coverage carried from the quote and the additional coverage selected during enrollment.

- **[Group Census CSV for a New Group Quote](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_bespoke_census_csv.htm&release=264.0.0&type=5)**  
    Prepare a group census CSV as the first step for setting up member benefits for a new group insurance quote.
- **[Upload a Group Census CSV](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_bespoke_upload_census_csv.htm&release=264.0.0&type=5)**  
    Create the census members and dependents for a group insurance quote by loading them from a CSV file, so that members, dependents, group classes, and override configurations are available for quote configuration.
- **[Override Member Plan Configurations on a Quote](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_bespoke_override_member_plan.htm&release=264.0.0&type=5)**  
    Configure an individual group member with plan, coverage, or attribute values that differ from the standard group class configuration. The quote remains based on the group's standard group class configuration while the selected member receives the required exception.
- **[Copy a Member's Configuration](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_bespoke_copy_override.htm&release=264.0.0&type=5)**  
    When two members need the same member-specific configuration, copy the existing override instead of entering the same values again. The copied configuration applies to the target member and doesn't change the source member.
- **[Restore a Member to the Default Configuration](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_bespoke_revert_default.htm&release=264.0.0&type=5)**  
    When a member no longer needs a customized configuration, restore the member's plan and coverage selections to the group class default before continuing with quote rating.